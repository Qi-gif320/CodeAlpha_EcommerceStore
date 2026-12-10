(function () {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const loggedIn = user && user.token;

  nav.innerHTML =
    '<a href="index.html">Products</a>' +
    '<a href="cart.html">Cart (<span id="cart-count">0</span>)</a>' +
    (loggedIn
      ? '<a href="orders.html">My Orders</a>' +
        '<span class="nav-user"></span>' +
        '<a href="#" id="nav-logout">Logout</a>'
      : '<a href="login.html">Login</a>');

  if (loggedIn) {
    nav.querySelector('.nav-user').textContent = 'Hi, ' + user.name;
    document.getElementById('nav-logout').addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('user');
      window.location.href = 'index.html';
    });
  }
})();