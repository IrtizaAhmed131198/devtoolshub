import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Terminal, Shield, Zap, Sparkles, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect } from "react";

const freeTools = [
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Prettify, minify, and validate your JSON data instantly.',
    icon: Terminal,
    href: '/free-tools/json-formatter',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Create secure, random passwords with custom requirements.',
    icon: Shield,
    href: '/free-tools/password-generator',
    color: 'bg-green-50 text-green-600'
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    description: 'Test and debug your regular expressions in real-time.',
    icon: Zap,
    href: '/free-tools/regex-tester',
    color: 'bg-amber-50 text-amber-600'
  },
  {
    id: 'shadow-generator',
    name: 'CSS Shadow Generator',
    description: 'Visually design and generate CSS box-shadow code.',
    icon: Sparkles,
    href: '/free-tools/shadow-generator',
    color: 'bg-purple-50 text-purple-600'
  }
];

export default function FreeTools() {
  useEffect(() => {
    document.title = "Free Developer Tools | DevToolsHub";
  }, []);
  return (
    <div className="py-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <div className="section-title-polish mb-6">
            <h1 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Free Developer Utilities</h1>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">High-Performance Tools for Modern Devs</h2>
          <p className="text-muted-foreground text-xl leading-relaxed max-w-2xl">
            Essential browser-based utilities to speed up your development workflow. No installation or signup required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {freeTools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="tool-card-polish group"
            >
              <Link to={tool.href} className="block h-full">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors">
                    <tool.icon className="w-8 h-8 text-primary" />
                  </div>
                  <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-tighter border-primary/30 text-primary">Free Utility</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{tool.name}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">{tool.description}</p>
                <div className="flex items-center text-xs font-bold uppercase tracking-widest text-primary group-hover:translate-x-2 transition-transform">
                  Launch Tool <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <section className="mt-24 hosting-card-polish max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Need to deploy your project?</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Host your apps, websites, and APIs with Hostinger. Get the best performance for your developer projects.
              </p>
              <Button size="lg" className="font-bold uppercase tracking-tighter px-8 py-6 h-auto" asChild>
                <a href="https://www.hostinger.com/" target="_blank" rel="noopener noreferrer">Get Started with Hostinger</a>
              </Button>
            </div>
            <div className="hidden md:block opacity-20">
              <Terminal className="w-full h-48 text-primary" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
