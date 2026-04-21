import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Trash2, Check, FileJson } from "lucide-react";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const formatJson = (minify = false) => {
    try {
      const parsed = JSON.parse(input);
      const formatted = minify 
        ? JSON.stringify(parsed) 
        : JSON.stringify(parsed, null, 2);
      setOutput(formatted);
      setError("");
    } catch (e) {
      setError("Invalid JSON format. Please check your input.");
      setOutput("");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="section-title-polish mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <FileJson className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">JSON Formatter & Validator</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="tool-card-polish">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Input JSON</h3>
              <Button variant="ghost" size="sm" onClick={() => setInput("")} className="text-[10px] uppercase font-bold hover:text-red-500"><Trash2 className="w-3 h-3 mr-2" /> Clear</Button>
            </div>
            <textarea
              className="w-full h-[400px] p-4 rounded-lg border border-border font-mono text-xs focus:outline-none focus:ring-1 focus:ring-primary bg-background text-foreground resize-none"
              placeholder='Paste your JSON here... e.g. {"name": "DevToolsHub", "year": 2026}'
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <div className="flex gap-4 mt-6">
              <Button className="flex-grow font-bold uppercase tracking-tighter" onClick={() => formatJson()}>Format (Prettify)</Button>
              <Button variant="outline" className="flex-grow font-bold uppercase tracking-tighter border-primary/30 text-primary hover:bg-primary/10" onClick={() => formatJson(true)}>Minify</Button>
            </div>
            {error && <p className="text-red-500 text-[10px] font-bold uppercase tracking-tighter mt-4">{error}</p>}
          </div>

          <div className="tool-card-polish">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Output</h3>
              <Button variant="ghost" size="sm" onClick={copyToClipboard} disabled={!output} className="text-[10px] uppercase font-bold hover:text-primary">
                {copied ? <><Check className="w-3 h-3 mr-2" /> Copied</> : <><Copy className="w-3 h-3 mr-2" /> Copy</>}
              </Button>
            </div>
            <pre className="w-full h-[400px] p-4 rounded-lg border border-border font-mono text-xs bg-black/50 text-primary overflow-auto">
              {output || "Formatted JSON will appear here..."}
            </pre>
          </div>
        </div>

        <section className="hosting-card-polish">
          <h2 className="text-2xl font-bold mb-4">Deploy your project easily with Hostinger</h2>
          <p className="text-muted-foreground mb-8 max-w-xl">
            Get your website online in minutes with the fastest hosting for developers. Free domain and SSL included.
          </p>
          <Button size="lg" className="font-bold uppercase tracking-tighter px-8 py-6 h-auto" asChild>
            <a href="https://www.hostinger.com/" target="_blank" rel="noopener noreferrer">Get Started Now</a>
          </Button>
        </section>
      </div>
    </div>
  );
}
