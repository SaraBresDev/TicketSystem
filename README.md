# מערכת קריאות שירות (Tickets)

מערכת לניהול קריאות תמיכה: צד שרת ב-ASP.NET Core Web API עם Entity Framework Core ו-SQLite, וצד לקוח ב-React עם TypeScript.

## דרישות מוקדמות

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) בגרסה 20.19 ומעלה (או 22.12 ומעלה)
- כלי EF Core לשורת הפקודה:
  ```
  dotnet tool install --global dotnet-ef
  ```

## הרצת השרת

```
cd TicketSystem.Api
dotnet ef database update
dotnet run
```

- הפקודה `dotnet ef database update` יוצרת את קובץ מסד הנתונים `TicketSystem.db` מתוך ה-Migrations. צריך להריץ אותה פעם אחת בלבד.
- השרת עולה בכתובת `http://localhost:5186`.

## הרצת הלקוח

בטרמינל נוסף, כשהשרת רץ:

```
cd ticket-system-client
npm install
npm run dev
```

הלקוח עולה בכתובת `http://localhost:5173`.

## API

| פעולה | בקשה | תשובות |
|---|---|---|
| שליפת כל הקריאות, עם סינון אופציונלי | `GET /api/tickets?status=Open&priority=High` | 200 |
| שליפת קריאה לפי מזהה | `GET /api/tickets/{id}` | 200, 404 |
| פתיחת קריאה חדשה | `POST /api/tickets` | 201, 400 |
| עדכון סטטוס | `PATCH /api/tickets/{id}/status` | 200, 400, 404 |
| מחיקת קריאה | `DELETE /api/tickets/{id}` | 204, 404 |

בקשות לדוגמה לבדיקה ידנית נמצאות בקובץ `TicketSystem.Api/TicketSystem.Api.http` (דורש את התוסף REST Client ב-VS Code).

## מבנה הפרויקט

```
TicketSystem.Api/
├── Controllers/   קבלת בקשות HTTP והחזרת קודי סטטוס
├── Services/      לוגיקה עסקית וגישה לנתונים (ממשק + מימוש)
├── DTOs/          אובייקטים לקלט ופלט של ה-API, כולל ולידציה
├── Entities/      ישות Ticket ו-enums
├── Data/          DbContext
└── Migrations/

ticket-system-client/src/
├── api/           קריאות לשרת
├── components/    טופס פתיחת קריאה וסרגל סינון
├── types/         טיפוסים התואמים ל-DTOs בשרת
└── App.tsx        ניהול state, טעינה ושגיאות
```

