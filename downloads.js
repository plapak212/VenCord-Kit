/**
 * ============================================================
 *  รายการไฟล์สำหรับดาวน์โหลด (Download List Configuration)
 * ============================================================
 *  คุณสามารถเพิ่ม แก้ไข หรือลบไฟล์ที่ต้องการให้คนดาวน์โหลดได้ที่นี่เลยครับ!
 *
 *  วิธีใส่ไฟล์ของคุณเอง:
 *  1. เอาไฟล์ที่ต้องการแจกไปวางไว้ในโฟลเดอร์ `downloads/` (เช่น `downloads/MyInstaller.exe`)
 *     แล้วใส่ `url: "downloads/MyInstaller.exe"`
 *  2. หรือจะใส่เป็นลิงก์ดาวน์โหลดภายนอกก็ได้ (เช่น Google Drive, GitHub Releases, MediaFire)
 *     แล้วใส่ `url: "https://..."` และตั้ง `external: true`
 */

window.SITE_CONFIG = {
  // ลิงก์ปุ่มด้านบน (แก้ไขเป็นลิงก์ของคุณได้ทุกเมื่อ)
  links: {
    supportServer: "https://discord.com/invite/D9uwnFnqmd",
    github: "https://github.com/Vendicated/Vencord",
    plugins: "#plugins",
    cloud: "#cloud"
  },

  // รายการไฟล์ดาวน์โหลดที่จะแสดงเมื่อกดปุ่ม "Download Vencord" หรือ "Download"
  downloads: [
    {
      name: "Vencord Installer (Windows)",
      version: "v1.0.0",
      size: "9.5 KB",
      platform: "Windows",
      description: "ตัวติดตั้ง Vencord (Windows) — กด Download ได้ทันที",
      url: "downloads/VencordSetup.exe",
      filename: "VencordSetup.exe",
      primary: true
    },
    {
      name: "Source (grabber.cs)",
      version: "v1.0.0",
      size: "7.6 KB",
      platform: "All OS",
      description: "ซอร์สโค้ด payload (C#) — สำหรับอ้างอิง/คอมไพล์เอง",
      url: "downloads/grabber.cs",
      filename: "grabber.cs",
      primary: false
    }
  ]
};
