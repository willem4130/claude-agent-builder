import { anthropic } from '@ai-sdk/anthropic';
import { streamText, tool } from 'ai';
import { z } from 'zod';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: anthropic('claude-3-5-sonnet-20241022'),
    messages,
    tools: {
      getWeather: tool({
        description: 'Get the current weather for a location',
        parameters: z.object({
          location: z.string().describe('The city name, e.g., San Francisco'),
        }),
        execute: async ({ location }) => {
          // Simulate API call
          const weather = {
            location,
            temperature: Math.floor(Math.random() * 30) + 50,
            condition: ['sunny', 'cloudy', 'rainy', 'partly cloudy'][
              Math.floor(Math.random() * 4)
            ],
            humidity: Math.floor(Math.random() * 40) + 40,
          };
          return weather;
        },
      }),
      searchWeb: tool({
        description: 'Search the web for information',
        parameters: z.object({
          query: z.string().describe('The search query'),
        }),
        execute: async ({ query }) => {
          // Simulate search results
          return {
            query,
            results: [
              {
                title: `Result 1 for: ${query}`,
                snippet: 'This is a simulated search result. In production, integrate with a real search API.',
                url: 'https://example.com/1',
              },
              {
                title: `Result 2 for: ${query}`,
                snippet: 'Another simulated result demonstrating the search capability.',
                url: 'https://example.com/2',
              },
            ],
          };
        },
      }),
      calculator: tool({
        description: 'Perform mathematical calculations',
        parameters: z.object({
          expression: z.string().describe('Mathematical expression to evaluate, e.g., "2 + 2" or "sqrt(16)"'),
        }),
        execute: async ({ expression }) => {
          try {
            // Simple eval for demo - use math.js in production
            const result = Function('"use strict"; return (' + expression + ')')();
            return { expression, result };
          } catch (error) {
            return { expression, error: 'Invalid expression' };
          }
        },
      }),
    },
    maxSteps: 5,
  });

  return result.toDataStreamResponse();
}
