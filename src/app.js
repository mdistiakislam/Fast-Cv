// FAST CV - single-page A4 CV builder. Developed by Md. Istiak Islam.
// No sign-up: CV data is saved only in the browser (localStorage).
// Vector Brand SVGs & Platform Specifications
const OFFICIAL_PLATFORMS = [
    {
        id: 'linkedin',
        label: 'LinkedIn',
        color: '#0a66c2',
        prefix: 'linkedin.com/in/',
        placeholder: 'in/username or full link',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`
    },
    {
        id: 'github',
        label: 'GitHub',
        color: '#181717',
        prefix: 'github.com/',
        placeholder: 'username or github.com/username',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`
    },
    {
        id: 'portfolio',
        label: 'Portfolio / Web',
        color: '#2563eb',
        prefix: '',
        placeholder: 'yourportfolio.dev',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
    },
    {
        id: 'x',
        label: 'X (Twitter)',
        color: '#000000',
        prefix: 'x.com/',
        placeholder: '@handle or x.com/handle',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
    },
    {
        id: 'youtube',
        label: 'YouTube',
        color: '#ff0000',
        prefix: 'youtube.com/@',
        placeholder: '@channel or channel link',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
    },
    {
        id: 'behance',
        label: 'Behance',
        color: '#1769ff',
        prefix: 'behance.net/',
        placeholder: 'behance.net/username',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M8.228 15.01c.412 0 .783-.042 1.113-.127.33-.085.608-.22.833-.404.226-.185.397-.425.513-.721.117-.297.175-.664.175-1.103 0-.466-.073-.85-.22-1.152a1.99 1.99 0 0 0-.638-.772 2.373 2.373 0 0 0-.97-.394 5.097 5.097 0 0 0-1.226-.128H4.63v4.8h3.598zm-.397-6.52c.338 0 .647-.035.926-.104.28-.07.514-.18.704-.33.19-.15.334-.343.431-.58.098-.236.147-.53.147-.88 0-.374-.055-.678-.166-.913a1.69 1.69 0 0 0-.472-.638 2.27 2.27 0 0 0-.741-.36 4.316 4.316 0 0 0-.97-.098H4.63v3.903h3.201zm6.91 4.544c.094.407.27.74.529 1 .258.26.58.452.965.576.386.124.83.186 1.332.186.634 0 1.187-.132 1.66-.395.472-.263.818-.588 1.037-.975h2.47c-.368.995-.972 1.782-1.813 2.361-.84.58-1.929.87-3.266.87-1.026 0-1.93-.177-2.712-.53-.783-.353-1.433-.846-1.95-1.478-.518-.633-.902-1.393-1.153-2.28-.25-.888-.376-1.874-.376-2.959 0-1.071.127-2.049.38-2.934.254-.886.643-1.644 1.168-2.275.524-.63 1.183-1.118 1.977-1.464.793-.346 1.705-.519 2.735-.519 1.096 0 2.038.196 2.825.589.787.392 1.431.928 1.932 1.608.5.68.847 1.48 1.04 2.436.192.956.24 1.996.143 3.121H14.73c.004.38.074.743.211 1.088zm4.764-2.82c-.04-.423-.153-.778-.34-1.066a2.025 2.025 0 0 0-.756-.69 2.518 2.518 0 0 0-1.082-.266c-.464 0-.872.095-1.223.284a2.235 2.235 0 0 0-.796.757c-.207.316-.319.643-.336.981h4.533zM15.42 5.064h4.484V6.28H15.42V5.064zM2 2h6.793c1.077 0 1.99.112 2.74.337.75.224 1.35.549 1.8.974.45.426.77.962.96 1.608.19.646.286 1.408.286 2.286 0 .622-.09 1.173-.27 1.653a4.26 4.26 0 0 1-.77 1.348 4.22 4.22 0 0 1-1.196.953c-.497.268-1.05.45-1.66.546.772.133 1.442.38 2.01.741.568.361 1.018.82 1.35 1.378.332.558.498 1.25.498 2.076 0 .977-.123 1.802-.37 2.476a4.877 4.877 0 0 1-1.076 1.767 5.485 5.485 0 0 1-1.787 1.134c-.722.277-1.572.416-2.551.416H2V2z"/></svg>`
    },
    {
        id: 'dribbble',
        label: 'Dribbble',
        color: '#ea4c89',
        prefix: 'dribbble.com/',
        placeholder: 'dribbble.com/username',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.118-10.424c-.388-.124-2.738-.85-5.52-.392.12.33.232.663.336 1 .054.175.105.352.155.53 2.946-.226 4.707-.942 5.029-1.138zm-1.134-2.85c-.47-.024-2.905-.084-5.69 1.054a26.115 26.115 0 0 0-4.04-4.887c2.518-1.782 5.61-2.457 8.57-1.838.486 1.74.884 3.66 1.16 5.671zm-9.014-4.702a24.12 24.12 0 0 1 3.824 4.584c-3.834 1.343-7.532 1.39-8.318 1.39h-.024c.05-.13.104-.26.16-.39 1.066-2.416 2.584-4.323 4.358-5.584zm-6.275 7.428c.677 0 3.73-.03 7.37-1.226.47 1.026.883 2.115 1.236 3.257-3.95 1.258-7.394 3.518-8.156 4.053-.518-1.764-.72-3.766-.45-6.084zm2.14 7.625c.677-.478 3.666-2.443 7.46-3.567.925 2.52 1.48 5.176 1.636 6.035-3.69 1.15-7.46.213-9.096-2.468zm10.686 1.408c-.143-.76-.643-3.15-1.505-5.56 2.54-.45 4.73.195 5.104.316-.484 2.21-1.87 4.093-3.6 5.244z"/></svg>`
    },
    {
        id: 'instagram',
        label: 'Instagram',
        color: '#e4405f',
        prefix: 'instagram.com/',
        placeholder: 'instagram.com/username',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`
    },
    {
        id: 'telegram',
        label: 'Telegram',
        color: '#26a5e4',
        prefix: 't.me/',
        placeholder: 't.me/username',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`
    },
    {
        id: 'medium',
        label: 'Medium',
        color: '#000000',
        prefix: 'medium.com/@',
        placeholder: '@username or medium link',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>`
    },
    {
        id: 'leetcode',
        label: 'LeetCode',
        color: '#ffa116',
        prefix: 'leetcode.com/',
        placeholder: 'leetcode.com/username',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .666-1.797l3.855-4.128 4.908-5.263a1.376 1.376 0 0 0-.986-2.348zm-1.895 10.59a1.38 1.38 0 0 0-1.378 1.38v.006c0 .762.617 1.38 1.38 1.38h9.034a1.38 1.38 0 0 0 1.379-1.38v-.006a1.38 1.38 0 0 0-1.38-1.38H11.588z"/></svg>`
    },
    {
        id: 'facebook',
        label: 'Facebook',
        color: '#1877f2',
        prefix: 'facebook.com/',
        placeholder: 'facebook.com/username',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`
    },
    {
        id: 'other',
        label: 'Other Link / Blog',
        color: '#64748b',
        prefix: '',
        placeholder: 'https://...',
        svg: `<svg class="w-3.5 h-3.5 inline-block shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>`
    }
];

// App State
let currentZoom = 0.8;
let currentLayout = 'modern-sidebar';
let currentFont = "'Plus Jakarta Sans', sans-serif";
let currentMarginPreset = 'standard';
let currentBulletStyle = 'disc';
let currentDateFormat = 'mon-yyyy';
let isQRVisible = true;
let currentQRType = 'vcard';
let photoDataUrl = null;
let photoShape = 'shape-rounded';
let isPhotoVisible = true;
let debounceTimer = null;
let qrCodeInstances = {};
let qrTimer = null;
let zoomManual = false;
let lastExportTrigger = null;

// Color Themes
const THEMES = {
    sapphire: { sidebarBg: '#1e293b', sidebarTxt: '#ffffff', accent: '#2563eb' },
    emerald: { sidebarBg: '#064e3b', sidebarTxt: '#f0fdf4', accent: '#059669' },
    coral: { sidebarBg: '#18181b', sidebarTxt: '#ffffff', accent: '#f43f5e' },
    amethyst: { sidebarBg: '#3b0764', sidebarTxt: '#faf5ff', accent: '#9333ea' },
    amber: { sidebarBg: '#451a03', sidebarTxt: '#fffbeb', accent: '#d97706' },
    monochrome: { sidebarBg: '#0f172a', sidebarTxt: '#ffffff', accent: '#334155' }
};

// Safe DOM Helper Utilities (Null-safe)
function safeSetText(id, text) {
    const el = document.getElementById(id);
    if (el) {
        el.innerText = text !== undefined && text !== null ? text : '';
    }
}

function safeSetHtml(id, html) {
    const el = document.getElementById(id);
    if (el) {
        el.innerHTML = html !== undefined && html !== null ? html : '';
    }
}

function safeGetValue(id, fallback = '') {
    const el = document.getElementById(id);
    return el && typeof el.value === 'string' ? el.value : fallback;
}

