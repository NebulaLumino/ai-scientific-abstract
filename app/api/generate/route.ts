import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) { _clientPromise = (async () => { const { default: OpenAI } = await import('openai'); return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' }); })(); }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { paper_draft, target_journal, key_findings } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: `You are an expert scientific writer and journal editor. Write a polished, publication-ready abstract for the following research paper, tailored to ${target_journal || 'a general scientific journal'}.

Paper Draft: ${paper_draft}
Target Journal: ${target_journal}
Key Findings: ${key_findings}

Provide:
1. A 200-300 word abstract following IMRaD structure (Background, Methods, Results, Conclusions)
2. Opening sentence establishing the knowledge gap this research fills
3. Clear description of methods used (without going into excessive technical detail)
4. 2-3 specific quantitative results where possible
5. Conclusions and broader implications
6. Journal-specific word count and style compliance
7. A suggested title for the paper

The abstract should be compelling, precise, and accessible to specialists in the field while also engaging for general scientific readers.` }] });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) { return NextResponse.json({ error: err.message }, { status: 500 }); }
}