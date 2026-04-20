import { Link } from "wouter";
import { MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2c3e50] text-white">
      {/* CTA Section */}
      <div className="bg-[#3a4a5c] py-12">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need guidance on which template to use?
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl">
            The Training Academy provides the legal framework context behind each document
            category. Understanding the framework before implementing the template ensures
            correct application.
          </p>
          <button className="bg-[#20c997] hover:bg-[#1aa179] text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors">
            Visit Training Academy
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <p className="text-sm text-gray-400 mb-4">
                Structured legal education and professionally drafted documentation for South African
                individuals and SMEs.
              </p>
              <div className="flex items-center gap-2 text-[#20c997]">
                <MapPin size={16} />
                <span className="text-sm">Online Service — South Africa</span>
              </div>
            </div>

            {/* Platform Links */}
            <div>
              <h4 className="font-bold text-white mb-4">PLATFORM</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/legal-vault" className="hover:text-[#20c997] transition-colors">Legal Vault</Link></li>
                <li><Link href="/training-academy" className="hover:text-[#20c997] transition-colors">Training Academy</Link></li>
                <li><a href="#" className="hover:text-[#20c997] transition-colors">Toolkits</a></li>
                <li><Link href="/legal-commentary" className="hover:text-[#20c997] transition-colors">Legal Commentary</Link></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-bold text-white mb-4">COMPANY</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/about" className="hover:text-[#20c997] transition-colors">About LegalBind</Link></li>
                <li><Link href="/contact" className="hover:text-[#20c997] transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-white mb-4">CONTACT</h4>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-400 uppercase text-xs font-semibold mb-1">General Enquiries</p>
                  <a href="mailto:contact@legalbind.co.za" className="text-[#20c997] hover:underline">
                    contact@legalbind.co.za
                  </a>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-xs font-semibold mb-1">Advisory Enquiries</p>
                  <a href="mailto:advisory@legalbind.co.za" className="text-[#20c997] hover:underline">
                    advisory@legalbind.co.za
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
              <p>© 2026 LegalBind. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-[#20c997] transition-colors">Legal Notice</a>
                <a href="#" className="hover:text-[#20c997] transition-colors">Privacy / POPIA</a>
                <a href="#" className="hover:text-[#20c997] transition-colors">Terms of Sale</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Disclaimer */}
      <div className="bg-[#1a2332] py-6">
        <div className="container">
          <p className="text-xs text-gray-500">
            LegalBind is not a law firm and does not provide personalised legal advice. The platform provides structured legal
            documentation and foundational legal education. Where disputes arise, financial exposure is significant, or legal
            complexity exceeds standard scenarios, professional legal advice from a practising attorney should be obtained.
          </p>
        </div>
      </div>
    </footer>
  );
}
