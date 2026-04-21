import { Link } from "react-router-dom";
import { Terminal, Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-1.5 rounded-lg">
              <Terminal className="w-5 h-5 text-primary" />
            </div>
            <span className="text-lg font-bold uppercase tracking-tight">DevToolsHub</span>
          </div>
          
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link to="/free-tools" className="hover:text-primary transition-colors">Free Tools</Link>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-muted-foreground uppercase tracking-wider">
            © 2026 DevToolsHub. Crafted for the Modern Developer.
          </p>
          <div className="opacity-60 italic text-[11px] text-muted-foreground">
            Disclaimer: This site contains affiliate links. We may earn a commission at no extra cost to you.
          </div>
        </div>
      </div>
    </footer>
  );
}
