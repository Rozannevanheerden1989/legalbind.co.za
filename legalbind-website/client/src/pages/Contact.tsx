import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-white py-20 md:py-32 relative overflow-hidden" style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663441178967/Dekrb4eYLiaruMmLBoCvPF/legalbind-contact-bg-484yGKMshViYFzyi3ayQeJ.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}>
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="container relative z-10">
            <p className="text-[#20c997] font-semibold uppercase tracking-wide mb-4">
              Get in Touch
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Contact Us
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl">
              Have questions about our templates, services, or need assistance? We're here to help.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* General Enquiries */}
              <div className="bg-[#f8f9fa] p-8 rounded-lg border-l-4 border-[#20c997]">
                <div className="flex items-center gap-3 mb-4">
                  <Mail className="w-6 h-6 text-[#20c997]" />
                  <h3 className="text-xl font-bold text-[#2c3e50]">General Enquiries</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  For general questions about our services and templates.
                </p>
                <a href="mailto:contact@legalbind.co.za" className="text-[#20c997] font-semibold hover:underline">
                  contact@legalbind.co.za
                </a>
              </div>

              {/* Advisory Enquiries */}
              <div className="bg-[#f8f9fa] p-8 rounded-lg border-l-4 border-[#20c997]">
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="w-6 h-6 text-[#20c997]" />
                  <h3 className="text-xl font-bold text-[#2c3e50]">Advisory Enquiries</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  For professional legal advice and consultation requests.
                </p>
                <a href="mailto:advisory@legalbind.co.za" className="text-[#20c997] font-semibold hover:underline">
                  advisory@legalbind.co.za
                </a>
              </div>

              {/* Office Hours */}
              <div className="bg-[#f8f9fa] p-8 rounded-lg border-l-4 border-[#20c997]">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-[#20c997]" />
                  <h3 className="text-xl font-bold text-[#2c3e50]">Office Hours</h3>
                </div>
                <p className="text-gray-600 mb-2">
                  <strong>Monday - Friday:</strong> 9:00 AM - 5:00 PM SAST
                </p>
                <p className="text-gray-600">
                  <strong>Saturday - Sunday:</strong> Closed
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-[#2c3e50] mb-4">Send us a Message</h2>
                <p className="text-gray-600">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#2c3e50] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#20c997]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#2c3e50] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#20c997]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2c3e50] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#20c997]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#2c3e50] mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#20c997]"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#20c997] hover:bg-[#1aa179] text-[#2c3e50] font-bold py-3 px-8 rounded transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="bg-[#f8f9fa] py-16 md:py-24">
          <div className="container">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-[#20c997] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-[#2c3e50] mb-2">Service Area</h3>
                <p className="text-gray-600">
                  LegalBind provides online legal services throughout South Africa. We serve individuals, small businesses, and medium enterprises across all provinces.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
