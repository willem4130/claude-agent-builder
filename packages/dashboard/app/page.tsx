import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Terminal, Zap, Package, Server } from 'lucide-react';

export default function Home() {
  const tools = [
    {
      name: 'create-claude-agent',
      description: 'Scaffold Claude AI agents with Next.js',
      icon: Terminal,
      templates: ['chat-basic', 'chat-streaming', 'agent-tools', 'multi-agent', 'rag-pipeline'],
      status: 'ready',
    },
    {
      name: 'MCP Servers',
      description: 'Pre-built Model Context Protocol servers',
      icon: Server,
      templates: [],
      status: 'coming-soon',
    },
    {
      name: 'Custom Integrations',
      description: 'Connect your own tools and APIs',
      icon: Package,
      templates: [],
      status: 'coming-soon',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="w-12 h-12 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Claude Agent Builder
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Build production-ready AI agents with Claude, Next.js, and best practices.
            One-click scaffolding for chat, tools, multi-agent systems, and RAG.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card key={tool.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="w-8 h-8 text-blue-600" />
                    <CardTitle className="text-xl">{tool.name}</CardTitle>
                  </div>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {tool.status === 'ready' ? (
                    <>
                      <div className="space-y-2 mb-4">
                        {tool.templates.slice(0, 3).map((template) => (
                          <div key={template} className="text-sm text-gray-600 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                            {template}
                          </div>
                        ))}
                        {tool.templates.length > 3 && (
                          <div className="text-sm text-gray-400">
                            +{tool.templates.length - 3} more
                          </div>
                        )}
                      </div>
                      <Button className="w-full" variant="default">
                        Create Project
                      </Button>
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CLI Quick Start */}
        <div className="mt-16 max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                CLI Quick Start
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-100">
                <div className="mb-2">
                  <span className="text-green-400">$</span> npx create-claude-agent my-app
                </div>
                <div className="mb-2">
                  <span className="text-green-400">$</span> cd my-app
                </div>
                <div>
                  <span className="text-green-400">$</span> npm run dev
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