function escapeHtml(value) {
    return String(value === undefined || value === null ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function icon(name, cls = 'w-4 h-4') {
    return `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

function todayLong() {
    return new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Debounced synchronization for smooth typing & responsive rendering
function scheduleSync() {
    if (debounceTimer) cancelAnimationFrame(debounceTimer);
    debounceTimer = requestAnimationFrame(() => {
        sync();
        saveToLocalStorage();
    });
}

// Initialize Application on DOM Ready
window.addEventListener('DOMContentLoaded', () => {
    const isDark = localStorage.getItem('fastcv_darkmode') === 'true';
    document.documentElement.classList.toggle('dark', isDark);
    updateThemeToggleUI(isDark);

    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    updateDateFormatExamples();
    const inDate = document.getElementById('inDate');
    if (inDate) inDate.placeholder = 'e.g. ' + todayLong();

    loadSavedData();
    // Old sample data hardcoded this declaration date; refresh it to today.
    if (inDate && inDate.value.trim() === '29 August 2026') inDate.value = todayLong();
    if (document.querySelectorAll('#workList > div').length === 0) {
        loadSampleData(true);
    } else {
        sync();
    }
    updateStyling();
    requestAnimationFrame(() => fitPreviewToWidth());

    window.addEventListener('resize', () => {
        if (!zoomManual) fitPreviewToWidth();
    }, { passive: true });

    document.addEventListener('click', (e) => {
        const container = document.getElementById('exportDropdownContainer');
        if (container && !container.contains(e.target)) closeExportMenu();
        const bar = document.getElementById('customColorBar');
        const btn = document.getElementById('btnCustomColors');
        if (bar && !bar.classList.contains('hidden') && !bar.contains(e.target) && btn && !btn.contains(e.target)) {
            closeCustomColorBar();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const menu = document.getElementById('exportMenu');
            if (menu && !menu.classList.contains('hidden')) { closeExportMenu(true); return; }
            const bar = document.getElementById('customColorBar');
            if (bar && !bar.classList.contains('hidden')) { closeCustomColorBar(true); return; }
            const drawer = document.getElementById('drawerActionVerbs');
            if (drawer && !drawer.classList.contains('hidden')) closeActionVerbsDrawer(true);
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            downloadPDF();
        }
    });
});

function updateDateFormatExamples() {
    const sel = document.getElementById('selectDateFormat');
    if (!sel) return;
    const today = todayLong();
    const labels = {
        'mon-yyyy': 'Mon YYYY', 'month-yyyy': 'Month YYYY', 'yyyy-mm': 'YYYY-MM',
        'mm-yyyy': 'MM/YYYY', 'yyyy': 'YYYY', 'dd-month-yyyy': 'DD Month YYYY',
        'dd-mm-yyyy': 'DD/MM/YYYY', 'original': 'Original / Custom'
    };
    Array.from(sel.options).forEach(opt => {
        const base = labels[opt.value] || opt.textContent;
        opt.textContent = opt.value === 'original' ? base : `${base} (${formatSingleDate(today, opt.value)})`;
    });
}

// Dropdown Handlers
function toggleExportMenu() {
    const menu = document.getElementById('exportMenu');
    const btn = document.getElementById('btnExportDropdown');
    if (!menu) return;
    const opening = menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    if (btn) btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    if (opening) lastExportTrigger = btn;
}

function closeExportMenu(returnFocus = false) {
    const menu = document.getElementById('exportMenu');
    const btn = document.getElementById('btnExportDropdown');
    if (menu) menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (returnFocus && lastExportTrigger) lastExportTrigger.focus();
}

// Modern Dark/Light Mode Toggle Switch
function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark');
    updateThemeToggleUI(isDark);
    localStorage.setItem('fastcv_darkmode', isDark ? 'true' : 'false');
}

function updateThemeToggleUI(isDark) {
    const sunIcon = document.getElementById('themeSunIcon');
    const moonIcon = document.getElementById('themeMoonIcon');
    if (sunIcon) sunIcon.classList.toggle('hidden', isDark);
    if (moonIcon) moonIcon.classList.toggle('hidden', !isDark);
}

// Mobile View Mode Switcher
function setViewMode(mode) {
    const editor = document.getElementById('editorPane');
    const preview = document.getElementById('previewPane');
    const btnEd = document.getElementById('tabBtnEditor');
    const btnPr = document.getElementById('tabBtnPreview');

    if (mode === 'editor') {
        if (editor) editor.classList.remove('hidden');
        if (preview) preview.classList.add('hidden');
        if (btnEd) btnEd.className = "flex-1 sm:flex-none px-4 min-h-[44px] rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm transition flex items-center justify-center gap-1.5";
        if (btnPr) btnPr.className = "flex-1 sm:flex-none px-4 min-h-[44px] rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition flex items-center justify-center gap-1.5";
    } else {
        if (editor) editor.classList.add('hidden');
        if (preview) preview.classList.remove('hidden');
        if (btnPr) btnPr.className = "flex-1 sm:flex-none px-4 min-h-[44px] rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm transition flex items-center justify-center gap-1.5";
        if (btnEd) btnEd.className = "flex-1 sm:flex-none px-4 min-h-[44px] rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition flex items-center justify-center gap-1.5";
        fitPreviewToWidth();
    }
}

// Zoom & Scaling Engine
function initResponsiveZoom() {
    fitPreviewToWidth();
}

function adjustZoom(delta) {
    zoomManual = true;
    currentZoom = Math.max(0.3, Math.min(1.4, currentZoom + delta));
    applyZoom();
}

function resetZoom() {
    zoomManual = true;
    currentZoom = 1.0;
    applyZoom();
}

function fitPreviewToWidth() {
    const viewport = document.getElementById('previewViewport');
    if (!viewport || viewport.clientWidth === 0) return;
    zoomManual = false;
    const containerWidth = viewport.clientWidth - 28;
    currentZoom = Math.max(0.3, Math.min(1.2, containerWidth / 794));
    applyZoom();
}

function applyZoom() {
    const wrapper = document.getElementById('scaleWrapper');
    const label = document.getElementById('zoomLabel');
    const sheet = document.getElementById('cv-render');
    if (wrapper && sheet) {
        wrapper.style.width = `${794 * currentZoom}px`;
        wrapper.style.height = `${1123 * currentZoom}px`;
        wrapper.style.flexShrink = '0';
        sheet.style.transform = `scale(${currentZoom})`;
        sheet.style.transformOrigin = 'top left';
    }
    if (label) label.innerText = `${Math.round(currentZoom * 100)}%`;
}

// Layout Switcher
function changeLayout(layoutName) {
    currentLayout = layoutName;
    const modern = document.getElementById('layout-modern-sidebar');
    const exec = document.getElementById('layout-executive-header');
    const ats = document.getElementById('layout-minimal-ats');
    
    if (modern) modern.classList.toggle('hidden', layoutName !== 'modern-sidebar');
    if (exec) exec.classList.toggle('hidden', layoutName !== 'executive-header');
    if (ats) ats.classList.toggle('hidden', layoutName !== 'minimal-ats');
    
    sync();
    updateStyling();
    saveToLocalStorage();
}

// Font Switcher
function changeFont(fontFamily) {
    currentFont = fontFamily.includes('Hind Siliguri') || fontFamily.includes('Noto Sans Bengali')
        ? fontFamily
        : fontFamily.replace(/, (sans-serif|serif|monospace)$/, ", 'Hind Siliguri', 'Noto Sans Bengali', $1");
    const render = document.getElementById('cv-render');
    if (render) render.style.fontFamily = fontFamily;
    saveToLocalStorage();
}

// PDF Margin Presets Switcher
function changeMarginPreset(preset) {
    currentMarginPreset = preset || 'standard';
    const render = document.getElementById('cv-render');
    if (render) {
        render.classList.remove('cv-margin-compact', 'cv-margin-standard', 'cv-margin-relaxed');
        render.classList.add(`cv-margin-${currentMarginPreset}`);
    }
    scheduleSync();
}

// Bullet Point Style Switcher
function changeBulletStyle(style) {
    currentBulletStyle = style || 'disc';
    const render = document.getElementById('cv-render');
    if (render) {
        render.classList.remove(
            'cv-bullet-disc',
            'cv-bullet-dash',
            'cv-bullet-arrow',
            'cv-bullet-diamond',
            'cv-bullet-check',
            'cv-bullet-square',
            'cv-bullet-number'
        );
        render.classList.add(`cv-bullet-${currentBulletStyle}`);
    }
    scheduleSync();
}

// Date Formatting Engine
const MONTH_NAMES_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_NAMES_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function changeDateFormat(format) {
    currentDateFormat = format || 'mon-yyyy';
    scheduleSync();
    saveToLocalStorage();
}

function parseAnyDate(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return null;
    const clean = dateStr.trim();
    if (!clean) return null;
    if (/^(present|current|now|ongoing|today)$/i.test(clean)) {
        return { isPresent: true, raw: clean };
    }

    // Try YYYY-MM-DD or YYYY-MM
    let match = clean.match(/^(\d{4})[-\/\.](\d{1,2})(?:[-\/\.](\d{1,2}))?$/);
    if (match) {
        return {
            year: parseInt(match[1], 10),
            month: parseInt(match[2], 10),
            day: match[3] ? parseInt(match[3], 10) : null
        };
    }

    // Try DD-MM-YYYY or MM/YYYY
    match = clean.match(/^(\d{1,2})[-\/\.](\d{1,2})[-\/\.](\d{4})$/);
    if (match) {
        return {
            day: parseInt(match[1], 10),
            month: parseInt(match[2], 10),
            year: parseInt(match[3], 10)
        };
    }

    // Try MM/YYYY
    match = clean.match(/^(\d{1,2})[-\/\.](\d{4})$/);
    if (match) {
        return {
            month: parseInt(match[1], 10),
            year: parseInt(match[2], 10),
            day: null
        };
    }

    // Try YYYY only
    match = clean.match(/^(\d{4})$/);
    if (match) {
        return {
            year: parseInt(match[1], 10),
            month: null,
            day: null
        };
    }

    // Try text like "Aug 2022", "August 2022", "29 August 2026"
    for (let i = 0; i < 12; i++) {
        const shortName = MONTH_NAMES_SHORT[i].toLowerCase();
        const fullName = MONTH_NAMES_FULL[i].toLowerCase();
        const lower = clean.toLowerCase();

        if (lower.includes(shortName) || lower.includes(fullName)) {
            const yearMatch = clean.match(/\b(19\d{2}|20\d{2})\b/);
            const dayMatch = clean.match(/\b([12]\d|3[01]|0?[1-9])\b/);
            return {
                month: i + 1,
                year: yearMatch ? parseInt(yearMatch[1], 10) : new Date().getFullYear(),
                day: dayMatch ? parseInt(dayMatch[1], 10) : null
            };
        }
    }

    return { raw: clean };
}

function formatSingleDate(dateStr, format = currentDateFormat) {
    if (!dateStr) return '';
    if (format === 'original') return dateStr;

    const parsed = parseAnyDate(dateStr);
    if (!parsed) return dateStr;
    if (parsed.isPresent) return 'Present';
    if (!parsed.year) return parsed.raw || dateStr;

    const y = parsed.year;
    const m = parsed.month;
    const d = parsed.day;

    switch (format) {
        case 'mon-yyyy': {
            if (m) return `${MONTH_NAMES_SHORT[m - 1]} ${y}`;
            return `${y}`;
        }
        case 'month-yyyy': {
            if (m) return `${MONTH_NAMES_FULL[m - 1]} ${y}`;
            return `${y}`;
        }
        case 'yyyy-mm': {
            if (m) return `${y}-${String(m).padStart(2, '0')}`;
            return `${y}`;
        }
        case 'mm-yyyy': {
            if (m) return `${String(m).padStart(2, '0')}/${y}`;
            return `${y}`;
        }
        case 'yyyy': {
            return `${y}`;
        }
        case 'dd-month-yyyy': {
            if (d && m) return `${d} ${MONTH_NAMES_FULL[m - 1]} ${y}`;
            if (m) return `${MONTH_NAMES_FULL[m - 1]} ${y}`;
            return `${y}`;
        }
        case 'dd-mm-yyyy': {
            if (d && m) return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
            if (m) return `${String(m).padStart(2, '0')}/${y}`;
            return `${y}`;
        }
        default:
            return dateStr;
    }
}

function formatDateRange(startStr, endStr, format = currentDateFormat) {
    const formattedStart = formatSingleDate(startStr, format);
    const formattedEnd = endStr ? formatSingleDate(endStr, format) : 'Present';
    if (!formattedStart && !formattedEnd) return '';
    if (formattedStart && !endStr) return formattedStart;
    if (!formattedStart && formattedEnd) return formattedEnd;
    return `${formattedStart} – ${formattedEnd}`;
}

function autoFormatAllInputDates() {
    let count = 0;
    document.querySelectorAll('#workList > div').forEach(node => {
        const startInput = node.querySelector('.work-start');
        const endInput = node.querySelector('.work-end');
        if (startInput && startInput.value) {
            startInput.value = formatSingleDate(startInput.value, currentDateFormat);
            count++;
        }
        if (endInput && endInput.value && !/present/i.test(endInput.value)) {
            endInput.value = formatSingleDate(endInput.value, currentDateFormat);
            count++;
        }
    });

    document.querySelectorAll('#eduList > div').forEach(node => {
        const yearInput = node.querySelector('.edu-year');
        if (yearInput && yearInput.value) {
            const parts = yearInput.value.split(/[-–—]/);
            if (parts.length === 2) {
                yearInput.value = `${formatSingleDate(parts[0].trim(), currentDateFormat)} – ${formatSingleDate(parts[1].trim(), currentDateFormat)}`;
            } else {
                yearInput.value = formatSingleDate(yearInput.value, currentDateFormat);
            }
            count++;
        }
    });

    const inDate = document.getElementById('inDate');
    if (inDate && inDate.value) {
        inDate.value = formatSingleDate(inDate.value, currentDateFormat);
        count++;
    }

    scheduleSync();
    showToast(`Formatted ${count} date fields to ${currentDateFormat}`, 'check');
}

// Bullet Symbol Generator for Multi-line or Text Parsing
function getBulletSymbol(style, idx) {
    switch (style) {
        case 'dash': return '–';
        case 'arrow': return '▸';
        case 'diamond': return '◆';
        case 'check': return '✓';
        case 'square': return '▪';
        case 'number': return `${idx + 1}.`;
        case 'disc':
        default:
            return '•';
    }
}

// Formatter for Work & Project Descriptions supporting Bullet Point Styles
function formatBulletContent(rawText, style = currentBulletStyle) {
    if (!rawText) return '';
    const lines = rawText
        .split('\n')
        .map(l => l.trim())
        .filter(l => l.length > 0);

    if (lines.length === 0) return '';
    
    // If only one line without existing bullet symbols, render clean paragraph
    if (lines.length === 1 && !lines[0].startsWith('•') && !lines[0].startsWith('-') && !lines[0].startsWith('*')) {
        return `<p class="leading-snug font-normal text-slate-600 text-justify">${escapeHtml(lines[0])}</p>`;
    }

    // Render formatted list with chosen bullet style
    const formattedItems = lines.map((line, i) => {
        // Strip existing leading bullet characters if present
        const clean = line.replace(/^[•\-*▸◆✓▪\d\.\)]\s*/, '').trim();
        const symbol = getBulletSymbol(style, i);
        return `
            <div class="flex items-start gap-1.5 mb-0.5 last:mb-0">
                <span class="bullet-symbol shrink-0 select-none font-bold leading-tight">${symbol}</span>
                <span class="leading-snug font-normal text-slate-600 text-justify flex-1">${escapeHtml(clean)}</span>
            </div>
        `;
    }).join('');

    return `<div class="bullet-list-container">${formattedItems}</div>`;
}

// QR Contact Code Generator & Settings
function toggleQRVisibility(visible) {
    isQRVisible = visible;
    const sidebarBox = document.getElementById('sidebarQrBox');
    const execBox = document.getElementById('execQrBox');
    const atsBox = document.getElementById('atsQrBox');
    
    if (sidebarBox) sidebarBox.style.display = visible ? 'flex' : 'none';
    if (execBox) execBox.style.display = visible ? 'flex' : 'none';
    if (atsBox) atsBox.style.display = visible ? 'flex' : 'none';

    scheduleSync();
}

function changeQRType(type) {
    currentQRType = type;
    const customWrap = document.getElementById('qrCustomInputWrap');
    if (customWrap) {
        customWrap.classList.toggle('hidden', type !== 'custom');
    }
    scheduleSync();
}

function updateQRCodePreview() {
    if (!isQRVisible || typeof QRCode === 'undefined') return;

    const name = safeGetValue('inName', 'User').trim();
    const job = safeGetValue('inJob', '').trim();
    const email = safeGetValue('inEmail', '').trim();
    const phone = safeGetValue('inPhone', '').trim();
    const address = safeGetValue('inAddress', '').trim();

    let qrContent = '';
    if (currentQRType === 'vcard') {
        qrContent = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTITLE:${job}\nTEL;TYPE=CELL:${phone}\nEMAIL;TYPE=INTERNET:${email}\nADR;TYPE=WORK:;;${address};;;;\nEND:VCARD`;
    } else if (currentQRType === 'portfolio') {
        const firstSocial = document.querySelector('#socialMediaList .social-value');
        qrContent = firstSocial && firstSocial.value.trim() ? firstSocial.value.trim() : (email ? `mailto:${email}` : `https://fastcv.pro.bd/`);
    } else {
        qrContent = safeGetValue('inQrCustom', '').trim() || `https://fastcv.pro.bd/`;
    }

    const qrTargets = [
        { id: 'outQrSidebar', size: 52 },
        { id: 'outQrExec', size: 48 },
        { id: 'outQrAts', size: 48 }
    ];

    qrTargets.forEach(target => {
        const container = document.getElementById(target.id);
        if (container) {
            container.innerHTML = '';
            try {
                new QRCode(container, {
                    text: qrContent,
                    width: target.size,
                    height: target.size,
                    colorDark: "#000000",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.M
                });
            } catch (err) {
                console.warn("QR render note:", err);
            }
        }
    });
}

function scheduleQRUpdate() {
    if (qrTimer) clearTimeout(qrTimer);
    qrTimer = setTimeout(updateQRCodePreview, 350);
}

// CV Strength Meter & Completeness Calculation
function updateCVStrength() {
    let score = 0;
    const checklist = {
        name: false,
        contact: false,
        about: false,
        work: false,
        edu: false,
        skills: false,
        social: false,
        qr: false
    };

    const name = safeGetValue('inName').trim();
    const job = safeGetValue('inJob').trim();
    const email = safeGetValue('inEmail').trim();
    const phone = safeGetValue('inPhone').trim();
    const about = safeGetValue('inAbout').trim();

    if (name && job) { score += 15; checklist.name = true; }
    if (email || phone) { score += 15; checklist.contact = true; }
    if (about.length >= 25) { score += 15; checklist.about = true; }

    const workNodes = document.querySelectorAll('#workList > div');
    if (workNodes.length > 0) { score += 20; checklist.work = true; }

    const eduNodes = document.querySelectorAll('#eduList > div');
    if (eduNodes.length > 0) { score += 15; checklist.edu = true; }

    const skillNodes = document.querySelectorAll('#skillInputList > div');
    if (skillNodes.length >= 3) { score += 10; checklist.skills = true; }

    const socialNodes = document.querySelectorAll('#socialMediaList > div');
    if (socialNodes.length > 0) { score += 5; checklist.social = true; }

    if (isQRVisible) { score += 5; checklist.qr = true; }

    score = Math.min(100, Math.max(10, score));

    // Update Header Pill
    safeSetText('headerProgressVal', `${score}%`);
    const headerBar = document.getElementById('headerProgressBar');
    if (headerBar) headerBar.style.width = `${score}%`;

    // Update Editor Card
    safeSetText('cvScoreText', `${score}%`);
    const cvBar = document.getElementById('cvProgressBar');
    if (cvBar) cvBar.style.width = `${score}%`;

    const badge = document.getElementById('cvScoreBadge');
    if (badge) {
        if (score >= 90) {
            badge.innerText = "Complete";
            badge.className = "px-2 py-0.5 text-[10px] font-black rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300";
        } else if (score >= 70) {
            badge.innerText = "Strong";
            badge.className = "px-2 py-0.5 text-[10px] font-black rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300";
        } else {
            badge.innerText = "Getting Started";
            badge.className = "px-2 py-0.5 text-[10px] font-black rounded-md bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300";
        }
    }

    // Update Checklist state items
    Object.keys(checklist).forEach(key => {
        const item = document.getElementById(`chkItem-${key}`);
        if (item) {
            const isDone = checklist[key];
            const icon = item.querySelector('.chk-icon');
            if (icon) {
                icon.innerHTML = iconSvg(isDone);
                icon.className = isDone ? 'chk-icon text-emerald-500 inline-flex' : 'chk-icon text-slate-400 inline-flex';
            }
        }
    });

    // Single-Page Height Monitor
    const render = document.getElementById('cv-render');
    const pageFitDot = document.getElementById('pageFitDot');
    const pageFitLabel = document.getElementById('pageFitLabel');

    if (render && pageFitDot && pageFitLabel) {
        const isOverflow = render.scrollHeight > render.clientHeight + 10;
        if (isOverflow) {
            pageFitDot.className = "w-2 h-2 rounded-full bg-amber-500 animate-ping";
            pageFitLabel.innerHTML = `<span class="text-amber-700 dark:text-amber-400 font-bold inline-flex items-center gap-1">${icon('alert', 'w-3.5 h-3.5')} Dense content: try Compact margin</span>`;
        } else {
            pageFitDot.className = "w-2 h-2 rounded-full bg-emerald-500";
            pageFitLabel.innerHTML = `A4 Page Fit: <strong class="text-emerald-600 dark:text-emerald-400 font-bold">Optimal 1-Page</strong>`;
        }
    }
}

function iconSvg(done) {
    return icon(done ? 'check' : 'circle', 'w-3.5 h-3.5');
}

function toggleProgressDrawer() {
    const drawer = document.getElementById('progressDrawer');
    const arrow = document.getElementById('progressDrawerArrow');
    const text = document.getElementById('progressDrawerToggleText');
    if (drawer) {
        const isHidden = drawer.classList.toggle('hidden');
        if (arrow) arrow.style.transform = isHidden ? '' : 'rotate(180deg)';
        if (text) text.innerText = isHidden ? 'View Checklist' : 'Hide Checklist';
    }
}

// Theme Presets
function applyPresetTheme(themeKey) {
    const t = THEMES[themeKey];
    if (!t) return;
    const bg = document.getElementById('inputSidebarBg');
    const txt = document.getElementById('inputSidebarTxt');
    const acc = document.getElementById('inputAccent');
    if (bg) bg.value = t.sidebarBg;
    if (txt) txt.value = t.sidebarTxt;
    if (acc) acc.value = t.accent;
    updateStyling();
    saveToLocalStorage();
}

function toggleCustomColorBar() {
    const bar = document.getElementById('customColorBar');
    if (bar) bar.classList.toggle('hidden');
}

function closeCustomColorBar(returnFocus = false) {
    const bar = document.getElementById('customColorBar');
    if (bar) bar.classList.add('hidden');
    if (returnFocus) {
        const btn = document.getElementById('btnCustomColors');
        if (btn) btn.focus();
    }
}

function updateStyling() {
    const bg = safeGetValue('inputSidebarBg', '#1e293b');
    const txt = safeGetValue('inputSidebarTxt', '#ffffff');
    const accent = safeGetValue('inputAccent', '#2563eb');
    document.documentElement.style.setProperty('--cv-accent', accent);

    const cvSidebar = document.getElementById('cvSidebar');
    if (cvSidebar) {
        cvSidebar.style.backgroundColor = bg;
        cvSidebar.style.color = txt;
    }

    const jobTitle = document.getElementById('outJob');
    if (jobTitle) jobTitle.style.color = accent;
    
    const execRibbon = document.getElementById('execTopRibbon');
    if (execRibbon) execRibbon.style.borderColor = accent;

    const jobTitleExec = document.getElementById('outJobExec');
    if (jobTitleExec) jobTitleExec.style.color = accent;

    ['dotWork', 'dotProj', 'dotEdu'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.backgroundColor = accent;
    });

    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.backgroundColor = accent;
    });

    saveToLocalStorage();
}

