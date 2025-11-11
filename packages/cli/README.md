# create-claude-agent

Scaffold Claude AI agents instantly with Next.js.

## Features

- 🚀 **5 Production-Ready Templates**
  - Chat Basic - Simple chatbot (Claude SDK)
  - Chat Streaming - Streaming chat (Vercel AI SDK + React hooks)
  - Agent with Tools - Multi-step tool calling (weather, search, calculator)
  - Multi-Agent - Multiple agents collaborating
  - RAG Pipeline - Document Q&A system

- 🎯 **Flexible SDK Options**
  - Vercel AI SDK (Next.js-optimized)
  - Claude SDK (advanced features, MCP support)
  - Both (hybrid approach)

- ⚡ **Quick Setup**
  - Interactive CLI prompts
  - Automatic dependency management
  - TypeScript + Tailwind CSS pre-configured
  - Environment variables setup

## Usage

### Interactive Mode

```bash
npx create-claude-agent my-app
```

### CLI Arguments (for automation/dashboard)

```bash
npx create-claude-agent my-app --template chat-streaming --sdk vercel
```

### Available Options

- `--template <type>` - Template to use:
  - `chat-basic` - Simple chatbot
  - `chat-streaming` - Streaming chat with React hooks
  - `agent-tools` - Agent with tool calling
  - `multi-agent` - Multiple agents
  - `rag-pipeline` - RAG system

- `--sdk <type>` - SDK to use:
  - `vercel` - Vercel AI SDK
  - `claude` - Claude SDK
  - `both` - Hybrid approach

- `--skip-install` - Skip npm install

## Templates Overview

### 1. Chat Basic
Simple chatbot using Claude SDK directly. Perfect for learning the basics.

**Technologies:** Next.js, Claude SDK, TypeScript

### 2. Chat Streaming
Full-featured streaming chat with `useChat()` hook from Vercel AI SDK.

**Technologies:** Next.js, Vercel AI SDK, React hooks

**Features:**
- Real-time streaming
- Message history
- Loading states
- Error handling

### 3. Agent with Tools
AI agent that can call tools (weather API, web search, calculator) using the ReAct pattern.

**Technologies:** Next.js, Vercel AI SDK, Zod

**Features:**
- Automatic tool-calling loop
- Multiple tools (weather, search, calculator)
- Tool execution visualization
- Multi-step reasoning

### 4. Multi-Agent (Coming Soon)
Multiple AI agents collaborating on tasks.

**Planned:** Researcher + Writer + Critic workflow

### 5. RAG Pipeline (Coming Soon)
Document Q&A system with vector search.

**Planned:** Upload docs, semantic search, answer generation

## Development

```bash
# Clone the repo
git clone https://github.com/yourusername/create-claude-agent.git
cd create-claude-agent

# Install dependencies
npm install

# Test locally
npm test
# or
node bin/cli.js test-project
```

## Publishing to npm

```bash
npm login
npm publish
```

## Integration with Dashboard

This CLI tool is designed to work with web dashboards. Use the CLI arguments for automation:

```javascript
// Example: Frontend button triggers backend
const createProject = async () => {
  await fetch('/api/create-project', {
    method: 'POST',
    body: JSON.stringify({
      name: 'my-app',
      template: 'chat-streaming',
      sdk: 'vercel'
    })
  });
};

// Backend executes npx command
import { exec } from 'child_process';

exec('npx create-claude-agent my-app --template chat-streaming --sdk vercel --skip-install',
  (error, stdout, stderr) => {
    // Handle output
  }
);
```

## License

MIT

## Author

Your Name

## Links

- [Claude API Documentation](https://docs.anthropic.com/)
- [Vercel AI SDK Documentation](https://sdk.vercel.ai/)
- [Next.js Documentation](https://nextjs.org/docs)
