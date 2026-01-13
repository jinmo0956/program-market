// ============================================
// Settings Page Component
// ============================================

const SettingsPage = {
    render() {
        const { user } = MockData;
        const currentTheme = ThemeManager.getTheme();

        return `
            <div class="animate-fade-in">
                <p class="text-secondary mb-4">계정 및 앱 설정을 관리하세요</p>
                
                <!-- Profile Settings -->
                <div class="settings-section">
                    <div class="settings-header">
                        <div class="settings-title">프로필</div>
                        <div class="settings-description">기본 프로필 정보를 관리합니다</div>
                    </div>
                    <div class="settings-content">
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">표시 이름</div>
                                <div class="setting-sublabel">${user.name}</div>
                            </div>
                            <button class="btn btn-secondary btn-sm" onclick="SettingsPage.editName()">
                                수정
                            </button>
                        </div>
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">지갑 주소</div>
                                <div class="setting-sublabel font-mono text-sm">${user.walletAddressShort}</div>
                            </div>
                            <button class="btn btn-ghost btn-sm" onclick="SettingsPage.copyAddress()">
                                ${Icons.copy}
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Appearance Settings -->
                <div class="settings-section">
                    <div class="settings-header">
                        <div class="settings-title">외관</div>
                        <div class="settings-description">앱의 외관을 사용자화합니다</div>
                    </div>
                    <div class="settings-content">
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">테마</div>
                                <div class="setting-sublabel">현재: ${currentTheme === 'dark' ? '다크 모드' : '라이트 모드'}</div>
                            </div>
                            <button class="theme-toggle" onclick="SettingsPage.toggleTheme()">
                                <div class="theme-toggle-icons">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
                                    </svg>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="4"/>
                                        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                                    </svg>
                                </div>
                            </button>
                        </div>
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">언어</div>
                                <div class="setting-sublabel">한국어</div>
                            </div>
                            <select class="filter-select" style="width: auto;" disabled>
                                <option value="ko" selected>한국어</option>
                                <option value="en">English</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <!-- Security Settings -->
                <div class="settings-section">
                    <div class="settings-header">
                        <div class="settings-title">보안</div>
                        <div class="settings-description">계정 보안 설정을 관리합니다</div>
                    </div>
                    <div class="settings-content">
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">2단계 인증</div>
                                <div class="setting-sublabel">추가 보안을 위한 2FA 설정</div>
                            </div>
                            <button class="btn btn-secondary btn-sm" onclick="SettingsPage.setup2FA()">
                                설정
                            </button>
                        </div>
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">로그인 기록</div>
                                <div class="setting-sublabel">최근 로그인 활동 확인</div>
                            </div>
                            <button class="btn btn-ghost btn-sm" onclick="SettingsPage.viewLoginHistory()">
                                보기
                            </button>
                        </div>
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">세션 관리</div>
                                <div class="setting-sublabel">다른 기기에서 로그아웃</div>
                            </div>
                            <button class="btn btn-danger btn-sm" onclick="SettingsPage.logoutAll()">
                                모두 로그아웃
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Notification Settings -->
                <div class="settings-section">
                    <div class="settings-header">
                        <div class="settings-title">알림</div>
                        <div class="settings-description">알림 수신 설정을 관리합니다</div>
                    </div>
                    <div class="settings-content">
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">이메일 알림</div>
                                <div class="setting-sublabel">구매 및 판매 알림 수신</div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" checked onchange="SettingsPage.toggleNotification('email', this.checked)">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">마케팅 알림</div>
                                <div class="setting-sublabel">프로모션 및 이벤트 정보 수신</div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" onchange="SettingsPage.toggleNotification('marketing', this.checked)">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
                
                <!-- Danger Zone -->
                <div class="settings-section" style="border-color: var(--danger);">
                    <div class="settings-header">
                        <div class="settings-title text-danger">위험 구역</div>
                        <div class="settings-description">되돌릴 수 없는 작업입니다</div>
                    </div>
                    <div class="settings-content">
                        <div class="setting-item">
                            <div>
                                <div class="setting-label">계정 삭제</div>
                                <div class="setting-sublabel">모든 데이터가 영구적으로 삭제됩니다</div>
                            </div>
                            <button class="btn btn-danger btn-sm" onclick="SettingsPage.deleteAccount()">
                                계정 삭제
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    editName() {
        const newName = prompt('새 표시 이름을 입력하세요:', MockData.user.name);
        if (newName && newName.trim()) {
            MockData.user.name = newName.trim();
            Utils.showToast('표시 이름이 변경되었습니다', 'success');
            Router.navigate('settings');
        }
    },

    copyAddress() {
        Utils.copyToClipboard(MockData.user.walletAddress).then(success => {
            if (success) {
                Utils.showToast('지갑 주소가 복사되었습니다', 'success');
            }
        });
    },

    toggleTheme() {
        const newTheme = ThemeManager.toggle();
        Utils.showToast(`${newTheme === 'dark' ? '다크' : '라이트'} 모드로 변경되었습니다`, 'success');
        // Re-render to update the displayed theme name
        Router.navigate('settings');
    },

    setup2FA() {
        Utils.showToast('2단계 인증 설정은 곧 지원됩니다', 'info');
    },

    viewLoginHistory() {
        Utils.showToast('로그인 기록 기능은 곧 지원됩니다', 'info');
    },

    logoutAll() {
        if (confirm('다른 모든 기기에서 로그아웃하시겠습니까?')) {
            Utils.showToast('모든 세션이 종료되었습니다', 'success');
        }
    },

    toggleNotification(type, enabled) {
        Utils.showToast(`${type === 'email' ? '이메일' : '마케팅'} 알림이 ${enabled ? '활성화' : '비활성화'}되었습니다`, 'success');
    },

    deleteAccount() {
        if (confirm('정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
            Utils.showToast('계정 삭제 기능은 관리자에게 문의하세요', 'info');
        }
    }
};
