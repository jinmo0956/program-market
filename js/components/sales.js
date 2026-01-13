// ============================================
// Sales Page Component
// ============================================

const SalesPage = {
    render() {
        const { salesProducts, salesSummary } = MockData;

        return `
            <div class="animate-fade-in">
                <p class="text-secondary mb-4">판매 중인 프로그램을 관리하세요</p>
                
                <!-- Sales Summary -->
                <div class="sales-summary stagger-animation">
                    <div class="stat-card">
                        <div class="card-title">총 상품 수</div>
                        <div class="card-value">${salesSummary.totalProducts}</div>
                        <div class="text-sm text-secondary mt-1">활성: ${salesSummary.activeProducts}개</div>
                    </div>
                    <div class="stat-card">
                        <div class="card-title">총 판매량</div>
                        <div class="card-value">${salesSummary.totalSales}</div>
                        <div class="card-change positive">+${salesSummary.thisMonthSales} 이번 달</div>
                    </div>
                    <div class="stat-card">
                        <div class="card-title">총 수익</div>
                        <div class="card-value">$${Utils.formatNumber(salesSummary.totalRevenue)}</div>
                        <div class="card-change positive">+$${Utils.formatNumber(salesSummary.thisMonthRevenue)} 이번 달</div>
                    </div>
                </div>
                
                <!-- Section Header -->
                <div class="section-header mt-6">
                    <h3 class="section-title">내 상품</h3>
                    <button class="btn btn-primary btn-sm" onclick="SalesPage.addProduct()">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                        상품 등록
                    </button>
                </div>
                
                <!-- Sales List -->
                <div class="sales-list" id="salesList">
                    ${salesProducts.length > 0 ? salesProducts.map(product => this.renderSalesItem(product)).join('') : this.renderEmptyState()}
                </div>
            </div>
        `;
    },

    renderSalesItem(product) {
        const icon = Icons[product.icon] || Icons.code;
        const statusText = Utils.getStatusText(product.status);
        const statusClass = Utils.getStatusBadgeClass(product.status);
        const isActive = product.status === 'active';
        const isHidden = product.status === 'hidden';

        return `
            <div class="sales-item">
                <div class="sales-image ${product.gradient}">
                    ${icon}
                </div>
                <div class="sales-info">
                    <div class="sales-name">${product.name}</div>
                    <div class="sales-meta">
                        <span>$${product.price} ${product.currency}</span>
                        <span>•</span>
                        <span>등록일: ${Utils.formatDate(product.createdAt)}</span>
                        <span>•</span>
                        <span class="badge ${statusClass}">${statusText}</span>
                    </div>
                </div>
                <div class="sales-stats">
                    <div class="sales-stat">
                        <div class="sales-stat-value">${product.totalSales}</div>
                        <div class="sales-stat-label">판매</div>
                    </div>
                    <div class="sales-stat">
                        <div class="sales-stat-value">$${Utils.formatNumber(product.revenue)}</div>
                        <div class="sales-stat-label">수익</div>
                    </div>
                    <div class="sales-stat">
                        <div class="sales-stat-value">${Utils.formatNumber(product.views)}</div>
                        <div class="sales-stat-label">조회</div>
                    </div>
                </div>
                <div class="sales-actions">
                    <button class="btn btn-secondary btn-sm w-full" onclick="SalesPage.toggleVisibility(${product.id}, ${isHidden})">
                        ${isHidden ? Icons.eye : Icons.eyeOff}
                        ${isHidden ? '표시' : '숨기기'}
                    </button>
                    <button class="btn ${isActive ? 'btn-danger' : 'btn-success'} btn-sm w-full" onclick="SalesPage.toggleSales(${product.id}, ${isActive})">
                        ${isActive ? Icons.pause : Icons.play}
                        ${isActive ? '중단' : '재개'}
                    </button>
                </div>
            </div>
        `;
    },

    renderEmptyState() {
        return `
            <div class="empty-state">
                <div class="empty-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/>
                        <path d="M12 8v8"/><path d="M8 12h8"/>
                    </svg>
                </div>
                <div class="empty-title">등록된 상품이 없습니다</div>
                <div class="empty-description">프로그램을 등록하고 판매를 시작하세요</div>
                <button class="btn btn-primary" onclick="SalesPage.addProduct()">첫 상품 등록하기</button>
            </div>
        `;
    },

    toggleVisibility(productId, currentlyHidden) {
        const product = MockData.salesProducts.find(p => p.id === productId);
        if (product) {
            const newStatus = currentlyHidden ? 'active' : 'hidden';
            product.status = newStatus;
            Utils.showToast(`'${product.name}'이(가) ${currentlyHidden ? '표시' : '숨김'} 처리되었습니다`, 'success');
            this.refresh();
        }
    },

    toggleSales(productId, isActive) {
        const product = MockData.salesProducts.find(p => p.id === productId);
        if (product) {
            const newStatus = isActive ? 'stopped' : 'active';
            product.status = newStatus;
            Utils.showToast(`'${product.name}' 판매가 ${isActive ? '중단' : '재개'}되었습니다`, 'success');
            this.refresh();
        }
    },

    addProduct() {
        Utils.showToast('상품 등록 기능은 곧 지원됩니다', 'info');
    },

    refresh() {
        const listEl = document.getElementById('salesList');
        if (listEl) {
            listEl.innerHTML = MockData.salesProducts.map(product => this.renderSalesItem(product)).join('');
        }
    }
};
