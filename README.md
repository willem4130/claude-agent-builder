# Claude Agent Builder

**Complete toolkit for building production-ready Claude AI agents with Next.js**

Build AI agents with one-click scaffolding, web dashboard, and pre-built MCP servers.

---

## 🎯 Project Structure

```
claude-agent-builder/
├── packages/
│   ├── cli/                   # create-claude-agent CLI tool
│   ├── dashboard/             # Next.js web dashboard
│   ├── mcp-servers/           # Pre-built MCP servers (coming soon)
│   └── shared/                # Shared utilities (coming soon)
├── docs/                      # Documentation
└── package.json               # Monorepo root
```

---

## 📦 Packages

### 🔧 **CLI** (`packages/cli`)

Interactive CLI tool for scaffolding Claude AI agents.

```bash
npx create-claude-agent my-app
```

**Templates:**
- `chat-basic` - Simple chatbot (Claude SDK)
- `chat-streaming` - Streaming chat (Vercel AI SDK)
- `agent-tools` - Multi-step tool calling (weather, search, calculator)
- `multi-agent` - Multiple agents collaborating (coming soon)
- `rag-pipeline` - Document Q&A system (coming soon)

[→ CLI Documentation](./packages/cli/README.md)

---

### 🎨 **Dashboard** (`packages/dashboard`)

Next.js web dashboard for managing and deploying AI agents.

```bash
cd packages/dashboard
npm install
npm run dev
```

**Features:**
- Visual project creation
- Template browser
- One-click deployment
- MCP server integration

[→ Dashboard Documentation](./packages/dashboard/README.md)

---

### 🔌 **MCP Servers** (`packages/mcp-servers`)

Pre-built Model Context Protocol servers for common use cases.

**Coming soon:**
- Filesystem server
- Database server
- Web scraping server
- API integration server

---

### 🛠️ **Shared** (`packages/shared`)

Shared utilities, types, and components used across packages.

---

## 🚀 Quick Start

### Option 1: CLI (Fastest)

```bash
# Create new project
npx create-claude-agent my-app

# Choose template interactively
# Or use CLI args:
npx create-claude-agent my-app --template chat-streaming --sdk vercel
```

### Option 2: Dashboard (Visual)

```bash
# Clone and setup
git clone https://github.com/yourusername/claude-agent-builder.git
cd claude-agent-builder

# Install dependencies
npm install

# Start dashboard
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Development

### Setup Monorepo

```bash
# Install all dependencies
npm install

# Build all packages
npm run build

# Run dashboard
npm run dev
```

### Package-specific Commands

```bash
# CLI
cd packages/cli
npm test

# Dashboard
cd packages/dashboard
npm run dev
npm run build
```

---

## 📚 Documentation

- [CLI Guide](./docs/cli-guide.md)
- [Dashboard Guide](./docs/dashboard-guide.md)
- [Templates](./docs/templates.md)
- [MCP Integration](./docs/mcp-integration.md)
- [Contributing](./CONTRIBUTING.md)

---

## 🎯 Use Cases

### 1. **Quick Prototyping**
Use the CLI to spin up AI agent prototypes in seconds.

### 2. **Production Apps**
Build production-ready AI applications with best practices baked in.

### 3. **Learning**
Explore different agent patterns and architectures through templates.

### 4. **Team Collaboration**
Use the dashboard to standardize agent development across teams.

---

## 🛣️ Roadmap

- [x] CLI tool with 5 templates
- [x] Next.js dashboard with shadcn/ui
- [ ] MCP server integration
- [ ] One-click Vercel deployment
- [ ] Multi-agent templates
- [ ] RAG pipeline templates
- [ ] Custom template builder
- [ ] GitHub integration
- [ ] Pre-built MCP servers

---

## 📖 Examples

### Create a Chatbot

```bash
npx create-claude-agent my-chatbot --template chat-streaming --sdk vercel
cd my-chatbot
npm install
npm run dev
```

### Create an Agent with Tools

```bash
npx create-claude-agent my-agent --template agent-tools --sdk vercel
```

### Enable MCP

```bash
npx create-claude-agent my-app --template chat-basic --sdk claude
# Select "Enable MCP" when prompted
```

---

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

---

## 📝 License

MIT © Willem van den Berg

---

## 🔗 Links

- [Claude API Documentation](https://docs.anthropic.com/)
- [Vercel AI SDK](https://sdk.vercel.ai/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)

---

## 🌟 Star History

If this project helps you, please consider giving it a star ⭐

---

**Built with ❤️ using Claude Code**
