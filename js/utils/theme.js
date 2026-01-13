// ============================================
// Theme Manager for EL SOFT Dashboard
// ============================================

const ThemeManager = {
    storageKey: 'elsoft-theme',

    init() {
        const savedTheme = localStorage.getItem(this.storageKey) || 'dark';
        this.setTheme(savedTheme);
        this.bindEvents();
    },

    getTheme() {
        return document.documentElement.getAttribute('data-theme') || 'dark';
    },

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(this.storageKey, theme);
    },

    toggle() {
        const currentTheme = this.getTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
        return newTheme;
    },

    bindEvents() {
        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            toggle.addEventListener('click', () => {
                const newTheme = this.toggle();
                Utils.showToast(`${newTheme === 'dark' ? '다크' : '라이트'} 모드로 변경되었습니다`, 'success');
            });
        }
    }
};
