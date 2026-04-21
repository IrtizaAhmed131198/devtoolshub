import { motion } from "motion/react";
import { ArrowRight, Sparkles, Shield, Zap, CheckCircle2, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { tools } from "@/data/tools";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import bannerImg from '@/assets/banner.png';

export default function Home() {
  useEffect(() => {
    document.title = "DevToolsHub | Top AI Tools & Resources for Developers 2026";
  }, []);
  const featuredTools = tools.filter(t => t.isFeatured);
  const aiTools = tools.filter(t => t.category === 'AI');
  const hostingTools = tools.filter(t => t.category === 'Hosting');

  return (
    <div className="flex flex-col bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 leading-[1.1]">
                Top AI Tools for Developers in 2026 <span className="text-primary">(Free & Paid)</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
                Discover the exact AI tools, hosting platforms, and productivity apps developers use to build faster, automate work, and grow in 2026. Stop wasting time on trial-and-error tools.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="font-bold uppercase tracking-tight px-8" asChild>
                  <a href="#tools">Explore Tools</a>
                </Button>
                <Button size="lg" variant="outline" className="font-bold uppercase tracking-tight px-8 border-primary text-primary hover:bg-primary/10" asChild>
                  <Link to="/free-tools">Free Utilities</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative aspect-video lg:aspect-square overflow-hidden rounded-2xl border border-border shadow-2xl"
            >
              <img 
                src={bannerImg} 
                alt="AI Developer Hub Banner" 
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-background/80 backdrop-blur-md border border-border rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Terminal className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Live Status</div>
                    <div className="text-xs font-bold">Scaling 50+ Modern Toolchains</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 mt-10 text-center max-w-3xl">
        <p className="text-sm text-muted-foreground">
          Explore the best AI tools, hosting platforms, and developer utilities used by modern engineers in 2026.
          Updated weekly with new tools, reviews, and affiliate deals.
        </p>
      </section>

      {/* Main Content Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
          {/* Left Column: AI Tools */}
          <div className="space-y-16">
            <section id="tools">
              <div className="section-title-polish flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Top AI Tools Developers Are Using in 2026</h2>
                <Link to="/blog" className="text-xs font-bold text-primary uppercase tracking-wider hover:underline">View All Articles →</Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aiTools.map((tool, index) => (
                  <motion.div
                    key={tool.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`tool-card-polish group ${
                      tool.isFeatured ? "border-primary/30 shadow-md" : ""
                    }`}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center font-bold text-primary text-xl group-hover:border-primary/50 transition-colors">
                        {tool.name[0]}
                      </div>

                      <Badge className="text-[10px] font-bold uppercase tracking-tighter bg-primary/10 text-primary border border-primary/30">
                        {tool.isFeatured ? '🔥 Most Popular' : 'Recommended'}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {tool.name}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
                      {tool.description}
                    </p>

                    {/* ⭐ BEST FOR (FIXED POSITION) */}
                    <p className="text-[11px] font-medium text-primary mb-3">
                      ⭐ Best for:{" "}
                      {tool.category === "AI"
                        ? "AI automation & coding support"
                        : tool.category === "Hosting"
                        ? "Fast website deployment"
                        : "Developer productivity"}
                    </p>

                    <p className="text-[10px] text-muted-foreground mb-3">
                      Trusted by thousands of developers worldwide
                    </p>

                    <Button className="w-full font-bold uppercase tracking-tighter" asChild>
                      <a href={tool.affiliateUrl} target="_blank" rel="noopener noreferrer">
                        {tool.category === "Hosting"
                          ? "Get Hosting Deal →"
                          : tool.category === "AI"
                          ? "Try AI Tool →"
                          : "Boost Productivity →"}
                      </a>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Productivity Tools Section */}
            <section>
              <div className="section-title-polish">
                <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Best Productivity Tools for Developers</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tools.filter(t => t.category === 'Productivity').map((tool, index) => (
                  <div key={tool.id} className="tool-card-polish flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold mb-2">{tool.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{tool.description}</p>
                    </div>
                    <p className="text-[10px] text-muted-foreground mb-3">
                      Used by developers to speed up workflow and build faster projects
                    </p>
                    <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary/10 font-bold uppercase tracking-tighter" asChild>
                      <a href={tool.affiliateUrl} target="_blank" rel="noopener noreferrer">Learn More</a>
                    </Button>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-20 max-w-3xl">
              <h2 className="text-xl font-bold mb-4">
                Why Developers Use These Tools in 2026
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Modern developers use AI tools, hosting platforms, and productivity apps to save time,
                automate repetitive work, and launch projects faster. This curated list helps you
                choose the right tools without wasting time testing everything yourself.
              </p>
            </section>

            <section className="mt-16">
              <h2 className="text-xl font-bold mb-6">
                Compare Top Developer AI Tools (2026)
              </h2>

              <div className="overflow-x-auto border border-border rounded-xl">
                <table className="w-full text-sm">
                  <thead className="bg-muted/30">
                    <tr>
                      <th className="text-left p-3">Tool</th>
                      <th className="text-left p-3">Best For</th>
                      <th className="text-left p-3">Price</th>
                      <th className="text-left p-3">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {aiTools.slice(0, 3).map((tool) => (
                      <tr key={tool.id} className="border-t border-border">
                        <td className="p-3 font-semibold">{tool.name}</td>
                        <td className="p-3 text-muted-foreground">
                          {tool.category === 'AI'
                            ? 'AI coding & automation'
                            : 'Developer productivity'}
                        </td>
                        <td className="p-3">{tool.price}</td>
                        <td className="p-3">
                          <a
                            href={tool.affiliateUrl}
                            className="text-primary font-bold hover:underline"
                            target="_blank"
                          >
                            Try Now →
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Column: Sidebar */}
          <aside className="space-y-12">
            {/* Hosting Card */}
            <section className="hosting-card-polish">
              <div className="absolute top-4 right-[-30px] bg-yellow-500 text-black text-[10px] font-black px-10 py-1 rotate-45 uppercase tracking-tighter">90% OFF</div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Recommended Hosting</h3>
              <div className="text-2xl font-bold mb-1">Hostinger Business</div>
              <div className="text-3xl font-black text-primary mb-6">$2.99<span className="text-sm font-normal text-muted-foreground"> /mo</span></div>
              <ul className="space-y-3 mb-8">
                {['Free Domain & SSL', 'Optimized for WordPress', 'Global Data Centers', '24/7 Priority Support'].map(item => (
                  <li key={item} className="flex items-center text-xs text-muted-foreground font-medium">
                    <CheckCircle2 className="w-3 h-3 mr-2 text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-foreground text-background hover:bg-foreground/90 font-black uppercase tracking-tighter py-6" asChild>
                <a href="https://www.hostinger.com/" target="_blank" rel="noopener noreferrer">Claim Offer Now</a>
              </Button>
            </section>

            {/* Internal Utilities */}
            <section className="bg-card border border-border rounded-xl p-6">
              <div className="section-title-polish mb-6 border-l-muted-foreground">
                <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Internal Utilities</h2>
              </div>
              <div className="space-y-1">
                {[
                  { name: "JSON Formatter", href: "/free-tools/json-formatter" },
                  { name: "Password Generator", href: "/free-tools/password-generator" },
                  { name: "Regex Tester", href: "/free-tools/regex-tester" },
                  { name: "CSS Shadow Gen", href: "/free-tools/shadow-generator" },
                ].map((tool) => (
                  <Link 
                    key={tool.name} 
                    to={tool.href}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0 text-sm font-mono text-foreground hover:text-primary transition-colors group"
                  >
                    <span>{tool.name}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Newsletter Sidebar */}
            <section className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <h3 className="font-bold mb-2">Weekly Updates</h3>
              <p className="text-xs text-muted-foreground mb-4">Get the latest tool reviews delivered to your inbox.</p>
              <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="email@example.com" 
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <Button className="w-full text-xs font-bold uppercase tracking-tighter">Join 10k+ Devs</Button>
              </form>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