// Profile Photo Management
function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
            const maxSide = 800;
            const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            photoDataUrl = canvas.toDataURL('image/jpeg', 0.85);
            const outPhoto = document.getElementById('outPhoto');
            if (outPhoto) outPhoto.src = photoDataUrl;
            saveToLocalStorage();
        };
        img.onerror = () => showToast('That image could not be read.', 'alert');
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function removePhoto() {
    photoDataUrl = null;
    const outPhoto = document.getElementById('outPhoto');
    if (outPhoto) {
        outPhoto.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='%2394a3b8' viewBox='0 0 24 24'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";
    }
    const fileInput = document.getElementById('photoUploadInput');
    if (fileInput) fileInput.value = '';
    saveToLocalStorage();
}

function togglePhotoVisibility(visible) {
    isPhotoVisible = visible;
    const container = document.getElementById('cvPhotoContainer');
    if (container) {
        container.style.display = visible ? 'block' : 'none';
    }
    saveToLocalStorage();
}

function setPhotoShape(shape) {
    photoShape = shape;
    const container = document.getElementById('cvPhotoContainer');
    if (container) {
        container.className = `w-24 h-24 mx-auto bg-white/10 overflow-hidden border-2 border-white/40 shadow-md transition-all ${shape}`;
    }
    saveToLocalStorage();
}

