(function () {
  function getUser() {
    try {
      const u = JSON.parse(localStorage.getItem('user'));
      return u && u.token ? u : null;
    } catch (e) { return null; }
  }
  function logout() {
    localStorage.removeItem('user');
    location.href = '/login.html';
  }
  // Login ke baghair store nahi khulega
  function requireLogin() {
    if (!getUser()) {
      const back = location.pathname + location.search;
      location.replace('/login.html?redirect=' + encodeURIComponent(back));
    }
  }
  window.Auth = { getUser, logout, requireLogin };
})();