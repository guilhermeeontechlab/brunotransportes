// ========================================
// Bruno Transportes - Funções Utilitárias
// ========================================

// Validação de Email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validação de Telefone (formato brasileiro)
function isValidPhone(phone) {
  const phoneRegex = /^\(\d{2}\)\s?\d{1}\s?\d{4}-\d{4}$/;
  return phoneRegex.test(phone);
}

// Máscara de Telefone
function phoneMask(value) {
  if (!value) return '';
  value = value.replace(/\D/g, '');
  value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
  value = value.replace(/(\d)(\d{4})$/, '$1-$2');
  return value.substring(0, 16);
}

// Aplicar máscara de telefone em tempo real
function applyPhoneMask(input) {
  input.addEventListener('input', (e) => {
    e.target.value = phoneMask(e.target.value);
  });
}

// Validação de Força da Senha
function getPasswordStrength(password) {
  if (!password) return { strength: 0, text: '' };
  
  let strength = 0;
  
  // Comprimento
  if (password.length >= 6) strength++;
  if (password.length >= 10) strength++;
  
  // Contém número
  if (/\d/.test(password)) strength++;
  
  // Contém letra maiúscula e minúscula
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  
  // Contém caractere especial
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  
  const strengthLevel = Math.min(strength, 4);
  const strengthTexts = ['', 'Fraca', 'Regular', 'Boa', 'Forte'];
  
  return {
    strength: strengthLevel,
    text: strengthTexts[strengthLevel]
  };
}

// Atualizar indicador visual de força da senha
function updatePasswordStrength(password, bars, textElement) {
  const { strength, text } = getPasswordStrength(password);
  
  const colors = ['', '#ef4444', '#f59e0b', '#10b981', '#059669'];
  
  bars.forEach((bar, index) => {
    if (index < strength) {
      bar.style.backgroundColor = colors[strength];
    } else {
      bar.style.backgroundColor = '#e5e7eb';
    }
  });
  
  if (textElement) {
    textElement.textContent = text;
    textElement.style.color = colors[strength] || '#9ca3af';
  }
}

// Formatação de Data (DD/MM/YYYY)
function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

// Formatação de Data e Hora (DD/MM/YYYY HH:MM)
function formatDateTime(date) {
  if (!date) return '';
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

// Formatação de Moeda (R$)
function formatCurrency(value) {
  if (!value && value !== 0) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

// Debounce Function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Toast Notification
function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toast-container') || createToastContainer();
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' ? 'check-circle' : 
               type === 'error' ? 'exclamation-circle' : 
               'info-circle';
  
  toast.innerHTML = `
    <i class="fas fa-${icon}"></i>
    <span>${message}</span>
    <button class="ml-4 text-gray-600 hover:text-gray-900" onclick="this.parentElement.remove()">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Create Toast Container if not exists
function createToastContainer() {
  const container = document.createElement('div');
  container.id = 'toast-container';
  document.body.appendChild(container);
  return container;
}

// Show Error Message
function showError(element, message) {
  const input = document.getElementById(element);
  const errorElement = document.getElementById(`${element}-error`);
  
  if (input) {
    input.classList.add('error');
    input.classList.remove('success');
  }
  
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }
}

// Hide Error Message
function hideError(element) {
  const input = document.getElementById(element);
  const errorElement = document.getElementById(`${element}-error`);
  
  if (input) {
    input.classList.remove('error');
  }
  
  if (errorElement) {
    errorElement.classList.remove('show');
  }
}

// Show Success (green border)
function showSuccess(element) {
  const input = document.getElementById(element);
  if (input) {
    input.classList.add('success');
    input.classList.remove('error');
  }
}

// Clear all errors in form
function clearFormErrors(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  
  const inputs = form.querySelectorAll('.form-input');
  const errors = form.querySelectorAll('.form-error');
  
  inputs.forEach(input => {
    input.classList.remove('error', 'success');
  });
  
  errors.forEach(error => {
    error.classList.remove('show');
  });
}

// Loading State for Button
function setButtonLoading(buttonId, isLoading) {
  const button = document.getElementById(buttonId);
  if (!button) return;
  
  const btnText = button.querySelector('#btn-text');
  const btnLoading = button.querySelector('#btn-loading');
  
  if (isLoading) {
    button.disabled = true;
    button.style.opacity = '0.7';
    if (btnText) btnText.classList.add('hidden');
    if (btnLoading) btnLoading.classList.remove('hidden');
  } else {
    button.disabled = false;
    button.style.opacity = '1';
    if (btnText) btnText.classList.remove('hidden');
    if (btnLoading) btnLoading.classList.add('hidden');
  }
}

// Local Storage Helper
const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Error saving to localStorage:', e);
      return false;
    }
  },
  
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('Error reading from localStorage:', e);
      return null;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('Error removing from localStorage:', e);
      return false;
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      console.error('Error clearing localStorage:', e);
      return false;
    }
  }
};

// API Fetch Wrapper (preparado para Supabase)
async function apiRequest(url, options = {}) {
  try {
    // TODO: Adicionar token de autenticação quando integrar com Supabase
    // const token = storage.get('auth_token');
    // if (token) {
    //   options.headers = {
    //     ...options.headers,
    //     'Authorization': `Bearer ${token}`
    //   };
    // }
    
    const response = await fetch(url, options);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Erro na requisição');
    }
    
    return { success: true, data };
  } catch (error) {
    console.error('API Error:', error);
    return { success: false, error: error.message };
  }
}

// Get User Initials for Avatar
function getUserInitials(name) {
  if (!name) return 'U';
  
  const parts = name.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

// Smooth Scroll to Element
function smoothScrollTo(elementId) {
  const element = document.querySelector(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Check if user is authenticated
function isAuthenticated() {
  // TODO: Verificar token válido do Supabase
  const authData = storage.get('auth_user');
  return authData !== null;
}

// Get current user data
function getCurrentUser() {
  // TODO: Buscar dados do Supabase
  return storage.get('auth_user');
}

// Export functions (if using modules)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isValidEmail,
    isValidPhone,
    phoneMask,
    applyPhoneMask,
    getPasswordStrength,
    updatePasswordStrength,
    formatDate,
    formatDateTime,
    formatCurrency,
    debounce,
    showToast,
    showError,
    hideError,
    showSuccess,
    clearFormErrors,
    setButtonLoading,
    storage,
    apiRequest,
    getUserInitials,
    smoothScrollTo,
    isAuthenticated,
    getCurrentUser
  };
}


