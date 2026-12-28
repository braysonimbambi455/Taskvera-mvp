'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const STORAGE_KEY = 'taskvera_cookie_consent'

type Choice = 'accepted' | 'rejected'

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Read stored preference on mount
  useEffect(() => {
    setMounted(true)
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) setShow(true)
    } catch {
      // localStorage blocked (private mode) — show banner anyway
      setShow(true)
    }
  }, [])

  // Toggle body padding class when banner visibility changes
  // This prevents the banner from covering the footer / chat input
  useEffect(() => {
    if (!mounted) return
    if (show) {
      document.body.classList.add('has-cookie-banner')
    } else {
      document.body.classList.remove('has-cookie-banner')
    }
    return () => {
      document.body.classList.remove('has-cookie-banner')
    }
  }, [show, mounted])

  function choose(choice: Choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice)
      window.dispatchEvent(new CustomEvent('cookie-consent', { detail: choice }))
    } catch {}
    setShow(false)
  }

  if (!mounted || !show) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed bottom-0 inset-x-0 z-40 p-3 sm:p-6 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-5xl mx-auto bg-white border-2 border-gray-200 rounded-2xl shadow-2xl p-4 sm:p-6 flex flex-col md:flex-row gap-3 md:gap-4 md:items-center">
        <div className="flex-1">
          <h3 className="font-extrabold text-black text-lg mb-1">
            🍪 We use cookies
          </h3>
          <p className="text-sm text-gray-700 font-medium leading-relaxed">
            We use <strong>essential</strong> cookies to keep you signed in and secure.
            We may also use optional cookies to understand how TaskVera is used.{' '}
            <Link
              href="/cookies"
              className="text-blue-700 font-bold hover:underline"
            >
              Read our Cookie Policy
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 md:flex-shrink-0">
          <button
            type="button"
            onClick={() => choose('rejected')}
            className="w-full sm:w-auto border-2 border-gray-300 text-black px-5 py-2.5 rounded-lg font-bold hover:bg-gray-50 transition"
          >
            Reject non-essential
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="w-full sm:w-auto bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-emerald-700 transition shadow-sm"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}