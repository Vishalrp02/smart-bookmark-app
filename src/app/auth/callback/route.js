import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://cohtxxxpfoofnnrmfvao.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvaHR4eHhwZm9vZm5ucm1mdmFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4NTgwOTgsImV4cCI6MjA4NjQzNDA5OH0.nH2iaGHw0q8V0ka1sdNACS1rKPU_3TD6XP33Jz6zKCw'
const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function GET(request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  if (code) {
    await supabase.auth.exchangeCodeForSession(code)
  }

  // URL to redirect to after sign in process completes
  return NextResponse.redirect(requestUrl.origin)
}
