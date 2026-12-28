import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie Policy | TaskVera',
  description:
    'Learn which cookies TaskVera uses, why we use them, and how to control them.',
  alternates: { canonical: 'https://www.taskvera.co.ke/cookies' },
}

export default function CookiePolicyPage() {
  const lastUpdated = new Date().toLocaleDateString('en-KE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-extrabold text-black mb-4">Cookie Policy</h1>
      <p className="text-gray-700 font-bold mb-10">
        Last updated: {lastUpdated}
      </p>

      <div className="space-y-10 text-gray-800 font-medium leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold text-black mb-3">
            1. What are cookies?
          </h2>
          <p>
            Cookies are small text files stored on your device when you visit a
            website. They help the site remember you, keep you signed in, and
            understand how you use the platform.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-3">
            2. How TaskVera uses cookies
          </h2>
          <p className="mb-3">We use two categories of cookies:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Essential cookies</strong> — required for authentication,
              security, and core functionality. You cannot opt out of these
              because the site will not work without them.
            </li>
            <li>
              <strong>Optional cookies</strong> — used for analytics and
              improving your experience. These are only set if you click{' '}
              <em>Accept all</em> on our consent banner.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-3">
            3. Essential cookies
          </h2>
          <p className="mb-4">
            These are set by Supabase Auth when you log in and keep you signed
            in across pages. They do not track you across other websites.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 border border-gray-200 font-bold">Name</th>
                  <th className="p-3 border border-gray-200 font-bold">Purpose</th>
                  <th className="p-3 border border-gray-200 font-bold">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200 font-mono text-xs">
                    sb-*-auth-token
                  </td>
                  <td className="p-3 border border-gray-200">
                    Keeps you signed in
                  </td>
                  <td className="p-3 border border-gray-200">Session</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-mono text-xs">
                    sb-*-auth-token-code-verifier
                  </td>
                  <td className="p-3 border border-gray-200">
                    Secures sign-in (including Google OAuth)
                  </td>
                  <td className="p-3 border border-gray-200">Session</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-3">
            4. Optional cookies
          </h2>
          <p>
            We do not currently use any optional cookies. If we introduce
            analytics (for example, Vercel Analytics or Google Analytics) in
            the future, we will update this policy and only enable those
            cookies after you click <em>Accept all</em>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-3">
            5. Your choices
          </h2>
          <p className="mb-3">
            When you first visit TaskVera, you will see a banner asking for your
            consent. You can choose:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Accept all</strong> — enables optional cookies for
              analytics.
            </li>
            <li>
              <strong>Reject non-essential</strong> — only essential cookies
              are set.
            </li>
          </ul>
          <p className="mt-3">
            Your choice is stored on your device. To change it later, clear
            your browser's site data for taskvera.co.ke and reload the page.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-3">
            6. Managing cookies in your browser
          </h2>
          <p>
            You can control or delete cookies through your browser settings.
            Please note that deleting essential cookies will sign you out of
            TaskVera.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-3">
            7. Related policies
          </h2>
          <p>
            For more information about how we handle your data, see our{' '}
            <Link href="/privacy" className="text-blue-700 font-bold hover:underline">
              Privacy Policy
            </Link>
            . Questions?{' '}
            <Link href="/contact" className="text-blue-700 font-bold hover:underline">
              Contact us
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  )
}