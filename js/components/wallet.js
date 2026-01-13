// ============================================
// Wallet Page Component
// ============================================

const WalletPage = {
    render() {
        const { user, wallet } = MockData;

        return `
            <div class="animate-fade-in">
                <p class="text-secondary mb-4">연결된 지갑의 자산을 확인하세요</p>
                
                <!-- Main Wallet Card -->
                <div class="wallet-main-card">
                    <div class="wallet-header">
                        <div class="wallet-icon">
                            ${Icons.wallet}
                        </div>
                        <div>
                            <div class="text-sm text-secondary mb-1">지갑 주소</div>
                            <div class="wallet-address-full font-mono">${user.walletAddress}</div>
                        </div>
                        <button class="btn btn-ghost btn-icon ml-auto" onclick="WalletPage.copyAddress()" title="주소 복사">
                            ${Icons.copy}
                        </button>
                    </div>
                    
                    <div class="balance-section">
                        <div class="balance-label">총 잔액</div>
                        <div class="balance-value">${wallet.balance.toFixed(4)} <span>${wallet.currency}</span></div>
                    </div>
                    
                    <button class="btn btn-secondary btn-sm" onclick="WalletPage.refresh()">
                        ${Icons.refresh}
                        새로고침
                    </button>
                </div>
                
                <!-- Action Cards -->
                <div class="wallet-actions">
                    <div class="action-card disabled">
                        <div class="action-icon">
                            ${Icons.arrowUpRight}
                        </div>
                        <div class="action-title">보내기</div>
                        <div class="action-subtitle">곧 지원 예정</div>
                    </div>
                    <div class="action-card disabled">
                        <div class="action-icon">
                            ${Icons.arrowDownLeft}
                        </div>
                        <div class="action-title">받기</div>
                        <div class="action-subtitle">곧 지원 예정</div>
                    </div>
                </div>
                
                <!-- Partner Section (only for approved partners) -->
                ${user.isPartner ? this.renderPartnerSection() : this.renderPartnerApplySection()}
            </div>
        `;
    },

    renderPartnerSection() {
        const { user, wallet } = MockData;

        return `
            <div class="partner-section mt-6">
                <div class="partner-header">
                    <h3 class="portfolio-title">파트너스</h3>
                    <span class="partner-badge">
                        ${Icons.check}
                        승인됨
                    </span>
                </div>
                
                <div class="partner-stats">
                    <div class="partner-stat">
                        <div class="partner-stat-label">추천 가입자 수</div>
                        <div class="partner-stat-value text-accent">${wallet.referralCount}명</div>
                    </div>
                    <div class="partner-stat">
                        <div class="partner-stat-label">총 추천 수익</div>
                        <div class="partner-stat-value text-success">$${wallet.totalReferralEarnings}</div>
                    </div>
                    <div class="partner-stat">
                        <div class="partner-stat-label">출금 가능</div>
                        <div class="partner-stat-value">$${wallet.partnerEarnings}</div>
                    </div>
                </div>
                
                <div class="referral-code-section mb-4">
                    <div>
                        <div class="text-sm text-secondary mb-1">내 추천 코드</div>
                        <div class="referral-code">${user.partnerCode}</div>
                    </div>
                    <button class="btn btn-secondary" onclick="WalletPage.copyReferralCode()">
                        ${Icons.copy}
                        복사
                    </button>
                </div>
                
                <div class="flex gap-3">
                    <button class="btn btn-primary flex-1" onclick="WalletPage.withdraw()">
                        출금 신청
                    </button>
                    <button class="btn btn-secondary" onclick="WalletPage.viewReferralHistory()">
                        상세 내역
                    </button>
                </div>
            </div>
        `;
    },

    renderPartnerApplySection() {
        return `
            <div class="partner-section mt-6" style="text-align: center; padding: 3rem 2rem;">
                <div class="empty-icon" style="margin: 0 auto 1.5rem;">
                    ${Icons.users}
                </div>
                <h3 class="text-lg font-semibold mb-2">파트너스 프로그램</h3>
                <p class="text-secondary mb-4" style="max-width: 400px; margin: 0 auto 1.5rem;">
                    파트너가 되어 추천 코드로 가입한 사용자의 구매에서 수수료를 받으세요.
                </p>
                <button class="btn btn-primary" onclick="WalletPage.applyPartner()">
                    파트너 신청하기
                </button>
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

    copyReferralCode() {
        Utils.copyToClipboard(MockData.user.partnerCode).then(success => {
            if (success) {
                Utils.showToast('추천 코드가 복사되었습니다', 'success');
            }
        });
    },

    refresh() {
        Utils.showToast('잔액을 새로고침 중...', 'info');
        setTimeout(() => {
            Utils.showToast('잔액이 업데이트되었습니다', 'success');
        }, 1000);
    },

    withdraw() {
        Utils.showToast('출금 기능은 곧 지원됩니다', 'info');
    },

    viewReferralHistory() {
        Utils.showToast('상세 내역 모달을 준비 중입니다', 'info');
    },

    applyPartner() {
        Utils.showToast('파트너 신청이 접수되었습니다. 승인을 기다려주세요.', 'success');
    }
};