// Container Box Creator
function createBox(containerId, html) {
    const parent = document.getElementById(containerId);
    if (!parent) return;
    const div = document.createElement('div');
    div.className = "entry-box p-2.5 pr-12 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60 relative group transition-all";
    div.innerHTML = html + `
        <button type="button" onclick="this.parentElement.remove(); scheduleSync();" class="absolute top-1.5 right-1.5 min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-500 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50 transition" title="Delete entry" aria-label="Delete entry">${icon('x', 'w-4 h-4')}</button>
    `;
    parent.appendChild(div);
    scheduleSync();
}

// Social Media & Portfolio Picker with Original Brand SVGs
function addSocialLink(data = {}) {
    const platformId = data.platform || 'linkedin';
    const value = data.value || '';

    const optionsHtml = OFFICIAL_PLATFORMS.map(p => 
        `<option value="${p.id}" ${p.id === platformId ? 'selected' : ''}>${p.label}</option>`
    ).join('');

    const targetPlatform = OFFICIAL_PLATFORMS.find(p => p.id === platformId) || OFFICIAL_PLATFORMS[0];

    createBox('socialMediaList', `
        <div class="flex flex-col sm:flex-row items-center gap-2">
            <div class="flex items-center gap-1.5 w-full sm:w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1">
                <span class="social-icon-preview text-slate-700 dark:text-slate-300 flex items-center justify-center">${targetPlatform.svg}</span>
                <select class="social-platform flex-1 text-xs font-bold bg-transparent outline-none text-slate-900 dark:text-slate-100 cursor-pointer" onchange="updateSocialIconPreview(this); scheduleSync();">
                    ${optionsHtml}
                </select>
            </div>
            <input type="text" inputmode="url" autocapitalize="none" placeholder="${targetPlatform.placeholder}" value="${value}" class="social-value flex-1 min-w-0 w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100" oninput="scheduleSync()">
        </div>
    `);
}

function updateSocialIconPreview(selectEl) {
    const pId = selectEl.value;
    const platform = OFFICIAL_PLATFORMS.find(p => p.id === pId) || OFFICIAL_PLATFORMS[0];
    const previewSpan = selectEl.parentElement ? selectEl.parentElement.querySelector('.social-icon-preview') : null;
    const rootBox = selectEl.closest('.flex-col, .sm\\:flex-row');
    const input = rootBox ? rootBox.querySelector('.social-value') : null;
    if (previewSpan) previewSpan.innerHTML = platform.svg;
    if (input && !input.value) input.placeholder = platform.placeholder;
}

function addWork(data = {}) {
    createBox('workList', `
        <div class="flex items-center justify-between mb-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Position Details</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
            <input type="text" placeholder="Job Title / Role" value="${escapeHtml(data.role || '')}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-role" oninput="scheduleSync()">
            <input type="text" placeholder="Company / Organization" value="${escapeHtml(data.company || '')}" class="w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-comp" oninput="scheduleSync()">
        </div>
        <div class="grid grid-cols-2 gap-2 mb-2">
            <input type="text" placeholder="Start Date (e.g. 2022)" value="${escapeHtml(data.start || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-start" oninput="scheduleSync()">
            <input type="text" placeholder="End Date (e.g. Present)" value="${escapeHtml(data.end || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-end" oninput="scheduleSync()">
        </div>
        <textarea placeholder="Key accomplishments and technologies (press enter for multi-bullet formatting)..." rows="2" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 leading-snug work-desc" oninput="scheduleSync()">${escapeHtml(data.desc || '')}</textarea>
    `);
}

function addEdu(data = {}) {
    createBox('eduList', `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
            <input type="text" placeholder="Degree (e.g. B.Sc in Computer Science)" value="${escapeHtml(data.degree || '')}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-deg" oninput="scheduleSync()">
            <input type="text" placeholder="University / Institution" value="${escapeHtml(data.inst || '')}" class="w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-inst" oninput="scheduleSync()">
        </div>
        <div class="grid grid-cols-3 gap-2">
            <input type="text" placeholder="Year (e.g. 2018 - 2022)" value="${escapeHtml(data.year || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-year" oninput="scheduleSync()">
            <input type="text" placeholder="Grade / GPA" value="${escapeHtml(data.gpa || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-gpa" oninput="scheduleSync()">
            <input type="text" placeholder="Location" value="${escapeHtml(data.loc || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-loc" oninput="scheduleSync()">
        </div>
    `);
}

function addProject(data = {}) {
    createBox('projectList', `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
            <input type="text" placeholder="Project Name" value="${escapeHtml(data.name || '')}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 proj-name" oninput="scheduleSync()">
            <input type="text" placeholder="Tech / Link (e.g. Next.js, TypeScript)" value="${escapeHtml(data.tech || '')}" class="w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 proj-tech" oninput="scheduleSync()">
        </div>
        <textarea placeholder="Brief description of the solution and measurable impact..." rows="2" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 leading-snug proj-desc" oninput="scheduleSync()">${escapeHtml(data.desc || '')}</textarea>
    `);
}

function addSkill(data = {}) {
    createBox('skillInputList', `
        <div class="flex items-center gap-2">
            <input type="text" placeholder="Skill (e.g. TypeScript)" value="${escapeHtml(data.name || '')}" class="flex-1 min-w-0 px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 skill-name" oninput="scheduleSync()">
            <input type="number" inputmode="numeric" min="10" max="100" placeholder="%" value="${escapeHtml(data.perc || 85)}" class="w-20 px-2 py-1.5 text-xs font-bold text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 skill-perc" oninput="scheduleSync()">
        </div>
    `);
}

function addLang(data = {}) {
    createBox('langInputList', `
        <div class="flex items-center gap-2">
            <input type="text" placeholder="Language (e.g. English)" value="${escapeHtml(data.name || '')}" class="flex-1 min-w-0 px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 lang-name" oninput="scheduleSync()">
            <input type="number" inputmode="numeric" min="10" max="100" placeholder="%" value="${escapeHtml(data.perc || 90)}" class="w-20 px-2 py-1.5 text-xs font-bold text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 lang-perc" oninput="scheduleSync()">
        </div>
    `);
}

function addRef(data = {}) {
    createBox('refInputList', `
        <div class="grid grid-cols-2 gap-2 mb-2">
            <input type="text" placeholder="Reference Name" value="${escapeHtml(data.name || '')}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-name" oninput="scheduleSync()">
            <input type="text" placeholder="Company & Title" value="${escapeHtml(data.title || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-title" oninput="scheduleSync()">
        </div>
        <div class="grid grid-cols-2 gap-2">
            <input type="email" inputmode="email" autocapitalize="none" placeholder="Email" value="${escapeHtml(data.email || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-email" oninput="scheduleSync()">
            <input type="tel" inputmode="tel" placeholder="Phone" value="${escapeHtml(data.phone || '')}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-phone" oninput="scheduleSync()">
        </div>
    `);
}

