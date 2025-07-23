# Supabase Migration Guide

This guide will help you complete the migration from hardcoded project data to Supabase.

## Prerequisites

1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new project in your Supabase dashboard

## Step 1: Set up Supabase Database

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the migration script from `supabase-migration.sql`:
   - Copy the entire contents of `supabase-migration.sql`
   - Paste it into the SQL Editor
   - Click "Run" to create the tables and policies

## Step 2: Seed the Database

1. In the same SQL Editor, run the seed script from `seed-data.sql`:
   - Copy the entire contents of `seed-data.sql`
   - Paste it into the SQL Editor
   - Click "Run" to insert your project data

## Step 3: Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Get your Supabase credentials:
   - Go to Settings > API in your Supabase dashboard
   - Copy the "Project URL" and "anon public" key

3. Update `.env.local` with your credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

## Step 4: Test the Migration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to the projects page and verify:
   - Projects load correctly
   - Categories filter works
   - Project details display properly
   - Media carousel functions

## Step 5: Verify Data Integrity

Check that all your original project data is correctly displayed:
- Project titles, descriptions, and dates
- All media files (images/videos)
- Categories and software tags
- Project links and GitHub repositories

## Troubleshooting

### Common Issues:

1. **Projects not loading**: Check your environment variables and Supabase connection
2. **Missing images**: Verify media URLs are accessible
3. **Categories not filtering**: Check that categories were properly seeded

### Database Verification:

You can verify your data in Supabase:
1. Go to Table Editor in your Supabase dashboard
2. Check the `projects`, `project_media`, `project_categories`, and `project_software` tables
3. Ensure all data was imported correctly

## Next Steps

Once migration is complete, you can:
1. Add new projects through the Supabase dashboard
2. Update existing project information
3. Add new categories or software tags
4. Implement admin functionality for content management

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your Supabase project settings
3. Ensure all SQL scripts ran successfully
4. Check that your `.env.local` file is properly configured