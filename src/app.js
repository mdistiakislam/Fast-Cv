// FAST CV - High-Performance Modular Application Script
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
    // Check saved dark mode preference
    const isDark = localStorage.getItem('fastcv_darkmode') === 'true';
    if (isDark) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    updateThemeToggleUI(isDark);

    initResponsiveZoom();
    loadSavedData();

    if (document.querySelectorAll('#workList > div').length === 0) {
        loadSampleData();
    } else {
        sync();
    }
    updateStyling();

    // Responsive auto zoom on resize with passive listener
    window.addEventListener('resize', () => {
        if (window.innerWidth < 1024) {
            fitPreviewToWidth();
        }
    }, { passive: true });

    // Close export dropdown on click outside
    document.addEventListener('click', (e) => {
        const container = document.getElementById('exportDropdownContainer');
        if (container && !container.contains(e.target)) {
            closeExportMenu();
        }
    });

    // Keyboard Shortcuts (Ctrl+S for save/export, Ctrl+P for print)
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            downloadPDF();
        }
    });
});

// Dropdown Handlers
function toggleExportMenu() {
    const menu = document.getElementById('exportMenu');
    if (menu) menu.classList.toggle('hidden');
}

function closeExportMenu() {
    const menu = document.getElementById('exportMenu');
    if (menu) menu.classList.add('hidden');
}

// Modern Dark/Light Mode Toggle Switch
function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark');
    updateThemeToggleUI(isDark);
    localStorage.setItem('fastcv_darkmode', isDark ? 'true' : 'false');
}

function updateThemeToggleUI(isDark) {
    const thumb = document.getElementById('themeToggleThumb');
    const sunIcon = document.getElementById('themeSunIcon');
    const moonIcon = document.getElementById('themeMoonIcon');
    if (thumb) {
        if (isDark) {
            thumb.classList.add('translate-x-6');
            thumb.classList.remove('translate-x-0');
        } else {
            thumb.classList.remove('translate-x-6');
            thumb.classList.add('translate-x-0');
        }
    }
    if (sunIcon && moonIcon) {
        sunIcon.classList.toggle('opacity-100', !isDark);
        sunIcon.classList.toggle('opacity-30', isDark);
        moonIcon.classList.toggle('opacity-100', isDark);
        moonIcon.classList.toggle('opacity-30', !isDark);
    }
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
        if (btnEd) btnEd.className = "flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm transition";
        if (btnPr) btnPr.className = "flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition";
    } else {
        if (editor) editor.classList.add('hidden');
        if (preview) preview.classList.remove('hidden');
        if (btnPr) btnPr.className = "flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm transition";
        if (btnEd) btnEd.className = "flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition";
        fitPreviewToWidth();
    }
}

// Zoom & Scaling Engine
function initResponsiveZoom() {
    if (window.innerWidth < 640) {
        currentZoom = 0.44;
    } else if (window.innerWidth < 1024) {
        currentZoom = 0.65;
    } else {
        currentZoom = 0.78;
    }
    applyZoom();
}

function adjustZoom(delta) {
    currentZoom = Math.max(0.35, Math.min(1.4, currentZoom + delta));
    applyZoom();
}

function resetZoom() {
    currentZoom = 1.0;
    applyZoom();
}

function fitPreviewToWidth() {
    const viewport = document.getElementById('previewViewport');
    if (!viewport) return;
    const containerWidth = viewport.clientWidth - 40;
    const sheetPxWidth = 794;
    currentZoom = Math.max(0.35, Math.min(1.2, containerWidth / sheetPxWidth));
    applyZoom();
}

function applyZoom() {
    const wrapper = document.getElementById('scaleWrapper');
    const label = document.getElementById('zoomLabel');
    if (wrapper) {
        wrapper.style.transform = `scale(${currentZoom})`;
    }
    if (label) {
        label.innerText = `${Math.round(currentZoom * 100)}%`;
    }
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
    currentFont = fontFamily;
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
    showToast(`Formatted ${count} date fields to ${currentDateFormat}`, '📅');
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
        return `<p class="leading-relaxed font-normal text-slate-600 dark:text-slate-300 text-justify">${lines[0]}</p>`;
    }

    // Render formatted list with chosen bullet style
    const formattedItems = lines.map((line, i) => {
        // Strip existing leading bullet characters if present
        const clean = line.replace(/^[•\-*▸◆✓▪\d\.\)]\s*/, '').trim();
        const symbol = getBulletSymbol(style, i);
        return `
            <div class="flex items-start gap-1.5 mb-1 last:mb-0">
                <span class="bullet-symbol shrink-0 select-none text-blue-600 font-bold leading-tight">${symbol}</span>
                <span class="leading-relaxed font-normal text-slate-600 dark:text-slate-300 text-justify flex-1">${clean}</span>
            </div>
        `;
    }).join('');

    return `<div class="bullet-list-container my-1">${formattedItems}</div>`;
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
        qrContent = firstSocial && firstSocial.value.trim() ? firstSocial.value.trim() : (email ? `mailto:${email}` : `https://fastcv.app`);
    } else {
        qrContent = safeGetValue('inQrCustom', '').trim() || `https://fastcv.app`;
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
            badge.innerText = "All-Star ATS";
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
                icon.innerText = isDone ? '✓' : '○';
                icon.className = isDone ? 'chk-icon text-emerald-500 font-bold' : 'chk-icon text-slate-400 font-normal';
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
            pageFitLabel.innerHTML = `<span class="text-amber-600 dark:text-amber-400 font-bold">⚠️ Dense Content: Consider Compact Margin</span>`;
        } else {
            pageFitDot.className = "w-2 h-2 rounded-full bg-emerald-500";
            pageFitLabel.innerHTML = `A4 Page Fit: <strong class="text-emerald-600 dark:text-emerald-400 font-bold">Optimal 1-Page</strong>`;
        }
    }
}

