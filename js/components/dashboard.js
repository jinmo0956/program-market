// ============================================
// Dashboard Page Component
// ============================================

const DashboardPage = {
    render() {
        const { user, wallet, stats, portfolio, recentPurchases } = MockData;

        return `
            <div class="animate-fade-in">
                <!-- User Info Card -->
                <div class="user-info-card">
                    <div class="user-avatar">${user.name.charAt(0)}</div>
                    <div class="user-details">
                        <div class="user-name">${user.name}</div>
                        <div class="wallet-address">
                            <span class="font-mono">${user.walletAddressShort}</span>
                            <button onclick="DashboardPage.copyAddress()" title="주소 복사">
                                ${Icons.copy}
                            </button>
                        </div>
                    </div>
                    <div class="ml-auto">
                        ${user.isPartner ? '<span class="badge badge-success"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg> 파트너</span>' : ''}
                    </div>
                </div>
                
                <!-- Stats Grid -->
                <div class="stats-grid stagger-animation">
                    <!-- Wallet Balance -->
                    <div class="stat-card">
                        <div class="stat-icon purple">
                            ${Icons.wallet}
                        </div>
                        <div class="card-title">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
                            지갑 잔액
                        </div>
                        <div class="card-value mono">${wallet.balance.toFixed(4)} <span class="text-secondary text-lg">${wallet.currency}</span></div>
                    </div>
                    
                    <!-- Total Software Assets -->
                    <div class="stat-card">
                        <div class="stat-icon green">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>
                        </div>
                        <div class="card-title">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>
                            총 소프트웨어 자산
                        </div>
                        <div class="card-value">$${Utils.formatNumber(stats.totalSoftwareAssets)}</div>
                        <div class="card-change positive">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
                            +$${Utils.formatNumber(stats.monthlyChange)} 이번 달
                        </div>
                    </div>
                    
                    <!-- Purchased Products -->
                    <div class="stat-card">
                        <div class="stat-icon blue">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
                        </div>
                        <div class="card-title">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
                            구매한 제품
                        </div>
                        <div class="card-value">${stats.purchasedProducts}</div>
                    </div>
                    
                    <!-- Downloadable -->
                    <div class="stat-card">
                        <div class="stat-icon orange">
                            ${Icons.download}
                        </div>
                        <div class="card-title">
                            ${Icons.download}
                            다운로드 가능
                        </div>
                        <div class="card-value">${stats.downloadableProducts}</div>
                    </div>
                </div>
                
                <!-- Portfolio Section -->
                <div class="portfolio-section">
                    <div class="portfolio-header">
                        <h3 class="portfolio-title">자산 포트폴리오</h3>
                    </div>
                    <div class="chart-container">
                        <div class="donut-chart">
                            ${this.renderDonutChart(portfolio)}
                            <div class="chart-center">
                                <div class="chart-center-value">$${Utils.formatNumber(portfolio.total)}</div>
                                <div class="chart-center-label">총 자산</div>
                            </div>
                        </div>
                        <div class="chart-legend">
                            <div class="legend-item">
                                <div class="legend-color" style="background: #10b981;"></div>
                                <span class="legend-label">구매한 프로그램</span>
                                <span class="legend-value">$${Utils.formatNumber(portfolio.purchased)}</span>
                            </div>
                            <div class="legend-item">
                                <div class="legend-color" style="background: #10b981;"></div>
                                <span class="legend-label">판매 수익</span>
                                <span class="legend-value">$${Utils.formatNumber(portfolio.sales)}</span>
                            </div>
                            ${user.isPartner ? `
                            <div class="legend-item">
                                <div class="legend-color" style="background: #f59e0b;"></div>
                                <span class="legend-label">파트너스 수익</span>
                                <span class="legend-value">$${Utils.formatNumber(portfolio.partnerEarnings)}</span>
                            </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
                
                <!-- Recent Purchases -->
                <div class="recent-section">
                    <div class="section-header">
                        <h3 class="section-title">최근 구매</h3>
                        <a href="#purchases" class="btn btn-ghost btn-sm" onclick="Router.navigate('purchases')">
                            전체 보기
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
                        </a>
                    </div>
                    <div class="products-grid stagger-animation">
                        ${recentPurchases.map(product => this.renderProductCard(product)).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    renderDonutChart(portfolio) {
        const total = portfolio.total;
        const radius = 80;
        const circumference = 2 * Math.PI * radius;

        // Calculate percentages
        const purchasedPercent = (portfolio.purchased / total) * 100;
        const salesPercent = (portfolio.sales / total) * 100;
        const partnerPercent = (portfolio.partnerEarnings / total) * 100;

        // Calculate dash offsets
        const purchasedDash = (purchasedPercent / 100) * circumference;
        const salesDash = (salesPercent / 100) * circumference;
        const partnerDash = (partnerPercent / 100) * circumference;

        let offset = 0;

        return `
            <svg viewBox="0 0 200 200">
                <circle class="donut-bg" cx="100" cy="100" r="${radius}"/>
                <circle class="donut-segment" cx="100" cy="100" r="${radius}" 
                    stroke="#10b981"
                    stroke-dasharray="${purchasedDash} ${circumference}"
                    stroke-dashoffset="${offset}"/>
                <circle class="donut-segment" cx="100" cy="100" r="${radius}"
                    stroke="#10b981"
                    stroke-dasharray="${salesDash} ${circumference}"
                    stroke-dashoffset="${-(purchasedDash)}"/>
                ${MockData.user.isPartner ? `
                <circle class="donut-segment" cx="100" cy="100" r="${radius}"
                    stroke="#f59e0b"
                    stroke-dasharray="${partnerDash} ${circumference}"
                    stroke-dashoffset="${-(purchasedDash + salesDash)}"/>
                ` : ''}
            </svg>
        `;
    },

    renderProductCard(product) {
        const icon = Icons[product.icon] || Icons.code;
        const statusText = Utils.getStatusText(product.status);
        const statusClass = Utils.getStatusBadgeClass(product.status);

        return `
            <div class="product-card">
                <div class="product-image ${product.gradient}">
                    <span class="product-status">
                        <span class="badge ${statusClass}">${statusText}</span>
                    </span>
                    <div class="product-icon">${icon}</div>
                </div>
                <div class="product-content">
                    <div class="product-name">${product.name}</div>
                    <div class="product-meta">
                        <div class="product-price">$${product.price} <span>${product.currency}</span></div>
                        <div class="product-date">${Utils.formatDate(product.date)}</div>
                    </div>
                    ${product.status === 'downloadable' ? `
                    <div class="product-actions">
                        <button class="btn btn-primary w-full" onclick="DashboardPage.downloadProduct(${product.id})">
                            ${Icons.download}
                            다운로드
                        </button>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    },

    copyAddress() {
        Utils.copyToClipboard(MockData.user.walletAddress).then(success => {
            if (success) {
                Utils.showToast('지갑 주소가 복사되었습니다', 'success');
            }
        });
    },

    downloadProduct(productId) {
        Utils.showToast('다운로드가 시작됩니다...', 'info');
        // Simulate download
        setTimeout(() => {
            Utils.showToast('다운로드가 완료되었습니다!', 'success');
        }, 1500);
    }
};
