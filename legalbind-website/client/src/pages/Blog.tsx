import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Search, Calendar, User, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { blogArticles, blogCategories, getFeaturedArticles } from "@/data/blogArticles";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredArticles = blogArticles.filter(article => {
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    const matchesSearch = 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredArticles = getFeaturedArticles();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="bg-cover bg-center bg-fixed relative py-16 md:py-24"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663441178967/Dekrb4eYLiaruMmLBoCvPF/legalbind-commentary-research-jNPnb7YRHF5CMin7hSvG84.webp')`,
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="container relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Legal Commentary</h1>
            <p className="text-lg text-gray-200 max-w-2xl">
              Expert insights on South African law, compliance, and business practices. Stay informed with our regularly updated legal guides and analysis.
            </p>
          </div>
        </section>

        {/* Featured Articles Section */}
        {featuredArticles.length > 0 && (
          <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
            <div className="container">
              <h2 className="text-3xl font-bold text-[#2c3e50] mb-12">Featured Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredArticles.map((article) => (
                  <Link key={article.id} href={`/blog/${article.slug}`}>
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer h-full">
                      <div className="bg-gradient-to-r from-[#20c997] to-[#1aa179] p-6 text-white">
                        <span className="inline-block px-3 py-1 bg-white bg-opacity-20 rounded text-sm font-semibold mb-3">
                          {article.category}
                        </span>
                        <h3 className="text-2xl font-bold mb-2">{article.title}</h3>
                      </div>
                      <div className="p-6">
                        <p className="text-gray-600 mb-4 leading-relaxed">{article.excerpt}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar size={16} />
                            {article.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={16} />
                            {article.readingTime} min
                          </div>
                        </div>
                        <div className="flex items-center text-[#20c997] font-semibold hover:text-[#1aa179] transition-colors">
                          Read Article
                          <ArrowRight size={16} className="ml-2" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Search and Filter Section */}
        <section className="py-12 bg-white border-b border-gray-200">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Search Bar */}
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search articles by title, topic, or keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20c997]"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <select
                  value={selectedCategory || ""}
                  onChange={(e) => setSelectedCategory(e.target.value || null)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20c997]"
                >
                  <option value="">All Categories</option>
                  {blogCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 md:py-24">
          <div className="container">
            {filteredArticles.length > 0 ? (
              <>
                <div className="mb-8">
                  <p className="text-gray-600">
                    Showing <strong>{filteredArticles.length}</strong> article{filteredArticles.length !== 1 ? 's' : ''}
                    {selectedCategory && ` in ${selectedCategory}`}
                    {searchTerm && ` matching "${searchTerm}"`}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map((article) => (
                    <Link key={article.id} href={`/blog/${article.slug}`}>
                      <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                        <div className="p-6 flex-1 flex flex-col">
                          <span className="inline-block px-3 py-1 bg-[#e8f4f8] text-[#20c997] text-xs font-semibold rounded mb-3 w-fit">
                            {article.category}
                          </span>
                          <h3 className="text-xl font-bold text-[#2c3e50] mb-3 flex-1">{article.title}</h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
                          
                          <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-1">
                              <User size={14} />
                              {article.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock size={14} />
                              {article.readingTime} min
                            </div>
                          </div>

                          <div className="flex items-center text-[#20c997] font-semibold text-sm hover:text-[#1aa179] transition-colors">
                            Read More
                            <ArrowRight size={14} className="ml-2" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg mb-4">No articles found matching your search.</p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory(null);
                  }}
                  className="text-[#20c997] font-semibold hover:text-[#1aa179] transition-colors"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Signup Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#20c997] to-[#1aa179] text-white">
          <div className="container max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg mb-8 opacity-90">
              Subscribe to our newsletter for the latest legal insights, compliance updates, and documentation releases.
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
            <p className="text-sm opacity-75 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