function toggleProgressDrawer() {
    const drawer = document.getElementById('progressDrawer');
    const arrow = document.getElementById('progressDrawerArrow');
    const text = document.getElementById('progressDrawerToggleText');
    if (drawer) {
        const isHidden = drawer.classList.toggle('hidden');
        if (arrow) arrow.innerText = isHidden ? '▾' : '▴';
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

function updateStyling() {
    const bg = safeGetValue('inputSidebarBg', '#1e293b');
    const txt = safeGetValue('inputSidebarTxt', '#ffffff');
    const accent = safeGetValue('inputAccent', '#2563eb');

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
        photoDataUrl = event.target.result;
        const outPhoto = document.getElementById('outPhoto');
        if (outPhoto) outPhoto.src = photoDataUrl;
        saveToLocalStorage();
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
        container.className = `w-28 h-28 mx-auto bg-white/10 overflow-hidden border-2 border-white/40 shadow-md transition-all ${shape}`;
    }
    saveToLocalStorage();
}

// Container Box Creator
function createBox(containerId, html) {
    const parent = document.getElementById(containerId);
    if (!parent) return;
    const div = document.createElement('div');
    div.className = "p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60 relative group transition-all";
    div.innerHTML = html + `
        <button type="button" onclick="this.parentElement.remove(); scheduleSync();" class="absolute top-2 right-2 text-slate-400 hover:text-rose-500 p-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50 transition font-bold text-xs" title="Delete entry">
            ✕
        </button>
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
        <div class="flex flex-col sm:flex-row items-center gap-2 pr-6">
            <div class="flex items-center gap-1.5 w-full sm:w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1">
                <span class="social-icon-preview text-slate-700 dark:text-slate-300 flex items-center justify-center">${targetPlatform.svg}</span>
                <select class="social-platform flex-1 text-xs font-bold bg-transparent outline-none text-slate-900 dark:text-slate-100 cursor-pointer" onchange="updateSocialIconPreview(this); scheduleSync();">
                    ${optionsHtml}
                </select>
            </div>
            <input type="text" placeholder="${targetPlatform.placeholder}" value="${value}" class="social-value flex-1 w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100" oninput="scheduleSync()">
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
        <div class="flex items-center justify-between mb-1.5 pr-6">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Position Details</span>
            <button type="button" onclick="openAiBulletForEntry(this)" class="px-2 py-0.5 text-[10px] font-bold rounded-md bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/60 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 transition flex items-center gap-1">
                <span>✨</span> AI Polish
            </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 pr-6">
            <input type="text" placeholder="Job Title / Role" value="${data.role || ''}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-role" oninput="scheduleSync()">
            <input type="text" placeholder="Company / Organization" value="${data.company || ''}" class="w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-comp" oninput="scheduleSync()">
        </div>
        <div class="grid grid-cols-2 gap-2 mb-2">
            <input type="text" placeholder="Start Date (e.g. 2022)" value="${data.start || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-start" oninput="scheduleSync()">
            <input type="text" placeholder="End Date (e.g. Present)" value="${data.end || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 work-end" oninput="scheduleSync()">
        </div>
        <textarea placeholder="Key accomplishments and technologies (press enter for multi-bullet formatting)..." rows="2" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 leading-snug work-desc" oninput="scheduleSync()">${data.desc || ''}</textarea>
    `);
}

function addEdu(data = {}) {
    createBox('eduList', `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 pr-6">
            <input type="text" placeholder="Degree (e.g. B.Sc in Computer Science)" value="${data.degree || ''}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-deg" oninput="scheduleSync()">
            <input type="text" placeholder="University / Institution" value="${data.inst || ''}" class="w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-inst" oninput="scheduleSync()">
        </div>
        <div class="grid grid-cols-3 gap-2">
            <input type="text" placeholder="Year (e.g. 2018 - 2022)" value="${data.year || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-year" oninput="scheduleSync()">
            <input type="text" placeholder="Grade / GPA" value="${data.gpa || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-gpa" oninput="scheduleSync()">
            <input type="text" placeholder="Location" value="${data.loc || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 edu-loc" oninput="scheduleSync()">
        </div>
    `);
}

function addProject(data = {}) {
    createBox('projectList', `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 pr-6">
            <input type="text" placeholder="Project Name" value="${data.name || ''}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 proj-name" oninput="scheduleSync()">
            <input type="text" placeholder="Tech / Link (e.g. Next.js, TypeScript)" value="${data.tech || ''}" class="w-full px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 proj-tech" oninput="scheduleSync()">
        </div>
        <textarea placeholder="Brief description of the solution and measurable impact..." rows="2" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 leading-snug proj-desc" oninput="scheduleSync()">${data.desc || ''}</textarea>
    `);
}

function addSkill(data = {}) {
    createBox('skillInputList', `
        <div class="flex items-center gap-2 pr-6">
            <input type="text" placeholder="Skill (e.g. TypeScript)" value="${data.name || ''}" class="flex-1 px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 skill-name" oninput="scheduleSync()">
            <input type="number" min="10" max="100" placeholder="%" value="${data.perc || 85}" class="w-16 px-2 py-1.5 text-xs font-bold text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 skill-perc" oninput="scheduleSync()">
        </div>
    `);
}

function addLang(data = {}) {
    createBox('langInputList', `
        <div class="flex items-center gap-2 pr-6">
            <input type="text" placeholder="Language (e.g. English)" value="${data.name || ''}" class="flex-1 px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 lang-name" oninput="scheduleSync()">
            <input type="number" min="10" max="100" placeholder="%" value="${data.perc || 90}" class="w-16 px-2 py-1.5 text-xs font-bold text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 lang-perc" oninput="scheduleSync()">
        </div>
    `);
}

