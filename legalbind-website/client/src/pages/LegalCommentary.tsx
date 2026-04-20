import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function LegalCommentary() {
  const articles = [
    {
      title: "Recent Changes to the Companies Act",
      author: "Legal Team",
      date: "March 2026",
      category: "Corporate Law",
      excerpt: "An analysis of the recent amendments to the Companies Act and their implications for director conduct and governance obligations.",
      readTime: "8 min read"
    },
    {
      title: "Employment Law Updates 2026",
      author: "Legal Team",
      date: "February 2026",
      category: "Employment Law",
      excerpt: "Key updates and changes to employment law in South Africa that may affect your employment contracts and workplace procedures.",
      readTime: "6 min read"
    },
    {
      title: "Rental Housing Act Amendments",
      author: "Legal Team",
      date: "January 2026",
      category: "Property Law",
      excerpt: "Understanding the latest amendments to the Rental Housing Act and how they impact landlord and tenant relationships.",
      readTime: "7 min read"
    },
    {
      title: "Contract Law: Common Pitfalls",
      author: "Legal Team",
      date: "December 2025",
      category: "Contract Law",
      excerpt: "Exploring common mistakes in contract drafting and how to avoid them when implementing your legal templates.",
      readTime: "10 min read"
    },
    {
      title: "Data Protection and POPIA Compliance",
      author: "Legal Team",
      date: "November 2025",
      category: "Data Protection",
      excerpt: "A comprehensive guide to POPIA compliance and how to ensure your business meets data protection obligations.",
      readTime: "9 min read"
    },
    {
      title: "Consumer Protection Act: Key Requirements",
      author: "Legal Team",
      date: "October 2025",
      category: "Consumer Law",
      excerpt: "Understanding the Consumer Protection Act and its implications for businesses selling goods or services.",
      readTime: "8 min read"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-white py-20 md:py-32 relative overflow-hidden" style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663441178967/Dekrb4eYLiaruMmLBoCvPF/legalbind-legal-commentary-bg-5egprrta76c3TJ7H9jWxZN.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}>
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="container relative z-10">
            <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
              Insights
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Legal Commentary
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl">
              Stay informed with insights and analysis on South African legal developments, changes, and best practices.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Latest Articles
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
                Legal Insights & Updates
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <article key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block bg-[#e8f4f8] text-[#20c997] text-xs font-semibold px-3 py-1 rounded">
                        {article.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#2c3e50] mb-3 leading-tight">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-200">
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{article.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{article.readTime}</span>
                      <button className="text-[#20c997] font-semibold hover:text-[#1aa179] transition-colors flex items-center gap-1">
                        Read <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-[#f8f9fa] py-16 md:py-24">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-[#2c3e50] mb-4">
                Stay Updated
              </h2>
              <p className="text-gray-600 mb-8">
                Subscribe to our newsletter to receive the latest legal insights, updates, and commentary delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#20c997]"
                />
                <button className="bg-[#20c997] hover:bg-[#1aa179] text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
