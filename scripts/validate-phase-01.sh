#!/bin/bash
# Phase 01: Project Setup Validation Script

set -e

echo "🔍 Starting Phase 01 Validation..."

# 1. TypeScript Strict Mode & Path Aliases
echo "🧪 Checking TypeScript (Strict Mode)..."
npx tsc --noEmit
echo "✅ TypeScript check passed."

# 2. ESLint Cleanliness
echo "🧪 Checking ESLint..."
npm run lint
echo "✅ ESLint check passed."

# 3. Path Aliases (@/ -> src/)
echo "🧪 Checking Path Aliases (@/)..."
grep -q '"@/\*": \["./src/\*"\]' tsconfig.app.json
echo "✅ Path aliases found in tsconfig.app.json."

# 4. Design Tokens & CSS Variables
echo "🧪 Checking CSS Variables in src/index.css..."
grep -q -- "--navy: #061b31;" src/index.css
grep -q -- "--body: #64748d;" src/index.css
echo "✅ Design tokens found in src/index.css."

# 5. Tailwind Configuration
echo "🧪 Checking tailwind.config.ts..."
grep -q "stripe-standard" tailwind.config.ts
echo "✅ Stripe-inspired shadows found in tailwind.config.ts."

# 6. Inter Font & ss01
echo "🧪 Checking Inter font and ss01 config..."
grep -q "font-family: 'Inter'" src/index.css
grep -q '"ss01" 1' src/index.css
echo "✅ Inter font and stylistic set ss01 configured."

# 7. Shadcn UI Components
echo "🧪 Checking Shadcn UI components..."
ls src/components/ui/button.tsx
ls src/components/ui/card.tsx
echo "✅ Shadcn UI components found."

# 8. Feature Structure
echo "🧪 Checking Feature Structure..."
ls -d src/features/detail
ls -d src/features/history
ls -d src/features/integrations
ls -d src/features/review
echo "✅ Feature folders exist."

# 9. Build Verification
echo "🧪 Verifying production build..."
npm run build
echo "✅ Build successful."

echo "🎉 Phase 01 Validation Complete! All checks passed."