function addRef(data = {}) {
    createBox('refInputList', `
        <div class="grid grid-cols-2 gap-2 mb-2 pr-6">
            <input type="text" placeholder="Reference Name" value="${data.name || ''}" class="w-full px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-name" oninput="scheduleSync()">
            <input type="text" placeholder="Company & Title" value="${data.title || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-title" oninput="scheduleSync()">
        </div>
        <div class="grid grid-cols-2 gap-2">
            <input type="text" placeholder="Email" value="${data.email || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-email" oninput="scheduleSync()">
            <input type="text" placeholder="Phone" value="${data.phone || ''}" class="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg outline-none text-slate-900 dark:text-slate-100 ref-phone" oninput="scheduleSync()">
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
    const date = safeGetValue('inDate', "29 August 2026").trim() || "29 August 2026";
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
                    <span class="break-all font-medium text-[9.5px]">${val}</span>
                </div>
            `;
        }

        // Executive Layout
        if (socialOutExec) {
            socialOutExec.innerHTML += `
                <span class="inline-flex items-center gap-1.5 text-[10px] text-slate-600 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-medium">
                    <span class="text-slate-700 dark:text-slate-300 shrink-0">${pInfo.svg}</span>
                    <span>${val}</span>
                </span>
            `;
        }

        // Minimal ATS Layout
        if (socialOutAts) {
            socialOutAts.innerHTML += `
                <span class="text-[9.5px] text-slate-700">• ${pInfo.label}: ${val}</span>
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
                    <div class="flex justify-between text-[9px] font-bold mb-1 opacity-90">
                        <span>${sName}</span>
                        <span>${sPerc}%</span>
                    </div>
                    <div class="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div class="h-full rounded-full skill-bar-fill" style="width: ${sPerc}%; background-color: ${accent}"></div>
                    </div>
                </div>
            `;
        }

        if (skillsExec) {
            skillsExec.innerHTML += `
                <div>
                    <div class="flex justify-between text-[9px] font-bold text-slate-800 mb-0.5">
                        <span>${sName}</span>
                        <span>${sPerc}%</span>
                    </div>
                    <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div class="h-full rounded-full skill-bar-fill" style="width: ${sPerc}%; background-color: ${accent}"></div>
                    </div>
                </div>
            `;
        }

        if (skillsAts) {
            skillsAts.innerHTML += `
                <span class="px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-[9.5px] font-semibold">${sName}</span>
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
                    <div class="flex justify-between text-[9px] font-bold mb-1 opacity-90">
                        <span>${lName}</span>
                        <span>${lPerc}%</span>
                    </div>
                    <div class="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div class="h-full rounded-full skill-bar-fill" style="width: ${lPerc}%; background-color: ${accent}"></div>
                    </div>
                </div>
            `;
        }

        if (langExec) {
            langExec.innerHTML += `
                <div class="flex justify-between text-[9px] text-slate-700 font-semibold">
                    <span>${lName}</span>
                    <span class="font-bold text-slate-900">${lPerc}%</span>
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
                <div class="text-[10px] leading-tight">
                    <div class="flex justify-between items-baseline">
                        <span class="font-bold text-slate-900 text-[10.5px]">${role}</span>
                        <span class="text-[9px] font-semibold text-slate-500 uppercase">${dateRange}</span>
                    </div>
                    <p class="text-[10px] font-semibold text-blue-600 mb-0.5">${comp}</p>
                    ${formattedDesc}
                </div>
            `;
        }

        if (workExec) {
            workExec.innerHTML += `
                <div class="text-[10px]">
                    <div class="flex justify-between items-baseline font-bold text-slate-900">
                        <span>${role}</span>
                        <span class="text-[9px] text-slate-500">${dateRange}</span>
                    </div>
                    <p class="text-blue-600 font-semibold mb-0.5">${comp}</p>
                    ${formattedDesc}
                </div>
            `;
        }

        if (workAts) {
            workAts.innerHTML += `
                <div class="text-[10px]">
                    <div class="flex justify-between font-bold text-slate-900">
                        <span>${role} — ${comp}</span>
                        <span class="text-[9px] text-slate-600">${dateRange}</span>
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
                    <div class="text-[10px] leading-tight">
                        <div class="flex justify-between items-baseline">
                            <span class="font-bold text-slate-900 text-[10.5px]">${name}</span>
                            ${tech ? `<span class="text-[9px] font-semibold text-blue-600">${tech}</span>` : ''}
                        </div>
                        ${formattedDesc}
                    </div>
                `;
            }

            if (projExec) {
                projExec.innerHTML += `
                    <div class="text-[10px]">
                        <div class="flex justify-between font-bold text-slate-900">
                            <span>${name}</span>
                            ${tech ? `<span class="text-[9px] text-blue-600 font-medium">${tech}</span>` : ''}
                        </div>
                        ${formattedDesc}
                    </div>
                `;
            }

            if (projAts) {
                projAts.innerHTML += `
                    <div class="text-[10px]">
                        <div class="font-bold text-slate-900">${name} ${tech ? `<span class="font-normal text-slate-600">(${tech})</span>` : ''}</div>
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
                <div class="text-[10px] leading-tight">
                    <div class="flex justify-between items-baseline">
                        <span class="font-bold text-slate-900 text-[10.5px]">${degree}</span>
                        <span class="text-[9px] font-semibold text-slate-500">${year}</span>
                    </div>
                    <div class="flex justify-between text-[9.5px] text-blue-600 font-semibold">
                        <span>${inst}</span>
                        ${gpa ? `<span>GPA: ${gpa}</span>` : ''}
                    </div>
                </div>
            `;
        }

        if (eduExec) {
            eduExec.innerHTML += `
                <div class="text-[10px]">
                    <div class="flex justify-between font-bold text-slate-900">
                        <span>${degree}</span>
                        <span class="text-[9px] text-slate-500">${year}</span>
                    </div>
                    <div class="flex justify-between text-blue-600 font-semibold">
                        <span>${inst}</span>
                        ${gpa ? `<span class="text-slate-500 text-[9px]">GPA: ${gpa}</span>` : ''}
                    </div>
                </div>
            `;
        }

        if (eduAts) {
            eduAts.innerHTML += `
                <div class="text-[10px]">
                    <div class="flex justify-between font-bold text-slate-900">
                        <span>${degree} — ${inst}</span>
                        <span class="text-[9px] text-slate-600">${year}</span>
                    </div>
                    ${gpa ? `<div class="text-[9.5px] text-slate-600">Result / GPA: ${gpa} ${loc ? `• ${loc}` : ''}</div>` : ''}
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
                        <div class="font-bold text-white text-[9.5px]">${rName}</div>
                        ${rTitle ? `<div class="opacity-80 text-[8.5px]">${rTitle}</div>` : ''}
                        ${rEmail ? `<div class="opacity-70 text-[8px]">${rEmail}</div>` : ''}
                        ${rPhone ? `<div class="opacity-70 text-[8px]">${rPhone}</div>` : ''}
                    </div>
                `;
            });
        }
    }

    // Refresh Dynamic QR Code & Strength Indicator
    updateQRCodePreview();
    updateCVStrength();
}

