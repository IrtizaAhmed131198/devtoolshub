import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Check, Shield, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    let charset = lowercase;
    if (includeUppercase) charset += uppercase;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    let generatedPassword = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      generatedPassword += charset[randomIndex];
    }
    setPassword(generatedPassword);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="section-title-polish mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Secure Password Generator</h1>
          </div>
        </div>

        <div className="tool-card-polish mb-12">
          <div className="bg-black/50 p-6 rounded-lg border border-border mb-8 flex items-center justify-between group">
            <span className="font-mono text-2xl text-primary break-all">{password || "P@ssw0rd123!"}</span>
            <Button variant="ghost" size="icon" onClick={copyToClipboard} className="text-muted-foreground hover:text-primary">
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </Button>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Password Length: {length}</label>
              </div>
              <input 
                type="range" 
                min="8" 
                max="64" 
                value={length} 
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 cursor-pointer">
                <span className="text-[10px] font-bold uppercase tracking-tight text-foreground">Uppercase</span>
                <input type="checkbox" checked={includeUppercase} onChange={() => setIncludeUppercase(!includeUppercase)} className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 cursor-pointer">
                <span className="text-[10px] font-bold uppercase tracking-tight text-foreground">Numbers</span>
                <input type="checkbox" checked={includeNumbers} onChange={() => setIncludeNumbers(!includeNumbers)} className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50 cursor-pointer">
                <span className="text-[10px] font-bold uppercase tracking-tight text-foreground">Symbols</span>
                <input type="checkbox" checked={includeSymbols} onChange={() => setIncludeSymbols(!includeSymbols)} className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
              </label>
            </div>

            <Button className="w-full py-6 font-bold uppercase tracking-tighter text-lg" onClick={generatePassword}>
              Generate Secure Password
            </Button>
          </div>
        </div>

        <section className="hosting-card-polish">
          <h2 className="text-xl font-bold mb-4">Secure your projects with Hostinger</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Get top-tier security, automatic backups, and 99.9% uptime for your developer projects.
          </p>
          <Button className="w-full font-bold uppercase tracking-tighter" asChild>
            <a href="https://www.hostinger.com/" target="_blank" rel="noopener noreferrer">Get Started Now</a>
          </Button>
        </section>
      </div>
    </div>
  );
}
