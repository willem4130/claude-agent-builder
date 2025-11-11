'use client';

import { useChat } from 'ai/react';

export default function AgentTools() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/agent',
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6 text-white">
            <h1 className="text-3xl font-bold">Claude Agent with Tools</h1>
            <p className="text-green-100 mt-1">Multi-step reasoning with tool calling</p>
          </div>

          {/* Tools Info */}
          <div className="bg-teal-50 border-b border-teal-100 p-4">
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full text-sm">
                <span className="text-2xl">🌤️</span>
                <span className="text-gray-700">Weather</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full text-sm">
                <span className="text-2xl">🔍</span>
                <span className="text-gray-700">Web Search</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full text-sm">
                <span className="text-2xl">🧮</span>
                <span className="text-gray-700">Calculator</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 mt-20">
                <p className="text-lg font-semibold">Try these commands:</p>
                <div className="mt-4 space-y-2 text-sm">
                  <p className="text-gray-600">"What's the weather in Tokyo?"</p>
                  <p className="text-gray-600">"Search for the latest AI news"</p>
                  <p className="text-gray-600">"Calculate sqrt(144) + 25"</p>
                </div>
              </div>
            )}

            {messages.map((m) => (
              <div key={m.id}>
                <div
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-3 ${
                      m.role === 'user'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="text-xs font-semibold mb-1 opacity-70">
                      {m.role === 'user' ? 'You' : 'Agent'}
                    </div>
                    <div className="whitespace-pre-wrap">{m.content}</div>
                  </div>
                </div>

                {/* Tool Invocations */}
                {m.toolInvocations && m.toolInvocations.length > 0 && (
                  <div className="ml-4 mt-2 space-y-2">
                    {m.toolInvocations.map((tool: any, idx: number) => (
                      <div
                        key={idx}
                        className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-yellow-600 font-semibold">
                            🔧 {tool.toolName}
                          </span>
                          <span className="text-gray-500 text-xs">
                            {tool.state === 'result' ? '✓ Complete' : '⏳ Running'}
                          </span>
                        </div>
                        {tool.state === 'result' && (
                          <div className="text-gray-700 mt-1">
                            <pre className="text-xs bg-white p-2 rounded overflow-auto">
                              {JSON.stringify(tool.result, null, 2)}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg px-4 py-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4">
            <div className="flex gap-2">
              <input
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                value={input}
                placeholder="Ask me anything or use a tool..."
                onChange={handleInputChange}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? 'Thinking...' : 'Send'}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>
            Agent automatically uses tools when needed with <strong>maxSteps</strong> (ReAct pattern)
          </p>
        </div>
      </div>
    </main>
  );
}
