// ============================================
// Main App Entry Point for EL SOFT Dashboard
// ============================================

const App = {
    init() {
        // Initialize theme
        ThemeManager.init();

        // Initialize router
        Router.init();

        // Initialize mobile menu
        this.initMobileMenu();

        // Initialize refresh button
        this.initRefreshButton();

        // Log initialization
        console.log('EL SOFT Dashboard initialized');
    },

    initMobileMenu() {
        const mobileBtn = document.getElementById('mobileMenuBtn');
        const sidebar = document.getElementById('sidebar');

        // Check screen size and show/hide mobile button
        const checkMobile = () => {
            if (window.innerWidth <= 1024) {
                mobileBtn.style.display = 'flex';
            } else {
                mobileBtn.style.display = 'none';
                sidebar.classList.remove('open');
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        if (mobileBtn && sidebar) {
            mobileBtn.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });

            // Close sidebar when clicking outside
            document.addEventListener('click', (e) => {
                if (window.innerWidth <= 1024) {
                    if (!sidebar.contains(e.target) && !mobileBtn.contains(e.target)) {
                        sidebar.classList.remove('open');
                    }
                }
            });

            // Close sidebar when navigating
            document.querySelectorAll('.nav-item').forEach(item => {
                item.addEventListener('click', () => {
                    if (window.innerWidth <= 1024) {
                        sidebar.classList.remove('open');
                    }
                });
            });
        }
    },

    initRefreshButton() {
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                Router.handleRoute();
                Utils.showToast('페이지가 새로고침되었습니다', 'success');
            });
        }
    }
};

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
