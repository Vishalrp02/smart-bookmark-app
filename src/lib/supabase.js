import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://cohtxxxpfoofnnrmfvao.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvaHR4eHhwZm9vZm5ucm1mdmFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4NTgwOTgsImV4cCI6MjA4NjQzNDA5OH0.nH2iaGHw0q8V0ka1sdNACS1rKPU_3TD6XP33Jz6zKCw'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
