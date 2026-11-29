import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | TaskVera',
  description:
    'TaskVera connects businesses with skilled freelancers and gives university students a flexible way to earn. Hire talent or start freelancing today.',
  openGraph: {
    title: 'About TaskVera',
    description:
      'Hire skilled freelancers or earn as a university student — TaskVera makes short-term work simple.',
    url: 'https://www.taskvera.co.ke/about',
    siteName: 'TaskVera',
    locale: 'en_KE',
    type: 'website',
  },
  alternates: { canonical: 'https://www.taskvera.co.ke/about' },
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-6">
          About TaskVera
        </h1>
        <p className="text-xl text-gray-700 font-bold max-w-2xl mx-auto">
          A freelancing platform where businesses hire skilled professionals — and where university students earn while they learn.
        </p>
      </div>

      <div className="space-y-12 text-gray-800 font-medium">
        {/* What we do */}
        <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <h2 className="text-2xl font-bold text-black mb-4">What TaskVera Does</h2>
          <p className="text-lg">
            TaskVera is a freelancing marketplace that offers a wide range of
            short-term services. Businesses and individuals can hire skilled
            freelancers for tasks like writing, design, development, data entry,
            marketing, and more — quickly, affordably, and with confidence.
            At the same time, TaskVera gives university students the
            opportunity to earn as freelancers, building real-world experience
            and income alongside their studies.
          </p>
        </section>

        {/* Two-sided value */}
        <section>
          <h2 className="text-2xl font-bold text-black mb-4">Why We Exist</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 p-6 rounded-xl">
              <h3 className="font-bold text-lg text-black mb-2">For businesses</h3>
              <p>
                Finding affordable, high-quality talent for short tasks is
                hard. TaskVera gives you a pool of skilled freelancers you can
                hire on demand — review profiles, compare proposals, and get
                work done without long hiring cycles.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-xl">
              <h3 className="font-bold text-lg text-black mb-2">For university students</h3>
              <p>
                Students struggle to find flexible work that fits around
                lectures. TaskVera lets you earn as a freelancer — build your
                profile, take on short gigs, gain real experience, and get paid
                securely via M-Pesa.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section>
          <h2 className="text-2xl font-bold text-black mb-4">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 p-6 rounded-xl">
              <h3 className="font-bold text-lg text-black mb-2">For freelancers</h3>
              <p>
                Create your profile, showcase your skills and portfolio, browse
                short-term jobs that match your schedule, submit proposals, and
                get paid securely via M-Pesa.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-xl">
              <h3 className="font-bold text-lg text-black mb-2">For businesses</h3>
              <p>
                Post a job in minutes, receive proposals from skilled
                freelancers, chat in real time, and hire the right person with
                confidence — no long onboarding required.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <h2 className="text-2xl font-bold text-black mb-4">Our Mission</h2>
          <p className="text-lg">
            To make skilled freelance talent accessible to every business, and
            to open a real path to earning for every university student in
            Kenya — one flexible gig at a time.
          </p>
        </section>

        <div className="text-center mt-12">
          <Link
            href="/register"
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-emerald-700 transition"
          >
            Join TaskVera Today
          </Link>
        </div>
      </div>
    </div>
  )
}