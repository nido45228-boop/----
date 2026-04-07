document.addEventListener('DOMContentLoaded', () => {
    // 倒數計時變數
    let timeLeft = 300; // 5分鐘 (300秒)
    let timerInterval;

    const timerDisplay = document.getElementById('timer');
    const qrOverlay = document.getElementById('qrOverlay');
    const qrContainer = document.querySelector('.qr-container');
    const refreshBtn = document.getElementById('refreshBtn');

    // 開始計時函式
    function startCountdown() {
        clearInterval(timerInterval); // 先清除舊的計時器
        timeLeft = 300;
        qrOverlay.style.display = 'none'; // 隱藏遮罩
        qrContainer.classList.remove('qr-expired');

        timerInterval = setInterval(() => {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;

            // 格式化顯示為 04:59
            timerDisplay.textContent = 
                `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                showRefreshUI();
            }
            timeLeft--;
        }, 1000);
    }

    // 顯示重新整理 UI
    function showRefreshUI() {
        qrOverlay.style.display = 'flex';
        qrContainer.classList.add('qr-expired');
        timerDisplay.textContent = "00:00";
    }

    // 點擊重新整理
    refreshBtn.addEventListener('click', () => {
        // 模擬重新獲取 QR Code
        console.log("QR Code 正在更新...");
        startCountdown();
    });

    // 初始化計時
    startCountdown();
    
    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const captchaImg = document.getElementById('captchaImg');

    // 1. 密碼切換 (保持原有的功能和代碼簡潔性)
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            // 切換圖示 (使用 Unicode)
            togglePasswordBtn.innerHTML = isPassword ? '&#128065;&#65039;&#8205;&#128488;&#65039;' : '&#x1F441;'; // 👁‍🗨 : 👁
        });
    }

    // 2. 模擬點擊刷新驗證碼 (不串接後端，保持簡潔)
    if (captchaImg) {
        captchaImg.addEventListener('click', () => {
            const randomCode = Math.floor(10000 + Math.random() * 90000);
            captchaImg.textContent = randomCode;
        });
    }

    // 3. 表單提交檢查 (保持原有的簡單驗證)
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = document.getElementById('phone').value;
        const password = passwordInput.value;
        const captcha = document.getElementById('captcha').value;
        
        // 簡單驗證：格式
        const phoneRegex = /^09\d{8}$/;
        if (!phoneRegex.test(phone)) {
            alert('請輸入有效的台灣手機號碼 (09xxxxxxxx)');
            return;
        }

        alert('驗證成功！(此僅為復刻網頁示範，資料未送出)');
        console.log('Login attempt:', { phone, password, captcha });
    });
});