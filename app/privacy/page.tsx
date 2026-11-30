import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy | TaskVera',
  description: 'Learn how TaskVera collects, uses, and protects your personal data in compliance with the Kenya Data Protection Act.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border-2 border-gray-200">
        
        <h1 className="text-4xl font-extrabold text-black mb-4">Privacy Policy</h1>
        <p className="text-gray-600 font-bold mb-8 border-b-2 border-gray-100 pb-4">
          Last updated: {new Date().toLocaleDateString('en-KE', { month: 'long', year: 'numeric' })}
        </p>

        <div className="space-y-8 text-gray-800 font-medium">
          
          <section>
            <h2 className="text-2xl font-bold text-black mb-3">1. Information We Collect</h2>
            <p className="mb-2">When you register on TaskVera, we collect the following information:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Account Data:</strong> Your name, email address, and role (freelancer or company).</li>
              <li><strong>Profile Data:</strong> If you are a freelancer, we collect your university, skills, bio, and optional profile picture.</li>
              <li><strong>Communication Data:</strong> Messages sent between clients and freelancers through our real-time chat system.</li>
              <li><strong>Technical Data:</strong> IP address, browser type, and basic usage data to improve site performance.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Connect freelancers with companies and facilitate job postings.</li>
              <li>Enable real-time messaging and proposal submissions.</li>
              <li>Improve the security, layout, and functionality of the platform.</li>
              <li>Send you important updates or notifications (like when a proposal is accepted).</li>
            </ul>
            <p className="mt-2 font-bold text-emerald-700">We never sell your personal data to third parties.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">3. Compliance with the Kenya Data Protection Act (KDPA)</h2>
            <p>TaskVera is fully committed to protecting your personal data in accordance with the <strong>Kenya Data Protection Act, 2019 (KDPA)</strong>.</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Data Minimization:</strong> We only collect data that is strictly necessary to run the freelance marketplace.</li>
              <li><strong>Your Rights:</strong> You have the right to access, correct, or request the deletion of your personal data at any time.</li>
              <li><strong>Data Retention:</strong> We retain your data only for as long as your account is active or as required by law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">4. Data Security</h2>
            <p>Your data is securely stored using <strong>Supabase (PostgreSQL)</strong>. We use strict Row Level Security (RLS) policies to ensure that users can only access data they are authorized to see. Passwords are cryptographically hashed and are never visible to us or our administrators.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">5. Cookies and Analytics</h2>
            <p>We use basic cookies to keep you logged in and to understand how users interact with the site. These cookies do not track you across other websites. You can disable cookies in your browser settings, but doing so may prevent the login system from working.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-black mb-3">6. Contact Us</h2>
            <p>If you have questions about this policy, or if you wish to exercise your data rights (such as deleting your account), please visit our <Link href="/contact" className="text-emerald-600 font-bold hover:underline">Contact Page</Link> or email us at privacy@taskvera.co.ke.</p>
          </section>

        </div>

        <div className="mt-12 pt-8 border-t-2 border-gray-100 flex justify-between items-center">
          <Link href="/" className="text-emerald-600 font-bold hover:underline">
            ← Back to Home
          </Link>
          <Link href="/terms" className="text-emerald-600 font-bold hover:underline">
            View Terms of Service →
          </Link>
        </div>

      </div>
    </div>
  )
}