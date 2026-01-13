// ============================================
// Mock Data for EL SOFT Dashboard
// ============================================

const MockData = {
    // User Information
    user: {
        name: 'EL USER',
        walletAddress: '0xCeDfAE853b67a4935731101BDC3da0e2026c39D5',
        walletAddressShort: '0xCeDf...39D5',
        isPartner: true, // 파트너 승인 여부
        partnerCode: 'ELSOFT2026',
        partnerSince: '2025-12-15'
    },

    // Wallet Balance
    wallet: {
        balance: 0.0000,
        currency: 'POL',
        pendingWithdrawal: 0,
        partnerEarnings: 125.50,
        referralCount: 8,
        totalReferralEarnings: 89.25
    },

    // Statistics
    stats: {
        totalSoftwareAssets: 649,
        monthlyChange: 649,
        purchasedProducts: 3,
        downloadableProducts: 1
    },

    // Portfolio Data
    portfolio: {
        total: 1897,
        purchased: 649,      // 구매한 프로그램 총합
        sales: 1123,         // 판매 수익 총합
        partnerEarnings: 125 // 파트너스 수익
    },

    // Recent Purchases
    recentPurchases: [
        {
            id: 1,
            name: 'JetBrains All Products Pack',
            price: 649,
            currency: 'USDT',
            date: '2026-01-05',
            status: 'downloadable',
            gradient: 'gradient-purple',
            icon: 'code'
        },
        {
            id: 2,
            name: 'Microsoft Office 365',
            price: 149,
            currency: 'USDT',
            date: '2026-01-07',
            status: 'preparing',
            gradient: 'gradient-blue',
            icon: 'file-text'
        },
        {
            id: 3,
            name: 'Adobe Creative Cloud',
            price: 599,
            currency: 'USDT',
            date: '2026-01-07',
            status: 'pending',
            gradient: 'gradient-red',
            icon: 'palette'
        }
    ],

    // All Purchases (for history page)
    allPurchases: [
        {
            id: 1,
            name: 'JetBrains All Products Pack',
            price: 649,
            currency: 'USDT',
            date: '2026-01-05',
            status: 'downloadable',
            gradient: 'gradient-purple',
            icon: 'code',
            description: 'IntelliJ IDEA, WebStorm, PyCharm 등 포함'
        },
        {
            id: 2,
            name: 'Microsoft Office 365',
            price: 149,
            currency: 'USDT',
            date: '2026-01-07',
            status: 'preparing',
            gradient: 'gradient-blue',
            icon: 'file-text',
            description: 'Word, Excel, PowerPoint, Outlook'
        },
        {
            id: 3,
            name: 'Adobe Creative Cloud',
            price: 599,
            currency: 'USDT',
            date: '2026-01-07',
            status: 'pending',
            gradient: 'gradient-red',
            icon: 'palette',
            description: 'Photoshop, Illustrator, Premiere Pro'
        },
        {
            id: 4,
            name: '네이버 블로그 키워드 분석기',
            price: 89,
            currency: 'USDT',
            date: '2025-12-28',
            status: 'downloadable',
            gradient: 'gradient-green',
            icon: 'search',
            description: '블로그 SEO 키워드 분석 자동화'
        },
        {
            id: 5,
            name: 'DB 추출 자동화 도구',
            price: 199,
            currency: 'USDT',
            date: '2025-12-20',
            status: 'downloadable',
            gradient: 'gradient-orange',
            icon: 'database',
            description: '데이터베이스 추출 및 변환 자동화'
        }
    ],

    // Sales (Products being sold)
    salesProducts: [
        {
            id: 101,
            name: '매크로 자동화 프로그램 Pro',
            price: 299,
            currency: 'USDT',
            totalSales: 47,
            revenue: 14053,
            status: 'active',
            gradient: 'gradient-purple',
            icon: 'bot',
            createdAt: '2025-10-15',
            views: 1250
        },
        {
            id: 102,
            name: '네이버 블로그 자동 포스팅',
            price: 149,
            currency: 'USDT',
            totalSales: 32,
            revenue: 4768,
            status: 'active',
            gradient: 'gradient-green',
            icon: 'edit',
            createdAt: '2025-11-20',
            views: 890
        },
        {
            id: 103,
            name: 'Excel 데이터 처리 자동화',
            price: 79,
            currency: 'USDT',
            totalSales: 18,
            revenue: 1422,
            status: 'hidden',
            gradient: 'gradient-blue',
            icon: 'table',
            createdAt: '2025-09-01',
            views: 445
        }
    ],

    // Sales Summary
    salesSummary: {
        totalProducts: 3,
        activeProducts: 2,
        totalSales: 97,
        totalRevenue: 20243,
        thisMonthSales: 12,
        thisMonthRevenue: 2847
    }
};

// Utility Functions
const Utils = {
    // Format wallet address
    formatAddress(address, startChars = 6, endChars = 4) {
        if (!address) return '';
        return `${address.substring(0, startChars)}...${address.substring(address.length - endChars)}`;
    },

    // Format currency
    formatCurrency(amount, currency = 'USDT') {
        return `$${amount.toLocaleString()} ${currency}`;
    },

    // Format number
    formatNumber(num) {
        return num.toLocaleString();
    },

    // Format date
    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    },

    // Get status text
    getStatusText(status) {
        const statusMap = {
            'downloadable': '다운로드 가능',
            'preparing': '전송 준비 중',
            'pending': '결제 확인 중',
            'active': '판매 중',
            'hidden': '숨김',
            'stopped': '판매 중단'
        };
        return statusMap[status] || status;
    },

    // Get status badge class
    getStatusBadgeClass(status) {
        const classMap = {
            'downloadable': 'badge-success',
            'preparing': 'badge-info',
            'pending': 'badge-warning',
            'active': 'badge-success',
            'hidden': 'badge-neutral',
            'stopped': 'badge-danger'
        };
        return classMap[status] || 'badge-neutral';
    },

    // Copy to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error('Failed to copy:', err);
            return false;
        }
    },

    // Show toast notification
    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `card card-glass animate-slide-up`;
        toast.style.cssText = 'padding: 0.875rem 1.25rem; min-width: 280px; display: flex; align-items: center; gap: 0.75rem;';
        
        const iconMap = {
            'success': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',
            'error': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
            'info': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--info)" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'
        };
        
        toast.innerHTML = `
            ${iconMap[type] || iconMap['info']}
            <span style="flex: 1;">${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// SVG Icons
const Icons = {
    code: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    'file-text': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    palette: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/></svg>',
    search: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    database: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>',
    bot: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>',
    edit: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>',
    table: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>',
    download: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    copy: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    wallet: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>',
    arrowUpRight: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    arrowDownLeft: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 17H7V7"/><path d="m17 7-10 10"/></svg>',
    refresh: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
    eye: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>',
    pause: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>',
    play: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>',
    users: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
};
