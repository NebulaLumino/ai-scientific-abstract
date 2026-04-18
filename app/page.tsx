'use client';
import { useState } from "react";
export default function Home() {
  const [paper_draft, setPaperDraft] = useState("");
  const [target_journal, setTargetJournal] = useState("");
  const [key_findings, setKeyFindings] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(185, 60%, 55%)";
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ paper_draft, target_journal, key_findings }) });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Scientific Abstract Writer</h1>
          <p className="text-gray-400 mb-8">Craft publication-ready scientific abstracts tailored to target journals.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Paper Draft / Main Text</label>
              <textarea value={paper_draft} onChange={e => setPaperDraft(e.target.value)} rows={6} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 resize-none" placeholder="Paste your full paper draft, methodology, results summary..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Journal</label>
              <select value={target_journal} onChange={e => setTargetJournal(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-400">
                <option value="">Select journal...</option>
                <option value="Nature">Nature</option>
                <option value="Science">Science</option>
                <option value="Cell">Cell</option>
                <option value="PNAS">PNAS</option>
                <option value="NEJM">NEJM</option>
                <option value="The Lancet">The Lancet</option>
                <option value="JACS">JACS</option>
                <option value="Nature Chemistry">Nature Chemistry</option>
                <option value="PLOS ONE">PLOS ONE</option>
                <option value="bioRxiv/medRxiv">bioRxiv/medRxiv</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Key Findings to Highlight</label>
              <textarea value={key_findings} onChange={e => setKeyFindings(e.target.value)} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 resize-none" placeholder="List 2-5 key findings: e.g., 40% reduction in X, novel mechanism of Y..." />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Writing Abstract..." : "Generate Abstract"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}