// Live Synchronizer Engine (Safely updates all 3 template layouts)
function sync() {
    const name = safeGetValue('inName', "YOUR NAME").trim() || "YOUR NAME";
    const job = safeGetValue('inJob', "PROFESSIONAL TITLE").trim() || "PROFESSIONAL TITLE";
    const email = safeGetValue('inEmail', "email@example.com").trim() || "email@example.com";
    const phone = safeGetValue('inPhone', "+880 1XXX-XXXXXX").trim() || "+880 1XXX-XXXXXX";
    const address = safeGetValue('inAddress', "City, Country").trim() || "City, Country";
    const about = safeGetValue('inAbout', "Write a brief summary of your core skills and career achievements...").trim() || "Write a brief summary of your core skills and career achievements...";
    const dec = safeGetValue('inDec', "I hereby declare that the details provided are true and correct.").trim() || "I hereby declare that the details provided are true and correct.";
    const date = safeGetValue('inDate', todayLong()).trim() || todayLong();
    const formattedDate = formatSingleDate(date, currentDateFormat);
    const accent = safeGetValue('inputAccent', "#2563eb");

    // Template 1: Modern Sidebar
    safeSetText('outName', name);
    safeSetText('outJob', job);
    safeSetText('outEmail', email);
    safeSetText('outPhone', phone);
    safeSetText('outAddress', address);
    safeSetText('outAbout', about);
    safeSetText('outDec', dec);
    safeSetText('outDate', formattedDate);
    safeSetText('signLine', name);

    // Template 2: Executive Header
    safeSetText('outNameExec', name);
    safeSetText('outJobExec', job);
    safeSetText('outEmailExec', email);
    safeSetText('outPhoneExec', phone);
    safeSetText('outAddressExec', address);
    safeSetText('outAboutExec', about);
    safeSetText('outDecExec', dec);
    safeSetText('outDateExec', formattedDate);

    // Template 3: Minimal ATS
    safeSetText('outNameAts', name);
    safeSetText('outJobAts', job);
    safeSetText('outEmailAts', email);
    safeSetText('outPhoneAts', phone);
    safeSetText('outAddressAts', address);
    safeSetText('outAboutAts', about);
    safeSetText('outDecAts', dec);
    safeSetText('outDateAts', formattedDate);

    // Social Media Rendering with Vector Icons
    const socialWrapSidebar = document.getElementById('sidebarSocialWrap');
    const socialOutSidebar = document.getElementById('outSocialSidebar');
    const socialOutExec = document.getElementById('outSocialExec');
    const socialOutAts = document.getElementById('outSocialAts');

    if (socialOutSidebar) socialOutSidebar.innerHTML = '';
    if (socialOutExec) socialOutExec.innerHTML = '';
    if (socialOutAts) socialOutAts.innerHTML = '';

    const socialNodes = document.querySelectorAll('#socialMediaList > div');
    let hasValidLinks = false;

    socialNodes.forEach(node => {
        const platformId = node.querySelector('.social-platform')?.value || 'other';
        const val = node.querySelector('.social-value')?.value.trim() || '';
        if (!val) return;
        hasValidLinks = true;

        const pInfo = OFFICIAL_PLATFORMS.find(p => p.id === platformId) || OFFICIAL_PLATFORMS[0];

        // Sidebar Layout
        if (socialOutSidebar) {
            socialOutSidebar.innerHTML += `
                <div class="flex items-center gap-2">
                    <span class="text-white/80 shrink-0 flex items-center">${pInfo.svg}</span>
                    <span class="break-all font-medium text-[9.5px]">${escapeHtml(val)}</span>
                </div>
            `;
        }

        // Executive Layout
        if (socialOutExec) {
            socialOutExec.innerHTML += `
                <span class="inline-flex items-center gap-1.5 text-[10px] text-slate-600 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-medium">
                    <span class="text-slate-700 dark:text-slate-300 shrink-0">${pInfo.svg}</span>
                    <span>${escapeHtml(val)}</span>
                </span>
            `;
        }

        // Minimal ATS Layout
        if (socialOutAts) {
            socialOutAts.innerHTML += `
                <span class="text-[9.5px] text-slate-700">• ${pInfo.label}: ${escapeHtml(val)}</span>
            `;
        }
    });

    if (socialWrapSidebar) {
        socialWrapSidebar.classList.toggle('hidden', !hasValidLinks);
    }

    // Render Skills
    const skillsOut = document.getElementById('outSkills');
    const skillsExec = document.getElementById('outSkillsExec');
    const skillsAts = document.getElementById('outSkillsAts');
    if (skillsOut) skillsOut.innerHTML = '';
    if (skillsExec) skillsExec.innerHTML = '';
    if (skillsAts) skillsAts.innerHTML = '';

    document.querySelectorAll('#skillInputList > div').forEach(d => {
        const sName = d.querySelector('.skill-name')?.value.trim() || 'Skill';
        const sPerc = d.querySelector('.skill-perc')?.value || 80;

        if (skillsOut) {
            skillsOut.innerHTML += `
                <div>
                    <div class="flex justify-between text-[9px] font-bold mb-1 leading-tight opacity-90">
                        <span>${escapeHtml(sName)}</span>
                        <span>${escapeHtml(sPerc)}%</span>
                    </div>
                    <div class="cv-bar w-full bg-white/20 rounded-full overflow-hidden">
                        <div class="h-full rounded-full skill-bar-fill" style="width: ${Math.max(0, Math.min(100, Number(sPerc) || 0))}%; background-color: ${accent}"></div>
                    </div>
                </div>
            `;
        }

        if (skillsExec) {
            skillsExec.innerHTML += `
                <div>
                    <div class="flex justify-between text-[9px] font-bold text-slate-800 mb-1 leading-tight">
                        <span>${escapeHtml(sName)}</span>
                        <span>${escapeHtml(sPerc)}%</span>
                    </div>
                    <div class="cv-bar w-full bg-slate-200 rounded-full overflow-hidden">
                        <div class="h-full rounded-full skill-bar-fill" style="width: ${Math.max(0, Math.min(100, Number(sPerc) || 0))}%; background-color: ${accent}"></div>
                    </div>
                </div>
            `;
        }

        if (skillsAts) {
            skillsAts.innerHTML += `
                <span class="px-1.5 py-px bg-slate-100 border border-slate-300 rounded text-[9.5px] font-semibold">${escapeHtml(sName)}</span>
            `;
        }
    });

    // Render Languages
    const langOut = document.getElementById('outLangs');
    const langExec = document.getElementById('outLangsExec');
    if (langOut) langOut.innerHTML = '';
    if (langExec) langExec.innerHTML = '';

    document.querySelectorAll('#langInputList > div').forEach(d => {
        const lName = d.querySelector('.lang-name')?.value.trim() || 'Language';
        const lPerc = d.querySelector('.lang-perc')?.value || 85;

        if (langOut) {
            langOut.innerHTML += `
                <div>
                    <div class="flex justify-between text-[9px] font-bold mb-1 leading-tight opacity-90">
                        <span>${escapeHtml(lName)}</span>
                        <span>${escapeHtml(lPerc)}%</span>
                    </div>
                    <div class="cv-bar w-full bg-white/20 rounded-full overflow-hidden">
                        <div class="h-full rounded-full skill-bar-fill" style="width: ${Math.max(0, Math.min(100, Number(lPerc) || 0))}%; background-color: ${accent}"></div>
                    </div>
                </div>
            `;
        }

        if (langExec) {
            langExec.innerHTML += `
                <div class="flex justify-between text-[9px] text-slate-700 font-semibold">
                    <span>${escapeHtml(lName)}</span>
                    <span class="font-bold text-slate-900">${escapeHtml(lPerc)}%</span>
                </div>
            `;
        }
    });

    // Render Work Experience with Bullet Styles
    const workOut = document.getElementById('outWork');
    const workExec = document.getElementById('outWorkExec');
    const workAts = document.getElementById('outWorkAts');
    if (workOut) workOut.innerHTML = '';
    if (workExec) workExec.innerHTML = '';
    if (workAts) workAts.innerHTML = '';

    document.querySelectorAll('#workList > div').forEach(d => {
        const role = d.querySelector('.work-role')?.value.trim() || 'Job Title';
        const comp = d.querySelector('.work-comp')?.value.trim() || 'Company';
        const start = d.querySelector('.work-start')?.value.trim() || '';
        const end = d.querySelector('.work-end')?.value.trim() || '';
        const desc = d.querySelector('.work-desc')?.value.trim() || '';

        const dateRange = (start || end) ? formatDateRange(start, end, currentDateFormat) : '';
        const formattedDesc = formatBulletContent(desc, currentBulletStyle);

        if (workOut) {
            workOut.innerHTML += `
                <div class="cv-entry text-[10px] leading-tight">
                    <div class="flex justify-between items-center gap-2">
                        <span class="font-bold text-slate-900 text-[10.5px]">${escapeHtml(role)}</span>
                        ${dateRange ? `<span class="cv-date-pill">${escapeHtml(dateRange)}</span>` : ''}
                    </div>
                    <p class="text-[10px] font-semibold cv-accent-text mb-0.5">${escapeHtml(comp)}</p>
                    ${formattedDesc}
                </div>
            `;
        }

        if (workExec) {
            workExec.innerHTML += `
                <div class="cv-entry text-[10px]">
                    <div class="flex justify-between items-center gap-2 font-bold text-slate-900">
                        <span>${escapeHtml(role)}</span>
                        ${dateRange ? `<span class="cv-date-pill">${escapeHtml(dateRange)}</span>` : ''}
                    </div>
                    <p class="cv-accent-text font-semibold mb-0.5">${escapeHtml(comp)}</p>
                    ${formattedDesc}
                </div>
            `;
        }

        if (workAts) {
            workAts.innerHTML += `
                <div class="cv-entry text-[10px]">
                    <div class="flex justify-between gap-2 font-bold text-slate-900">
                        <span>${escapeHtml(role)} - ${escapeHtml(comp)}</span>
                        <span class="text-[9px] text-slate-600">${escapeHtml(dateRange)}</span>
                    </div>
                    <div class="mt-0.5">${formattedDesc}</div>
                </div>
            `;
        }
    });

    // Render Projects with Bullet Styles
    const projOut = document.getElementById('outProjects');
    const projExec = document.getElementById('outProjectsExec');
    const projAts = document.getElementById('outProjectsAts');
    const projWrap = document.getElementById('projectSectionWrap');
    if (projOut) projOut.innerHTML = '';
    if (projExec) projExec.innerHTML = '';
    if (projAts) projAts.innerHTML = '';

    const projNodes = document.querySelectorAll('#projectList > div');
    if (projNodes.length === 0) {
        if (projWrap) projWrap.style.display = 'none';
    } else {
        if (projWrap) projWrap.style.display = 'block';
        projNodes.forEach(d => {
            const name = d.querySelector('.proj-name')?.value.trim() || 'Project Name';
            const tech = d.querySelector('.proj-tech')?.value.trim() || '';
            const desc = d.querySelector('.proj-desc')?.value.trim() || '';
            const formattedDesc = formatBulletContent(desc, currentBulletStyle);

            if (projOut) {
                projOut.innerHTML += `
                    <div class="cv-entry text-[10px] leading-tight">
                        <div class="flex justify-between items-baseline gap-2">
                            <span class="font-bold text-slate-900 text-[10.5px]">${escapeHtml(name)}</span>
                            ${tech ? `<span class="text-[9px] font-semibold cv-accent-text text-right">${escapeHtml(tech)}</span>` : ''}
                        </div>
                        ${formattedDesc}
                    </div>
                `;
            }

            if (projExec) {
                projExec.innerHTML += `
                    <div class="text-[10px]">
                        <div class="flex justify-between font-bold text-slate-900">
                            <span>${escapeHtml(name)}</span>
                            ${tech ? `<span class="text-[9px] cv-accent-text font-medium text-right">${escapeHtml(tech)}</span>` : ''}
                        </div>
                        ${formattedDesc}
                    </div>
                `;
            }

            if (projAts) {
                projAts.innerHTML += `
                    <div class="text-[10px]">
                        <div class="font-bold text-slate-900">${escapeHtml(name)} ${tech ? `<span class="font-normal text-slate-600">(${escapeHtml(tech)})</span>` : ''}</div>
                        <div class="mt-0.5">${formattedDesc}</div>
                    </div>
                `;
            }
        });
    }

    // Render Education
    const eduOut = document.getElementById('outEdu');
    const eduExec = document.getElementById('outEduExec');
    const eduAts = document.getElementById('outEduAts');
    if (eduOut) eduOut.innerHTML = '';
    if (eduExec) eduExec.innerHTML = '';
    if (eduAts) eduAts.innerHTML = '';

    document.querySelectorAll('#eduList > div').forEach(d => {
        const degree = d.querySelector('.edu-deg')?.value.trim() || 'Degree';
        const inst = d.querySelector('.edu-inst')?.value.trim() || 'Institution';
        const yearRaw = d.querySelector('.edu-year')?.value.trim() || '';
        const gpa = d.querySelector('.edu-gpa')?.value.trim() || '';
        const loc = d.querySelector('.edu-loc')?.value.trim() || '';

        let year = yearRaw;
        if (yearRaw) {
            const parts = yearRaw.split(/[-–—]/);
            if (parts.length === 2) {
                year = formatDateRange(parts[0].trim(), parts[1].trim(), currentDateFormat);
            } else {
                year = formatSingleDate(yearRaw, currentDateFormat);
            }
        }

        if (eduOut) {
            eduOut.innerHTML += `
                <div class="cv-entry text-[10px] leading-tight">
                    <div class="flex justify-between items-center gap-2">
                        <span class="font-bold text-slate-900 text-[10.5px]">${escapeHtml(degree)}</span>
                        ${year ? `<span class="cv-date-pill">${escapeHtml(year)}</span>` : ''}
                    </div>
                    <div class="flex justify-between text-[9.5px] cv-accent-text font-semibold">
                        <span>${escapeHtml(inst)}</span>
                        ${gpa ? `<span class="whitespace-nowrap">GPA: ${escapeHtml(gpa)}</span>` : ''}
                    </div>
                </div>
            `;
        }

        if (eduExec) {
            eduExec.innerHTML += `
                <div class="cv-entry text-[10px]">
                    <div class="flex justify-between items-center gap-2 font-bold text-slate-900">
                        <span>${escapeHtml(degree)}</span>
                        ${year ? `<span class="cv-date-pill">${escapeHtml(year)}</span>` : ''}
                    </div>
                    <div class="flex justify-between cv-accent-text font-semibold">
                        <span>${escapeHtml(inst)}</span>
                        ${gpa ? `<span class="text-slate-500 text-[9px] whitespace-nowrap">GPA: ${escapeHtml(gpa)}</span>` : ''}
                    </div>
                </div>
            `;
        }

        if (eduAts) {
            eduAts.innerHTML += `
                <div class="text-[10px]">
                    <div class="flex justify-between font-bold text-slate-900">
                        <span>${escapeHtml(degree)} - ${escapeHtml(inst)}</span>
                        <span class="text-[9px] text-slate-600">${escapeHtml(year)}</span>
                    </div>
                    ${gpa ? `<div class="text-[9.5px] text-slate-600">Result / GPA: ${escapeHtml(gpa)} ${loc ? `• ${escapeHtml(loc)}` : ''}</div>` : ''}
                </div>
            `;
        }
    });

    // Render References
    const refOutSidebar = document.getElementById('outRefsSidebar');
    const refWrapSidebar = document.getElementById('sidebarRefBox');
    const refNodes = document.querySelectorAll('#refInputList > div');

    if (refOutSidebar && refWrapSidebar) {
        refOutSidebar.innerHTML = '';
        if (refNodes.length === 0) {
            refWrapSidebar.classList.add('hidden');
        } else {
            refWrapSidebar.classList.remove('hidden');
            refNodes.forEach(d => {
                const rName = d.querySelector('.ref-name')?.value.trim() || 'Reference';
                const rTitle = d.querySelector('.ref-title')?.value.trim() || '';
                const rEmail = d.querySelector('.ref-email')?.value.trim() || '';
                const rPhone = d.querySelector('.ref-phone')?.value.trim() || '';

                refOutSidebar.innerHTML += `
                    <div>
                        <div class="font-bold text-white text-[9.5px]">${escapeHtml(rName)}</div>
                        ${rTitle ? `<div class="opacity-80 text-[8.5px]">${escapeHtml(rTitle)}</div>` : ''}
                        ${rEmail ? `<div class="opacity-70 text-[8px]">${escapeHtml(rEmail)}</div>` : ''}
                        ${rPhone ? `<div class="opacity-70 text-[8px]">${escapeHtml(rPhone)}</div>` : ''}
                    </div>
                `;
            });
        }
    }

    // Refresh QR code (debounced) & strength indicator
    scheduleQRUpdate();
    updateCVStrength();
}

