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
      formTitle.innerHTML = '<i class="fa-solid fa-user-plus" style="color: var(--verde-agua); margin-right: 8px;"></i> Cadastrar Novo Comprador';
      formSubtitle.textContent = 'Crie sua conta e aproveite produtos frescos e regionais';
      toggleMsg.textContent = 'Já tem conta?';
      toggleBtn.textContent = 'Entrar';
    } else {
      loginForm.style.display = 'flex';
      signupForm.style.display = 'none';
      formTitle.innerHTML = '<i class="fa-solid fa-basket-shopping" style="color: var(--verde-agua); margin-right: 8px;"></i> Login Comprador';
      formSubtitle.textContent = 'Entre com e-mail ou telefone';
      toggleMsg.textContent = 'Ainda não tem conta?';
      toggleBtn.textContent = 'Cadastrar';
    }
  });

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

    window.location.href = 'telainicial-comp.html';
    return true;
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    validarFormulario(loginForm);
  });

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    validarFormulario(signupForm);
  });