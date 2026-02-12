'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import AuthButton from '@/components/AuthButton'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'

export default function Home() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ? {
        id: session.user.id,
        email: session.user.email,
        name: session.user.user_metadata?.full_name,
        avatar_url: session.user.user_metadata?.avatar_url
      } : null)
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ? {
          id: session.user.id,
          email: session.user.email,
          name: session.user.user_metadata?.full_name,
          avatar_url: session.user.user_metadata?.avatar_url
        } : null)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const handleBookmarkAdded = () => {
    // BookmarkList will update automatically via real-time subscription
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">Smart Bookmarks</h1>
            <AuthButton user={user} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {user ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Add New Bookmark</h2>
                <BookmarkForm onBookmarkAdded={handleBookmarkAdded} />
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Bookmarks</h2>
                <BookmarkList userId={user.id} />
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Smart Bookmarks</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Sign in with Google to start saving and managing your bookmarks with real-time sync across all your devices.
            </p>
            <AuthButton user={null} />
          </div>
        )}
      </main>
    </div>
  )
}
