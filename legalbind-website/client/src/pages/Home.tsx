import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import { Link } from "wouter";
import { ArrowRight, FileText, Building2, Users, Hammer, Briefcase } from "lucide-react";

export default function Home() {
  const documentationAreas = [
    {
      icon: <Briefcase className="w-12 h-12 text-[#20c997]" />,
      title: "Business & Director Compliance",
      description: "Governance frameworks and director duties documentation",
      href: "/legal-vault"
    },
    {
      icon: <Building2 className="w-12 h-12 text-[#20c997]" />,
      title: "Rental & Property Documentation",
      description: "Lease agreements and property-related templates",
      href: "/legal-vault"
    },
    {
      icon: <Users className="w-12 h-12 text-[#20c997]" />,
      title: "Workplace & Employment Documentation",
      description: "Employment procedures and workplace policies",
      href: "/legal-vault"
    },
    {
      icon: <FileText className="w-12 h-12 text-[#20c997]" />,
      title: "Individual Contract Templates",
      description: "Personal and individual contract documentation",
      href: "/legal-vault"
    },
    {
      icon: <Hammer className="w-12 h-12 text-[#20c997]" />,
      title: "Construction & Contractor Documentation",
      description: "Construction contracts and contractor agreements",
      href: "/legal-vault"
    }
  ];

  const whyPoints = [
    "Documents are often used without understanding their structure or implications.",
    "Templates are downloaded without context.",
    "Agreements are signed without clarity.",
    "Compliance obligations are assumed rather than implemented."
  ];

  const steps = [
    {
      number: "1",
      title: "Understand the Framework",
      description: "Users begin with guides explaining the legal framework behind each document category."
    },
    {
      number: "2",
      title: "Implement the Structured Template",
      description: "Templates include completion instructions, clause explanations, and practical warnings."
    },
    {
      number: "3",
      title: "Escalate Where Necessary",
      description: "Where disputes arise or complexity exceeds standard scenarios, professional legal advice should be obtained."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="text-white py-20 md:py-32 relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(58, 74, 92, 0.85), rgba(58, 74, 92, 0.85)), url('https://d2xsxph8kpxj0f.cloudfront.net/310519663441178967/Dekrb4eYLiaruMmLBoCvPF/legalbind-home-hero-sa-legal-nw7aQMvLehke8XcY6rKS3D.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="container relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Legal Education and Professionally Drafted Templates for South African Individuals and SMEs
              </h1>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                LegalBind is a structured legal education and documentation platform providing professionally drafted templates, explanatory legal guides, and compliance resources aligned with South African statutory frameworks.
              </p>
              
              {/* Tagline */}
              <div className="bg-[#20c997] border-l-4 border-[#20c997] p-6 mb-8 rounded">
                <p className="text-xl font-semibold text-white leading-relaxed">
                  Before you sign it.<br />
                  Before you send it.<br />
                  Before you rely on it.<br />
                  <span className="font-bold">Understand it.</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/legal-vault">
                  <button className="bg-[#20c997] hover:bg-[#1aa179] text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors flex items-center justify-center gap-2">
                    Explore the Legal Vault <ArrowRight size={18} />
                  </button>
                </Link>
                <Link href="/training-academy">
                  <button className="border-2 border-[#20c997] text-[#20c997] hover:bg-[#20c997] hover:text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors">
                    Visit the Training Academy
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Documentation Areas Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Documentation Areas
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2c3e50] mb-4">
                Explore by Category
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {documentationAreas.map((area, index) => (
                <Link key={index} href={area.href}>
                  <div className="bg-[#f8f9fa] p-8 rounded-lg hover:shadow-lg transition-shadow cursor-pointer border-t-4 border-[#20c997] h-full">
                    <div className="mb-4">{area.icon}</div>
                    <h3 className="text-xl font-bold text-[#2c3e50] mb-3">{area.title}</h3>
                    <p className="text-gray-600 mb-4">{area.description}</p>
                    <div className="flex items-center text-[#20c997] font-semibold">
                      Explore <ArrowRight size={16} className="ml-2" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why LegalBind Exists Section */}
        <section className="py-20 md:py-32 bg-[#3a4a5c] text-white">
          <div className="container">
            <div className="max-w-3xl">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                The Problem
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Why LegalBind Exists
              </h2>
              
              <div className="space-y-6">
                {whyPoints.map((point, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-[#20c997] rounded-full flex items-center justify-center font-bold text-[#2c3e50]">
                      •
                    </div>
                    <p className="text-lg text-gray-200 leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-[#20c997] bg-opacity-10 border-l-4 border-[#20c997] rounded">
                <p className="text-xl font-semibold text-white leading-relaxed">
                  LegalBind exists to provide structured legal infrastructure before commitment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How LegalBind Works Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Our Process
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2c3e50] mb-4">
                How LegalBind Works
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#20c997] text-[#2c3e50] font-bold text-2xl">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#2c3e50] mb-3">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-16 -right-4 w-8 h-0.5 bg-[#20c997]"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Training Academy Section */}
        <section className="py-20 md:py-32 bg-[#f8f9fa]">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="">
                <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                  Education
                </p>
                <h2 className="text-4xl md:text-5xl font-bold text-[#2c3e50] mb-6 leading-tight">
                  The Training Academy
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  The Training Academy is the educational component of the LegalBind platform. It provides structured legal education modules explaining the frameworks governing documentation, compliance obligations, and practical implementation guidance.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Each module is designed to build your understanding of legal principles before you engage with templates or make compliance decisions.
                </p>
                <Link href="/training-academy">
                  <button className="bg-[#20c997] hover:bg-[#1aa179] text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors flex items-center gap-2">
                    Explore Training Modules <ArrowRight size={18} />
                  </button>
                </Link>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-lg hidden md:block">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#20c997] rounded-full flex items-center justify-center text-white font-bold">✓</div>
                    <div>
                      <h4 className="font-bold text-[#2c3e50]">Governance & Director Duties</h4>
                      <p className="text-sm text-gray-600">Understand your legal obligations</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#20c997] rounded-full flex items-center justify-center text-white font-bold">✓</div>
                    <div>
                      <h4 className="font-bold text-[#2c3e50]">Lease Documentation & Enforcement</h4>
                      <p className="text-sm text-gray-600">Master rental agreements</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#20c997] rounded-full flex items-center justify-center text-white font-bold">✓</div>
                    <div>
                      <h4 className="font-bold text-[#2c3e50]">Workplace Procedures & Documentation</h4>
                      <p className="text-sm text-gray-600">Employment compliance guide</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#20c997] rounded-full flex items-center justify-center text-white font-bold">✓</div>
                    <div>
                      <h4 className="font-bold text-[#2c3e50]">Contract Structure & Enforceability</h4>
                      <p className="text-sm text-gray-600">Learn contract principles</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Notice Section */}
        <section className="py-16 md:py-24 bg-[#2c3e50] text-white">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-6">Legal Notice</h3>
              <p className="text-gray-300 leading-relaxed">
                LegalBind provides structured legal documentation and educational resources. The platform does not provide personalised legal advice. Users should obtain professional legal advice where disputes arise, complexity exceeds standard scenarios, or specific legal guidance is required for their unique circumstances.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                  Questions?
                </p>
                <h2 className="text-4xl md:text-5xl font-bold text-[#2c3e50] mb-6 leading-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-gray-600">
                  Get answers to common questions about LegalBind and how our platform can help you understand and implement legal documentation.
                </p>
              </div>

              <FAQ />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#3a4a5c] text-white py-16 md:py-24">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to understand your legal obligations?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Start with structured legal education or explore professionally drafted templates aligned with South African legal frameworks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/legal-vault">
                <button className="bg-[#20c997] hover:bg-[#1aa179] text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors">
                  Explore Legal Vault
                </button>
              </Link>
              <Link href="/training-academy">
                <button className="border-2 border-[#20c997] text-[#20c997] hover:bg-[#20c997] hover:text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors">
                  Start Learning
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
