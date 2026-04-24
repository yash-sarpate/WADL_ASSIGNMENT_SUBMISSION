#!/bin/bash

# Angular Auth App - Automated Setup Script
# This script installs and runs the Angular authentication app

set -e  # Exit on error

echo "=========================================="
echo "Angular Authentication App - Setup"
echo "=========================================="
echo ""

# Check Node.js installation
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo "Please install Node.js v18+ from: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js found: $NODE_VERSION"

# Check npm installation
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm found: $NPM_VERSION"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "🚀 Starting dev server..."
echo "The app will open in your browser at:"
echo "   http://localhost:4200"
echo ""
echo "To stop the server, press Ctrl+C"
echo "=========================================="
echo ""

# Start the dev server
npm start
