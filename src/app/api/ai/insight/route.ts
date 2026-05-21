import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { matchId } = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'placeholder_gemini_key') {
      // Return mock insights when no key is configured
      return NextResponse.json({
        insights: [
          {
            id: 'gemini-1',
            matchId,
            type: 'momentum',
            title: '🔥 CSK Momentum Alert',
            content: 'MS Dhoni is playing an extraordinary innings. With CSK needing 44 off 22 balls, and Dhoni\'s recent form showing a 171 strike rate, the momentum clearly favors CSK. Bumrah needs a breakthrough delivery urgently.',
            confidence: 82,
            generatedAt: new Date().toISOString(),
            relevantPlayer: 'MS Dhoni',
            team: 'CSK',
          },
          {
            id: 'gemini-2',
            matchId,
            type: 'player_analysis',
            title: '📊 Bumrah Death Over Mastery',
            content: 'Jasprit Bumrah in death overs has an economy of 7.2 this IPL season. However, his yorker execution against left-handers has been slightly off today. Dhoni, a right-hander, faces Bumrah\'s strength zone.',
            confidence: 75,
            generatedAt: new Date().toISOString(),
            relevantPlayer: 'Jasprit Bumrah',
          },
          {
            id: 'gemini-3',
            matchId,
            type: 'match_narrative',
            title: '🎯 Match Story So Far',
            content: 'A classic MI vs CSK thriller unfolds at Wankhede. Rohit\'s 72 set up MI\'s 185, but CSK are in the hunt. The match pivots on the Dhoni-Bumrah final showdown — a battle as old as IPL itself.',
            confidence: 90,
            generatedAt: new Date().toISOString(),
          },
        ],
      });
    }

    // Real Gemini API call
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `You are a cricket analytics AI for FanBattle, an IPL fan engagement platform.
    
Analyze this live IPL match: MI vs CSK at Wankhede Stadium.
MI scored 185/6 in 20 overs. CSK need 44 runs off 22 balls, currently 142/4.
MS Dhoni is batting with 48 runs off 28 balls. Jasprit Bumrah is bowling.

Generate 3 fan-friendly insights in this EXACT JSON format:
[
  {
    "type": "momentum",
    "title": "<emoji> <short title>",
    "content": "<2-3 sentences, exciting and analytical>",
    "confidence": <number 60-95>,
    "relevantPlayer": "<player name if applicable>"
  }
]

Types available: momentum, player_analysis, match_narrative
Keep it exciting, use cricket terminology, max 60 words per insight.
Return ONLY the JSON array, no markdown.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    let parsedInsights;
    try {
      parsedInsights = JSON.parse(text);
    } catch {
      parsedInsights = JSON.parse(text.replace(/```json\n?/, '').replace(/\n?```/, ''));
    }

    const insights = parsedInsights.map((insight: Record<string, unknown>, index: number) => ({
      id: `gemini-${Date.now()}-${index}`,
      matchId,
      ...insight,
      generatedAt: new Date().toISOString(),
    }));

    return NextResponse.json({ insights });
  } catch (error) {
    console.error('Gemini API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate insights', insights: [] },
      { status: 500 }
    );
  }
}
