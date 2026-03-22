function autoLogin(callback) {
  var u = 'http://1.119.167.162:10010/auth/login';
  var data = { username: 'admin', password: 'admin123' };
  fetch(u, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
    .then(response => response.json())
    .then(result => {
      if (result.code === 200) {
        if (result?.data?.access_token) {
          localStorage.setItem('Admin-Token', result.data.access_token);
          console.log('登录成功，token已保存');
        }
        if (typeof callback === 'function') {
          callback();
        }
      } else {
        console.error('登录失败:', result.msg);
      }
    })
    .catch(error => {
      console.error('请求错误:', error);
    });
}