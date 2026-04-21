import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Copy, Check } from "lucide-react";

export default function ShadowGenerator() {
  const [hOffset, setHOffset] = useState(0);
  const [vOffset, setVOffset] = useState(10);
  const [blur, setBlur] = useState(20);
  const [spread, setSpread] = useState(-5);
  const [color, setColor] = useState("#000000");
  const [opacity, setOpacity] = useState(0.1);
  const [copied, setCopied] = useState(false);

  const hexToRgba = (hex: string, op: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${op})`;
  };

  const shadowString = `${hOffset}px ${vOffset}px ${blur}px ${spread}px ${hexToRgba(color, opacity)}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`box-shadow: ${shadowString};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="section-title-polish mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">CSS Box Shadow Generator</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="tool-card-polish">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8">Controls</h3>
            <div className="space-y-6">
              {[
                { label: "Horizontal Offset", value: hOffset, set: setHOffset, min: -50, max: 50 },
                { label: "Vertical Offset", value: vOffset, set: setVOffset, min: -50, max: 50 },
                { label: "Blur Radius", value: blur, set: setBlur, min: 0, max: 100 },
                { label: "Spread Radius", value: spread, set: setSpread, min: -50, max: 50 },
              ].map((control) => (
                <div key={control.label}>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] font-bold uppercase tracking-tight text-foreground">{control.label}</label>
                    <span className="text-[10px] font-mono text-primary">{control.value}px</span>
                  </div>
                  <input 
                    type="range" 
                    min={control.min} 
                    max={control.max} 
                    value={control.value} 
                    onChange={(e) => control.set(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
              ))}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-2">Color</label>
                  <input 
                    type="color" 
                    value={color} 
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full h-10 rounded-lg cursor-pointer border border-border bg-background"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-2">Opacity</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    min="0" 
                    max="1" 
                    value={opacity} 
                    onChange={(e) => setOpacity(parseFloat(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary font-mono text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="tool-card-polish flex-grow flex flex-col items-center justify-center p-12 bg-black/20">
              <div 
                className="w-40 h-40 bg-primary rounded-2xl"
                style={{ boxShadow: shadowString }}
              />
              <p className="mt-12 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Preview Box</p>
            </div>

            <div className="tool-card-polish">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">CSS Code</h3>
                <Button variant="ghost" size="sm" onClick={copyToClipboard} className="text-[10px] uppercase font-bold hover:text-primary">
                  {copied ? <Check className="w-3 h-3 mr-2" /> : <Copy className="w-3 h-3 mr-2" />}
                  Copy
                </Button>
              </div>
              <code className="block p-4 bg-black/50 border border-border text-primary rounded-lg font-mono text-xs break-all">
                box-shadow: {shadowString};
              </code>
            </div>
          </div>
        </div>

        <section className="hosting-card-polish">
          <h2 className="text-2xl font-bold mb-4">Build beautiful UIs with Hostinger</h2>
          <p className="text-muted-foreground mb-8 max-w-xl">
            Host your frontend projects on the fastest infrastructure. Optimized for performance and SEO.
          </p>
          <Button size="lg" className="font-bold uppercase tracking-tighter px-8 py-6 h-auto" asChild>
            <a href="https://www.hostinger.com/" target="_blank" rel="noopener noreferrer">Get Started Now</a>
          </Button>
        </section>
      </div>
    </div>
  );
}