// Load Complete Sample Profile
function loadSampleData(skipConfirm = false) {
    if (!skipConfirm && !confirm('Replace your current CV with the sample data?')) return;
    const inName = document.getElementById('inName');
    const inJob = document.getElementById('inJob');
    const inEmail = document.getElementById('inEmail');
    const inPhone = document.getElementById('inPhone');
    const inAddress = document.getElementById('inAddress');
    const inAbout = document.getElementById('inAbout');
    const inDec = document.getElementById('inDec');
    const inDate = document.getElementById('inDate');

    if (inName) inName.value = "ISTIAK ISLAM";
    if (inJob) inJob.value = "Lead Software Architect & Full-Stack Engineer";
    if (inEmail) inEmail.value = "istiak@example.com";
    if (inPhone) inPhone.value = "+880 1700-123456";
    if (inAddress) inAddress.value = "Dhaka, Bangladesh";
    if (inAbout) inAbout.value = "High-velocity Full-Stack Engineer and System Architect with 6+ years of expertise designing fault-tolerant cloud microservices, reactive frontends, and automated CI/CD pipelines. Passionate about web performance optimization and developer tooling.";
    if (inDec) inDec.value = "I hereby declare that all details provided in this resume are true, complete, and verified to the best of my knowledge.";
    if (inDate) inDate.value = todayLong();

    // Social Media Links with Original Brand Platforms
    const socialList = document.getElementById('socialMediaList');
    if (socialList) {
        socialList.innerHTML = '';
        addSocialLink({ platform: 'linkedin', value: 'in/istiakislam' });
        addSocialLink({ platform: 'github', value: 'github.com/istiak' });
        addSocialLink({ platform: 'portfolio', value: 'istiak.dev' });
        addSocialLink({ platform: 'x', value: '@istiak_dev' });
    }

    // Work Experience
    const workList = document.getElementById('workList');
    if (workList) {
        workList.innerHTML = '';
        addWork({
            role: "Lead Full-Stack Architect",
            company: "Apex Global Cloud Solutions",
            start: "2023",
            end: "Present",
            desc: "Architected real-time distributed microservices serving 4M+ daily active requests with 99.99% uptime.\nLed a cross-functional engineering team of 14 developers across modern cloud environments.\nAutomated zero-downtime deployment pipelines cutting release cycle times by 65%."
        });
        addWork({
            role: "Senior Software Engineer",
            company: "Nexus Digital Innovations",
            start: "2020",
            end: "2023",
            desc: "Engineered ultra-responsive web applications with Next.js and TypeScript, slashing bundle sizes by 42%.\nMentored 8 junior developers and standardized test coverage to 92% across all repositories."
        });
    }

    // Education
    const eduList = document.getElementById('eduList');
    if (eduList) {
        eduList.innerHTML = '';
        addEdu({
            degree: "B.Sc. in Computer Science & Engineering",
            inst: "University of Engineering & Technology",
            year: "2016 – 2020",
            gpa: "3.92 / 4.00",
            loc: "Dhaka, Bangladesh"
        });
    }

    // Projects
    const projectList = document.getElementById('projectList');
    if (projectList) {
        projectList.innerHTML = '';
        addProject({
            name: "FAST CV Studio",
            tech: "TypeScript, Tailwind CSS, HTML5",
            desc: "Created a free CV builder with single-page A4 live preview and export in multiple file formats. Data stays in the browser."
        });
        addProject({
            name: "CloudTelemetry Hub",
            tech: "React, Node.js, WebSockets, Redis",
            desc: "Built a cluster monitoring dashboard providing sub-second latency analytics and distributed trace visualizers."
        });
    }

    // Skills
    const skillList = document.getElementById('skillInputList');
    if (skillList) {
        skillList.innerHTML = '';
        addSkill({ name: "TypeScript / JavaScript", perc: 96 });
        addSkill({ name: "React & Next.js", perc: 94 });
        addSkill({ name: "Node.js & APIs", perc: 90 });
        addSkill({ name: "Tailwind CSS & UI Systems", perc: 98 });
        addSkill({ name: "PostgreSQL & Redis", perc: 86 });
        addSkill({ name: "Docker & Cloud Architecture", perc: 82 });
    }

    // Languages
    const langList = document.getElementById('langInputList');
    if (langList) {
        langList.innerHTML = '';
        addLang({ name: "English (Professional)", perc: 95 });
        addLang({ name: "Bengali (Native)", perc: 100 });
    }

    // Reference
    const refList = document.getElementById('refInputList');
    if (refList) {
        refList.innerHTML = '';
        addRef({
            name: "Dr. Rafiqul Hassan",
            title: "CTO, TechMatrix Global",
            email: "rafiqul@techmatrix.com",
            phone: "+880 1819-000111"
        });
    }

    applyPresetTheme('sapphire');
    sync();
    updateStyling();
}

