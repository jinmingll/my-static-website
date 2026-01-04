// 发布日志
function publishLog() {
  const title = document.getElementById('log-title').value.trim();
  const content = document.getElementById('log-content').value.trim();

  // 校验
  if (!title) {
    alert('❌ 日志标题不能为空！');
    return;
  }
  if (!content) {
    alert('❌ 日志内容不能为空！');
    return;
  }

  // 构造日志数据
  const newLog = {
    id: Date.now(), // 时间戳作为唯一ID
    title: title,
    content: content,
    time: new Date().toLocaleString() // 本地时间（格式：2026/1/4 15:30:00）
  };

  // 读取已有日志，追加新日志
  const oldLogs = JSON.parse(localStorage.getItem('logs') || '[]');
  oldLogs.push(newLog);
  localStorage.setItem('logs', JSON.stringify(oldLogs));

  // 反馈+刷新列表+清空表单
  alert('✅ 日志发布成功！');
  renderLogList();
  document.getElementById('log-form').reset();
}

// 渲染日志列表
function renderLogList() {
  const logListDom = document.getElementById('log-list');
  const logs = JSON.parse(localStorage.getItem('logs') || '[]');

  // 清空原有列表
  logListDom.innerHTML = '';

  // 无日志时显示提示
  if (logs.length === 0) {
    logListDom.innerHTML = '<p class="empty-tips">暂无日志，快去发布第一条吧！</p>';
    return;
  }

  // 倒序渲染（最新的在前）
  logs.reverse().forEach(log => {
    const logItem = document.createElement('div');
    logItem.className = 'log-item';
    logItem.innerHTML = `
      <h3>${log.title}</h3>
      <small>发布时间：${log.time}</small>
      <p>${log.content.replace(/\n/g, '<br>')}</p> <!-- 处理换行 -->
      <button class="delete-btn" onclick="deleteLog(${log.id})">删除日志</button>
    `;
    logListDom.appendChild(logItem);
  });
}

// 删除日志
function deleteLog(logId) {
  if (!confirm('⚠️ 确定要删除这条日志吗？删除后无法恢复！')) {
    return;
  }

  let logs = JSON.parse(localStorage.getItem('logs') || '[]');
  // 过滤掉要删除的日志
  logs = logs.filter(log => log.id !== logId);
  localStorage.setItem('logs', JSON.stringify(logs));
  
  alert('✅ 日志已删除！');
  renderLogList();
}

// 页面加载时自动渲染日志列表
window.onload = function() {
  // 先执行auth.js的登录校验，再渲染日志
  setTimeout(() => {
    renderLogList();
  }, 100);
};