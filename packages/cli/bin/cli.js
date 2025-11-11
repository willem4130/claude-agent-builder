#!/usr/bin/env node

const { program } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const path = require('path');
const fs = require('fs-extra');
const { execSync } = require('child_process');

program
  .name('create-claude-agent')
  .description('Create Claude AI agents with Next.js')
  .version('1.0.0')
  .argument('[project-name]', 'Project name')
  .option('--template <type>', 'Template to use (chat-basic, chat-streaming, agent-tools, multi-agent, rag-pipeline)')
  .option('--sdk <type>', 'SDK to use (vercel, claude, both)')
  .option('--skip-install', 'Skip npm install')
  .action(async (projectName, options) => {
    console.log(chalk.blue.bold('\n🤖 Create Claude Agent\n'));

    let answers;

    // If CLI args provided, use them (for dashboard automation)
    if (options.template && options.sdk && projectName) {
      answers = {
        projectName,
        template: options.template,
        sdk: options.sdk,
        useMCP: false,
        features: [],
        skipInstall: options.skipInstall || false,
      };
      console.log(chalk.cyan(`Creating ${projectName} with ${options.template} template...\n`));
    } else {
      // Interactive prompts
      answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'projectName',
          message: 'Project name:',
          default: projectName || 'my-claude-agent',
          validate: (input) => {
            if (/^[a-z0-9-_]+$/.test(input)) return true;
            return 'Project name may only include lowercase letters, numbers, dashes, and underscores';
          },
        },
        {
          type: 'list',
          name: 'template',
          message: 'Choose a template:',
          choices: [
            {
              name: '💬 Chat Basic - Simple chatbot (Claude SDK)',
              value: 'chat-basic',
            },
            {
              name: '🌊 Chat Streaming - Streaming chat with React hooks (Vercel AI SDK)',
              value: 'chat-streaming',
            },
            {
              name: '🔧 Agent with Tools - Multi-step tool calling (weather, search)',
              value: 'agent-tools',
            },
            {
              name: '👥 Multi-Agent - Research + Writer + Critic collaboration',
              value: 'multi-agent',
            },
            {
              name: '📚 RAG Pipeline - Document Q&A with vector search',
              value: 'rag-pipeline',
            },
          ],
        },
        {
          type: 'list',
          name: 'sdk',
          message: 'Which SDK?',
          choices: [
            { name: 'Vercel AI SDK (recommended for Next.js)', value: 'vercel' },
            { name: 'Claude SDK (for MCP and advanced features)', value: 'claude' },
            { name: 'Both (hybrid approach)', value: 'both' },
          ],
        },
        {
          type: 'confirm',
          name: 'useMCP',
          message: 'Enable MCP (Model Context Protocol)?',
          default: false,
          when: (answers) => answers.sdk !== 'vercel',
        },
        {
          type: 'checkbox',
          name: 'features',
          message: 'Additional features:',
          choices: [
            { name: 'Authentication (NextAuth.js)', value: 'auth' },
            { name: 'Database (Prisma + PostgreSQL)', value: 'db' },
            { name: 'Streaming UI Components', value: 'streaming-ui' },
            { name: 'Rate Limiting', value: 'rate-limit' },
            { name: 'Prompt Caching', value: 'caching', disabled: (answers) => answers.sdk === 'vercel' ? '(Claude SDK only)' : false },
          ],
        },
        {
          type: 'confirm',
          name: 'skipInstall',
          message: 'Skip npm install?',
          default: false,
        },
      ]);
    }

    const spinner = ora('Creating project...').start();

    try {
      const projectPath = path.join(process.cwd(), answers.projectName);

      // Check if directory exists
      if (await fs.pathExists(projectPath)) {
        spinner.fail(chalk.red(`Directory ${answers.projectName} already exists!`));
        process.exit(1);
      }

      await fs.ensureDir(projectPath);

      // Copy template
      const templatePath = path.join(__dirname, '../templates', answers.template);

      if (!(await fs.pathExists(templatePath))) {
        spinner.fail(chalk.red(`Template ${answers.template} not found!`));
        process.exit(1);
      }

      await fs.copy(templatePath, projectPath);
      spinner.text = 'Installing dependencies...';

      // Update package.json with dependencies
      const pkgPath = path.join(projectPath, 'package.json');
      const pkg = await fs.readJson(pkgPath);

      // Add dependencies based on SDK choice
      if (answers.sdk === 'vercel' || answers.sdk === 'both') {
        pkg.dependencies['ai'] = '^3.4.0';
        pkg.dependencies['@ai-sdk/anthropic'] = '^0.0.39';
        pkg.dependencies['zod'] = '^3.22.4';
      }

      if (answers.sdk === 'claude' || answers.sdk === 'both') {
        pkg.dependencies['@anthropic-ai/sdk'] = '^0.20.9';
      }

      // Add feature dependencies
      if (answers.features?.includes('auth')) {
        pkg.dependencies['next-auth'] = '^4.24.5';
      }

      if (answers.features?.includes('db')) {
        pkg.dependencies['@prisma/client'] = '^5.9.0';
        pkg.devDependencies = pkg.devDependencies || {};
        pkg.devDependencies['prisma'] = '^5.9.0';
      }

      if (answers.features?.includes('streaming-ui')) {
        pkg.dependencies['framer-motion'] = '^11.0.3';
      }

      if (answers.features?.includes('rate-limit')) {
        pkg.dependencies['@upstash/ratelimit'] = '^1.0.0';
        pkg.dependencies['@upstash/redis'] = '^1.28.0';
      }

      await fs.writeJson(pkgPath, pkg, { spaces: 2 });

      // Create .env.local
      let envContent = `# Add your API keys
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Get your API key from: https://console.anthropic.com/
`;

      if (answers.features?.includes('auth')) {
        envContent += `\n# NextAuth
NEXTAUTH_SECRET=your_secret_here
NEXTAUTH_URL=http://localhost:3000
`;
      }

      if (answers.features?.includes('db')) {
        envContent += `\n# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
`;
      }

      if (answers.features?.includes('rate-limit')) {
        envContent += `\n# Rate Limiting
UPSTASH_REDIS_REST_URL=your_url_here
UPSTASH_REDIS_REST_TOKEN=your_token_here
`;
      }

      await fs.writeFile(path.join(projectPath, '.env.local'), envContent);
      await fs.writeFile(path.join(projectPath, '.env.example'), envContent);

      // Create MCP config if requested
      if (answers.useMCP) {
        const mcpConfig = {
          mcpServers: {
            filesystem: {
              command: "npx",
              args: ["-y", "@modelcontextprotocol/server-filesystem", projectPath]
            }
          }
        };
        await fs.writeJson(path.join(projectPath, 'mcp.json'), mcpConfig, { spaces: 2 });
      }

      // Create README with setup instructions
      const readmeContent = `# ${answers.projectName}

Claude AI Agent built with **${answers.template}** template.

## Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Set up environment variables:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

3. Add your Anthropic API key to \`.env.local\`:
   - Get your key from: https://console.anthropic.com/

4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

## Template: ${answers.template}

${getTemplateDescription(answers.template)}

## SDK: ${answers.sdk}

${getSdkDescription(answers.sdk)}

${answers.useMCP ? '## MCP Enabled\n\nThis project has Model Context Protocol configured. See `mcp.json` for configuration.\n' : ''}

${answers.features?.length > 0 ? `## Additional Features\n\n${answers.features.map(f => `- ${getFeatureDescription(f)}`).join('\n')}\n` : ''}

## Learn More

- [Claude API Documentation](https://docs.anthropic.com/)
- [Vercel AI SDK Documentation](https://sdk.vercel.ai/)
- [Next.js Documentation](https://nextjs.org/docs)

## Deploy

Deploy on [Vercel](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/${answers.projectName})
`;

      await fs.writeFile(path.join(projectPath, 'README.md'), readmeContent);

      spinner.succeed(chalk.green('Project created successfully!'));

      // Install dependencies
      if (!answers.skipInstall) {
        spinner.start('Installing npm packages...');
        try {
          execSync('npm install', {
            cwd: projectPath,
            stdio: 'ignore'
          });
          spinner.succeed(chalk.green('Dependencies installed!'));
        } catch (error) {
          spinner.warn(chalk.yellow('Failed to install dependencies. Run npm install manually.'));
        }
      }

      // Success message
      console.log(chalk.cyan('\n📦 Next steps:\n'));
      console.log(chalk.white(`  cd ${answers.projectName}`));
      if (answers.skipInstall) {
        console.log(chalk.white(`  npm install`));
      }
      console.log(chalk.white(`  # Add your ANTHROPIC_API_KEY to .env.local`));
      console.log(chalk.white(`  npm run dev\n`));

      if (answers.useMCP) {
        console.log(chalk.yellow('🔌 MCP enabled! Check mcp.json for configuration.\n'));
      }

      if (answers.features?.includes('db')) {
        console.log(chalk.yellow('📊 Database setup required:'));
        console.log(chalk.white('  npx prisma init'));
        console.log(chalk.white('  npx prisma migrate dev\n'));
      }

      console.log(chalk.blue.bold('Happy coding! 🚀\n'));
      console.log(chalk.gray('Created with create-claude-agent\n'));

    } catch (error) {
      spinner.fail(chalk.red('Failed to create project'));
      console.error(chalk.red(error.message));
      if (error.stack) {
        console.error(chalk.gray(error.stack));
      }
      process.exit(1);
    }
  });

function getTemplateDescription(template) {
  const descriptions = {
    'chat-basic': 'Simple chatbot using Claude SDK with direct API calls.',
    'chat-streaming': 'Streaming chat interface with Vercel AI SDK and React hooks.',
    'agent-tools': 'AI agent with tool calling (weather API, web search) using ReAct pattern.',
    'multi-agent': 'Multiple agents collaborating (Researcher, Writer, Critic).',
    'rag-pipeline': 'Retrieval-Augmented Generation with document search and vector database.',
  };
  return descriptions[template] || 'Claude AI agent template';
}

function getSdkDescription(sdk) {
  const descriptions = {
    'vercel': 'Using Vercel AI SDK for Next.js-optimized streaming and tool calling.',
    'claude': 'Using Claude SDK directly for full API control and advanced features.',
    'both': 'Hybrid approach: Vercel AI SDK for UI, Claude SDK for advanced features.',
  };
  return descriptions[sdk] || '';
}

function getFeatureDescription(feature) {
  const descriptions = {
    'auth': 'NextAuth.js authentication',
    'db': 'Prisma ORM with PostgreSQL',
    'streaming-ui': 'Animated streaming UI components',
    'rate-limit': 'Upstash rate limiting',
    'caching': 'Prompt caching for cost reduction',
  };
  return descriptions[feature] || feature;
}

program.parse();
