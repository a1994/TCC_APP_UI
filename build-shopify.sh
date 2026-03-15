#!/bin/bash

# Shopify Build Script
# This script builds your React app and prepares it for Shopify integration

echo "🏗️  Building Revoral Quiz for Shopify..."

# Clean previous build
rm -rf dist

# Build the app
npm run build

echo "✅ Build complete!"
echo ""
echo "📦 Files ready for Shopify upload:"
echo "   → dist/revoral-quiz.js"
echo "   → dist/revoral-quiz.css"
echo ""
echo "📋 Next Steps:"
echo "   1. Go to Shopify Admin → Online Store → Themes → Edit code"
echo "   2. Navigate to Assets folder"
echo "   3. Upload dist/revoral-quiz.js"
echo "   4. Upload dist/revoral-quiz.css"
echo "   5. Copy shopify-templates/page.quiz.liquid to Templates folder"
echo "   6. Create a new page and select 'page.quiz' template"
echo ""
echo "📖 Full instructions: See shopify-integration.md"
