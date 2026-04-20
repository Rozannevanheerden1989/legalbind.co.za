import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "What is LegalBind?",
      answer: "LegalBind is a structured legal education and documentation platform providing professionally drafted documentation, explanatory legal guides, and compliance resources aligned with South African statutory frameworks. We help individuals and SMEs understand legal concepts before implementing them."
    },
    {
      question: "When should I get professional legal advice?",
      answer: "Whilst LegalBind provides comprehensive documentation and educational resources, professional legal advice should be obtained when: disputes arise, complexity exceeds standard scenarios, significant financial implications are involved, or you need personalised guidance specific to your situation. Our platform is designed to build foundational understanding, not replace legal counsel."
    },
    {
      question: "Are the documentation items legally binding?",
      answer: "Our documentation items are professionally drafted templates aligned with South African law. However, they are not personalised legal advice. Each template should be reviewed and adapted to your specific circumstances. We recommend professional legal review for high-value transactions or complex situations."
    },
    {
      question: "How often are the documentation items updated?",
      answer: "We regularly update our documentation to reflect changes in South African legislation, court decisions, and best practices. Users are notified of significant updates to documentation they have accessed. We recommend reviewing documentation periodically to ensure compliance with current legal requirements."
    },
    {
      question: "What is the difference between the Legal Vault and Training Academy?",
      answer: "The Legal Vault contains professionally drafted documentation items organised by category (Business, Property, Employment, Contracts, Construction). The Training Academy provides structured educational modules explaining the legal frameworks, compliance obligations, and practical implementation guidance for each documentation category."
    },
    {
      question: "Can I use LegalBind documentation for my business?",
      answer: "Yes. LegalBind documentation is designed for use by individuals and SMEs in South Africa. Each documentation item can be customised to your specific circumstances. We recommend reviewing documentation with a legal professional before finalising, particularly for significant business transactions."
    },
    {
      question: "Is my information secure?",
      answer: "We take data security seriously. All information is encrypted and stored securely. We do not share your personal information with third parties without your consent. Please review our privacy policy for complete details on how we handle your data."
    },
    {
      question: "What if I have a question not answered here?",
      answer: "Please contact us through our Contact page. Our team is available to answer questions about LegalBind, our documentation, training modules, and how we can help you understand your legal obligations."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqItems.map((item, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg overflow-hidden hover:border-[#20c997] transition-colors"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors text-left"
          >
            <h3 className="text-lg font-semibold text-[#2c3e50] pr-4">
              {item.question}
            </h3>
            <ChevronDown
              size={24}
              className={`text-[#20c997] flex-shrink-0 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>

          {openIndex === index && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-gray-600 leading-relaxed">
                {item.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