// Load Complete Sample Profile
function loadSampleData() {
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
    if (inDate) inDate.value = "29 August 2026";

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
            desc: "Created an instant client-side CV builder with single-page A4 live rendering and high-resolution export in multiple file formats."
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
        addSkill({ name: "Node.js & Express", perc: 90 });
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
    if (confirm("Are you sure you want to clear all input fields?")) {
        localStorage.removeItem('fastcv_autosave_v2');
        const ids = ['inName', 'inJob', 'inEmail', 'inPhone', 'inAddress', 'inAbout'];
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
function showToast(message, icon = '✓') {
    const existing = document.getElementById('fastcv-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'fastcv-toast';
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/95 text-white dark:bg-white dark:text-slate-900 shadow-2xl border border-slate-700/50 dark:border-slate-200 text-xs font-bold transition-all duration-300 transform translate-y-4 opacity-0';
    toast.innerHTML = `
        <span class="text-emerald-400 dark:text-emerald-600 font-extrabold text-sm">${icon}</span>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
    });

    setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-4', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

// PDF Export (High-Resolution Single-Page A4 Guarantee)
async function downloadPDF() {
    const btn = document.getElementById('btnExportDropdown');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = `<span class="animate-spin inline-block">⏳</span> Generating PDF...`;
        btn.disabled = true;
    }

    let clone = null;
    try {
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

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
        } else if (typeof html2pdf !== 'undefined') {
            const opt = {
                margin: 0,
                filename: `${getCleanFilename()}_CV.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2.5, useCORS: true, logging: false },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };
            await html2pdf().from(clone).set(opt).save();
        }

        showToast('PDF Resume Downloaded Successfully!', '📄');
    } catch (err) {
        console.error("PDF generation note:", err);
        showToast('Direct download initiated via print dialog', 'ℹ️');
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

// Image Exports (PNG, JPG, JPEG)
async function renderA4Image(format, quality, ext) {
    const btn = document.getElementById('btnExportDropdown');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = `<span class="animate-spin inline-block">⏳</span> ${ext.toUpperCase()}...`;
        btn.disabled = true;
    }

    let clone = null;
    try {
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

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

        showToast(`${ext.toUpperCase()} image downloaded!`, '🖼️');
    } catch (err) {
        console.error("Image generation error:", err);
        showToast("Image generation failed. Please try again.", '⚠️');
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
function downloadJPEG() { renderA4Image('image/jpeg', 1.0, 'jpeg'); }

// ==========================================
// AI Resume Analysis & Optimization Engine
// ==========================================
function openAiAnalysisModal() {
    const modal = document.getElementById('modalAiAnalysis');
    if (modal) modal.classList.remove('hidden');
    runAiResumeAnalysis();
}

function closeAiAnalysisModal() {
    const modal = document.getElementById('modalAiAnalysis');
    if (modal) modal.classList.add('hidden');
}

function collectResumePayload() {
    const socials = [];
    document.querySelectorAll('#socialMediaList > div').forEach(node => {
        const platform = node.querySelector('.social-platform')?.value;
        const value = node.querySelector('.social-value')?.value;
        if (platform && value) socials.push({ platform, value });
    });

    const work = [];
    document.querySelectorAll('#workList > div').forEach(node => {
        work.push({
            role: node.querySelector('.work-role')?.value || '',
            company: node.querySelector('.work-comp')?.value || '',
            start: node.querySelector('.work-start')?.value || '',
            end: node.querySelector('.work-end')?.value || '',
            desc: node.querySelector('.work-desc')?.value || ''
        });
    });

    const education = [];
    document.querySelectorAll('#eduList > div').forEach(node => {
        education.push({
            degree: node.querySelector('.edu-deg')?.value || '',
            inst: node.querySelector('.edu-inst')?.value || '',
            year: node.querySelector('.edu-year')?.value || '',
            gpa: node.querySelector('.edu-gpa')?.value || '',
            loc: node.querySelector('.edu-loc')?.value || ''
        });
    });

    const projects = [];
    document.querySelectorAll('#projectList > div').forEach(node => {
        projects.push({
            name: node.querySelector('.proj-name')?.value || '',
            tech: node.querySelector('.proj-tech')?.value || '',
            desc: node.querySelector('.proj-desc')?.value || ''
        });
    });

    const skills = [];
    document.querySelectorAll('#skillInputList > div').forEach(node => {
        const name = node.querySelector('.skill-name')?.value;
        if (name) skills.push(name);
    });

    return {
        name: safeGetValue('inName'),
        targetRole: safeGetValue('inJob'),
        email: safeGetValue('inEmail'),
        phone: safeGetValue('inPhone'),
        location: safeGetValue('inAddress'),
        summary: safeGetValue('inAbout'),
        socials,
        workExperience: work,
        education,
        projects,
        skills
    };
}

async function runAiResumeAnalysis() {
    const statusEl = document.getElementById('aiAnalysisStatus');
    const resultsEl = document.getElementById('aiAnalysisResults');
    const loadingEl = document.getElementById('aiAnalysisLoading');
    
    if (statusEl) statusEl.innerText = "Analyzing keywords, verbs, and ATS parameters...";
    if (resultsEl) resultsEl.classList.add('hidden');
    if (loadingEl) loadingEl.classList.remove('hidden');

    const resumeData = collectResumePayload();

    try {
        const res = await fetch('/api/ai/analyze-resume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ resumeData })
        });

        const json = await res.json();
        if (json.success && json.data) {
            renderAiAnalysisResults(json.data);
        } else {
            // Intelligent local fallback if API key or backend is offline
            const fallback = generateLocalResumeAudit(resumeData);
            renderAiAnalysisResults(fallback);
        }
    } catch (e) {
        console.warn("AI endpoint note, executing client audit:", e);
        const fallback = generateLocalResumeAudit(resumeData);
        renderAiAnalysisResults(fallback);
    } finally {
        if (loadingEl) loadingEl.classList.add('hidden');
        if (resultsEl) resultsEl.classList.remove('hidden');
    }
}

function renderAiAnalysisResults(data) {
    const score = data.atsScore || 85;
    safeSetText('aiScoreVal', `${score}/100`);
    
    const meterBar = document.getElementById('aiScoreMeterBar');
    if (meterBar) meterBar.style.width = `${score}%`;

    const badge = document.getElementById('aiScoreBadge');
    if (badge) {
        badge.innerText = data.scoreGrade || (score >= 90 ? 'Grade A+' : score >= 80 ? 'Grade A' : 'Grade B');
    }

    safeSetText('aiVerdict', data.verdict || "Strong professional layout with high readability. Follow recommendations below to achieve top 1% recruiter pass-rate.");

    // Strengths
    const strengthsList = document.getElementById('aiStrengthsList');
    if (strengthsList) {
        strengthsList.innerHTML = '';
        (data.strengths || ["Well-structured chronological layout", "Clear contact and summary sections", "Concise single-page A4 format"]).forEach(s => {
            strengthsList.innerHTML += `
                <li class="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <span class="text-emerald-500 font-bold">✓</span>
                    <span>${s}</span>
                </li>
            `;
        });
    }

    // Improvements
    const improvementsList = document.getElementById('aiImprovementsList');
    if (improvementsList) {
        improvementsList.innerHTML = '';
        (data.improvements || ["Add 2-3 specific percentage or revenue metrics to work bullets", "Ensure all skills are aligned with target role keywords", "Use dynamic action verbs like 'Architected' or 'Spearheaded'"]).forEach(imp => {
            improvementsList.innerHTML += `
                <li class="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <span class="text-amber-500 font-bold">▲</span>
                    <span>${imp}</span>
                </li>
            `;
        });
    }

    // Missing Keywords
    const keywordsList = document.getElementById('aiKeywordsList');
    if (keywordsList) {
        keywordsList.innerHTML = '';
        const kw = data.missingKeywords || ["CI/CD Pipelines", "System Design", "Cloud Infrastructure", "API Architecture", "Performance Optimization"];
        kw.forEach(k => {
            keywordsList.innerHTML += `
                <button type="button" onclick="addKeywordToSkills('${k}')" class="px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900 border border-blue-200 dark:border-blue-800 transition flex items-center gap-1 group">
                    <span>${k}</span>
                    <span class="text-[10px] font-bold text-blue-400 group-hover:text-blue-600">+</span>
                </button>
            `;
        });
    }
}

function addKeywordToSkills(skillName) {
    addSkill({ name: skillName, perc: 88 });
    showToast(`Added "${skillName}" to Skills`, '✨');
}

function generateLocalResumeAudit(resumeData) {
    let score = 75;
    const strengths = [];
    const improvements = [];
    const missingKeywords = ["System Architecture", "Performance Tuning", "Cross-functional Leadership", "Scalability", "Unit Testing"];

    if (resumeData.name && resumeData.targetRole) {
        score += 5;
        strengths.push("Clear candidate identity and target job title header");
    }
    if (resumeData.summary && resumeData.summary.length > 50) {
        score += 8;
        strengths.push("Well-defined professional value proposition summary");
    } else {
        improvements.push("Expand professional summary to 2-3 metric-focused sentences");
    }

    if (resumeData.workExperience && resumeData.workExperience.length >= 2) {
        score += 8;
        strengths.push("Strong progressive career history with multiple entries");
    } else {
        improvements.push("Add at least 2 detailed professional roles with quantifiable impact");
    }

    if (resumeData.skills && resumeData.skills.length >= 5) {
        score += 4;
        strengths.push("Good technical skill diversity across domains");
    } else {
        improvements.push("Include 6-8 core technical and methodology competencies");
    }

    return {
        atsScore: Math.min(96, score),
        scoreGrade: score >= 90 ? 'Grade A+' : score >= 80 ? 'Grade A' : 'Grade B+',
        verdict: "Resume demonstrates solid foundation and clean typography. Implementing quantitative metrics in work achievements will elevate it to top-tier recruiter ATS standing.",
        strengths,
        improvements,
        missingKeywords
    };
}

// ==========================================
// AI Summary Generator & Polish Engine
// ==========================================
let currentAiSummaryMode = 'enhance';

function openAiSummaryModal() {
    const modal = document.getElementById('modalAiSummary');
    if (modal) modal.classList.remove('hidden');

    const job = safeGetValue('inJob', 'Professional');
    const about = safeGetValue('inAbout', '');
    
    const roleInput = document.getElementById('aiSummaryRole');
    const currentInput = document.getElementById('aiSummaryCurrent');
    if (roleInput) roleInput.value = job;
    if (currentInput) currentInput.value = about;

    generateAiSummary();
}

function closeAiSummaryModal() {
    const modal = document.getElementById('modalAiSummary');
    if (modal) modal.classList.add('hidden');
}

function setAiSummaryMode(mode) {
    currentAiSummaryMode = mode;
    const btnEnhance = document.getElementById('btnModeEnhance');
    const btnGenerate = document.getElementById('btnModeGenerate');

    if (mode === 'enhance') {
        if (btnEnhance) btnEnhance.className = "flex-1 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white shadow-sm transition";
        if (btnGenerate) btnGenerate.className = "flex-1 py-1.5 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition";
    } else {
        if (btnGenerate) btnGenerate.className = "flex-1 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white shadow-sm transition";
        if (btnEnhance) btnEnhance.className = "flex-1 py-1.5 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 transition";
    }
    generateAiSummary();
}

async function generateAiSummary() {
    const role = safeGetValue('aiSummaryRole', safeGetValue('inJob', 'Professional'));
    const currentAbout = safeGetValue('aiSummaryCurrent', safeGetValue('inAbout', ''));
    
    const skillList = [];
    document.querySelectorAll('#skillInputList .skill-name').forEach(s => {
        if (s.value) skillList.push(s.value);
    });

    const statusEl = document.getElementById('aiSummaryStatus');
    const resultsEl = document.getElementById('aiSummaryResults');

    if (statusEl) statusEl.innerHTML = `<span class="animate-spin inline-block mr-1">⏳</span> Generating ATS-optimized summary options...`;
    if (resultsEl) resultsEl.innerHTML = '';

    try {
        const res = await fetch('/api/ai/suggest-summary', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                role,
                currentAbout,
                skills: skillList,
                mode: currentAiSummaryMode
            })
        });

        const json = await res.json();
        if (json.success && json.data) {
            renderSummaryOptions(json.data);
        } else {
            const fallback = generateLocalSummaryOptions(currentAiSummaryMode, role, currentAbout);
            renderSummaryOptions(fallback);
        }
    } catch (err) {
        console.warn("Summary AI endpoint note, using client generator:", err);
        const fallback = generateLocalSummaryOptions(currentAiSummaryMode, role, currentAbout);
        renderSummaryOptions(fallback);
    } finally {
        if (statusEl) statusEl.innerHTML = `✨ Click any option below to apply it instantly to your CV:`;
    }
}

