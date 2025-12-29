const article = document.querySelector('article');
const stats = document.getElementById('stats');
const shareBtn = document.getElementById('shareBtn');
const themeBtn = document.getElementById('themeBtn');
const qrModal = document.getElementById('qrModal');
const copyQrBtn = document.getElementById('copyQrBtn');
const htmlRoot = document.documentElement;
let qrObject = null;

// --- 1. EVENT LISTENERS ---
const debouncedSave = debounce(500, save);
article.addEventListener('input', () => { updateStats(); debouncedSave(); });
article.focus();

// --- 2. QR CODE LOGIC ---
function initQR() {
    if(!qrObject && document.getElementById("qrcode")) {
        qrObject = new QRCode(document.getElementById("qrcode"), {
            width: 200, height: 200, colorDark : "#000000", colorLight : "#ffffff", correctLevel : QRCode.CorrectLevel.M
        });
    }
}

function updateQR(url) {
    if (!qrObject) initQR();
    if (qrObject) {
        if(url.length > 2500) { console.warn("URL too long for QR"); } 
        else { qrObject.clear(); qrObject.makeCode(url); }
    }
}

function openQR() { qrModal.classList.add('active'); }
function closeQR(e) { if (e.target === qrModal) qrModal.classList.remove('active'); }

// QR Actions
function saveQR() {
    const img = document.querySelector('#qrcode img');
    if (img) {
        const link = document.createElement('a');
        link.download = 'lynk-qr.jpg';
        link.href = img.src;
        link.click();
    }
}

async function copyQR() {
    const img = document.querySelector('#qrcode img');
    if (!img) return;
    try {
        const response = await fetch(img.src);
        const blob = await response.blob();
        await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
        
        const originalText = copyQrBtn.innerText;
        copyQrBtn.innerText = "Copied!";
        copyQrBtn.style.color = "#10b981";
        setTimeout(() => {
            copyQrBtn.innerText = originalText;
            copyQrBtn.style.color = "";
        }, 2000);
    } catch (err) {
        console.error('Failed to copy image: ', err);
        alert("Couldn't copy image. Your browser might not support this feature.");
    }
}

// --- 3. THEME LOGIC ---
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlRoot.classList.add('dark');
    } else { htmlRoot.classList.remove('dark'); }
    updateThemeIcon();
}

function toggleTheme() {
    const isDark = htmlRoot.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const isDark = htmlRoot.classList.contains('dark');
    themeBtn.innerText = isDark ? "🌙" : "☀️";
}
initTheme();

// --- 4. STATS & PERSISTENCE ---
function updateStats() {
    const text = article.innerText || "";
    const chars = text.length;
    const words = chars === 0 ? 0 : text.trim().split(/\s+/).length;
    stats.innerText = `${words} w · ${chars} c`;
}

addEventListener('DOMContentLoaded', () => { load(); initQR(); })
addEventListener('hashchange', load)
addEventListener('load', () => new MutationObserver(debouncedSave).observe(article, {attributeFilter: ['style']}))
addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') { e.preventDefault(); download(); }
    if (e.key === "Escape" && qrModal.classList.contains('active')) { qrModal.classList.remove('active'); }
})

async function copyLink() {
    await save();
    navigator.clipboard.writeText(window.location.href).then(() => {
        const originalText = shareBtn.innerText;
        shareBtn.innerText = "Copied!";
        shareBtn.style.color = "#10b981"; 
        setTimeout(() => { shareBtn.innerText = originalText; shareBtn.style.color = ""; }, 2000);
    });
}

async function load() {
    try {
        if (location.hash !== '') await set(location.hash)
        else { await set(localStorage.getItem('hash') ?? ''); if (article.textContent) history.replaceState({}, '', await get()) }
    } catch (e) { article.textContent = ''; article.removeAttribute('style') }
    updateTitle(); updateStats();
}

async function save() {
    const hash = await get()
    if (location.hash !== hash) history.replaceState({}, '', hash)
    try { localStorage.setItem('hash', hash) } catch (e) {}
    updateTitle(); updateQR(window.location.href); 
}

async function set(hash) {
    if (!hash) return
    const [content, style] = (await decompress(hash.slice(1))).split('\x00')
    article.textContent = content
    if (style) article.setAttribute('style', style)
    updateStats()
}

async function get() {
    const style = article.getAttribute('style')
    const content = article.textContent + (style !== null ? '\x00' + style : '')
    return '#' + await compress(content)
}

function updateTitle() {
    const match = article.textContent.match(/^\n*#(.+)\n/)
    document.title = match?.[1] ?? 'Lynk - Write it, Link it, Share it'
}

// --- 5. UTILS ---
async function compress(string) {
    const byteArray = new TextEncoder().encode(string)
    const stream = new CompressionStream('deflate-raw')
    const writer = stream.writable.getWriter()
    writer.write(byteArray)
    writer.close(); const buffer = await new Response(stream.readable).arrayBuffer()
    return new Uint8Array(buffer).toBase64({alphabet: 'base64url'})
}

async function decompress(b64) {
    const byteArray = Uint8Array.fromBase64(b64, {alphabet: 'base64url'})
    const stream = new DecompressionStream('deflate-raw')
    const writer = stream.writable.getWriter()
    writer.write(byteArray)
    writer.close(); const buffer = await new Response(stream.readable).arrayBuffer()
    return new TextDecoder().decode(buffer)
}

function debounce(ms, fn) {
    let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms) }
}

async function download() {
    updateTitle()
    const blob = new Blob([article.innerText], {type: 'text/plain'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = (document.title || 'lynk-note') + '.txt'; a.click()
    URL.revokeObjectURL(url)
}