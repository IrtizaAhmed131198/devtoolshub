import { Helmet } from "react-helmet-async";
import { blogPosts } from "@/data/blog";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function Blog() {
  useEffect(() => {
    document.title = "Developer Blog | AI Tools, Hosting & Productivity 2026";
  }, []);

  return (
    <div className="py-20 bg-background min-h-screen">

      {/* SEO META */}
      <Helmet>
        <title>Developer Blog | AI Tools, Hosting & Productivity Guides 2026</title>
        <meta
          name="description"
          content="Explore AI tools, hosting guides, and productivity tips for developers in 2026. Learn how to build faster and smarter."
        />
        <meta name="keywords" content="AI tools, developer blog, hosting Pakistan, coding tools 2026, web development tips" />

        {/* Open Graph */}
        <meta property="og:title" content="Developer Blog | DevToolsHub" />
        <meta property="og:description" content="Best AI tools, hosting guides, and developer productivity tips." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://picsum.photos/seed/blogseo/1200/630" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Developer Blog | DevToolsHub" />
        <meta name="twitter:description" content="AI tools, hosting & productivity guides for developers." />
      </Helmet>

      <div className="container mx-auto px-4">

        {/* HERO */}
        <section className="max-w-3xl mb-14">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Developer Blog (AI Tools, Hosting & Productivity)
          </h1>

          <p className="text-muted-foreground text-sm leading-relaxed">
            Learn modern development tools, AI workflows, and hosting strategies used by developers in 2026.
          </p>
        </section>

        {/* BLOG GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="tool-card-polish group overflow-hidden"
            >
              <Link to={`/blog/${post.id}`} className="block h-full">

                <div className="aspect-video overflow-hidden border-b border-border">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>

                <div className="p-6">

                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="text-[10px] bg-primary/10 text-primary border border-primary/20">
                      {post.category}
                    </Badge>

                    {post.category === "AI" && (
                      <span className="text-[10px] font-bold text-green-500">
                        🔥 Trending
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition">
                    {post.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-5 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center text-xs font-bold uppercase tracking-widest text-primary">
                    Read Article <ArrowRight className="ml-2 w-4 h-4" />
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}