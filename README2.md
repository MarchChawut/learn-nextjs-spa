# เริ่มโปรเจค SPA ด้วย Next.js

## ตั้งค่าก่อนใช้งาน

1. เปลี่ยน port ของ dev ใน package.json ให้เป็น 4000
   - "dev": "next dev -p 4000"
2. ตั้งค่าให้ output ของ next.config.js เป็น "export"
   - "output": "export",
3. บนไฟล์ layout.tsx ถ้า import "./globals.css"; ขึ้นขีดแดงๆ
   - ให้ declare module -> new file -> global.d.ts -> declare module '\*.css';
4. เมื่อ render -> layout.tsx -> function RootLayout -> การทำงานของ Next.js คือ จะเริ่มจาก app แล้วมองหา page.tsx (จะเอาตัวนี้เป็นหน้าแรก)
   - โยน page.tsx เข้าไปใน children ของ layout.tsx แล้วนำไปแสดงใน body ของ html {children} อัตโนมัติ
5. สร้าง และ เรียกใช้ components
   - สร้าง components/AppLogo.tsx และ เรียกใช้งานบน about
   - สร้าง AppLoading.tsx และ เรียกใช้งานบน page.tsx
     - pnpm add lucide-react
     - เพิ่ม import { Loader } from "lucide-react"; ใน AppLoading.```tsx
       import { Loader } from "lucide-react";

     export default function AppLoading() {
     return (
      <div>
      <Loader className="animate-spin" size={40} />
      </div>
      );
      }
      ```

   - สร้าง AppAds.tsx และ เรียกใช้งานบน page.tsx

6. Rendering components only in the browser
   - สร้าง components/AppAds.tsx และ เรียกใช้งานบน about

   ```tsx
   export default function AppAds() {
     return (
       <main>
         <p>Heavy Component (dynamic loading)</p>
       </main>
     );
   }
   ```

   - ทำ dynamic ใน about/page.tsx
```tsx
const AppAdsDynamic = dynamic(() => import("@/app/components/AppAds"), {
  loading: () => <AppLoading />,
  ssr: false,
});
```
7. จำลองการทำเซิฟเล็กๆ ด้วย npx serve@latest ./out และ เรียกใช้งานบน package.json
   - "start": "npx serve@latest ./out",

8. การทำ nesting layouts (layout ข้างใน folder จะเป็นลูกของ layout ข้างนอก (root)) -> เป็น basic แต่ในบทเรียนนี้จะใช้เป็น multiple root layout คือ มี layout.tsx ของใครของมัน (แยกโฟลเดอร์กัน)
   - โดยจะใช้ Route groups -> (front) หรือ (back) -> () จะไม่เป็นการสร้าง route -> ในแต่ละโฟลเดอร์ก็จะสามารถสร้าง root layout ของตัวเองได้ ไม่กระทบกัน