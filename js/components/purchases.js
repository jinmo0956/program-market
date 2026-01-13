// ============================================
// Purchase History Page Component
// ============================================

const PurchasesPage = {
    currentFilter: 'all',
    searchQuery: '',

    render() {
        const { allPurchases } = MockData;

        return `
            <div class="animate-fade-in">
                <p class="text-secondary mb-4">구매한 프로그램을 확인하고 다운로드하세요</p>
                
                <!-- Filters -->
                <div class="filters-bar">
                    <div class="search-input">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="m21 21-4.3-4.3"/>
                        </svg>
                        <input type="text" placeholder="프로그램 검색..." onkeyup="PurchasesPage.search(this.value)">
                    </div>
                    <select class="filter-select" onchange="PurchasesPage.filter(this.value)">
                        <option value="all">전체 상태</option>
                        <option value="downloadable">다운로드 가능</option>
                        <option value="preparing">준비 중</option>
                        <option value="pending">결제 확인 중</option>
                    </select>
                </div>
                
                <!-- Purchase List -->
                <div class="purchase-list" id="purchaseList">
                    ${this.renderPurchaseList(allPurchases)}
                </div>
            </div>
        `;
    },

    renderPurchaseList(purchases) {
        if (purchases.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="8" cy="21" r="1"/>
                            <circle cx="19" cy="21" r="1"/>
                            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                        </svg>
                    </div>
                    <div class="empty-title">구매 내역이 없습니다</div>
                    <div class="empty-description">마켓플레이스에서 프로그램을 구매해보세요</div>
                    <button class="btn btn-primary">마켓 둘러보기</button>
                </div>
            `;
        }

        return purchases.map(purchase => this.renderPurchaseItem(purchase)).join('');
    },

    renderPurchaseItem(purchase) {
        const icon = Icons[purchase.icon] || Icons.code;
        const statusText = Utils.getStatusText(purchase.status);
        const statusClass = Utils.getStatusBadgeClass(purchase.status);

        return `
            <div class="purchase-item">
                <div class="purchase-image ${purchase.gradient}">
                    ${icon}
                </div>
                <div class="purchase-info">
                    <div class="purchase-name">${purchase.name}</div>
                    <div class="purchase-details">
                        <span>$${purchase.price} ${purchase.currency}</span>
                        <span>•</span>
                        <span>${Utils.formatDate(purchase.date)}</span>
                        <span>•</span>
                        <span class="badge ${statusClass}">${statusText}</span>
                    </div>
                    ${purchase.description ? `<div class="text-sm text-muted mt-1">${purchase.description}</div>` : ''}
                </div>
                <div class="purchase-actions">
                    ${purchase.status === 'downloadable' ? `
                        <button class="btn btn-primary" onclick="PurchasesPage.download(${purchase.id})">
                            ${Icons.download}
                            다운로드
                        </button>
                    ` : `
                        <button class="btn btn-secondary" disabled>
                            대기 중
                        </button>
                    `}
                </div>
            </div>
        `;
    },

    search(query) {
        this.searchQuery = query.toLowerCase();
        this.updateList();
    },

    filter(status) {
        this.currentFilter = status;
        this.updateList();
    },

    updateList() {
        let filtered = MockData.allPurchases;

        // Apply search filter
        if (this.searchQuery) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(this.searchQuery) ||
                (p.description && p.description.toLowerCase().includes(this.searchQuery))
            );
        }

        // Apply status filter
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(p => p.status === this.currentFilter);
        }

        const listEl = document.getElementById('purchaseList');
        if (listEl) {
            listEl.innerHTML = this.renderPurchaseList(filtered);
        }
    },

    download(productId) {
        const product = MockData.allPurchases.find(p => p.id === productId);
        if (product) {
            Utils.showToast(`'${product.name}' 다운로드를 시작합니다...`, 'info');
            setTimeout(() => {
                Utils.showToast('다운로드가 완료되었습니다!', 'success');
            }, 1500);
        }
    }
};
