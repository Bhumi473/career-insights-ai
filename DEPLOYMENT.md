# Deployment Guide

This guide covers deploying the Career Insights AI platform to production.

## Architecture Overview

The application consists of two main components:

1. **Frontend**: Next.js application with API routes
2. **Backend**: FastAPI Python application (optional - can use Next.js API routes only)
3. **Database**: PostgreSQL (Neon or Supabase recommended)

## Option 1: Deploy Everything to Vercel (Recommended)

This is the simplest deployment option using only Next.js API routes.

### Step 1: Set Up Database

**Using Neon:**

1. Go to [Neon Console](https://console.neon.tech)
2. Create a new project
3. Copy the connection string
4. Run the SQL scripts from `/scripts` folder in the Neon SQL Editor

**Using Supabase:**

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project
3. Go to SQL Editor and run the scripts from `/scripts` folder
4. Copy the connection string from Settings > Database

### Step 2: Deploy to Vercel

1. **Push to GitHub**
\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
\`\`\`

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure project settings

3. **Add Environment Variables**

In Vercel project settings, add:

\`\`\`env
# Database (required)
DATABASE_URL=postgresql://user:password@host:port/database

# AI (optional - uses Vercel AI Gateway by default)
# Only needed if you want to use your own API keys
# OPENAI_API_KEY=sk-...
\`\`\`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live!

### Step 3: Initialize Database

After deployment, you need to run the database scripts:

**Option A: Using Neon/Supabase Dashboard**
1. Go to your database dashboard
2. Open SQL Editor
3. Copy and paste contents of `scripts/01_create_tables.sql`
4. Run the script
5. Repeat for `scripts/02_seed_data.sql`

**Option B: Using v0 (if you have database integration)**
1. The scripts in `/scripts` folder will run automatically
2. Check the execution logs to confirm success

## Option 2: Deploy with Separate FastAPI Backend

If you want to use the FastAPI backend for more complex AI agent features:

### Step 1: Deploy Frontend to Vercel

Follow Option 1 steps above, but add this environment variable:

\`\`\`env
FASTAPI_URL=https://your-fastapi-backend.com
\`\`\`

### Step 2: Deploy FastAPI Backend

**Using Railway:**

1. Go to [Railway](https://railway.app)
2. Create new project
3. Deploy from GitHub (select `/api` folder)
4. Add environment variables:
   \`\`\`env
   DATABASE_URL=postgresql://...
   \`\`\`
5. Copy the deployment URL

**Using Render:**

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Set:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Root Directory: `api`
5. Add environment variables
6. Deploy

**Using Docker:**

\`\`\`bash
cd api
docker build -t career-insights-api .
docker run -p 8000:8000 -e DATABASE_URL=postgresql://... career-insights-api
\`\`\`

### Step 3: Update Frontend Configuration

Update your Next.js API routes to proxy to FastAPI backend:

\`\`\`typescript
// app/api/institutions/route.ts
export async function GET() {
  const response = await fetch(`${process.env.FASTAPI_URL}/api/institutions`)
  const data = await response.json()
  return Response.json(data)
}
\`\`\`

## Environment Variables Reference

### Required

- `DATABASE_URL`: PostgreSQL connection string

### Optional

- `OPENAI_API_KEY`: OpenAI API key (if not using Vercel AI Gateway)
- `FASTAPI_URL`: FastAPI backend URL (if using separate backend)
- `NEXT_PUBLIC_API_URL`: Public API URL for client-side requests

## Database Migrations

When updating the database schema:

1. Create a new migration file: `scripts/03_migration_name.sql`
2. Run the migration in your database dashboard
3. Update the version number in your deployment

## Monitoring and Logs

### Vercel

- View logs in Vercel Dashboard > Deployments > Logs
- Set up Vercel Analytics for performance monitoring

### FastAPI Backend

- Use Railway/Render built-in logging
- Consider adding Sentry for error tracking:

\`\`\`python
import sentry_sdk
sentry_sdk.init(dsn="your-sentry-dsn")
\`\`\`

## Performance Optimization

### Frontend

1. **Enable caching**:
\`\`\`typescript
export const revalidate = 3600 // Cache for 1 hour
\`\`\`

2. **Optimize images**: Use Next.js Image component

3. **Enable compression**: Vercel handles this automatically

### Backend

1. **Database connection pooling**: Already configured in FastAPI
2. **Add Redis caching**: For frequently accessed data
3. **Rate limiting**: Protect API endpoints

## Security Checklist

- [ ] Environment variables are set correctly
- [ ] Database credentials are secure
- [ ] API endpoints have rate limiting
- [ ] CORS is configured properly
- [ ] SQL injection protection (using parameterized queries)
- [ ] Input validation on all endpoints
- [ ] HTTPS enabled (automatic on Vercel)

## Troubleshooting

### Database Connection Issues

\`\`\`bash
# Test connection
psql $DATABASE_URL

# Check if tables exist
\dt
\`\`\`

### API Not Responding

1. Check Vercel deployment logs
2. Verify environment variables are set
3. Test API endpoints directly: `https://your-app.vercel.app/api/institutions`

### AI Insights Not Generating

1. Verify AI SDK is installed: `npm list ai`
2. Check if using Vercel AI Gateway (no API key needed)
3. Review API route logs for errors

## Scaling Considerations

### Database

- **Neon**: Automatically scales, consider upgrading plan for production
- **Supabase**: Monitor connection pool usage

### API

- Vercel automatically scales serverless functions
- Consider upgrading to Pro plan for higher limits

### Caching

Add Redis for caching:

\`\`\`typescript
import { Redis } from '@upstash/redis'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL,
  token: process.env.UPSTASH_REDIS_TOKEN,
})

// Cache program data
await redis.set(`program:${id}`, data, { ex: 3600 })
\`\`\`

## Cost Estimation

### Free Tier (Hobby Projects)

- Vercel: Free for personal projects
- Neon: 0.5GB storage, 1 compute hour
- Supabase: 500MB database, 2GB bandwidth

### Production (Estimated Monthly)

- Vercel Pro: $20/month
- Neon Scale: $19/month (1GB storage)
- Supabase Pro: $25/month (8GB database)

**Total**: ~$64/month for production deployment

## Support

For deployment issues:
- Vercel: [Vercel Support](https://vercel.com/support)
- Neon: [Neon Docs](https://neon.tech/docs)
- Supabase: [Supabase Support](https://supabase.com/support)
