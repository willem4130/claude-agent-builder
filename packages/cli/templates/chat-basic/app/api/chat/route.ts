import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message) {
      return Response.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [{ role: 'user', content: message }],
    });

    const textContent = response.content.find((c) => c.type === 'text');

    return Response.json({
      text: textContent?.type === 'text' ? textContent.text : '',
      usage: response.usage,
    });
  } catch (error: any) {
    console.error('Error:', error);
    return Response.json(
      { error: error.message || 'Failed to get response from Claude' },
      { status: 500 }
    );
  }
}
