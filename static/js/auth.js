// 切换到注册模块
function switchToRegister() {
  document.getElementById('login-card').style.display = 'none';
  document.getElementById('register-card').style.display = 'block';
  document.getElementById('user-card').style.display = 'none';
}

// 切换到登录模块
function switchToLogin() {
  document.getElementById('register-card').style.display = 'none';
  document.getElementById('login-card').style.display = 'block';
  document.getElementById('user-card').style.display = 'none';
}

// 注册功能
function register() {
  // 获取输入值
  const username = document.getElementById('reg-username').value.trim();
  const password = document.getElementById('reg-password').value.trim();

  // 前端校验
  if (!username || !password) {
    alert('❌ 用户名和密码不能为空！');
    return;
  }
  if (username.length < 3) {
    alert('❌ 用户名至少3个字符！');
    return;
  }
  if (password.length < 6) {
    alert('❌ 密码至少6个字符！');
    return;
  }

  // 存储用户信息到LocalStorage
  localStorage.setItem('user', JSON.stringify({
    username: username,
    password: password
  }));

  alert('✅ 注册成功！请登录');
  switchToLogin();
  // 清空注册表单
  document.getElementById('reg-username').value = '';
  document.getElementById('reg-password').value = '';
}

// 登录功能
function login() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  // 读取本地用户信息
  const savedUser = JSON.parse(localStorage.getItem('user') || '{}');

  // 校验
  if (!savedUser.username) {
    alert('❌ 暂无注册用户，请先注册！');
    return;
  }
  if (username !== savedUser.username || password !== savedUser.password) {
    alert('❌ 用户名或密码错误！');
    return;
  }

  // 标记登录状态
  localStorage.setItem('isLogin', 'true');
  alert('✅ 登录成功！');

  // 显示用户卡片
  document.getElementById('login-card').style.display = 'none';
  document.getElementById('register-card').style.display = 'none';
  const userCard = document.getElementById('user-card');
  userCard.style.display = 'block';
  document.getElementById('username-show').innerText = username;

  // 清空登录表单
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
}

// 退出登录
function logout() {
  localStorage.removeItem('isLogin');
  alert('✅ 已退出登录！');
  window.location.href = 'index.html';
}

// 跳转到日志页
function toLogPage() {
  window.location.href = 'log.html';
}

// 跳转到主页
function toIndexPage() {
  window.location.href = 'index.html';
}

// 页面加载时校验登录状态
window.onload = function() {
  const isLogin = localStorage.getItem('isLogin') === 'true';
  const currentPage = window.location.pathname;

  // 日志页/关于页：未登录则跳转主页
  if ((currentPage.includes('log.html') || currentPage.includes('about.html')) && !isLogin) {
    alert('❌ 请先登录！');
    window.location.href = 'index.html';
    return;
  }

  // 主页：已登录则显示用户卡片
  if (currentPage.includes('index.html') && isLogin) {
    const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
    document.getElementById('login-card').style.display = 'none';
    document.getElementById('register-card').style.display = 'none';
    const userCard = document.getElementById('user-card');
    userCard.style.display = 'block';
    document.getElementById('username-show').innerText = savedUser.username;
  }
};