// 赛博朋克风格背景图片URL列表
const cyberpunkBackgrounds = [
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80'
];

let currentBgIndex = 0;
let currentCaptcha = '';

// 切换背景图片
function changeBackground() {
    document.body.style.backgroundImage = `url('${cyberpunkBackgrounds[currentBgIndex]}')`;
    currentBgIndex = (currentBgIndex + 1) % cyberpunkBackgrounds.length;
}

// 生成随机验证码
function generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    currentCaptcha = captcha;
    document.getElementById('captchaDisplay').textContent = captcha;
}

// 初始化背景
changeBackground();
setInterval(changeBackground, 2000);

// 初始化验证码
generateCaptcha();

// 刷新验证码按钮
document.getElementById('refreshCaptcha').addEventListener('click', function() {
    generateCaptcha();
    document.getElementById('captchaInput').value = '';
});

// 表单提交
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const captchaInput = document.getElementById('captchaInput').value.toUpperCase();
    
    // 验证码校验
    if (captchaInput !== currentCaptcha) {
        alert('验证码错误，请重新输入！');
        generateCaptcha();
        document.getElementById('captchaInput').value = '';
        return;
    }
    
    // 这里添加你的登录逻辑
    console.log('用户名:', username);
    console.log('密码:', password);
    
    alert('验证通过！登录功能待实现');
    
    // 重置表单和验证码
    this.reset();
    generateCaptcha();
});
