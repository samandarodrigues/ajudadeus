    const themeToggle = document.getElementById('themeToggle');
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      themeToggle.classList.toggle('fa-moon');
      themeToggle.classList.toggle('fa-sun');
    });

    menuToggle.addEventListener('click', () => {
      if (window.innerWidth <= 780) {
        sidebar.classList.toggle('active');
      } else {
        sidebar.classList.toggle('collapsed');
        document.querySelector('.main').classList.toggle('collapsed');
      }
    });