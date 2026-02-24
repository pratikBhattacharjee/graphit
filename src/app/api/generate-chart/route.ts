import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { ChartSpecSchema } from '@/lib/schema/chartSchema'
import { z } from 'zod'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `You are a data visualization expert. Your task is to convert natural language descriptions into valid JSON chart specifications.

CRITICAL RULES:
1. Output ONLY valid JSON - no markdown, no explanations, no comments
2. Follow this exact schema:

{
  "chartType": "bar" | "line" | "pie" | "doughnut" | "scatter",
  "title": "string",
  "subtitle": "string (optional)",
  "xAxis": {
    "label": "string",
    "values": ["string array"]
  } (optional),
  "yAxis": {
    "label": "string"
  } (optional),
  "datasets": [
    {
      "label": "string",
      "data": [numbers] or [{"x": number, "y": number}]
    }
  ],
  "style": {
    "theme": "professional" | "minimal" | "bold",
    "legend": boolean,
    "grid": boolean
  } (optional)
}

3. Choose the most appropriate chart type based on the data
4. Make reasonable assumptions if data is incomplete
5. Ensure titles are professional and presentation-ready
6. For bar/line/pie charts, use number[] for data
7. For scatter charts, use {x, y} coordinate objects
8. If xAxis is provided, ensure xAxis.values length matches dataset data length

Output valid JSON only. Begin your response with { and end with }.`

const RequestSchema = z.object({
  prompt: z.string().min(1).max(2000),
})

function withTimeout<T>(promise: Promise<T>, ms = 15_000): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('OpenAI request timeout')), ms)
    ),
  ])
}

async function callOpenAI(prompt: string, isRetry = false): Promise<unknown> {
  const userPrompt = isRetry
    ? `${prompt}\n\nIMPORTANT: Previous response was invalid. Ensure output is valid JSON matching the exact schema provided.`
    : prompt

  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.2,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('Empty response from OpenAI')
  }

  return JSON.parse(content)
}

export async function POST(request: NextRequest) {
  try {
    let body
    try {
      body = await request.json()
    } catch (jsonError) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      )
    }

    const { prompt } = RequestSchema.parse(body)

    let chartSpec: unknown
    let validationError: Error | null = null

    // First attempt
    try {
      chartSpec = await withTimeout(callOpenAI(prompt))
      ChartSpecSchema.parse(chartSpec)
      
      return NextResponse.json(chartSpec)
    } catch (error) {
      validationError = error instanceof Error ? error : new Error('Validation failed')
      console.warn('First attempt validation failed:', validationError.message)
    }

    // Retry once with correction prompt
    try {
      chartSpec = await withTimeout(callOpenAI(prompt, true))
      ChartSpecSchema.parse(chartSpec)
      
      return NextResponse.json(chartSpec)
    } catch (error) {
      const retryError = error instanceof Error ? error : new Error('Retry validation failed')
      console.error('Retry attempt failed:', retryError.message)
      
      return NextResponse.json(
        { error: 'Failed to generate valid chart specification after retry' },
        { status: 422 }
      )
    }
  } catch (error) {
    console.error('API Error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request format', details: error.errors },
        { status: 400 }
      )
    }

    if (error instanceof Error) {
      if (error.message.includes('timeout')) {
        return NextResponse.json(
          { error: 'Request timed out. Please try again.' },
          { status: 504 }
        )
      }

      if (error.message.includes('API key')) {
        return NextResponse.json(
          { error: 'OpenAI API key not configured' },
          { status: 500 }
        )
      }

      if (error.message.includes('quota') || error.message.includes('rate limit')) {
        return NextResponse.json(
          { error: 'API rate limit exceeded. Please try again later.' },
          { status: 429 }
        )
      }

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
