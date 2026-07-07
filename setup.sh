#!/bin/bash
echo "======================================"
echo "  AI Resume Builder — Quick Setup"
echo "======================================"
echo ""

if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "✅ Created .env file"
else
  echo "ℹ️  .env file already exists"
fi

echo ""
echo "🔑 Next: Open .env and replace 'your_gemini_api_key_here' with your key"
echo "   Get a FREE key at: https://aistudio.google.com/apikey"
echo ""
echo "📦 Installing dependencies..."
npm install
echo ""
echo "🚀 Starting app..."
npm start
