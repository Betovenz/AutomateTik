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
    'บัญชี TikTok ที่จะโพสต์': 'Target TikTok Account',
    'วิธีลงคลิป': 'Publish Mode',
    'โพสต์เลย': 'Post Now',
    'บันทึกร่าง': 'Save Draft',
    'ตะกร้าสินค้า': 'Product Showcase Link',
  };
  const origT = new WeakMap();
  let lang = localStorage.getItem(STORAGE_KEY) === 'th' ? 'th' : 'en';

  function applyLang(next) {
    lang = next === 'th' ? 'th' : 'en';
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const tag = n.parentElement?.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE') continue;
      if (!origT.has(n)) origT.set(n, n.nodeValue);
      const raw = origT.get(n);
      const tr = raw.trim();
      if (tr && lang === 'en' && DICT[tr]) n.nodeValue = raw.replace(tr, DICT[tr]);
      else if (lang === 'th') n.nodeValue = raw;
    }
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
  });
})();
