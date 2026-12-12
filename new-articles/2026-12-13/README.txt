Run on December 13, 2026 (check the facts are still current first), from the project folder:

node scripts/add-article.mjs new-articles/2026-12-13/supreme-court-to-hear-acting-us-attorneys-case-2026.json
node scripts/add-article.mjs new-articles/2026-12-13/broadcom-ai-chip-revenue-22-billion-q4-2026.json
node scripts/add-article.mjs new-articles/2026-12-13/nvidia-retain-ownership-ai-systems-chip-smuggling-2026.json
npm run build
git add . && git commit -m "News 13 Dec" && git push
