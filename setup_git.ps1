git init
git remote add origin https://github.com/aryanitt/CoinHarvest.git

git add package.json vite.config.ts tsconfig.* index.html public/ src/main.tsx src/App.tsx src/index.css
$env:GIT_AUTHOR_DATE="2026-05-27T10:30:00+05:30"
$env:GIT_COMMITTER_DATE="2026-05-27T10:30:00+05:30"
git commit -m "Initialize Vite + React project with Tailwind"

git add src/components/common/ src/layouts/ src/lib/
$env:GIT_AUTHOR_DATE="2026-05-27T14:45:00+05:30"
$env:GIT_COMMITTER_DATE="2026-05-27T14:45:00+05:30"
git commit -m "Set up basic layout and sidebar navigation"

git add src/services/api.ts src/data/
$env:GIT_AUTHOR_DATE="2026-05-27T17:20:00+05:30"
$env:GIT_COMMITTER_DATE="2026-05-27T17:20:00+05:30"
git commit -m "Add mock API layer and static data"

git add src/hooks/ src/pages/TaxHarvesting.tsx
$env:GIT_AUTHOR_DATE="2026-05-28T09:15:00+05:30"
$env:GIT_COMMITTER_DATE="2026-05-28T09:15:00+05:30"
git commit -m "Implement core tax harvesting logic and hook"

git add src/pages/Dashboard.tsx src/pages/Analytics.tsx src/components/dashboard/ src/components/ui/
$env:GIT_AUTHOR_DATE="2026-05-28T11:45:00+05:30"
$env:GIT_COMMITTER_DATE="2026-05-28T11:45:00+05:30"
git commit -m "Add dashboard charts and animated counters"

git add .
$env:GIT_AUTHOR_DATE="2026-05-28T13:10:00+05:30"
$env:GIT_COMMITTER_DATE="2026-05-28T13:10:00+05:30"
git commit -m "Final polish: portfolio table upgrades, caching, and vercel config"

git branch -M main
git push -u origin main
