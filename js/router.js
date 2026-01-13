// ============================================
// Simple SPA Router for EL SOFT Dashboard
// ============================================

const Router = {
    routes: {
        'dashboard': {
            title: '대시보드',
            component: DashboardPage
        },
        'wallet': {
            title: '내 지갑',
            component: WalletPage
        },
        'purchases': {
            title: '구매 내역',
            component: PurchasesPage
        },
        'sales': {
            title: '판매 내역',
            component: SalesPage
        },
        'settings': {
            title: '설정',
            component: SettingsPage
        }
    },

    currentRoute: 'dashboard',

    init() {
        // Handle hash changes
        window.addEventListener('hashchange', () => this.handleRoute());

        // Handle initial route
        this.handleRoute();

        // Handle nav clicks
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                if (page) {
                    this.navigate(page);
                }
            });
        });
    },

    handleRoute() {
        const hash = window.location.hash.slice(1) || 'dashboard';
        const route = this.routes[hash];

        if (route) {
            this.currentRoute = hash;
            this.render(route);
            this.updateActiveNav(hash);
        } else {
            // Default to dashboard if route not found
            this.navigate('dashboard');
        }
    },

    navigate(page) {
        window.location.hash = page;
    },

    render(route) {
        const contentEl = document.getElementById('pageContent');
        const titleEl = document.getElementById('pageTitle');

        if (contentEl && route.component) {
            contentEl.innerHTML = route.component.render();
        }

        if (titleEl) {
            titleEl.textContent = route.title;
        }

        // Update document title
        document.title = `${route.title} | EL SOFT`;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    updateActiveNav(page) {
        document.querySelectorAll('.nav-item').forEach(item => {
            const itemPage = item.getAttribute('data-page');
            if (itemPage === page) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
};
