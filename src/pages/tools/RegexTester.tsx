import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, AlertCircle, CheckCircle2 } from "lucide-react";

export default function RegexTester() {
  const [regex, setRegex] = useState("");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("");
  const [matches, setMatches] = useState<RegExpMatchArray[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!regex) {
      setMatches([]);
      setError("");
      return;
    }

    try {
      const re = new RegExp(regex, flags);
      const allMatches = Array.from(testString.matchAll(re));
      setMatches(allMatches);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid Regular Expression");
      setMatches([]);
    }
  }, [regex, flags, testString]);

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="section-title-polish mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Regex Tester & Debugger</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 mb-12">
          <div className="tool-card-polish">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_120px] gap-4 mb-6">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Regular Expression</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono">/</span>
                  <input 
                    type="text" 
                    className="w-full bg-background border border-border rounded-lg pl-6 pr-6 py-3 font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="[a-z]+"
                    value={regex}
                    onChange={(e) => setRegex(e.target.value)}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono">/</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Flags</label>
                <input 
                  type="text" 
                  className="w-full bg-background border border-border rounded-lg px-3 py-3 font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="gim"
                  value={flags}
                  onChange={(e) => setFlags(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Test String</label>
              <textarea 
                className="w-full h-40 bg-background border border-border rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                placeholder="Enter text to test against the regex..."
                value={testString}
                onChange={(e) => setTestString(e.target.value)}
              />
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-xs font-bold uppercase tracking-tighter mb-6">
                {error}
              </div>
            )}

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 block">Matches ({matches.length})</label>
              <div className="space-y-2">
                {matches.length > 0 ? (
                  matches.map((match, i) => (
                    <div key={i} className="p-3 bg-black/30 border border-border rounded-lg font-mono text-xs text-primary">
                      <span className="text-muted-foreground mr-2">Match {i + 1}:</span> {match[0]}
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-muted-foreground italic">No matches found.</div>
                )}
              </div>
            </div>
          </div>
        </div>

        <section className="hosting-card-polish">
          <h2 className="text-2xl font-bold mb-4">Deploy your apps with Hostinger</h2>
          <p className="text-muted-foreground mb-8">
            The perfect hosting for your developer tools and projects. Fast, secure, and reliable.
          </p>
          <Button className="font-bold uppercase tracking-tighter px-8 py-6 h-auto" asChild>
            <a href="https://www.hostinger.com/" target="_blank" rel="noopener noreferrer">Get Started Now</a>
          </Button>
        </section>
      </div>
    </div>
  );
}
