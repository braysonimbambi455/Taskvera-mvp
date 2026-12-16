import { type EmailOtpType } from '@supabase/supabase-js'
import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType | null
  // CHANGED: default to /reset-password instead of /
  const next = searchParams.get('next') ?? '/reset-password'

  const redirectTo = request.nextUrl.clone()
  redirectTo.pathname = next
  redirectTo.searchParams.delete('token_hash')
  redirectTo.searchParams.delete('type')
  redirectTo.searchParams.delete('next')

  if (token_hash && type) {
    const supabase = await createClient()
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    })

    if (!error) {
      return NextResponse.redirect(redirectTo)
    }

    // CHANGED: Log the exact failure so it shows in Vercel logs
    console.error('❌ verifyOtp failed:', {
      message: error.message,
      status: error.status,
      type,
      tokenHashLen: token_hash.length,
      tokenHashPreview: token_hash.slice(0, 8) + '...',
    })
  } else {
    console.error('❌ Missing token_hash or type:', {
      hasTokenHash: Boolean(token_hash),
      type,
    })
  }

  // Send to login with an error param so the login page can show it
  redirectTo.pathname = '/login'
  redirectTo.searchParams.set('error', 'Invalid or expired reset link')
  return NextResponse.redirect(redirectTo)
}