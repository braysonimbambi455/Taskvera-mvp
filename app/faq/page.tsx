import Link from 'next/link'
import { ChevronDown, HelpCircle } from 'lucide-react'

export const metadata = {
  title: 'Frequently Asked Questions (FAQ)',
  description: 'Find answers to common questions about TaskVera, hiring freelancers, and finding work in Kenya.',
}

// The FAQ Data
const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What is TaskVera?",
        a: "TaskVera is a Kenyan freelance marketplace that connects businesses with talented freelancers (including university students and professionals) for short-term gigs, projects, and remote work."
      },
      {
        q: "Is TaskVera free to use?",
        a: "Signing up and creating a profile is 100% free for both clients and freelancers. We only take a small service fee when a job is successfully completed and paid for."
      },
      {
        q: "How do I contact support?",
        a: "You can reach our support team through the Contact page or by emailing support@taskvera.co.ke. We usually respond within 24 hours."
      }
    ]
  },
  {
    category: "For Clients (Hiring)",
    questions: [
      {
        q: "How do I post a job?",
        a: "Once you create a Client account, click the 'Post a Job' button on your dashboard. Fill in the title, description, budget, and category. Your job will instantly be visible to thousands of freelancers."
      },
      {
        q: "How do I choose the right freelancer?",
        a: "After posting a job, freelancers will send you proposals. You can review their bids, read their cover letters, check their university/experience, and look at their ratings. Once you find the perfect fit, click 'Accept' on their proposal."
      },
      {
        q: "How do I pay the freelancer?",
        a: "Currently, payments are handled directly between the client and the freelancer (usually via M-Pesa). We are working on integrating an automated escrow payment system in the near future."
      }
    ]
  },
  {
    category: "For Freelancers (Working)",
    questions: [
      {
        q: "How do I find work?",
        a: "Log in to your Freelancer account and click 'Find Work' in the navbar. You can browse all open jobs, filter by category, or use the search bar to find specific skills."
      },
      {
        q: "How do I get paid?",
        a: "Once a client accepts your proposal, you will enter into an active contract. You can chat with the client via the Messages tab, complete the work, and agree on payment (e.g., M-Pesa). Always ensure payment terms are clear before starting work."
      },
      {
        q: "Can I apply for multiple jobs?",
        a: "Yes! You can submit proposals for as many jobs as you like. However, you cannot submit more than one proposal for the exact same job."
      }
    ]
  }
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto">
            Everything you need to know about TaskVera. Can't find the answer you're looking for? <Link href="/contact" className="text-emerald-600 font-bold hover:underline">Contact our support team</Link>.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {faqs.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-2xl font-extrabold text-black mb-6 border-b-2 border-emerald-200 pb-2">
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.questions.map((faq, i) => (
                  <details 
                    key={i} 
                    className="group bg-white border-2 border-gray-200 rounded-xl overflow-hidden open:border-emerald-500 open:shadow-md transition-all duration-200"
                  >
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <span className="font-bold text-lg text-gray-800 group-open:text-emerald-700 transition-colors">
                        {faq.q}
                      </span>
                      <span className="bg-gray-100 p-2 rounded-full group-open:bg-emerald-100 transition-colors">
                        <ChevronDown className="w-5 h-5 text-gray-500 group-open:text-emerald-600 group-open:rotate-180 transition-transform duration-200" />
                      </span>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600 font-medium leading-relaxed border-t border-gray-100 pt-4">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-emerald-700 rounded-3xl p-10 text-center text-white shadow-lg">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">Still have questions?</h2>
          <p className="font-medium text-emerald-100 mb-6">Our team is here to help you succeed on TaskVera.</p>
          <Link 
            href="/contact" 
            className="inline-block bg-white text-emerald-800 font-bold px-8 py-3 rounded-lg hover:bg-emerald-50 transition shadow-md"
          >
            Contact Support
          </Link>
        </div>

      </div>
    </div>
  )
}