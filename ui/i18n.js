(() => {
  const STORAGE_KEY = 'automatetik_ui_lang';
  const DICT = {
    'พับเมนู': 'Collapse Menu',
    'โพสต์มือถือ': 'Mobile Post',
    'โพสต์ผ่านเว็บ': 'Web Post',
    'วิดีโอ': 'Videos',
    'มือถือที่เชื่อมต่อ': 'Connected Devices',
    'ช่อง Tiktok': 'TikTok Channels',
    'ดึง Showcase': 'Fetch Showcase',
    'ตั้งค่า Prompt': 'Prompt Settings',
    'คิวเจนวิดีโอ': 'Video Gen Queue',
    'ประวัติ/ผลงาน': 'History / Output',
    'คิวโพสต์ผ่านอุปกรณ์ Android ทุกช่อง': 'Android Multi-Channel Post Queue',
    'กำลังตรวจ Extension...': 'Checking Extension...',
    'ซ่อน offline': 'Hide Offline',
    'เลือก channel ทางซ้ายเพื่อดูคิว': 'Select a channel on the left to view its queue',
    'ตั้งเวลา': 'Schedule',
    'ห่างกัน': 'Interval',
    'นาที': 'min',
    'เลือกช่องที่จะโพสต์': 'Select Channels to Post',
    'สแกนหา Account': 'Scan Accounts',
    'ตั้งค่า API': 'API Settings',
    'กำลังโหลดช่อง...': 'Loading channels...',
    'ตั้งค่าการโพสต์': 'Post Settings',
    'เลือกบัญชี คลิป และรูปแบบการโพสต์': 'Select account, clips, and publishing mode',
    'บัญชี TikTok ที่จะโพสต์': 'Target TikTok Account',
    'เลือกช่องจากแถบ TikTok Channel ทางซ้าย': 'Select a channel from the TikTok Channel sidebar',
    'วิธีลงคลิป': 'Publish Mode',
    'โพสต์เลย': 'Post Now',
    'บันทึกร่าง': 'Save Draft',
    'เวลาที่จะโพสต์ (คลิปถัดไปเว้นตามระยะห่าง)': 'Scheduled Time (subsequent clips spaced by interval)',
    'ตะกร้าสินค้า': 'Product Showcase Link',
    'เปิดตะกร้า — ปักสินค้าลงในโพสต์': 'Enable Showcase — Pin product to post',
    'เปิดไว้ ระบบจะดึงสินค้าจาก Showcase แล้วจับคู่กับวิดีโอให้เองตอนกด "Add to Tiktok"': 'When enabled, matches products from your Showcase automatically when adding to TikTok.',
    'ตัวเลือกเพิ่มเติม': 'Additional Options',
    'ติดป้าย AI-generated': 'Label as AI-generated',
    'เปิดเผยเนื้อหาโปรโมท (Your brand)': 'Disclose promotional content (Your brand)',
    'คิวงานโพสต์': 'Post Queue',
    'ยังไม่มีงานในคิว': 'No jobs in queue',
    'ลองใหม่ที่ไม่สำเร็จ': 'Retry Failed',
    'ล้างคิว': 'Clear Queue',
    'ใส่ API key ไว้ให้ AI คิดแคปชั่นและแฮชแท็กตอนโพสต์ — ใช้ร่วมกันทุกช่อง TikTok': 'Add an API key for AI caption & hashtag generation across all TikTok channels',
    'ให้ AI คิดแคปชั่นและแฮชแท็ก': 'AI Caption & Hashtag Generator',
    'เปิดใช้งาน — ตอนกด "Add to Tiktok" จะเอาชื่อสินค้าไปให้ AI คิดแคปชั่น + แฮชแท็กขายของ แล้วแสดงบนการ์ดคิว': 'Enabled — Clicking "Add to Tiktok" generates a sales caption + hashtags from the product name',
    'ปิดอยู่ = ใช้ชื่อสินค้าเป็นแคปชั่น เหมือนหน้า All Channels': 'Disabled = Uses product name directly as caption',
    'ผู้ให้บริการที่ใช้': 'Active Provider',
    'ยังไม่ได้ตั้งค่า': 'Not Configured',
    'ลบคีย์': 'Remove Key',
    'ทดสอบ API': 'Test API',
    'บันทึก': 'Save',
    'อุปกรณ์ที่ยังไม่ได้ผูกเป็น Device Channel': 'Unbound Devices',
    'เลือก ลบ และตรวจสถานะวิดีโอในโฟลเดอร์': 'Select, delete, and inspect videos in folder',
    'วิดีโอที่ลงเสร็จแล้วในโฟลเดอร์ Bin': 'Posted Videos in Bin Folder',
    'ลบถาวร': 'Delete Permanently',
    'แสดงเฉพาะโฟลเดอร์ที่เลือก': 'Show selected folder only',
    'ติดตามการโอนวิดีโอ การโพสต์ และ error ล่าสุด': 'Monitor video transfers, posts, and recent errors',
    'เปิด': 'Open',
    'ตั้งชื่อ channel สำหรับ UDID ที่เลือก': 'Set channel name for selected UDID',
    'ใส่ path โฟลเดอร์วิดีโอ ระบบจะ scan จาก path นี้โดยตรง': 'Enter video folder path to scan directly',
    'ยืนยันการลบ': 'Confirm Deletion',
    'วิดีโอจะถูกลบออกจากโฟลเดอร์จริง': 'Videos will be permanently deleted from disk',
    'ยกเลิก': 'Cancel',
    'เลือกการตั้งเวลา': 'Schedule Scope',
    'ใช้เวลาที่กรอกไว้กับทุก Channel หรือเฉพาะ Channel ปัจจุบัน': 'Apply the entered schedule to all channels or current channel only?',
    'เฉพาะ Channel ปัจจุบัน': 'Current Channel Only',
    'ทุก Channel': 'All Channels',
  };
  const PH = {
    'ชื่อช่อง': 'Channel name',
    'เว้น (นาที)': 'Interval (min)',
    'เช่น ช่องที่ 1': 'e.g. Channel 1',
  };
  const origT = new WeakMap();
  const origP = new WeakMap();
  let lang = localStorage.getItem(STORAGE_KEY) === 'th' ? 'th' : 'en';
  let applying = false;

  function translateTree(root) {
    applying = true;
    try {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        const tag = n.parentElement?.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') continue;
        if (!origT.has(n)) origT.set(n, n.nodeValue);
        const raw = origT.get(n);
        const tr = raw.trim();
        if (tr && lang === 'en' && DICT[tr]) n.nodeValue = raw.replace(tr, DICT[tr]);
        else if (lang === 'th') n.nodeValue = raw;
      }
      root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
        if (!origP.has(el)) origP.set(el, el.getAttribute('placeholder') || '');
        const raw = origP.get(el);
        el.setAttribute('placeholder', lang === 'en' && PH[raw] ? PH[raw] : raw);
      });
    } finally {
      applying = false;
    }
  }

  function applyLang(next) {
    lang = next === 'th' ? 'th' : 'en';
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    translateTree(document.body);
    const th = document.getElementById('at-lang-th');
    const en = document.getElementById('at-lang-en');
    if (th && en) {
      th.style.background = lang === 'th' ? '#fe2c55' : 'transparent';
      th.style.color = lang === 'th' ? '#fff' : '#94a3b8';
      en.style.background = lang === 'en' ? '#fe2c55' : 'transparent';
      en.style.color = lang === 'en' ? '#fff' : '#94a3b8';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const hdr = document.querySelector('header, .topbar, .status-bar, body > div');
    if (hdr && !document.getElementById('at-lang-toggle')) {
      const box = document.createElement('div');
      box.id = 'at-lang-toggle';
      box.style.cssText = 'display:inline-flex;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:2px;gap:2px;margin-left:auto;';
      box.innerHTML =
        '<button type="button" id="at-lang-th" style="border:none;padding:4px 8px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;">TH</button>' +
        '<button type="button" id="at-lang-en" style="border:none;padding:4px 8px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;">ENG</button>';
      hdr.appendChild(box);
      document.getElementById('at-lang-th').addEventListener('click', () => applyLang('th'));
      document.getElementById('at-lang-en').addEventListener('click', () => applyLang('en'));
    }
    applyLang(lang);
    new MutationObserver(() => {
      if (!applying && lang === 'en') translateTree(document.body);
    }).observe(document.body, { childList: true, subtree: true });
  });
})();
