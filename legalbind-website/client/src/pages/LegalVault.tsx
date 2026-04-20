import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FileText, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { usePaystackPayment } from "react-paystack";

interface DocumentationItem {
  name: string;
  price: string;
  priceInCents: number;
}

interface Category {
  title: string;
  description: string;
  documentation: DocumentationItem[];
  bundle: string;
  bundlePrice: string;
  bundlePriceInCents: number;
}

export default function LegalVault() {
  const [cartItems, setCartItems] = useState<{[key: string]: DocumentationItem[]}>({});
  const [cartTotal, setCartTotal] = useState(0);

  const categories: Category[] = [
    {
      title: "Business & Director Compliance",
      description: "Governance documentation aligned with the Companies Act.",
      documentation: [
        { name: "Director Appointment Resolution", price: "R 149", priceInCents: 14900 },
        { name: "Board Resolution Template", price: "R 149", priceInCents: 14900 },
        { name: "Share Certificate Template", price: "R 99", priceInCents: 9900 },
        { name: "Share Register Template", price: "R 99", priceInCents: 9900 }
      ],
      bundle: "Director Compliance Bundle",
      bundlePrice: "R 599",
      bundlePriceInCents: 59900
    },
    {
      title: "Rental & Property Documentation",
      description: "Residential lease agreements and landlord compliance documentation",
      documentation: [
        { name: "Residential Lease Agreement", price: "R 199", priceInCents: 19900 },
        { name: "Entry Inspection Form", price: "R 79", priceInCents: 7900 },
        { name: "Exit Inspection Form", price: "R 79", priceInCents: 7900 },
        { name: "Notice to Vacate", price: "R 49", priceInCents: 4900 }
      ],
      bundle: "Landlord Documentation Bundle",
      bundlePrice: "R 599",
      bundlePriceInCents: 59900
    },
    {
      title: "Workplace & Employment Documentation",
      description: "Procedural documentation supporting workplace compliance with the Labour Relations Act and Basic Conditions of Employment Act.",
      documentation: [
        { name: "Employment Contract", price: "R 199", priceInCents: 19900 },
        { name: "Disciplinary Procedure", price: "R 149", priceInCents: 14900 },
        { name: "Grievance Procedure", price: "R 149", priceInCents: 14900 }
      ],
      bundle: "Workplace Procedure Bundle",
      bundlePrice: "R 499",
      bundlePriceInCents: 49900
    },
    {
      title: "Individual Contract Documentation",
      description: "Structured agreements for commercial and personal transactions.",
      documentation: [
        { name: "Service Agreement", price: "R 149", priceInCents: 14900 },
        { name: "Loan Agreement", price: "R 149", priceInCents: 14900 },
        { name: "Non-Disclosure Agreement", price: "R 99", priceInCents: 9900 }
      ],
      bundle: "Individual Contracts Bundle",
      bundlePrice: "R 399",
      bundlePriceInCents: 39900
    },
    {
      title: "Construction & Contractor Documentation",
      description: "Documentation frameworks for construction projects.",
      documentation: [
        { name: "Construction Agreement", price: "R 249", priceInCents: 24900 },
        { name: "Subcontractor Agreement", price: "R 199", priceInCents: 19900 },
        { name: "Variation Order Template", price: "R 99", priceInCents: 9900 },
        { name: "Practical Completion Certificate", price: "R 79", priceInCents: 7900 }
      ],
      bundle: "Construction Documentation Bundle",
      bundlePrice: "R 699",
      bundlePriceInCents: 69900
    }
  ];

  // Initialize Paystack payment
  const initializePayment = usePaystackPayment({
    reference: `${new Date().getTime()}`,
    email: "customer@legalbind.co.za",
    amount: cartTotal,
    publicKey: "pk_live_51234567890abcdef", // Replace with your actual Paystack public key
  });

  const handleAddToCart = (item: DocumentationItem, categoryTitle: string) => {
    const key = `${categoryTitle}-${item.name}`;
    setCartItems(prev => ({
      ...prev,
      [key]: [...(prev[key] || []), item]
    }));
    setCartTotal(prev => prev + item.priceInCents);
  };

  const handleAddBundleToCart = (bundle: Category) => {
    const bundleKey = `${bundle.title}-bundle`;
    setCartItems(prev => ({
      ...prev,
      [bundleKey]: [{ name: bundle.bundle, price: bundle.bundlePrice, priceInCents: bundle.bundlePriceInCents }]
    }));
    setCartTotal(prev => prev + bundle.bundlePriceInCents);
  };

  const handleCheckout = () => {
    if (cartTotal === 0) {
      alert("Please add items to your cart first");
      return;
    }
    initializePayment({
      onSuccess: (reference: any) => {
        alert(`Payment successful! Reference: ${reference.reference}`);
        // Here you would typically send the order to your backend
        setCartItems({});
        setCartTotal(0);
      },
      onClose: () => {
        alert("Payment window closed");
      },
    });
  };

  const cartItemCount = Object.keys(cartItems).length;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-white py-20 md:py-32 relative overflow-hidden" style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663441178967/Dekrb4eYLiaruMmLBoCvPF/legalbind-legal-vault-bg-TcJpfyRjxGc8fXEJq2NPmR.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}>
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="container relative z-10">
            <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
              Documentation
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Legal Vault
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl">
              Professionally drafted legal documentation aligned with South African legal frameworks, accompanied by explanatory notes and implementation guidance.
            </p>
          </div>
        </section>

        {/* Note Section */}
        <section className="bg-[#e8f4f8] py-8">
          <div className="container">
            <div className="bg-white p-6 rounded-lg border-l-4 border-[#20c997]">
              <p className="text-[#20c997] font-semibold mb-2">Note:</p>
              <p className="text-gray-600">
                All documentation is accompanied by explanatory notes and implementation guidance. Documentation does not constitute personalised legal advice. Where complexity or dispute arises, professional legal advice should be obtained.
              </p>
            </div>
          </div>
        </section>

        {/* Cart Summary */}
        {cartItemCount > 0 && (
          <section className="bg-[#20c997] text-white py-4 sticky top-16 z-40">
            <div className="container flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingCart size={20} />
                <span className="font-semibold">{cartItemCount} item(s) in cart</span>
                <span className="text-lg font-bold">R {(cartTotal / 100).toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="bg-white text-[#20c997] font-bold py-2 px-6 rounded hover:bg-gray-100 transition-colors"
              >
                Checkout with Paystack
              </button>
            </div>
          </section>
        )}

        {/* Categories Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Documentation Categories
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
                Browse All Documentation
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <div className="space-y-12">
              {categories.map((category, index) => (
                <div key={index} className="border-t-4 border-[#20c997] pt-8">
                  <div className="flex items-start gap-3 mb-6">
                    <FileText className="w-8 h-8 text-[#20c997] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-2xl font-bold text-[#2c3e50]">{category.title}</h3>
                      <p className="text-gray-600 mt-2">{category.description}</p>
                    </div>
                  </div>

                  {/* Documentation Items Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {category.documentation.map((doc, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded border border-gray-200 hover:border-[#20c997] hover:bg-blue-50 transition-colors group">
                        <span className="text-gray-700 font-medium">{doc.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[#20c997] font-bold">{doc.price}</span>
                          <button
                            onClick={() => handleAddToCart(doc, category.title)}
                            className="bg-[#20c997] text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#1aa179]"
                            title="Add to cart"
                          >
                            <ShoppingCart size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bundle Offer */}
                  <div className="bg-[#e8f4f8] p-6 rounded-lg border border-[#20c997]">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-[#20c997] font-bold text-lg">{category.bundle}</p>
                        <p className="text-xs text-gray-600 mt-1">Save 15-20% when you purchase the complete bundle</p>
                      </div>
                      <span className="text-2xl font-bold text-[#20c997]">{category.bundlePrice}</span>
                    </div>
                    <button
                      onClick={() => handleAddBundleToCart(category)}
                      className="w-full bg-[#20c997] text-white font-bold py-3 rounded hover:bg-[#1aa179] transition-colors"
                    >
                      Add Bundle to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#2c3e50] text-white py-16 md:py-24">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Access Professional Documentation?</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Start with individual documentation items or purchase a complete bundle to save 15-20%. Secure payment powered by Paystack.
            </p>
            <button
              onClick={handleCheckout}
              disabled={cartItemCount === 0}
              className={`${
                cartItemCount === 0
                  ? 'bg-gray-500 cursor-not-allowed'
                  : 'bg-[#20c997] hover:bg-[#1aa179]'
              } text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors`}
            >
              {cartItemCount > 0 ? `Checkout (${cartItemCount} items)` : 'Add Items to Cart'}
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
