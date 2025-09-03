    // ===== Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // ===== Theme Toggle with persistence
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

    const btn = document.getElementById('themeToggle');
    btn?.addEventListener('click', () => {
      const current = root.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : current === 'light' ? null : 'dark';
      if (next) {
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
      } else {
        root.removeAttribute('data-theme');
        localStorage.removeItem('theme');
      }
      btn.setAttribute('aria-pressed', String(next === 'dark'));
    });

    // ===== Contact form (demo only)
    function handleSubmit(e) {
      e.preventDefault();
      const form = e.target;
      const data = Object.fromEntries(new FormData(form).entries());
      const status = document.getElementById('formStatus');
      status.textContent = 'Sending…';
      setTimeout(() => {
        console.log('Form submission (demo):', data);
        status.textContent = 'Message sent! (demo)';
        form.reset();
      }, 600);
      return false;
    }