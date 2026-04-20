import { useLocation, Link } from "wouter";
import { Menu, X, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Array<{type: string; title: string; category: string; href: string}>>([]); 
  const searchRef = useRef(null);

  // Determine header background based on current page
  const getHeaderBackground = () => {
    if (location === "/") {
      return "bg-[#2c3e50]";
    } else if (location === "/about" || location.startsWith("/about")) {
      return "bg-[#3a4a5c]";
    } else if (location === "/legal-vault" || location.startsWith("/legal-vault")) {
      return "bg-[#3a4a5c]";
    } else if (location === "/training-academy" || location.startsWith("/training-academy")) {
      return "bg-[#3a4a5c]";
    } else if (location === "/blog" || location.startsWith("/blog")) {
      return "bg-[#3a4a5c]";
    } else if (location === "/contact" || location.startsWith("/contact")) {
      return "bg-[#3a4a5c]";
    }
    return "bg-[#3a4a5c]";
  };

  // Search data - documentation and modules
  const searchableContent: Array<{type: string; title: string; category: string; href: string}> = [
    // Legal Vault Documentation
    { type: "documentation", title: "Director Appointment Resolution", category: "Business & Director Compliance", href: "/legal-vault" },
    { type: "documentation", title: "Board Resolution", category: "Business & Director Compliance", href: "/legal-vault" },
    { type: "documentation", title: "Share Certificate", category: "Business & Director Compliance", href: "/legal-vault" },
    { type: "documentation", title: "Share Register", category: "Business & Director Compliance", href: "/legal-vault" },
    { type: "documentation", title: "Residential Lease Agreement", category: "Rental & Property Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Entry Inspection Form", category: "Rental & Property Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Exit Inspection Form", category: "Rental & Property Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Notice to Vacate", category: "Rental & Property Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Employment Contract", category: "Workplace & Employment Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Disciplinary Procedure", category: "Workplace & Employment Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Grievance Procedure", category: "Workplace & Employment Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Service Agreement", category: "Individual Contract Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Loan Agreement", category: "Individual Contract Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Non-Disclosure Agreement", category: "Individual Contract Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Construction Agreement", category: "Construction & Contractor Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Subcontractor Agreement", category: "Construction & Contractor Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Variation Order Template", category: "Construction & Contractor Documentation", href: "/legal-vault" },
    { type: "documentation", title: "Practical Completion Certificate", category: "Construction & Contractor Documentation", href: "/legal-vault" },
    
    // Training Academy Modules
    { type: "module", title: "Governance and Director Duties", category: "Training Academy", href: "/training-academy" },
    { type: "module", title: "Lease Documentation and Enforcement", category: "Training Academy", href: "/training-academy" },
    { type: "module", title: "Workplace Procedure and Documentation", category: "Training Academy", href: "/training-academy" },
    { type: "module", title: "Contract Structure and Enforceability", category: "Training Academy", href: "/training-academy" },
    { type: "module", title: "Construction Law & Contracts", category: "Training Academy", href: "/training-academy" },
  ];

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setSearchResults([]);
      return;
    }

    const results = searchableContent.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results.slice(0, 8));
  };

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !(searchRef.current as any).contains(event.target)) {
        setSearchOpen(false);
      }
    };

    if (searchOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [searchOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Legal Vault", href: "/legal-vault" },
    { label: "Training Academy", href: "/training-academy" },
    { label: "Legal Commentary", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className={`${getHeaderBackground()} text-white sticky top-0 z-50 transition-colors duration-300`}>
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl flex-shrink-0">
          <span className="text-[#20c997]">◆</span>
          <span>LegalBind</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-white font-medium hover:text-[#20c997] transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex items-center gap-4" ref={searchRef}>
          <div className="relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                className="w-48 px-4 py-2 rounded bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:bg-opacity-30 transition-colors"
              />
              <Search size={16} className="absolute right-3 top-2.5 text-gray-300" />
            </div>

            {/* Search Results Dropdown */}
            {searchOpen && searchResults.length > 0 && (
              <div className="absolute top-full mt-2 w-64 bg-white text-[#2c3e50] rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                {searchResults.map((result, idx) => (
                  <Link
                    key={idx}
                    href={result.href}
                    className="block px-4 py-3 hover:bg-gray-100 hover:text-[#20c997] transition-colors border-b border-gray-200 last:border-b-0"
                  >
                    <div className="font-medium text-sm">{result.title}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {result.type === "documentation" ? "📄 Documentation" : "📚 Module"} • {result.category}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-white hover:text-[#20c997] transition-colors"
          >
            <Search size={20} />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:text-[#20c997] transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      {searchOpen && (
        <div className="md:hidden border-t border-gray-700 p-4" ref={searchRef}>
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full px-4 py-2 rounded bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:bg-opacity-30 transition-colors"
            />
            <Search size={16} className="absolute right-3 top-2.5 text-gray-300" />
          </div>

          {/* Mobile Search Results */}
          {searchResults.length > 0 && (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {searchResults.map((result, idx) => (
                <Link
                  key={idx}
                  href={result.href}
                  className="block px-3 py-2 bg-white bg-opacity-10 hover:bg-opacity-20 rounded transition-colors"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                >
                  <div className="font-medium text-sm">{result.title}</div>
                  <div className="text-xs text-gray-300 mt-1">
                    {result.type === "documentation" ? "📄 Documentation" : "📚 Module"} • {result.category}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-[#2c3e50] border-t border-gray-700 z-40">
          <div className="container py-4 space-y-3">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="block text-white font-medium hover:text-[#20c997] transition-colors py-2">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
