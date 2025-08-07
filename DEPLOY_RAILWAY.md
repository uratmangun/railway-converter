# 🚂 Railway Deployment Guide

This guide will walk you through deploying your Deno backend and React frontend as separate services on Railway.

## 📋 Prerequisites

1. **Railway Account**: Sign up at [railway.app](https://railway.app)
2. **Railway CLI** (optional but recommended):
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Or use homebrew on macOS
   brew install railway
   ```
3. **GitHub Repository**: Push your code to GitHub for automatic deployments

## 🏗️ Project Structure

Your project is configured to deploy two separate services:
- **Backend Service**: Deno server running on `/functions/*` routes
- **Frontend Service**: React Vite application served at root `/`

## 🚀 Deployment Methods

### Method 1: Deploy via GitHub (Recommended)

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Add Railway configuration"
   git push origin main
   ```

2. **Connect to Railway**:
   - Go to [Railway Dashboard](https://railway.app/dashboard)
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Railway will automatically detect the `railway.toml` configuration

3. **Services will be created automatically**:
   - `backend` - Deno server
   - `frontend` - React application

### Method 2: Deploy via Railway CLI

1. **Install Railway CLI** (if not already installed):
   ```bash
   # Using npm
   npm install -g @railway/cli
   
   # Using homebrew (macOS)
   brew install railway
   
   # Using curl (Linux/macOS)
   curl -fsSL https://railway.app/install.sh | sh
   ```

2. **Login to Railway**:
   ```bash
   railway login
   ```
   This will open your browser for authentication.

3. **Initialize the project**:
   ```bash
   # Navigate to your project directory
   cd /path/to/your/railway-converter
   
   # Initialize Railway project
   railway init
   ```
   
   Choose options:
   - **Create new project**: Select this option
   - **Project name**: Enter your desired project name
   - **Environment**: Choose "production" or "staging"

4. **Link to existing project** (if you already created one via GitHub):
   ```bash
   # List your Railway projects
   railway projects
   
   # Link to existing project
   railway link [project-id]
   ```

5. **Set environment variables**:
   ```bash
   # Set Redis URL
   railway variables set REDIS_URL="redis://localhost:6379" --service redis
   
   # Set Nomic API key for backend
   railway variables set NOMIC_API_KEY="your_nomic_api_key" --service backend
   
   # Set frontend API URL
   railway variables set VITE_DENO_API_URL="https://your-backend.railway.app" --service frontend
   
   # List all variables to verify
   railway variables
   ```

6. **Deploy all services**:
   ```bash
   # Deploy all services defined in railway.toml
   railway up
   
   # Or deploy specific services
   railway up --service backend
   railway up --service frontend
   railway up --service redis
   ```

7. **Monitor deployment**:
   ```bash
   # Check deployment status
   railway status
   
   # View logs in real-time
   railway logs --follow
   
   # View logs for specific service
   railway logs --service backend --follow
   ```

8. **Get service URLs**:
   ```bash
   # List all services and their URLs
   railway service list
   
   # Get specific service URL
   railway url --service frontend
   railway url --service backend
   ```

## 🔧 Configuration

### Environment Variables

Set these environment variables in Railway Dashboard:

#### Backend Service (`backend`)
```env
# API Keys and Secrets (matching deploy.yml)
REDIS_URL=your_redis_url
GOOGLE_AI_API_KEY=your_google_ai_api_key

# Service Configuration
PORT=8000
NODE_ENV=production
```

#### Frontend Service (`frontend`)
```env
# API Configuration
VITE_API_URL=https://your-backend-url.railway.app

# Build Configuration
NODE_ENV=production
```

### Setting Environment Variables

1. **Via Railway Dashboard**:
   - Navigate to your project
   - Click on the service (backend or frontend)
   - Go to "Variables" tab
   - Add your environment variables

2. **Via Railway CLI**:
   ```bash
   # Set variables for backend service
   railway variables set REDIS_URL=your_redis_url --service backend
   railway variables set GOOGLE_AI_API_KEY=your_google_ai_api_key --service backend
   
   # Set variables for frontend service
   railway variables set VITE_API_URL=https://functions.example.com --service frontend
   ```

## 🌐 Domain Configuration

### Default Domains

Railway provides default domains for each service:
- Backend: `https://backend-[project-name].railway.app/functions`
- Frontend: `https://frontend-[project-name].railway.app`

### Custom Domains

1. **Add custom domain in Railway Dashboard**:
   - Go to service settings
   - Navigate to "Domains" tab
   - Click "Add Domain"
   - Enter your custom domain

2. **Configure DNS**:
   - Add CNAME record pointing to Railway's domain
   - Or use Railway's nameservers for full DNS management

## 📊 Monitoring & Logs

### View Logs

1. **Via Dashboard**:
   - Click on service
   - Navigate to "Logs" tab

2. **Via CLI**:
   ```bash
   # View backend logs
   railway logs --service backend
   
   # View frontend logs
   railway logs --service frontend
   
   # Stream logs in real-time
   railway logs --service backend --follow
   ```

### Metrics

- CPU usage
- Memory consumption
- Network traffic
- Request count

Available in the Railway Dashboard under each service's "Metrics" tab.

## 🔄 Continuous Deployment

### Automatic Deployments

With GitHub integration, Railway automatically deploys when:
- You push to the connected branch (usually `main`)
- A pull request is merged

### Manual Deployments

1. **Via Dashboard**:
   - Click "Deploy" button in service settings

2. **Via CLI**:
   ```bash
   railway up --service backend
   railway up --service frontend
   ```

## 🐛 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check build logs for errors
   - Ensure all dependencies are listed
   - Verify `railway.toml` syntax

2. **Runtime Errors**
   - Check application logs
   - Verify environment variables are set
   - Ensure correct ports are configured

3. **Connection Issues Between Services**
   - Use Railway's private networking
   - Reference services using internal URLs:
     ```
     http://backend.railway.internal:8000
     ```

### Debug Commands

```bash
# Check project status
railway status

# List all services
railway service list

# View service details
railway service --service backend

# SSH into service container (if enabled)
railway shell --service backend
```

## 📦 Database Setup (Optional)

If you need a database, uncomment the database section in `railway.toml`:

```toml
[[services]]
name = "database"
source = "postgres:16"
[services.database.envs]
POSTGRES_DB = "railway_db"
POSTGRES_USER = "${{POSTGRES_USER}}"
POSTGRES_PASSWORD = "${{POSTGRES_PASSWORD}}"
```

Then update your backend's `DATABASE_URL`:
```env
DATABASE_URL=postgresql://${{POSTGRES_USER}}:${{POSTGRES_PASSWORD}}@database.railway.internal:5432/railway_db
```

## 🔒 Security Best Practices

1. **Never commit sensitive data**:
   - Use environment variables for API keys
   - Keep `.env` files in `.gitignore`

2. **Enable HTTPS**:
   - Railway provides HTTPS by default
   - Redirect HTTP to HTTPS in your application

3. **Rate Limiting**:
   - Implement rate limiting in your Deno backend
   - Use Railway's built-in DDoS protection

4. **Private Networking**:
   - Use internal URLs for service-to-service communication
   - Keep database services private

## 📈 Scaling

### Horizontal Scaling

```bash
# Scale backend to 3 instances
railway scale --service backend --replicas 3

# Scale frontend to 2 instances
railway scale --service frontend --replicas 2
```

### Vertical Scaling

In Railway Dashboard:
1. Go to service settings
2. Navigate to "Resources" tab
3. Adjust CPU and Memory limits

## 🎯 Health Checks

Health checks are configured in `railway.toml`:
- Backend: `/functions/health`
- Frontend: `/`

Implement health endpoints in your code:

**Backend** (`main.ts` or `server.ts`):
```typescript
// Add health check endpoint
if (url.pathname === '/functions/health') {
  return new Response('OK', { status: 200 })
}
```

## 📝 Additional Resources

- [Railway Documentation](https://docs.railway.app)
- [Railway CLI Reference](https://docs.railway.app/develop/cli)
- [Railway Templates](https://railway.app/templates)
- [Railway Discord Community](https://discord.gg/railway)

## 💡 Tips

1. **Use Railway Templates**: Start with pre-configured templates for common stacks
2. **Monitor Costs**: Check usage and costs in the billing dashboard
3. **Set Up Alerts**: Configure alerts for errors, high usage, or deployments
4. **Use Preview Environments**: Deploy pull requests to preview environments
5. **Backup Data**: Regularly backup any persistent data or databases

---

## 🚦 Quick Start Checklist

- [ ] Push code to GitHub
- [ ] Create Railway account
- [ ] Connect GitHub repository
- [ ] Set environment variables
- [ ] Deploy services
- [ ] Configure custom domains (optional)
- [ ] Set up monitoring alerts
- [ ] Test both services are working
- [ ] Enable automatic deployments

Happy deploying! 🎉