// Reset Form Confirmation
function confirmReset() {
    if (confirm("Clear everything and start with a blank CV? This cannot be undone.")) {
        localStorage.removeItem('fastcv_autosave_v2');
        const ids = ['inName', 'inJob', 'inEmail', 'inPhone', 'inAddress', 'inAbout', 'inDec', 'inDate', 'inQrCustom'];
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = "";
        });
        const listIds = ['socialMediaList', 'workList', 'eduList', 'projectList', 'skillInputList', 'langInputList', 'refInputList'];
        listIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = "";
        });
        removePhoto();
        addSocialLink();
        addWork();
        addEdu();
        addSkill();
        sync();
    }
}

function getCleanFilename() {
    const inName = document.getElementById('inName');
    const raw = inName ? inName.value.trim() : 'FAST_CV';
    return (raw || 'FAST_CV').replace(/[^a-zA-Z0-9_-]/g, '_');
}

// Exact A4 Single-Page Clone Preparation for High-Res Output with Applied Presets
function prepareA4ExportClone() {
    const original = document.getElementById('cv-render');
    if (!original) throw new Error("Render container not found");

    // Remove any previously orphaned clones
    const oldClone = document.getElementById('cv-render-print-clone');
    if (oldClone && oldClone.parentNode) oldClone.parentNode.removeChild(oldClone);

    const clone = original.cloneNode(true);
    clone.id = 'cv-render-print-clone';
    
    // Explicit fixed position in active viewport but behind UI to allow proper rendering without blank canvas
    clone.style.position = 'fixed';
    clone.style.top = '0px';
    clone.style.left = '0px';
    clone.style.zIndex = '-9999';
    clone.style.width = '794px';
    clone.style.height = '1123px';
    clone.style.minHeight = '1123px';
    clone.style.maxHeight = '1123px';
    clone.style.overflow = 'hidden';
    clone.style.margin = '0';
    clone.style.padding = '0';
    clone.style.transform = 'none';
    clone.style.fontFamily = currentFont;
    clone.style.backgroundColor = '#ffffff';
    clone.style.visibility = 'visible';
    clone.style.opacity = '1';
    clone.style.pointerEvents = 'none';

    // Apply Margin Preset class to clone
    clone.classList.remove('cv-margin-compact', 'cv-margin-standard', 'cv-margin-relaxed');
    clone.classList.add(`cv-margin-${currentMarginPreset}`);

    // Append to document body
    document.body.appendChild(clone);

    // Sync QR canvas bitmaps from original to clone
    const origCanvases = original.querySelectorAll('canvas');
    const cloneCanvases = clone.querySelectorAll('canvas');
    origCanvases.forEach((origCanvas, idx) => {
        const cloneCanvas = cloneCanvases[idx];
        if (cloneCanvas && origCanvas) {
            cloneCanvas.width = origCanvas.width;
            cloneCanvas.height = origCanvas.height;
            const ctx = cloneCanvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(origCanvas, 0, 0);
            }
        }
    });

    return clone;
}

