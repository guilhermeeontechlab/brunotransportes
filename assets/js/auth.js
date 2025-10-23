// ========================================
// Bruno Transportes - Autenticação
// ========================================

// TODO: Integrar com Supabase
// import { createClient } from '@supabase/supabase-js'
// const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

document.addEventListener('DOMContentLoaded', () => {
  // Verifica qual página está ativa e inicializa
  const currentPage = window.location.pathname.split('/').pop();
  
  if (currentPage === 'login.html' || currentPage === '') {
    initLogin();
  } else if (currentPage === 'cadastro.html') {
    initCadastro();
  } else if (currentPage === 'recuperar-senha.html') {
    initRecuperarSenha();
  }
  
  // Toggle Password Visibility (usado em todas as páginas)
  initPasswordToggle();
});

// ========================================
// Login
// ========================================
function initLogin() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;
  
  // Validação em tempo real
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  
  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      validateEmail(emailInput.value);
    });
    
    emailInput.addEventListener('input', () => {
      hideError('email');
    });
  }
  
  if (passwordInput) {
    passwordInput.addEventListener('input', () => {
      hideError('password');
    });
  }
  
  // Submit do formulário
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const remember = document.getElementById('remember')?.checked || false;
    
    // Validações
    let isValid = true;
    
    if (!validateEmail(email)) {
      isValid = false;
    }
    
    if (!password) {
      showError('password', 'Senha é obrigatória');
      isValid = false;
    }
    
    if (!isValid) return;
    
    // Processar login
    await handleLogin(email, password, remember);
  });
}

async function handleLogin(email, password, remember) {
  setButtonLoading('submit-btn', true);
  hideGeneralError();
  
  try {
    // TODO: Implementar autenticação com Supabase
    // const { data, error } = await supabase.auth.signInWithPassword({
    //   email: email,
    //   password: password,
    // })
    
    // Simulação de delay de API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulação de login bem-sucedido
    console.log('Login realizado:', { email, remember });
    
    // Salvar dados do usuário (simulado)
    const userData = {
      id: 'user_' + Date.now(),
      email: email,
      nome: email.split('@')[0],
      createdAt: new Date().toISOString()
    };
    
    storage.set('auth_user', userData);
    if (remember) {
      storage.set('remember_me', true);
    }
    
    // Feedback visual
    showToast('Login realizado com sucesso!', 'success');
    
    // Redirecionar para dashboard
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
    
  } catch (error) {
    console.error('Erro no login:', error);
    showGeneralError('E-mail ou senha incorretos. Tente novamente.');
    setButtonLoading('submit-btn', false);
  }
}

// ========================================
// Cadastro
// ========================================
function initCadastro() {
  const cadastroForm = document.getElementById('cadastro-form');
  if (!cadastroForm) return;
  
  // Campos
  const nomeInput = document.getElementById('nome');
  const emailInput = document.getElementById('email');
  const telefoneInput = document.getElementById('telefone');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirm-password');
  const termsInput = document.getElementById('terms');
  
  // Aplicar máscara de telefone
  if (telefoneInput) {
    applyPhoneMask(telefoneInput);
  }
  
  // Indicador de força da senha
  if (passwordInput) {
    const strengthBars = [
      document.getElementById('strength-bar-1'),
      document.getElementById('strength-bar-2'),
      document.getElementById('strength-bar-3'),
      document.getElementById('strength-bar-4')
    ];
    const strengthText = document.getElementById('strength-text');
    
    passwordInput.addEventListener('input', () => {
      updatePasswordStrength(passwordInput.value, strengthBars, strengthText);
      hideError('password');
    });
  }
  
  // Validações em tempo real
  if (nomeInput) {
    nomeInput.addEventListener('blur', () => {
      if (!nomeInput.value.trim()) {
        showError('nome', 'Nome é obrigatório');
      }
    });
    nomeInput.addEventListener('input', () => hideError('nome'));
  }
  
  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      validateEmail(emailInput.value);
    });
    emailInput.addEventListener('input', () => hideError('email'));
  }
  
  if (telefoneInput) {
    telefoneInput.addEventListener('blur', () => {
      if (!isValidPhone(telefoneInput.value)) {
        showError('telefone', 'Telefone inválido');
      }
    });
    telefoneInput.addEventListener('input', () => hideError('telefone'));
  }
  
  if (confirmPasswordInput) {
    confirmPasswordInput.addEventListener('input', () => hideError('confirm-password'));
  }
  
  if (termsInput) {
    termsInput.addEventListener('change', () => hideError('terms'));
  }
  
  // Submit
  cadastroForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const telefone = telefoneInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const terms = termsInput.checked;
    
    // Validações
    let isValid = true;
    
    if (!nome) {
      showError('nome', 'Nome é obrigatório');
      isValid = false;
    }
    
    if (!validateEmail(email)) {
      isValid = false;
    }
    
    if (!isValidPhone(telefone)) {
      showError('telefone', 'Telefone inválido');
      isValid = false;
    }
    
    if (password.length < 6) {
      showError('password', 'Senha deve ter no mínimo 6 caracteres');
      isValid = false;
    }
    
    if (password !== confirmPassword) {
      showError('confirm-password', 'As senhas não coincidem');
      isValid = false;
    }
    
    if (!terms) {
      showError('terms', 'Você deve aceitar os termos de uso');
      isValid = false;
    }
    
    if (!isValid) return;
    
    // Processar cadastro
    await handleCadastro({ nome, email, telefone, password });
  });
}

