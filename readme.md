# News Platform - Development Platforms CA

A simple news platform where users can browse and submit news articles.

## Installation and Setup

### Requirements
- A modern web browser
- A Supabase account and project

### Supabase Setup

1. Create a new project in Supabase
2. Run the following SQL in the SQL Editor:

```sql
CREATE TABLE articles (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  author_email TEXT,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view articles"
ON articles
FOR SELECT
TO public
USING (true);

CREATE POLICY "Authenticated users can insert articles"
ON articles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);
```

3. In your Supabase project settings, go to Authentication > User Signups and make sure Confirm email is enabled
4. Copy your project URL and anon key from Settings > API

### Running the Project

1. Clone this repository
2. Open `js/supabase.js` and update the `SUPABASE_URL` and `SUPABASE_KEY` with your values
3. Open `index.html` in your web browser

### Features

- View all news articles on the home page
- Register a new account
- Login with email and password
- Create new articles with text and optional images (authenticated users only)
- Articles display author information
- Responsive design that works on mobile and desktop
- Navigation links automatically show/hide based on authentication state

## Motivation

### Why I Chose Option 2

I chose to develop a frontend application with Supabase because I wanted to learn how modern BaaS platforms work. It was interesting to see how much functionality you can get without writing server code.

### What I Liked

I enjoyed working with Supabase because it was easy to set up authentication and the database. The documentation was helpful and I liked that I could focus more on the frontend instead of worrying about server configuration. The Row Level Security policies were cool once I understood them.

### What I Didn't Enjoy

At first, I found the RLS policies confusing. It took me a while to understand how they work and why my queries weren't working. Debugging was also a bit hard because errors weren't always clear.

### What I Found Difficult

The most difficult part was understanding how to properly set up the foreign key relationship between articles and users. I also struggled with making sure the authentication state was properly checked on each page.

### Final thought

I think for small projects and prototypes, Supabase is great because you can build things quickly. But for larger applications where you need specific features or complete control, a custom API would probably be better. Initially, email confirmation was disabled in Supabase. I later realized that it should have been enabled, which is why some articles were created using test email accounts.

