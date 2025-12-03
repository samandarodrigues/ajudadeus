const toggleBtn = document.getElementById('toggle-button');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const formTitle = document.getElementById('form-title');
    const formSubtitle = document.getElementById('form-subtitle');
    const toggleMsg = document.getElementById('toggle-message');

    toggleBtn.addEventListener('click', () => {
      const isLogin = loginForm.style.display !== 'none';
      if (isLogin) {
        loginForm.style.display = 'none';
        signupForm.style.display = 'flex';
        formTitle.innerHTML = '<i class="fa-solid fa-user-plus" style="color: var(--verde-claro); margin-right: 8px;"></i> Cadastrar Novo Vendedor';
        formSubtitle.textContent = 'Preencha as informações detalhadas para se registrar';
        toggleMsg.textContent = 'Já tem conta?';
        toggleBtn.textContent = 'Entrar';
      } else {
        loginForm.style.display = 'flex';
        signupForm.style.display = 'none';
        formTitle.innerHTML = '<i class="fa-solid fa-seedling" style="color: var(--verde-claro); margin-right: 8px;"></i> Login Vendedor';
        formSubtitle.textContent = 'Entre com e-mail ou telefone';
        toggleMsg.textContent = 'Ainda não tem conta?';
        toggleBtn.textContent = 'Cadastrar';
      }
    });

  // alternar login / cadastro
  toggleBtn.addEventListener('click', () => {
    const isLogin = loginForm.style.display !== 'none';
    if (isLogin) {
      loginForm.style.display = 'none';
      signupForm.style.display = 'flex';
      formTitle.innerHTML = '<i class="fa-solid fa-user-plus" style="color: var(--verde-claro); margin-right: 8px;"></i> Cadastrar Novo Vendedor';
      formSubtitle.textContent = 'Preencha as informações detalhadas para se registrar';
      toggleMsg.textContent = 'Já tem conta?';
      toggleBtn.textContent = 'Entrar';
    } else {
      loginForm.style.display = 'flex';
      signupForm.style.display = 'none';
      formTitle.innerHTML = '<i class="fa-solid fa-seedling" style="color: var(--verde-claro); margin-right: 8px;"></i> Login Vendedor';
      formSubtitle.textContent = 'Entre com e-mail ou telefone';
      toggleMsg.textContent = 'Ainda não tem conta?';
      toggleBtn.textContent = 'Cadastrar';
    }
  });

  // Função genérica para checar campos e redirecionar
  function validarFormulario(form) {
    const campos = form.querySelectorAll('input, select');
    let valido = true;

    campos.forEach(campo => {
      if (!campo.value.trim()) {
        campo.style.borderColor = 'red';
        valido = false;
      } else {
        campo.style.borderColor = '';
      }
    });

    if (!valido) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return false;
    }

    // Se tudo estiver ok:
    window.location.href = 'telainicial-vend.html';
    return true;
  }

  // Ação de login
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // impede envio padrão
    validarFormulario(loginForm);
  });

  // Ação de cadastro
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault(); // impede envio padrão
    validarFormulario(signupForm);
  });