import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link, useParams } from "wouter";
import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark } from "lucide-react";
import { getBlogArticleBySlug, blogArticles } from "@/data/blogArticles";
import { Streamdown } from "streamdown";

export default function BlogArticle() {
  const params = useParams();
  const slug = params?.slug as string;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-[#2c3e50] mb-4">Article Not Found</h1>
            <p className="text-gray-600 mb-8">The article you're looking for doesn't exist.</p>
            <Link href="/blog">
              <button className="bg-[#20c997] hover:bg-[#1aa179] text-white font-bold py-3 px-8 rounded transition-colors">
                Back to Blog
              </button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Get related articles (same category, different article)
  const relatedArticles = blogArticles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Article Header */}
        <section className="py-12 md:py-16 bg-white border-b border-gray-200">
          <div className="container max-w-3xl">
            <Link href="/blog">
              <div className="inline-flex items-center text-[#20c997] hover:text-[#1aa179] mb-6 transition-colors cursor-pointer">
                <ArrowLeft size={18} className="mr-2" />
                Back to Blog
              </div>
            </Link>

            <span className="inline-block px-3 py-1 bg-[#e8f4f8] text-[#20c997] text-sm font-semibold rounded mb-4">
              {article.category}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#2c3e50] mb-6">{article.title}</h1>

            <div className="flex flex-col md:flex-row md:items-center gap-4 text-gray-600 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{article.author}</span>
              </div>
              <div className="hidden md:block text-gray-300">•</div>
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{article.date}</span>
              </div>
              <div className="hidden md:block text-gray-300">•</div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{article.readingTime} minute read</span>
              </div>
            </div>

            {/* Share and Save Buttons */}
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-gray-700 font-semibold">
                <Share2 size={18} />
                Share
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-gray-700 font-semibold">
                <Bookmark size={18} />
                Save
              </button>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16 md:py-24">
          <div className="container max-w-3xl">
            <div className="prose prose-lg max-w-none">
              <Streamdown>{article.content}</Streamdown>
            </div>

            {/* Keywords */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-600 mb-3 uppercase">Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {article.keywords.map((keyword, index) => (
                  <Link key={index} href={`/blog?search=${encodeURIComponent(keyword)}`}>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200 transition-colors cursor-pointer">
                      {keyword}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="py-16 md:py-24 bg-gray-50">
            <div className="container">
              <h2 className="text-3xl font-bold text-[#2c3e50] mb-12">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedArticles.map((relatedArticle) => (
                  <Link key={relatedArticle.id} href={`/blog/${relatedArticle.slug}`}>
                    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                      <div className="p-6 flex-1 flex flex-col">
                        <span className="inline-block px-3 py-1 bg-[#e8f4f8] text-[#20c997] text-xs font-semibold rounded mb-3 w-fit">
                          {relatedArticle.category}
                        </span>
                        <h3 className="text-lg font-bold text-[#2c3e50] mb-3 flex-1">{relatedArticle.title}</h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{relatedArticle.excerpt}</p>
                        
                        <div className="flex items-center gap-3 text-xs text-gray-500 pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            {relatedArticle.readingTime} min
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Newsletter CTA */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#20c997] to-[#1aa179] text-white">
          <div className="container max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">Get Legal Insights Delivered</h2>
            <p className="text-lg mb-8 opacity-90">
              Subscribe to receive our latest articles, compliance updates, and legal commentary directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded text-[#2c3e50] focus:outline-none focus:ring-2 focus:ring-white"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-white text-[#20c997] font-bold rounded hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
