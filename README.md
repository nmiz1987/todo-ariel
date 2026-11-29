# המשימות של אריאל

רשימת משימות בוקר לאריאל. React + Vite + TypeScript.

```bash
npm install
npm run dev        # שרת פיתוח
npm run coverage   # בדיקות + כיסוי (סף 95%)
npm run build      # בנייה ל-dist
```

- המשימות מוגדרות ב-`src/lib/tasks.ts`.
- ההתקדמות נשמרת ב-localStorage של הדפדפן, ומתאפסת בחצות (שעון המכשיר).
- האיורים הם SVG בקוד, ב-`src/illustrations`.
- העלאה ל-Vercel: Vercel מזהה Vite אוטומטית (build: `npm run build`, output: `dist`).
