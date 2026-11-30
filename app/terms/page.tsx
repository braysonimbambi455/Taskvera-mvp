import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service',
  description: 'TaskVera Terms of Service and User Agreement.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border-2 border-gray-200">
        <h1 className="text-4xl font-extrabold text-black mb-2">Terms of Service</h1>
        <p className="text-gray-500 font-bold mb-8">Last Updated: {new Date().toLocaleDateString('en-KE', { month: 'long', year: 'numeric' })}</p>

        <div className="prose prose-emerald max-w-none text-gray-700 font-medium space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-black mb-3">1. Acceptance of Terms</h2>
            <p>By accessing or using TaskVera ("the Platform"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Platform.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">2. Nature of the Platform</h2>
            <p>TaskVera is a marketplace that connects Clients (companies and individuals) with Freelancers (students and professionals). <strong>TaskVera is not an employer, agency, or direct party to any contract formed between a Client and a Freelancer.</strong></p>
            <p>We do not guarantee the quality, safety, or legality of the work provided. All agreements, payments, and deliverables are strictly between the Client and the Freelancer.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">3. User Responsibilities</h2>
            <p>You agree to provide accurate information, act professionally, and not use the Platform for illegal activities, spam, or fraudulent schemes. Users who violate these rules may have their accounts deactivated or deleted by Administrators.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">4. Payments and Fees</h2>
            <p>Clients and Freelancers are responsible for agreeing on payment terms. Currently, payments are handled directly between the parties (e.g., via M-Pesa). TaskVera is not responsible for chargebacks, non-payment, or disputes regarding funds unless an official Escrow service is utilized in the future.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">5. Limitation of Liability</h2>
            <p>To the maximum extent permitted by Kenyan law, TaskVera shall not be liable for any indirect, incidental, or consequential damages resulting from the use of the Platform or the services rendered by Freelancers.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">6. Governing Law</h2>
            <p>These Terms shall be governed by and construed in accordance with the laws of the Republic of Kenya.</p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t-2 border-gray-100">
          <Link href="/" className="text-emerald-600 font-bold hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}