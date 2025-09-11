// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    if (!process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL) {
      return NextResponse.json(
        { error: 'Missing N8N_WEBHOOK_URL' },
        { status: 500 }
      )
    }

    const res = await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.N8N_API_KEY ? { 'N8N_API_KEY': process.env.N8N_API_KEY } : {}),
      },
      body: JSON.stringify({
        sessionId: body.sessionId,
        messages: body.messages,
      }),
    })

    if (!res.ok) {
      const text = await res.text()
      return NextResponse.json(
        { error: "Sorry, I couldn't process that right now. Please try again.", details: text },
        { status: 502 }
      )
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'unknown error'
    return NextResponse.json(
      { error: 'Unexpected error', details: message },
      { status: 500 }
    )
  }
}