async function handleCadastro(userData) {
  setButtonLoading('submit-btn', true);
  hideGeneralError();
  
  try {
    // TODO: Implementar cadastro com Supabase
    // const { data, error } = await supabase.auth.signUp({
    //   email: userData.email,
    //   password: userData.password,
    //   options: {
    //     data: {
    //       nome: userData.nome,
    //       telefone: userData.telefone
    //     }
    //   }
    // })
    
    // Simulação de delay de API
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Cadastro realizado:', userData);
    
    // Salvar dados do usuário (simulado)
    const user = {
      id: 'user_' + Date.now(),
      email: userData.email,
      nome: userData.nome,
      telefone: userData.telefone,
      createdAt: new Date().toISOString()
    };
    
    storage.set('auth_user', user);
    
    // Feedback visual
    showToast('Cadastro realizado com sucesso!', 'success');
    
    // Redirecionar para dashboard
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
    
  } catch (error) {
    console.error('Erro no cadastro:', error);
    showGeneralError('Erro ao criar conta. Tente novamente.');
    setButtonLoading('submit-btn', false);
  }
}

// ========================================
// Recuperar Senha
// ========================================
function initRecuperarSenha() {
  const recuperarForm = document.getElementById('recuperar-senha-form');
  if (!recuperarForm) return;
  
  const emailInput = document.getElementById('email');
  
  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      validateEmail(emailInput.value);
    });
    emailInput.addEventListener('input', () => hideError('email'));
  }
  
  recuperarForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    
    if (!validateEmail(email)) {
      return;
    }
    
    await handleRecuperarSenha(email);
  });
}

async function handleRecuperarSenha(email) {
  setButtonLoading('submit-btn', true);
  hideGeneralError();
  hideSuccess();
  
  try {
    // TODO: Implementar recuperação de senha com Supabase
    // const { error } = await supabase.auth.resetPasswordForEmail(email, {
    //   redirectTo: 'https://seusite.com/reset-password',
    // })
    
    // Simulação de delay de API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Link de recuperação enviado para:', email);
    
    // Mostrar mensagem de sucesso
    showSuccess();
    
    // Limpar formulário
    document.getElementById('recuperar-senha-form').reset();
    
    setButtonLoading('submit-btn', false);
    
  } catch (error) {
    console.error('Erro ao recuperar senha:', error);
    showGeneralError('Erro ao enviar link de recuperação. Tente novamente.');
    setButtonLoading('submit-btn', false);
  }
}

// ========================================
// Password Toggle Visibility
// ========================================
function initPasswordToggle() {
  const toggleButtons = [
    { btn: 'toggle-password', input: 'password', icon: 'eye-icon' },
    { btn: 'toggle-confirm-password', input: 'confirm-password', icon: 'eye-icon-confirm' }
  ];
  
  toggleButtons.forEach(({ btn, input, icon }) => {
    const toggleBtn = document.getElementById(btn);
    const passwordInput = document.getElementById(input);
    const eyeIcon = document.getElementById(icon);
    
    if (!toggleBtn || !passwordInput) return;
    
    toggleBtn.addEventListener('click', () => {
      const type = passwordInput.type === 'password' ? 'text' : 'password';
      passwordInput.type = type;
      
      if (eyeIcon) {
        eyeIcon.classList.toggle('fa-eye');
        eyeIcon.classList.toggle('fa-eye-slash');
      }
    });
  });
}

// ========================================
// Validações
// ========================================
function validateEmail(email) {
  if (!email) {
    showError('email', 'E-mail é obrigatório');
    return false;
  }
  
  if (!isValidEmail(email)) {
    showError('email', 'E-mail inválido');
    return false;
  }
  
  showSuccess('email');
  return true;
}

// ========================================
// Helpers
// ========================================
function showGeneralError(message) {
  const errorDiv = document.getElementById('error-message');
  const errorText = document.getElementById('error-text');
  
  if (errorDiv && errorText) {
    errorText.textContent = message;
    errorDiv.classList.remove('hidden');
  }
}

function hideGeneralError() {
  const errorDiv = document.getElementById('error-message');
  if (errorDiv) {
    errorDiv.classList.add('hidden');
  }
}

function showSuccess() {
  const successDiv = document.getElementById('success-message');
  if (successDiv) {
    successDiv.classList.remove('hidden');
  }
}

function hideSuccess() {
  const successDiv = document.getElementById('success-message');
  if (successDiv) {
    successDiv.classList.add('hidden');
  }
}

// ========================================
// Logout (será usado no dashboard)
// ========================================
async function logout() {
  try {
    // TODO: Implementar logout com Supabase
    // const { error } = await supabase.auth.signOut()
    
    // Limpar storage
    storage.remove('auth_user');
    storage.remove('remember_me');
    
    showToast('Logout realizado com sucesso!', 'success');
    
    // Redirecionar para login
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 500);
    
  } catch (error) {
    console.error('Erro no logout:', error);
    showToast('Erro ao fazer logout', 'error');
  }
}

// Exportar função logout
if (typeof window !== 'undefined') {
  window.logout = logout;
}


