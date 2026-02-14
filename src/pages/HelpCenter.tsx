import { useState } from "react";
import { Search, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "How do I submit my film?",
    answer:
      "Create a project in your dashboard, upload your film details, and choose festivals to submit.",
  },
  {
    question: "How do I upgrade to Gold Membership?",
    answer:
      "Visit the Pricing page and click on Upgrade to Gold to unlock premium benefits.",
  },
  {
    question: "Can I edit my submission after submitting?",
    answer: "You can edit project details before the festival deadline.",
  },
  {
    question: "How do I contact festival organizers?",
    answer:
      "Each festival page includes contact information and communication options.",
  },
];

const HelpCenter = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">Help Center</h1>
          <p className="text-muted-foreground text-lg">
            Find answers to common questions or contact our support team.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-14">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search help articles..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* FAQ Section */}
        <div className="space-y-4 mb-20">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border rounded-xl p-6 bg-card shadow-sm"
            >
              <button
                className="w-full text-left font-semibold text-lg"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                {faq.question}
              </button>

              {openIndex === index && (
                <p className="mt-4 text-muted-foreground text-sm">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="border rounded-3xl p-10 text-center bg-muted/30 shadow-md">
          <h2 className="text-2xl font-bold mb-4">Still Need Help?</h2>
          <p className="text-muted-foreground mb-6">
            Our support team is here to assist you.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6">
            <div className="flex items-center gap-3 justify-center">
              <Mail className="h-5 w-5 text-accent" />
              <span>support@mumbafestival.com</span>
            </div>

            <div className="flex items-center gap-3 justify-center">
              <Phone className="h-5 w-5 text-accent" />
              <span>+91 98765 43210</span>
            </div>
          </div>

          <Button className="mt-8 px-8 py-3">Contact Support</Button>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
