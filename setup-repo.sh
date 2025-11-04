#!/bin/bash

# Script to set up demo-app as a separate Git repository

echo "🚀 Setting up demo-app as separate repository..."

# Check if we're in the demo-app directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the demo-app directory"
    exit 1
fi

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: DashPro Demo Store"
    echo "✅ Git repository initialized"
else
    echo "ℹ️  Git repository already exists"
fi

echo ""
echo "✅ Demo app is ready to push to GitHub!"
echo ""
echo "Next steps:"
echo "1. Create a new repository on GitHub (e.g., 'dashpro-demo-store')"
echo "2. Run these commands:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/dashpro-demo-store.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Then deploy to Vercel from the new repository"

