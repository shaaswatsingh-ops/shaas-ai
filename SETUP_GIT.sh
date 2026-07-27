#!/bin/bash

# Shaas.ai — Git Setup Script
# Run this from /mnt/user-data/outputs/

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Initializing shaas-ai repository"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Initialize git
git init

# Configure git
git config user.email "shaas@example.com"
git config user.name "Shaas AI"

# Add all files
git add .

# Commit
git commit -m "Initial commit: shaas.ai visual prototype

- 7 pages fully implemented
- Design system with CSS custom properties  
- Navigation and footer components
- GSAP animation framework
- Responsive layouts
- Ready for creative direction review"

# Show status
echo ""
echo "✅ Repository initialized"
echo "✅ All files committed"
echo ""
echo "Next steps:"
echo "1. Create repo on GitHub: https://github.com/new"
echo "   Name: shaas-ai"
echo "   Do NOT initialize with README"
echo ""
echo "2. Add remote and push:"
echo "   git remote add origin https://github.com/shaaswatsingh-ops/shaas-ai.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
