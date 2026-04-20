import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, Play, FileText } from "lucide-react";

export default function TrainingAcademy() {
  const modules = [
    {
      number: "01",
      title: "Governance and Director Duties",
      legislation: "Companies Act 71 of 2008",
      description: "An examination of the Companies Act 71 of 2008 and its implications for director conduct, fiduciary duties, and governance obligations.",
      topics: [
        "Fiduciary duties under the Companies Act",
        "Director liability and indemnification",
        "Board resolutions and decision-making",
        "Governance documentation requirements"
      ],
      guides: [
        "Director Duties Guide",
        "Governance Framework Guide",
        "Board Resolution Procedures"
      ],
      webinars: [
        "Understanding Fiduciary Duties",
        "Board Resolutions Explained",
        "Director Liability Management"
      ],
      relatedDocumentation: [
        "Director Appointment Resolution",
        "Board Resolution Template",
        "Share Certificate Template"
      ]
    },
    {
      number: "02",
      title: "Lease Documentation and Enforcement",
      legislation: "Rental Housing Act 50 of 1999",
      description: "A structured analysis of the Rental Housing Act, Consumer Protection Act provisions applicable to lease agreements, and the practical framework for residential lease documentation.",
      topics: [
        "Rental Housing Act framework",
        "Essential lease agreement elements",
        "Landlord and tenant obligations",
        "Eviction procedures and notice requirements"
      ],
      guides: [
        "Residential Lease Guide",
        "Landlord Compliance Checklist",
        "Tenant Rights Overview"
      ],
      webinars: [
        "Drafting Effective Lease Agreements",
        "Eviction Procedures Explained",
        "Property Inspection Best Practices"
      ],
      relatedDocumentation: [
        "Residential Lease Agreement",
        "Entry Inspection Form",
        "Exit Inspection Form"
      ]
    },
    {
      number: "03",
      title: "Workplace Procedure and Documentation",
      legislation: "LRA 66 of 1995 & BCEA 75 of 1997",
      description: "An overview of the Labour Relations Act and Basic Conditions of Employment Act as they apply to employment documentation, disciplinary procedures, and fair dismissal requirements.",
      topics: [
        "Employment contract requirements",
        "Substantive and procedural fairness",
        "Disciplinary code and procedure",
        "Retrenchment documentation framework"
      ],
      guides: [
        "Employment Contract Guide",
        "Disciplinary Procedure Framework",
        "Fair Dismissal Checklist"
      ],
      webinars: [
        "Employment Law Essentials",
        "Conducting Fair Disciplinary Hearings",
        "Retrenchment Procedures"
      ],
      relatedDocumentation: [
        "Employment Contract",
        "Disciplinary Procedure",
        "Grievance Procedure"
      ]
    },
    {
      number: "04",
      title: "Contract Structure and Enforceability",
      legislation: "South African Common Law & ECT Act",
      description: "A foundational analysis of South African contract law — the requirements for a valid and enforceable agreement, common contractual pitfalls, and the legal implications of standard contract clauses.",
      topics: [
        "Requirements for a valid contract",
        "Offer, acceptance, and consideration",
        "Breach and remedies",
        "Interpretation of contractual terms"
      ],
      guides: [
        "Contract Law Fundamentals",
        "Drafting Enforceable Agreements",
        "Common Contractual Pitfalls"
      ],
      webinars: [
        "Contract Essentials Explained",
        "Avoiding Contractual Disputes",
        "Clause-by-Clause Analysis"
      ],
      relatedDocumentation: [
        "Service Agreement",
        "Loan Agreement",
        "Non-Disclosure Agreement"
      ]
    },
    {
      number: "05",
      title: "Construction Law & Contracts",
      legislation: "Construction Industry Development Board Act",
      description: "A comprehensive overview of construction law frameworks, construction contracts, contractor agreements, and the statutory obligations governing construction projects in South Africa.",
      topics: [
        "Construction contract frameworks",
        "Contractor and subcontractor obligations",
        "Variation orders and contract amendments",
        "Practical completion and defects liability"
      ],
      guides: [
        "Construction Contracts Guide",
        "Contractor Management Framework",
        "Project Documentation Checklist"
      ],
      webinars: [
        "Construction Law Essentials",
        "Managing Construction Contracts",
        "Dispute Resolution in Construction"
      ],
      relatedDocumentation: [
        "Construction Agreement",
        "Subcontractor Agreement",
        "Variation Order Template"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-white py-20 md:py-32 relative overflow-hidden" style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663441178967/Dekrb4eYLiaruMmLBoCvPF/legalbind-training-academy-bg-ga9CVVQrNXV4BJehuKwm2q.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}>
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="container relative z-10">
            <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
              Education
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Training Academy
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl">
              Comprehensive legal education modules covering South African statutory frameworks, practical guidance, and structured learning resources.
            </p>
          </div>
        </section>

        {/* Modules Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Learning Modules
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
                Explore All Training Modules
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <div className="space-y-16">
              {modules.map((module, index) => (
                <div key={index} className="border-l-4 border-[#20c997] pl-8">
                  {/* Module Header */}
                  <div className="mb-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="text-4xl font-bold text-[#20c997]">{module.number}</div>
                      <div className="flex-1">
                        <h3 className="text-3xl font-bold text-[#2c3e50]">{module.title}</h3>
                        <p className="text-sm text-gray-600 mt-2">Legislation: {module.legislation}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-lg">{module.description}</p>
                  </div>

                  {/* Topics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <BookOpen size={20} className="text-[#20c997]" />
                        <h4 className="font-bold text-[#2c3e50]">Key Topics</h4>
                      </div>
                      <ul className="space-y-2">
                        {module.topics.map((topic, idx) => (
                          <li key={idx} className="text-gray-700 flex items-start gap-2">
                            <span className="text-[#20c997] font-bold mt-1">•</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Guides & Webinars */}
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <FileText size={20} className="text-[#20c997]" />
                          <h4 className="font-bold text-[#2c3e50]">Guides</h4>
                        </div>
                        <ul className="space-y-2">
                          {module.guides.map((guide, idx) => (
                            <li key={idx} className="text-gray-700 flex items-center gap-2">
                              <span className="text-[#20c997]">✓</span>
                              <span>{guide}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <Play size={20} className="text-[#20c997]" />
                          <h4 className="font-bold text-[#2c3e50]">Webinars</h4>
                        </div>
                        <ul className="space-y-2">
                          {module.webinars.map((webinar, idx) => (
                            <li key={idx} className="text-gray-700 flex items-center gap-2">
                              <span className="text-[#20c997]">▶</span>
                              <span>{webinar}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Related Documentation */}
                  <div className="bg-[#e8f4f8] p-6 rounded-lg border border-[#20c997]">
                    <h4 className="font-bold text-[#2c3e50] mb-4">Related Documentation</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {module.relatedDocumentation.map((doc, idx) => (
                        <div key={idx} className="bg-white p-3 rounded border border-gray-200 hover:border-[#20c997] transition-colors">
                          <p className="text-sm text-gray-700 font-medium">{doc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {index < modules.length - 1 && <hr className="mt-16 border-gray-200" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#2c3e50] text-white py-16 md:py-24">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Enhance Your Legal Knowledge?</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Explore our comprehensive training modules and access guides, webinars, and related documentation.
            </p>
            <button className="bg-[#20c997] text-[#2c3e50] font-bold py-3 px-8 rounded hover:bg-[#1aa179] transition-colors">
              Explore All Modules
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