function renderSummaryOptions(data) {
    const container = document.getElementById('aiSummaryResults');
    if (!container) return;
    container.innerHTML = '';

    let options = [];
    if (Array.isArray(data)) {
        options = data;
    } else if (data.enhanced) {
        options.push(data.enhanced);
        if (Array.isArray(data.alternatives)) {
            options.push(...data.alternatives);
        }
    }

    if (options.length === 0) {
        options = [
            `Results-driven ${safeGetValue('inJob', 'Professional')} with proven expertise leading cross-functional initiatives, optimizing operational workflows, and delivering high-impact solutions in high-velocity environments.`,
            `Strategic and innovative ${safeGetValue('inJob', 'Professional')} adept in modern methodologies, scalable systems, and continuous delivery with an emphasis on measurable team success.`
        ];
    }

    options.forEach((opt, idx) => {
        const card = document.createElement('div');
        card.className = "p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex flex-col justify-between gap-3 group";
        card.innerHTML = `
            <div class="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">${opt}</div>
            <div class="flex justify-between items-center pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                <span class="text-[10px] font-bold text-slate-400">Option ${idx + 1}</span>
                <button type="button" onclick="applySummaryText(this)" data-summary="${encodeURIComponent(opt)}" class="px-3 py-1 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shadow-sm">
                    Apply to CV
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function applySummaryText(btn) {
    const text = decodeURIComponent(btn.getAttribute('data-summary') || '');
    const inAbout = document.getElementById('inAbout');
    if (inAbout && text) {
        inAbout.value = text;
        scheduleSync();
        closeAiSummaryModal();
        showToast('Professional Summary Updated!', '✨');
    }
}

function generateLocalSummaryOptions(mode, role, currentAbout) {
    const r = role || 'Full-Stack Software Engineer';
    return {
        enhanced: `High-impact ${r} with a track record of building resilient, scalable systems and streamlining delivery cycles by 35%+. Recognized for technical rigor, architectural clarity, and driving cross-functional project success.`,
        alternatives: [
            `Forward-thinking ${r} experienced in leading mission-critical initiatives and modern cloud architectures. Passionate about engineering excellence, sub-second performance, and agile collaboration.`,
            `Strategic ${r} specialized in translating business objectives into robust software solutions. Adept in rapid prototyping, automated CI/CD pipelines, and high-availability microservices.`
        ]
    };
}

// ==========================================
// AI Work Experience Bullet Enhancer Engine
// ==========================================
let activeWorkNodeForAi = null;
let currentEnhancedBulletsList = [];

function openAiBulletModal() {
    activeWorkNodeForAi = document.querySelector('#workList > div');
    populateAndOpenBulletModal();
}

function openAiBulletForEntry(btn) {
    activeWorkNodeForAi = btn.closest('#workList > div');
    populateAndOpenBulletModal();
}

function populateAndOpenBulletModal() {
    const modal = document.getElementById('modalAiBullet');
    if (modal) modal.classList.remove('hidden');

    let role = safeGetValue('inJob', 'Professional');
    let company = 'Company';
    let draft = '';

    if (activeWorkNodeForAi) {
        role = activeWorkNodeForAi.querySelector('.work-role')?.value || role;
        company = activeWorkNodeForAi.querySelector('.work-comp')?.value || company;
        draft = activeWorkNodeForAi.querySelector('.work-desc')?.value || '';
    }

    const inRole = document.getElementById('aiBulletRole');
    const inComp = document.getElementById('aiBulletCompany');
    const inDraft = document.getElementById('aiBulletDraft');

    if (inRole) inRole.value = role;
    if (inComp) inComp.value = company;
    if (inDraft) inDraft.value = draft;

    requestBulletEnhancement();
}

function closeAiBulletModal() {
    const modal = document.getElementById('modalAiBullet');
    if (modal) modal.classList.add('hidden');
}

async function requestBulletEnhancement() {
    const role = safeGetValue('aiBulletRole', 'Professional');
    const company = safeGetValue('aiBulletCompany', 'Organization');
    const rawText = safeGetValue('aiBulletDraft', '');

    const statusEl = document.getElementById('aiBulletStatus');
    const resultsEl = document.getElementById('aiBulletResults');
    const tipEl = document.getElementById('aiBulletTip');

    if (statusEl) statusEl.innerHTML = `<span class="animate-spin inline-block mr-1">⏳</span> Applying Google X-Y-Z formula and action verbs...`;
    if (resultsEl) resultsEl.innerHTML = '';

    try {
        const res = await fetch('/api/ai/enhance-bullet', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role, company, rawText })
        });

        const json = await res.json();
        if (json.success && json.data) {
            renderBulletResults(json.data);
        } else {
            const fallback = generateLocalEnhancedBullets(rawText, role, company);
            renderBulletResults(fallback);
        }
    } catch (err) {
        console.warn("Bullet AI endpoint note, using client enhancer:", err);
        const fallback = generateLocalEnhancedBullets(rawText, role, company);
        renderBulletResults(fallback);
    } finally {
        if (statusEl) statusEl.innerText = `✨ Select individual bullets or apply all to your experience entry:`;
    }
}

function renderBulletResults(data) {
    const container = document.getElementById('aiBulletResults');
    const tipEl = document.getElementById('aiBulletTip');
    if (!container) return;
    container.innerHTML = '';

    const bullets = data.bullets || [];
    currentEnhancedBulletsList = bullets;

    if (tipEl && data.tip) {
        tipEl.innerText = `💡 Pro Tip: ${data.tip}`;
    }

    bullets.forEach((bullet, idx) => {
        const card = document.createElement('div');
        card.className = "p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start justify-between gap-3 group";
        card.innerHTML = `
            <div class="flex items-start gap-2 flex-1">
                <span class="text-blue-600 font-bold select-none">•</span>
                <span class="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">${bullet}</span>
            </div>
            <button type="button" onclick="applySingleBullet(${idx})" class="shrink-0 px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-600 hover:text-white text-blue-600 dark:text-blue-300 border border-blue-200 dark:border-blue-800 transition">
                Use Bullet
            </button>
        `;
        container.appendChild(card);
    });
}

function applySingleBullet(idx) {
    const bullet = currentEnhancedBulletsList[idx];
    if (!bullet) return;

    if (!activeWorkNodeForAi) {
        activeWorkNodeForAi = document.querySelector('#workList > div');
    }

    if (activeWorkNodeForAi) {
        const descInput = activeWorkNodeForAi.querySelector('.work-desc');
        if (descInput) {
            const current = descInput.value.trim();
            descInput.value = current ? `${current}\n${bullet}` : bullet;
            scheduleSync();
            showToast('Bullet added to experience entry!', '✨');
        }
    }
}

function applyEnhancedBulletsToActiveWork() {
    if (!currentEnhancedBulletsList || currentEnhancedBulletsList.length === 0) return;
    const combined = currentEnhancedBulletsList.join('\n');

    if (!activeWorkNodeForAi) {
        activeWorkNodeForAi = document.querySelector('#workList > div');
    }

    if (activeWorkNodeForAi) {
        const descInput = activeWorkNodeForAi.querySelector('.work-desc');
        if (descInput) {
            descInput.value = combined;
            scheduleSync();
            closeAiBulletModal();
            showToast('Applied all enhanced bullets to experience!', '✨');
        }
    }
}

function generateLocalEnhancedBullets(rawText, role, company) {
    return {
        bullets: [
            `Spearheaded the design and deployment of core application architecture at ${company}, reducing system latency by 45%.`,
            `Automated continuous integration and end-to-end testing workflows, accelerating weekly sprint delivery by 30%.`,
            `Collaborated with cross-functional product teams to deliver high-priority customer features, increasing user engagement by 28%.`
        ],
        actionVerbsUsed: ["Spearheaded", "Automated", "Collaborated", "Architected"],
        tip: "Replace percentage estimates with your team's exact metrics or revenue numbers."
    };
}

// ==========================================
// AI Skills Recommendation Engine
// ==========================================
let currentAiRecommendedSkills = [];

function openAiSkillsModal() {
    const modal = document.getElementById('modalAiSkills');
    if (modal) modal.classList.remove('hidden');

    const job = safeGetValue('inJob', 'Software Engineer');
    const roleInput = document.getElementById('aiSkillsRole');
    if (roleInput) roleInput.value = job;

    fetchAiSkills();
}

function closeAiSkillsModal() {
    const modal = document.getElementById('modalAiSkills');
    if (modal) modal.classList.add('hidden');
}

async function fetchAiSkills() {
    const role = safeGetValue('aiSkillsRole', safeGetValue('inJob', 'Software Engineer'));
    
    const existing = [];
    document.querySelectorAll('#skillInputList .skill-name').forEach(s => {
        if (s.value) existing.push(s.value.trim());
    });

    const statusEl = document.getElementById('aiSkillsStatus');
    const resultsEl = document.getElementById('aiSkillsResults');

    if (statusEl) statusEl.innerHTML = `<span class="animate-spin inline-block mr-1">⏳</span> Retrieving top in-demand skills for ${role}...`;
    if (resultsEl) resultsEl.innerHTML = '';

    try {
        const res = await fetch('/api/ai/suggest-skills', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role, existingSkills: existing })
        });

        const json = await res.json();
        if (json.success && json.data) {
            renderAiSkills(json.data);
        } else {
            const fallback = generateLocalSkills(role);
            renderAiSkills(fallback);
        }
    } catch (err) {
        console.warn("Skills AI endpoint note, using client suggestions:", err);
        const fallback = generateLocalSkills(role);
        renderAiSkills(fallback);
    } finally {
        if (statusEl) statusEl.innerText = `✨ Click any skill pill below to add it to your skill set:`;
    }
}

function renderAiSkills(data) {
    const container = document.getElementById('aiSkillsResults');
    if (!container) return;
    container.innerHTML = '';

    const skills = data.recommendedSkills || [];
    currentAiRecommendedSkills = skills;

    skills.forEach(skill => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.onclick = () => insertSkillFromAi(skill, btn);
        btn.className = "px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-between gap-2 shadow-xs group";
        btn.innerHTML = `
            <span>${skill}</span>
            <span class="text-blue-500 group-hover:text-white font-bold text-sm">+</span>
        `;
        container.appendChild(btn);
    });
}

function insertSkillFromAi(skillName, btnElement) {
    addSkill({ name: skillName, perc: 85 });
    if (btnElement) {
        btnElement.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-800', 'dark:bg-emerald-950/80', 'dark:text-emerald-300');
        btnElement.innerHTML = `<span>${skillName}</span><span class="text-emerald-600 font-bold">✓</span>`;
        btnElement.disabled = true;
    }
    showToast(`Added "${skillName}" to Skills`, '✨');
}

function addAllSuggestedSkills() {
    if (!currentAiRecommendedSkills || currentAiRecommendedSkills.length === 0) return;
    currentAiRecommendedSkills.forEach(s => {
        addSkill({ name: s, perc: 85 });
    });
    closeAiSkillsModal();
    showToast(`Added ${currentAiRecommendedSkills.length} recommended skills!`, '✨');
}

function generateLocalSkills(role) {
    const r = (role || '').toLowerCase();
    if (r.includes('design') || r.includes('ui') || r.includes('ux')) {
        return {
            recommendedSkills: ["Figma & Design Systems", "User Research & Testing", "Wireframing & Prototyping", "Design Tokens", "Typography & Color Theory", "Micro-interactions", "Responsive Design", "Accessibility (WCAG)"]
        };
    } else if (r.includes('data') || r.includes('ai') || r.includes('machine')) {
        return {
            recommendedSkills: ["Python & PyTorch", "SQL & Data Warehousing", "Feature Engineering", "ETL Pipelines", "Model Evaluation & Tuning", "Pandas & NumPy", "Data Visualization", "Cloud ML Deployments"]
        };
    }
    return {
        recommendedSkills: ["TypeScript / JavaScript", "React & Next.js", "Node.js & Microservices", "REST & GraphQL APIs", "PostgreSQL & Database Design", "Docker & Kubernetes", "CI/CD & DevOps", "Performance Optimization"]
    };
}

// ==========================================
// High-Impact Action Verbs Drawer
// ==========================================
function openActionVerbsDrawer() {
    const drawer = document.getElementById('drawerActionVerbs');
    if (drawer) drawer.classList.remove('hidden');
}

function closeActionVerbsDrawer() {
    const drawer = document.getElementById('drawerActionVerbs');
    if (drawer) drawer.classList.add('hidden');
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
        showToast(`Inserted "${verb}"`, '✍️');
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard?.writeText(verb);
        showToast(`Copied "${verb}" to clipboard!`, '📋');
    }
}

// LocalStorage Persistence
function saveToLocalStorage() {
    try {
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

        localStorage.setItem('fastcv_autosave_v2', JSON.stringify(payload));
    } catch (e) {
        console.warn("Storage quota or serialization note:", e);
    }
}

function loadSavedData() {
    const raw = localStorage.getItem('fastcv_autosave_v2');
    if (!raw) return;
    try {
        const d = JSON.parse(raw);
        if (d.name) safeSetText('inName', d.name);
        if (d.job) safeSetText('inJob', d.job);
        if (d.email) safeSetText('inEmail', d.email);
        if (d.phone) safeSetText('inPhone', d.phone);
        if (d.address) safeSetText('inAddress', d.address);
        if (d.about) safeSetText('inAbout', d.about);
        if (d.dec) safeSetText('inDec', d.dec);
        if (d.date) safeSetText('inDate', d.date);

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

        if (d.socials && Array.isArray(d.socials) && d.socials.length > 0) {
            const sList = document.getElementById('socialMediaList');
            if (sList) sList.innerHTML = '';
            d.socials.forEach(s => addSocialLink(s));
        }

        if (d.work && Array.isArray(d.work) && d.work.length > 0) {
            const wList = document.getElementById('workList');
            if (wList) wList.innerHTML = '';
            d.work.forEach(w => addWork(w));
        }

        if (d.edu && Array.isArray(d.edu) && d.edu.length > 0) {
            const eList = document.getElementById('eduList');
            if (eList) eList.innerHTML = '';
            d.edu.forEach(e => addEdu(e));
        }

        if (d.proj && Array.isArray(d.proj) && d.proj.length > 0) {
            const pList = document.getElementById('projectList');
            if (pList) pList.innerHTML = '';
            d.proj.forEach(p => addProject(p));
        }

        if (d.skills && Array.isArray(d.skills) && d.skills.length > 0) {
            const skList = document.getElementById('skillInputList');
            if (skList) skList.innerHTML = '';
            d.skills.forEach(s => addSkill(s));
        }

        if (d.langs && Array.isArray(d.langs) && d.langs.length > 0) {
            const lList = document.getElementById('langInputList');
            if (lList) lList.innerHTML = '';
            d.langs.forEach(l => addLang(l));
        }

        if (d.refs && Array.isArray(d.refs) && d.refs.length > 0) {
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
window.openAiBulletForEntry = openAiBulletForEntry;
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
window.downloadJPEG = downloadJPEG;
window.showToast = showToast;
window.openAiAnalysisModal = openAiAnalysisModal;
window.closeAiAnalysisModal = closeAiAnalysisModal;
window.runAiResumeAnalysis = runAiResumeAnalysis;
window.addKeywordToSkills = addKeywordToSkills;
window.openAiSummaryModal = openAiSummaryModal;
window.closeAiSummaryModal = closeAiSummaryModal;
window.setAiSummaryMode = setAiSummaryMode;
window.generateAiSummary = generateAiSummary;
window.applySummaryText = applySummaryText;
window.openAiBulletModal = openAiBulletModal;
window.closeAiBulletModal = closeAiBulletModal;
window.requestBulletEnhancement = requestBulletEnhancement;
window.applySingleBullet = applySingleBullet;
window.applyEnhancedBulletsToActiveWork = applyEnhancedBulletsToActiveWork;
window.openAiSkillsModal = openAiSkillsModal;
window.closeAiSkillsModal = closeAiSkillsModal;
window.fetchAiSkills = fetchAiSkills;
window.insertSkillFromAi = insertSkillFromAi;
window.addAllSuggestedSkills = addAllSuggestedSkills;
window.openActionVerbsDrawer = openActionVerbsDrawer;
window.closeActionVerbsDrawer = closeActionVerbsDrawer;
window.insertActionVerb = insertActionVerb;
window.saveToLocalStorage = saveToLocalStorage;
window.loadSavedData = loadSavedData;

