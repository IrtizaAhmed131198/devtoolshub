import { Helmet } from "react-helmet-async";
import { useParams, Link, useNavigate } from "react-router-dom";
import { blogPosts } from "@/data/blog";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, Bookmark } from "lucide-react";
import { useEffect } from "react";
import { SITE_URL } from "@/config/site";

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Post not found</h1>
        <Button onClick={() => navigate("/blog")}>Back to Blog</Button>
      </div>
    );
  }

  // 🌍 Dynamic URL (VERY IMPORTANT for SEO)
  const pageUrl = `${SITE_URL}/blog/${post.id}`;

  // 🧠 Structured Data (Google Rich Results)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.imageUrl,
    url: pageUrl,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "DevToolsHub",
    },
    datePublished: post.date,
  };

  useEffect(() => {
    if (post?.title) {
      document.title = `${post.title} | DevToolsHub`;
    }
  }, [post]);

  return (
    <article className="py-20 bg-background min-h-screen">

      {/* SEO START */}
      <Helmet>
        <title>{post.title} | DevToolsHub</title>
        <meta name="description" content={post.excerpt} />

        {/* Open Graph */}
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.imageUrl} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={post.imageUrl} />

        {/* Canonical URL */}
        <link rel="canonical" href={pageUrl} />
      </Helmet>

      {/* JSON-LD Structured Data (SEO BOOST) */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      {/* SEO END */}

      <div className="container mx-auto px-4 max-w-4xl">

        {/* BACK BUTTON */}
        <Button
          variant="ghost"
          className="mb-8 group text-muted-foreground hover:text-primary"
          onClick={() => navigate("/blog")}
        >
          <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Articles
        </Button>

        {/* HEADER */}
        <header className="mb-12">

          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {post.category}
          </span>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-between border-y border-border py-6">

            <div>
              <p className="text-sm font-bold uppercase">{post.author}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                {post.date} • 8 min read
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Bookmark className="w-4 h-4" />
              </Button>
            </div>

          </div>
        </header>

        {/* IMAGE */}
        <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-border">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* CONTENT */}
        <div
          className="prose prose-invert max-w-none text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* CTA */}
        <section className="mt-16 bg-primary/5 border border-primary/20 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-3">
            Ready to build your next project?
          </h3>

          <p className="text-muted-foreground mb-6">
            Deploy faster with modern hosting tools and AI-powered workflows.
          </p>

          <Button asChild className="font-bold">
            <a href="https://www.hostinger.com/" target="_blank">
              Get Started with Hostinger
            </a>
          </Button>
        </section>

        {/* RELATED */}
        <div className="mt-20">
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">
            Related Articles
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts
              .filter((p) => p.id !== post.id)
              .slice(0, 2)
              .map((related) => (
                <Link
                  key={related.id}
                  to={`/blog/${related.id}`}
                  className="tool-card-polish overflow-hidden block"
                >
                  <img
                    src={related.imageUrl}
                    className="w-full aspect-video object-cover"
                    alt={related.title}
                  />
                  <div className="p-4">
                    <h4 className="font-bold hover:text-primary transition">
                      {related.title}
                    </h4>
                  </div>
                </Link>
              ))}
          </div>
        </div>

      </div>
    </article>
  );
}