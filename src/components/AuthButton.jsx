'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AuthButton({ user }) {
  const [loading, setLoading] = useState(false)

  const handleSignIn = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    })
    if (error) console.error('Error signing in:', error)
    setLoading(false)
  }

  const handleSignOut = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signOut()
    if (error) console.error('Error signing out:', error)
    setLoading(false)
  }

  return (
    <div>
      {user ? (
        <div className="flex items-center gap-4">
          <img 
            src={user.avatar_url || '/default-avatar.png'} 
            alt={user.name || 'User'} 
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm font-medium">{user.name || user.email}</span>
          <button
            onClick={handleSignOut}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      ) : (
        <button
          onClick={handleSignIn}
          disabled={loading}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Signing in...' : 'Sign in with Google'}
        </button>
      )}
    </div>
  )
}