// Clean Toast Notification
function showToast(message, iconName = 'check') {
    const existing = document.getElementById('fastcv-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'fastcv-toast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/95 text-white dark:bg-white dark:text-slate-900 shadow-2xl border border-slate-700/50 dark:border-slate-200 text-xs font-bold transition-all duration-300 opacity-0 max-w-[calc(100vw-2rem)]';
    toast.innerHTML = `<span class="text-emerald-400 dark:text-emerald-600 flex">${icon(iconName)}</span><span>${escapeHtml(message)}</span>`;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.remove('opacity-0'));
    setTimeout(() => {
        toast.classList.add('opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

function printCV() {
    updateQRCodePreview();
    window.print();
}

// PDF Export (High-Resolution Single-Page A4 Guarantee)
async function downloadPDF() {
    const btn = document.getElementById('btnExportDropdown');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = `<span class="animate-spin inline-block w-4 h-4 rounded-full border-2 border-white/40 border-t-white"></span> Generating PDF...`;
        btn.disabled = true;
    }

    let clone = null;
    try {
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

        updateQRCodePreview();
        clone = prepareA4ExportClone();

        // Short frame tick to guarantee layout recalculation
        await new Promise(resolve => setTimeout(resolve, 80));

        const canvas = await html2canvas(clone, {
            scale: 2.5,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            width: 794,
            height: 1123,
            scrollX: 0,
            scrollY: 0,
            windowWidth: 794,
            windowHeight: 1123,
            logging: false
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.98);
        const jsPdfClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
        
        if (jsPdfClass) {
            const pdf = new jsPdfClass({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
                compress: true
            });
            pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
            pdf.save(`${getCleanFilename()}_CV.pdf`);
        } else {
            throw new Error('PDF library not loaded');
        }

        showToast('PDF downloaded.', 'file');
    } catch (err) {
        console.error("PDF generation note:", err);
        showToast('PDF download failed, opening print instead.', 'alert');
        window.print();
    } finally {
        if (clone && clone.parentNode) clone.parentNode.removeChild(clone);
        if (btn) {
            btn.innerHTML = origHtml;
            btn.disabled = false;
        }
        closeExportMenu();
    }
}

// Image exports (PNG, JPG)
async function renderA4Image(format, quality, ext) {
    const btn = document.getElementById('btnExportDropdown');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = `<span class="animate-spin inline-block w-4 h-4 rounded-full border-2 border-white/40 border-t-white"></span> ${ext.toUpperCase()}...`;
        btn.disabled = true;
    }

    let clone = null;
    try {
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

        updateQRCodePreview();
        clone = prepareA4ExportClone();
        await new Promise(resolve => setTimeout(resolve, 80));

        const canvas = await html2canvas(clone, {
            scale: 2.8,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            width: 794,
            height: 1123,
            scrollX: 0,
            scrollY: 0,
            windowWidth: 794,
            windowHeight: 1123,
            logging: false
        });

        const link = document.createElement('a');
        link.download = `${getCleanFilename()}_CV.${ext}`;
        link.href = canvas.toDataURL(format, quality);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showToast(`${ext.toUpperCase()} image downloaded.`, 'image');
    } catch (err) {
        console.error("Image generation error:", err);
        showToast("Image generation failed. Please try again.", 'alert');
    } finally {
        if (clone && clone.parentNode) clone.parentNode.removeChild(clone);
        if (btn) {
            btn.innerHTML = origHtml;
            btn.disabled = false;
        }
        closeExportMenu();
    }
}

function downloadPNG() { renderA4Image('image/png', 1.0, 'png'); }
function downloadJPG() { renderA4Image('image/jpeg', 0.95, 'jpg'); }

// ==========================================
// Action Verbs (static list, no external calls)
// ==========================================
let lastVerbsTrigger = null;
function openActionVerbsDrawer() {
    const drawer = document.getElementById('drawerActionVerbs');
    lastVerbsTrigger = document.activeElement;
    if (drawer) drawer.classList.remove('hidden');
}

function closeActionVerbsDrawer(returnFocus = false) {
    const drawer = document.getElementById('drawerActionVerbs');
    if (drawer) drawer.classList.add('hidden');
    if (returnFocus && lastVerbsTrigger) lastVerbsTrigger.focus();
}

function insertActionVerb(verb) {
    // Insert into active work item or summary
    const activeTextarea = document.activeElement && document.activeElement.tagName === 'TEXTAREA' 
        ? document.activeElement 
        : document.querySelector('#workList textarea');

    if (activeTextarea) {
        const start = activeTextarea.selectionStart || 0;
        const end = activeTextarea.selectionEnd || 0;
        const val = activeTextarea.value;
        activeTextarea.value = val.substring(0, start) + `${verb} ` + val.substring(end);
        scheduleSync();
        showToast(`Inserted "${verb}"`, 'check');
        closeActionVerbsDrawer();
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard?.writeText(verb);
        showToast(`Copied "${verb}" to clipboard.`, 'copy');
    }
}

// LocalStorage persistence (data never leaves this browser)
function collectCVData() {
        const socialData = [];
        document.querySelectorAll('#socialMediaList > div').forEach(node => {
            const platform = node.querySelector('.social-platform')?.value;
            const value = node.querySelector('.social-value')?.value;
            if (platform && value) socialData.push({ platform, value });
        });

        const workData = [];
        document.querySelectorAll('#workList > div').forEach(node => {
            workData.push({
                role: node.querySelector('.work-role')?.value || '',
                company: node.querySelector('.work-comp')?.value || '',
                start: node.querySelector('.work-start')?.value || '',
                end: node.querySelector('.work-end')?.value || '',
                desc: node.querySelector('.work-desc')?.value || ''
            });
        });

        const eduData = [];
        document.querySelectorAll('#eduList > div').forEach(node => {
            eduData.push({
                degree: node.querySelector('.edu-deg')?.value || '',
                inst: node.querySelector('.edu-inst')?.value || '',
                year: node.querySelector('.edu-year')?.value || '',
                gpa: node.querySelector('.edu-gpa')?.value || '',
                loc: node.querySelector('.edu-loc')?.value || ''
            });
        });

        const projData = [];
        document.querySelectorAll('#projectList > div').forEach(node => {
            projData.push({
                name: node.querySelector('.proj-name')?.value || '',
                tech: node.querySelector('.proj-tech')?.value || '',
                desc: node.querySelector('.proj-desc')?.value || ''
            });
        });

        const skillData = [];
        document.querySelectorAll('#skillInputList > div').forEach(node => {
            skillData.push({
                name: node.querySelector('.skill-name')?.value || '',
                perc: node.querySelector('.skill-perc')?.value || 80
            });
        });

        const langData = [];
        document.querySelectorAll('#langInputList > div').forEach(node => {
            langData.push({
                name: node.querySelector('.lang-name')?.value || '',
                perc: node.querySelector('.lang-perc')?.value || 85
            });
        });

        const refData = [];
        document.querySelectorAll('#refInputList > div').forEach(node => {
            refData.push({
                name: node.querySelector('.ref-name')?.value || '',
                title: node.querySelector('.ref-title')?.value || '',
                email: node.querySelector('.ref-email')?.value || '',
                phone: node.querySelector('.ref-phone')?.value || ''
            });
        });

        const payload = {
            name: safeGetValue('inName'),
            job: safeGetValue('inJob'),
            email: safeGetValue('inEmail'),
            phone: safeGetValue('inPhone'),
            address: safeGetValue('inAddress'),
            about: safeGetValue('inAbout'),
            dec: safeGetValue('inDec'),
            date: safeGetValue('inDate'),
            sidebarBg: safeGetValue('inputSidebarBg', '#1e293b'),
            sidebarTxt: safeGetValue('inputSidebarTxt', '#ffffff'),
            accent: safeGetValue('inputAccent', '#2563eb'),
            layout: currentLayout,
            font: currentFont,
            marginPreset: currentMarginPreset,
            bulletStyle: currentBulletStyle,
            dateFormat: currentDateFormat,
            isQRVisible: isQRVisible,
            qrType: currentQRType,
            qrCustom: safeGetValue('inQrCustom', ''),
            photoShape: photoShape,
            isPhotoVisible: isPhotoVisible,
            photoDataUrl: photoDataUrl,
            socials: socialData,
            work: workData,
            edu: eduData,
            proj: projData,
            skills: skillData,
            langs: langData,
            refs: refData
        };

        return payload;
}

function saveToLocalStorage() {
    try {
        localStorage.setItem('fastcv_autosave_v2', JSON.stringify(collectCVData()));
        const t = document.getElementById('savedTime');
        if (t) t.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
        console.warn('Could not save in this browser:', e);
    }
}

function exportBackupJSON() {
    const blob = new Blob([JSON.stringify(collectCVData(), null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.download = `${getCleanFilename()}_CV_backup.json`;
    link.href = URL.createObjectURL(blob);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast('Backup file downloaded.', 'save');
}

function importBackupJSON(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        let data;
        try { data = JSON.parse(reader.result); } catch (e) { data = null; }
        const valid = data && typeof data === 'object' && !Array.isArray(data) &&
            ['name', 'job', 'email', 'work', 'edu', 'skills'].some(k => k in data);
        if (!valid) {
            showToast('That file is not a FAST CV backup.', 'alert');
            return;
        }
        if (!confirm('Replace your current CV with the backup file?')) return;
        localStorage.setItem('fastcv_autosave_v2', JSON.stringify(data));
        loadSavedData();
        sync();
        updateStyling();
        saveToLocalStorage();
        showToast('Backup loaded.', 'check');
    };
    reader.readAsText(file);
}

function loadSavedData() {
    const raw = localStorage.getItem('fastcv_autosave_v2');
    if (!raw) return;
    try {
        const d = JSON.parse(raw);

        const inName = document.getElementById('inName');
        if (inName && d.name) inName.value = d.name;
        const inJob = document.getElementById('inJob');
        if (inJob && d.job) inJob.value = d.job;
        const inEmail = document.getElementById('inEmail');
        if (inEmail && d.email) inEmail.value = d.email;
        const inPhone = document.getElementById('inPhone');
        if (inPhone && d.phone) inPhone.value = d.phone;
        const inAddress = document.getElementById('inAddress');
        if (inAddress && d.address) inAddress.value = d.address;
        const inAbout = document.getElementById('inAbout');
        if (inAbout && d.about) inAbout.value = d.about;
        const inDec = document.getElementById('inDec');
        if (inDec && d.dec) inDec.value = d.dec;
        const inDate = document.getElementById('inDate');
        if (inDate && d.date) inDate.value = d.date;

        const bg = document.getElementById('inputSidebarBg');
        if (bg && d.sidebarBg) bg.value = d.sidebarBg;
        const txt = document.getElementById('inputSidebarTxt');
        if (txt && d.sidebarTxt) txt.value = d.sidebarTxt;
        const acc = document.getElementById('inputAccent');
        if (acc && d.accent) acc.value = d.accent;

        if (d.layout) {
            const selLayout = document.getElementById('selectLayout');
            if (selLayout) selLayout.value = d.layout;
            changeLayout(d.layout);
        }
        if (d.font) {
            const selFont = document.getElementById('selectFont');
            if (selFont) selFont.value = d.font;
            changeFont(d.font);
        }
        if (d.marginPreset) {
            const selMargin = document.getElementById('selectMarginPreset');
            if (selMargin) selMargin.value = d.marginPreset;
            changeMarginPreset(d.marginPreset);
        }
        if (d.bulletStyle) {
            const selBullet = document.getElementById('selectBulletStyle');
            if (selBullet) selBullet.value = d.bulletStyle;
            changeBulletStyle(d.bulletStyle);
        }
        if (d.dateFormat) {
            const selDate = document.getElementById('selectDateFormat');
            if (selDate) selDate.value = d.dateFormat;
            changeDateFormat(d.dateFormat);
        }
        if (d.isQRVisible !== undefined) {
            const chkQR = document.getElementById('chkShowQR');
            if (chkQR) chkQR.checked = d.isQRVisible;
            toggleQRVisibility(d.isQRVisible);
        }
        if (d.qrType) {
            const selQR = document.getElementById('qrTypeSelect');
            if (selQR) selQR.value = d.qrType;
            changeQRType(d.qrType);
        }
        if (d.qrCustom) {
            const inCustom = document.getElementById('inQrCustom');
            if (inCustom) inCustom.value = d.qrCustom;
        }
        if (d.photoShape) setPhotoShape(d.photoShape);
        if (d.isPhotoVisible !== undefined) {
            const chk = document.getElementById('chkShowPhoto');
            if (chk) chk.checked = d.isPhotoVisible;
            togglePhotoVisibility(d.isPhotoVisible);
        }
        if (d.photoDataUrl) {
            photoDataUrl = d.photoDataUrl;
            const outP = document.getElementById('outPhoto');
            if (outP) outP.src = photoDataUrl;
        }

        if (Array.isArray(d.socials)) {
            const sList = document.getElementById('socialMediaList');
            if (sList) sList.innerHTML = '';
            d.socials.forEach(s => addSocialLink(s));
        }

        if (Array.isArray(d.work)) {
            const wList = document.getElementById('workList');
            if (wList) wList.innerHTML = '';
            d.work.forEach(w => addWork(w));
        }

        if (Array.isArray(d.edu)) {
            const eList = document.getElementById('eduList');
            if (eList) eList.innerHTML = '';
            d.edu.forEach(e => addEdu(e));
        }

        if (Array.isArray(d.proj)) {
            const pList = document.getElementById('projectList');
            if (pList) pList.innerHTML = '';
            d.proj.forEach(p => addProject(p));
        }

        if (Array.isArray(d.skills)) {
            const skList = document.getElementById('skillInputList');
            if (skList) skList.innerHTML = '';
            d.skills.forEach(s => addSkill(s));
        }

        if (Array.isArray(d.langs)) {
            const lList = document.getElementById('langInputList');
            if (lList) lList.innerHTML = '';
            d.langs.forEach(l => addLang(l));
        }

        if (Array.isArray(d.refs)) {
            const rList = document.getElementById('refInputList');
            if (rList) rList.innerHTML = '';
            d.refs.forEach(r => addRef(r));
        }
    } catch (e) {
        console.error("Failed to parse stored CV data:", e);
    }
}

// Attach all functions to window for guaranteed inline event handler availability
window.OFFICIAL_PLATFORMS = OFFICIAL_PLATFORMS;
window.THEMES = THEMES;
window.toggleDarkMode = toggleDarkMode;
window.updateThemeToggleUI = updateThemeToggleUI;
window.toggleExportMenu = toggleExportMenu;
window.closeExportMenu = closeExportMenu;
window.setViewMode = setViewMode;
window.initResponsiveZoom = initResponsiveZoom;
window.adjustZoom = adjustZoom;
window.resetZoom = resetZoom;
window.fitPreviewToWidth = fitPreviewToWidth;
window.applyZoom = applyZoom;
window.changeLayout = changeLayout;
window.changeFont = changeFont;
window.changeMarginPreset = changeMarginPreset;
window.changeBulletStyle = changeBulletStyle;
window.changeDateFormat = changeDateFormat;
window.autoFormatAllInputDates = autoFormatAllInputDates;
window.toggleQRVisibility = toggleQRVisibility;
window.changeQRType = changeQRType;
window.updateQRCodePreview = updateQRCodePreview;
window.updateCVStrength = updateCVStrength;
window.toggleProgressDrawer = toggleProgressDrawer;
window.applyPresetTheme = applyPresetTheme;
window.toggleCustomColorBar = toggleCustomColorBar;
window.updateStyling = updateStyling;
window.handlePhotoUpload = handlePhotoUpload;
window.removePhoto = removePhoto;
window.togglePhotoVisibility = togglePhotoVisibility;
window.setPhotoShape = setPhotoShape;
window.addSocialLink = addSocialLink;
window.updateSocialIconPreview = updateSocialIconPreview;
window.addWork = addWork;
window.addEdu = addEdu;
window.addProject = addProject;
window.addSkill = addSkill;
window.addLang = addLang;
window.addRef = addRef;
window.sync = sync;
window.scheduleSync = scheduleSync;
window.loadSampleData = loadSampleData;
window.confirmReset = confirmReset;
window.downloadPDF = downloadPDF;
window.downloadPNG = downloadPNG;
window.downloadJPG = downloadJPG;
window.showToast = showToast;
window.openActionVerbsDrawer = openActionVerbsDrawer;
window.closeActionVerbsDrawer = closeActionVerbsDrawer;
window.insertActionVerb = insertActionVerb;
window.closeCustomColorBar = closeCustomColorBar;
window.printCV = printCV;
window.exportBackupJSON = exportBackupJSON;
window.importBackupJSON = importBackupJSON;
window.saveToLocalStorage = saveToLocalStorage;
window.loadSavedData = loadSavedData;

