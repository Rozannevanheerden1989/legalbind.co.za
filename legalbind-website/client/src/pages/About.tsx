import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowRight, Shield, Code, BookOpen } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-white py-20 md:py-32 relative overflow-hidden" style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663441178967/Dekrb4eYLiaruMmLBoCvPF/legalbind-about-hero-bg-HaqthiFqTFQ4MNaDTrEG7A.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}>
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="container relative z-10">
            <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
              About LegalBind
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Forging Legal Clarity with Technological Innovation for All South Africans
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl">
              LegalBind emerged from a shared vision to transform how South African individuals and Small to Medium Enterprises (SMEs) interact with the legal system.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Our Story
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
                Bridging the Gap Between Legal Expertise and Accessibility
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <div className="max-w-4xl">
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our journey began with a deep understanding of the legal landscape, recognising the critical need for accessible, reliable, and comprehensible legal resources for a diverse range of users, including employers, employees, landlords, and tenants.
              </p>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our founder, an Admitted Attorney of the High Court of South Africa (currently on the non-practising roll), identified a significant gap: the prohibitive costs of traditional legal services versus the inherent risks of generic online templates. This insight laid the groundwork for a platform that prioritises both legal accuracy and user understanding across various sectors.
              </p>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                This vision was powerfully amplified by the unique expertise of our co-founder. With a background as a software programmer in banking security and a subsequent law degree earned in his thirties, our co-founder brings an unparalleled blend of technical acumen and legal insight. This fusion of legal theory with practical technological development is the cornerstone of LegalBind, enabling us to build robust, secure, and user-friendly legal solutions for everyone who needs them.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                Together, we are dedicated to democratising access to high-quality, legally sound documentation and education, meticulously tailored to the South African statutory framework. We believe that empowering businesses, individuals, and all parties in common legal relationships with legal clarity is not just a service, but a fundamental driver of growth, fairness, and confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Dual Expertise Section */}
        <section className="py-20 md:py-32 bg-[#f8f9fa]">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Our Strength
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
                The Power of Dual Expertise: Law Meets Technology
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              LegalBind's distinctive strength lies in the synergistic combination of our founders' backgrounds:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-sm border-t-4 border-[#20c997]">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-8 h-8 text-[#20c997]" />
                  <h3 className="text-2xl font-bold text-[#2c3e50]">Legal Acumen</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  The rigorous training, ethical standards, and in-depth knowledge of South African law, stemming from an admitted attorney, ensure that every piece of content and every template is legally sound and compliant for all users, from employers to tenants.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm border-t-4 border-[#20c997]">
                <div className="flex items-center gap-3 mb-4">
                  <Code className="w-8 h-8 text-[#20c997]" />
                  <h3 className="text-2xl font-bold text-[#2c3e50]">Technological Precision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  The experience in software programming, particularly in security, guarantees that LegalBind is not only legally robust but also technologically advanced, intuitive, and secure. This technical foundation allows us to innovate in how legal information is structured, presented, and utilised for a broad audience.
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-white rounded-lg border-l-4 border-[#20c997]">
              <p className="text-lg text-gray-600 leading-relaxed">
                This dual expertise means that LegalBind is more than just a repository of documents; it is a meticulously engineered platform providing structured legal infrastructure built on genuine legal and technological mastery. We are uniquely positioned to understand both the intricacies of the law and the demands of modern digital solutions, serving the diverse needs of the South African community.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Our Mission
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
                Empowering Legal Confidence Through Innovation
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <div className="max-w-4xl mb-12">
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                LegalBind's mission is clear: To empower South African SMEs, individuals, employers, employees, landlords, and tenants with the legal literacy and documentation they need to operate with confidence, compliance, and clarity, driven by cutting-edge legal technology.
              </p>

              <p className="text-lg text-gray-600 font-semibold mb-6">We achieve this by:</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#f8f9fa] p-8 rounded-lg">
                <h3 className="text-xl font-bold text-[#2c3e50] mb-4">Providing Professionally Drafted Documentation</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our templates are meticulously prepared to align with relevant South African legislation, such as the Companies Act, Rental Housing Act, and various employment laws, ensuring accuracy and compliance for all parties involved.
                </p>
              </div>

              <div className="bg-[#f8f9fa] p-8 rounded-lg">
                <h3 className="text-xl font-bold text-[#2c3e50] mb-4">Delivering Explanatory Legal Guidance</h3>
                <p className="text-gray-600 leading-relaxed">
                  We go beyond mere templates, offering clear, concise explanations of legal concepts, the purpose of each document, and the implications of its use, making complex legal information accessible to everyone.
                </p>
              </div>

              <div className="bg-[#f8f9fa] p-8 rounded-lg">
                <h3 className="text-xl font-bold text-[#2c3e50] mb-4">Fostering Risk Awareness</h3>
                <p className="text-gray-600 leading-relaxed">
                  We educate our users on potential legal pitfalls, helping them understand when a standard template is appropriate and when professional legal advice becomes essential, promoting informed decision-making for all stakeholders.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-32 bg-[#f8f9fa]">
          <div className="container">
            <div className="mb-16">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Our Process
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
                How LegalBind Works: Your Integrated Path to Legal Clarity
              </h2>
              <div className="w-16 h-1 bg-[#20c997]"></div>
            </div>

            <p className="text-lg text-gray-600 mb-12 leading-relaxed max-w-3xl">
              LegalBind is designed to be used in sequence, ensuring you gain comprehensive understanding and effective implementation:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#20c997] text-white font-bold text-2xl mb-4">
                  1
                </div>
                <h3 className="text-2xl font-bold text-[#2c3e50] mb-3">Understand the Framework</h3>
                <p className="text-gray-600 leading-relaxed">
                  Start with our guides to grasp the purpose, governing framework, rights, duties, and risks associated with each document category, whether you are an employer, employee, landlord, or tenant.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#20c997] text-white font-bold text-2xl mb-4">
                  2
                </div>
                <h3 className="text-2xl font-bold text-[#2c3e50] mb-3">Implement the Structured Template</h3>
                <p className="text-gray-600 leading-relaxed">
                  Utilise our South African-specific templates, complete with completion instructions, clause explanations, and practical warnings, designed for ease of use by all.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#20c997] text-white font-bold text-2xl mb-4">
                  3
                </div>
                <h3 className="text-2xl font-bold text-[#2c3e50] mb-3">Escalate Where Necessary</h3>
                <p className="text-gray-600 leading-relaxed">
                  Recognise the boundaries of standard matters and understand when to seek professional advisory support for complex or contested scenarios, ensuring you always have the right level of legal support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Commitment Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="max-w-4xl">
              <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
                Our Commitment
              </p>
              <h2 className="text-4xl font-bold text-[#2c3e50] mb-8">
                Your Trusted Partner in Legal Understanding
              </h2>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                LegalBind is committed to being your trusted partner in legal understanding. We are not a substitute for personalised legal advice from a practising attorney for specific, complex, or contested legal matters. Instead, we provide the foundational tools and knowledge that enable you to manage standard legal scenarios effectively and confidently, backed by a unique blend of legal and technological expertise, and tailored for the diverse needs of South African employers, employees, landlords, and tenants.
              </p>

              <div className="bg-[#20c997] text-white p-8 rounded-lg">
                <p className="text-xl font-semibold leading-relaxed">
                  Join thousands of South African professionals who trust LegalBind for expert guidance and compliant templates. We are here to help you <strong>Understand it.</strong> <strong>Before you sign it.</strong> <strong>Before you send it.</strong> <strong>Before you rely on it.</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer Section */}
        <section className="bg-[#e8f4f8] py-12">
          <div className="container">
            <div className="bg-white p-8 rounded-lg border-l-4 border-[#20c997]">
              <h3 className="text-xl font-bold text-[#2c3e50] mb-4">Important Disclaimer</h3>
              <p className="text-gray-600 leading-relaxed">
                LegalBind is not a law firm and does not provide personalised legal advice. The platform provides structured legal documentation and foundational legal education. Where disputes arise, financial exposure is significant, or legal complexity exceeds standard scenarios, professional legal advice from a practising attorney should be obtained.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#3a4a5c] text-white py-16 md:py-24">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to explore LegalBind?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Access professionally drafted templates and foundational legal education designed for South African individuals and SMEs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/legal-vault">
                <button className="bg-[#20c997] hover:bg-[#1aa179] text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors flex items-center justify-center gap-2">
                  Explore Legal Vault <ArrowRight size={18} />
                </button>
              </Link>
              <Link href="/training-academy">
                <button className="border-2 border-[#20c997] text-[#20c997] hover:bg-[#20c997] hover:text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors">
                  Visit Training Academy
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
