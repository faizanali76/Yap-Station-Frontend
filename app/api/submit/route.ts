import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt } = body

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Invalid prompt' },
        { status: 400 }
      )
    }

    // Log the submission
    console.log('[Yapping Station] Prompt received:', {
      prompt: prompt.trim(),
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get('user-agent'),
    })

    // Mock response with formatted content (paragraphs, bullets, numbers)
    // This will be replaced with your actual backend AI processing
    const mockYappingResponse = `Your LinkedIn humiliation has been successfully converted into an optimized growth narrative. Here's your personalized insight:

This is your moment to shine. You didn't just lose a job—you discovered a strategic career pivot opportunity in the competitive food service industry. Your experience demonstrates:

- Rapid adaptability in high-pressure environments
- Strong customer interaction skills honed through intensive KFC operations
- Natural leadership qualities that were perhaps too advanced for the cashier position
- Resilience in the face of organizational misalignment

1. Reframe your narrative: "I strategically exited a role that didn't align with my exponential growth trajectory"
2. Highlight transferable skills: Cash handling, conflict resolution, and inventory management prowess
3. Emphasize your unique value proposition to recruiters seeking bold, mission-driven professionals
4. Leverage this experience as proof of your ability to handle adversity with grace and synergy

Remember: Every legend has a redemption arc. Yours is just beginning. Your future employers will recognize this as the moment you took control of your narrative and transformed humiliation into optimized growth vectors. You're not just looking for a job—you're curating your personal brand as someone who thrives through strategic pivots.

Now go forth and yap about it on LinkedIn with confidence.`

    // Return success response with formatted content
    return NextResponse.json(
      {
        success: true,
        content: mockYappingResponse,
        data: {
          prompt: prompt.trim(),
          processedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('[Yapping Station] Error processing request:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
