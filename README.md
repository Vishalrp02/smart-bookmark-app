# Smart Bookmark App

A modern bookmark management application built with Next.js, Supabase, and Tailwind CSS. Features real-time synchronization and Google OAuth authentication.

## Features

- **Google OAuth Authentication** - Secure login with Google account
- **Private Bookmarks** - Each user's bookmarks are private and secure
- **Real-time Updates** - Bookmarks sync instantly across multiple tabs/devices
- **Add/Delete Bookmarks** - Simple bookmark management with title and URL
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Backend**: Supabase (Database, Auth, Realtime)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Getting Started

### Prerequisites

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Enable Google OAuth in your Supabase project settings
3. Run the provided SQL in your Supabase SQL editor

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Setup

Run the following SQL in your Supabase SQL editor (included in `database.sql`):

```sql
-- Create bookmarks table
CREATE TABLE IF NOT EXISTS bookmarks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Set up Row Level Security (RLS)
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

-- Create policies for user access
CREATE POLICY "Users can view their own bookmarks" ON bookmarks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own bookmarks" ON bookmarks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own bookmarks" ON bookmarks
  FOR DELETE USING (auth.uid() = user_id);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE bookmarks;
```

## Problems Encountered & Solutions

### 1. Supabase Auth Helpers Deprecation
**Problem**: The `@supabase/auth-helpers-nextjs` package was deprecated and showed warnings.
**Solution**: Replaced with direct `@supabase/supabase-js` client usage in the auth callback route.

### 2. Environment File Access
**Problem**: The `.gitignore` file prevented creating environment files through the code editor.
**Solution**: Users need to manually create `.env.local` file with their Supabase credentials.

### 3. Real-time Subscription Setup
**Problem**: Initial real-time updates weren't working across tabs.
**Solution**: Added proper Supabase channel subscription with user-specific filtering and cleanup on component unmount.

### 4. TypeScript User Metadata
**Problem**: TypeScript types for user metadata weren't properly typed.
**Solution**: Created custom User interface with optional name and avatar_url fields from user_metadata.

### 5. Row Level Security (RLS)
**Problem**: Without proper RLS policies, users could potentially see other users' bookmarks.
**Solution**: Implemented comprehensive RLS policies for SELECT, INSERT, and DELETE operations.

## Deployment

The app is deployed on Vercel. To deploy:

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

## Live Demo

[Live URL will be added here after deployment]

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Deploy to preview
5. Submit a pull request

## License

MIT License
