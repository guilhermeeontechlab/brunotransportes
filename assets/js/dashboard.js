// ========================================
// Bruno Transportes - Dashboard
// ========================================

// TODO: Integrar com Supabase
// import { createClient } from '@supabase/supabase-js'
// const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

document.addEventListener('DOMContentLoaded', () => {
  // Verificar autenticação
  checkAuth();
  
  // Inicializar componentes
  initSidebar();
  initNavigation();
  initUserData();
  initDashboard();
  initLogout();
});

// ========================================
// Verificar Autenticação
// ========================================
function checkAuth() {
  // TODO: Verificar sessão com Supabase
  // const { data: { session } } = await supabase.auth.getSession()
  
  const user = storage.get('auth_user');
  
  if (!user) {
    // Redirecionar para login se não autenticado
    window.location.href = 'login.html';
    return;
  }
}

// ========================================
// Sidebar Mobile
// ========================================
function initSidebar() {
  const sidebarOpenBtn = document.getElementById('sidebar-open');
  const sidebarCloseBtn = document.getElementById('sidebar-close');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  
  if (!sidebar) return;
  
  // Abrir sidebar
  if (sidebarOpenBtn) {
    sidebarOpenBtn.addEventListener('click', () => {
      sidebar.classList.remove('-translate-x-full');
      sidebarOverlay.classList.remove('hidden');
    });
  }
  
  // Fechar sidebar
  const closeSidebar = () => {
    sidebar.classList.add('-translate-x-full');
    sidebarOverlay.classList.add('hidden');
  };
  
  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', closeSidebar);
  }
  
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
  }
  
  // Fechar ao clicar em link (mobile)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1024) {
        closeSidebar();
      }
    });
  });
}

// ========================================
// Navegação entre páginas
// ========================================
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const pageContents = document.querySelectorAll('.page-content');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const pageName = link.dataset.page;
      
      // Atualizar links ativos
      navLinks.forEach(l => l.classList.remove('active', 'bg-blue-50', 'text-blue-900'));
      link.classList.add('active', 'bg-blue-50', 'text-blue-900');
      
      // Mostrar conteúdo correspondente
      pageContents.forEach(content => content.classList.add('hidden'));
      const activeContent = document.getElementById(`content-${pageName}`);
      if (activeContent) {
        activeContent.classList.remove('hidden');
      }
      
      // Atualizar título da página
      updatePageTitle(pageName);
    });
  });
}

function updatePageTitle(pageName) {
  const titles = {
    'dashboard': { title: 'Dashboard', subtitle: 'Bem-vindo de volta!' },
    'viagens': { title: 'Minhas Viagens', subtitle: 'Gerencie suas viagens' },
    'solicitar': { title: 'Solicitar Transporte', subtitle: 'Agende uma nova viagem' },
    'historico': { title: 'Histórico', subtitle: 'Visualize viagens anteriores' },
    'perfil': { title: 'Meu Perfil', subtitle: 'Gerencie suas informações' },
    'configuracoes': { title: 'Configurações', subtitle: 'Personalize sua conta' }
  };
  
  const pageInfo = titles[pageName] || { title: 'Dashboard', subtitle: '' };
  
  const titleElement = document.getElementById('page-title');
  const subtitleElement = document.getElementById('page-subtitle');
  
  if (titleElement) titleElement.textContent = pageInfo.title;
  if (subtitleElement) subtitleElement.textContent = pageInfo.subtitle;
}

// ========================================
// Carregar Dados do Usuário
// ========================================
function initUserData() {
  const user = storage.get('auth_user');
  
  if (!user) return;
  
  // Atualizar nome do usuário
  const userNameElement = document.getElementById('user-name');
  const userEmailElement = document.getElementById('user-email');
  const userAvatarElement = document.getElementById('user-avatar');
  
  if (userNameElement) {
    userNameElement.textContent = user.nome || 'Usuário';
  }
  
  if (userEmailElement) {
    userEmailElement.textContent = user.email || '';
  }
  
  if (userAvatarElement) {
    const initials = getUserInitials(user.nome || user.email);
    userAvatarElement.textContent = initials;
  }
  
  // Preencher formulário de perfil
  const perfilNome = document.getElementById('perfil-nome');
  const perfilEmail = document.getElementById('perfil-email');
  const perfilTelefone = document.getElementById('perfil-telefone');
  
  if (perfilNome) perfilNome.value = user.nome || '';
  if (perfilEmail) perfilEmail.value = user.email || '';
  if (perfilTelefone) perfilTelefone.value = user.telefone || '';
  
  // Aplicar máscara de telefone
  if (perfilTelefone) {
    applyPhoneMask(perfilTelefone);
  }
}

// ========================================
// Inicializar Dashboard
// ========================================
function initDashboard() {
  loadDashboardStats();
  loadViagensAtivas();
  initForms();
}

// Carregar estatísticas
async function loadDashboardStats() {
  try {
    // TODO: Buscar dados reais do Supabase
    // const { data: viagens } = await supabase
    //   .from('viagens')
    //   .select('*')
    //   .eq('user_id', user.id)
    
    // Simulação de dados
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const stats = {
      ativos: 2,
      proximas: 3,
      total: 15
    };
    
    // Atualizar UI
    const statAtivos = document.getElementById('stat-ativos');
    const statProximas = document.getElementById('stat-proximas');
    const statTotal = document.getElementById('stat-total');
    
    if (statAtivos) statAtivos.textContent = stats.ativos;
    if (statProximas) statProximas.textContent = stats.proximas;
    if (statTotal) statTotal.textContent = stats.total;
    
  } catch (error) {
    console.error('Erro ao carregar estatísticas:', error);
  }
}

// Carregar viagens ativas
async function loadViagensAtivas() {
  try {
    // TODO: Buscar viagens do Supabase
    // const { data: viagens } = await supabase
    //   .from('viagens')
    //   .select('*')
    //   .eq('user_id', user.id)
    //   .in('status', ['ativo', 'agendado'])
    //   .order('data', { ascending: true })
    
    // Simulação de dados
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const viagens = [
      {
        id: 1,
        data: '2024-11-15',
        origem: 'Salvador - BA',
        destino: 'Aracaju - SE',
        status: 'agendado'
      },
      {
        id: 2,
        data: '2024-11-20',
        origem: 'Aracaju - SE',
        destino: 'Salvador - BA',
        status: 'ativo'
      }
    ];
    
    renderViagens(viagens);
    
  } catch (error) {
    console.error('Erro ao carregar viagens:', error);
  }
}

function renderViagens(viagens) {
  const tbody = document.getElementById('viagens-tbody');
  const cardsContainer = document.getElementById('viagens-cards');
  
  if (!viagens || viagens.length === 0) {
    // Manter mensagem de "nenhuma viagem"
    return;
  }
  
  // Renderizar tabela (desktop)
  if (tbody) {
    tbody.innerHTML = viagens.map(viagem => `
      <tr class="hover:bg-gray-50 transition">
        <td class="px-4 py-3 text-sm text-gray-900">${formatDate(viagem.data)}</td>
        <td class="px-4 py-3 text-sm text-gray-900">${viagem.origem}</td>
        <td class="px-4 py-3 text-sm text-gray-900">${viagem.destino}</td>
        <td class="px-4 py-3">
          ${getStatusBadge(viagem.status)}
        </td>
        <td class="px-4 py-3 text-center">
          <button onclick="verDetalhes(${viagem.id})" class="text-blue-900 hover:text-blue-700 mr-2">
            <i class="fas fa-eye"></i>
          </button>
          <button onclick="cancelarViagem(${viagem.id})" class="text-red-600 hover:text-red-700">
            <i class="fas fa-times"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }
  
  // Renderizar cards (mobile)
  if (cardsContainer) {
    cardsContainer.innerHTML = viagens.map(viagem => `
      <div class="bg-white rounded-lg p-4 border border-gray-200">
        <div class="flex justify-between items-start mb-3">
          <div class="text-sm font-semibold text-gray-900">${formatDate(viagem.data)}</div>
          ${getStatusBadge(viagem.status)}
        </div>
        <div class="space-y-2 mb-3">
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-blue-900"></i>
            <span class="text-gray-900">${viagem.origem}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-yellow-600"></i>
            <span class="text-gray-900">${viagem.destino}</span>
          </div>
        </div>
        <div class="flex gap-2">
          <button onclick="verDetalhes(${viagem.id})" class="btn-primary text-sm px-4 py-2 flex-1">
            Ver detalhes
          </button>
          <button onclick="cancelarViagem(${viagem.id})" class="btn-outline text-sm px-4 py-2 text-red-600 border-red-600 hover:bg-red-50">
            Cancelar
          </button>
        </div>
      </div>
    `).join('');
  }
}

function getStatusBadge(status) {
  const badges = {
    'ativo': '<span class="badge badge-success">Em andamento</span>',
    'agendado': '<span class="badge badge-info">Agendado</span>',
    'concluido': '<span class="badge badge-success">Concluído</span>',
    'cancelado': '<span class="badge badge-error">Cancelado</span>'
  };
  
  return badges[status] || '<span class="badge">Desconhecido</span>';
}

// ========================================
// Ações de Viagem
// ========================================
window.verDetalhes = function(viagemId) {
  console.log('Ver detalhes da viagem:', viagemId);
  showToast('Funcionalidade será implementada com Supabase', 'info');
  
  // TODO: Implementar modal de detalhes
  // TODO: Buscar dados completos da viagem
};

window.cancelarViagem = function(viagemId) {
  if (!confirm('Tem certeza que deseja cancelar esta viagem?')) {
    return;
  }
  
  console.log('Cancelar viagem:', viagemId);
  
  // TODO: Implementar cancelamento com Supabase
  // const { error } = await supabase
  //   .from('viagens')
  //   .update({ status: 'cancelado' })
  //   .eq('id', viagemId)
  
  showToast('Viagem cancelada com sucesso', 'success');
  loadViagensAtivas();
};

// ========================================
// Formulários
// ========================================
function initForms() {
  // Formulário de solicitar transporte
  const solicitarForm = document.getElementById('solicitar-form');
  if (solicitarForm) {
    solicitarForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(solicitarForm);
      const data = Object.fromEntries(formData);
      
      console.log('Solicitar transporte:', data);
      
      // TODO: Implementar envio para Supabase
      // const { error } = await supabase
      //   .from('viagens')
      //   .insert([{ ...data, user_id: user.id, status: 'agendado' }])
      
      showToast('Solicitação enviada com sucesso!', 'success');
      solicitarForm.reset();
      
      // Voltar para dashboard
      setTimeout(() => {
        document.querySelector('[data-page="dashboard"]').click();
      }, 1500);
    });
  }
  
  // Formulário de perfil
  const perfilForm = document.getElementById('perfil-form');
  if (perfilForm) {
    perfilForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const nome = document.getElementById('perfil-nome').value;
      const telefone = document.getElementById('perfil-telefone').value;
      
      // Validações
      if (!nome) {
        showToast('Nome é obrigatório', 'error');
        return;
      }
      
      if (!isValidPhone(telefone)) {
        showToast('Telefone inválido', 'error');
        return;
      }
      
      console.log('Atualizar perfil:', { nome, telefone });
      
      // TODO: Atualizar no Supabase
      // const { error } = await supabase
      //   .from('users')
      //   .update({ nome, telefone })
      //   .eq('id', user.id)
      
      // Atualizar localStorage
      const user = storage.get('auth_user');
      user.nome = nome;
      user.telefone = telefone;
      storage.set('auth_user', user);
      
      // Atualizar UI
      initUserData();
      
      showToast('Perfil atualizado com sucesso!', 'success');
    });
  }
}

// ========================================
// Logout
// ========================================
function initLogout() {
  const logoutBtn = document.getElementById('logout-btn');
  
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      if (confirm('Tem certeza que deseja sair?')) {
        await logout();
      }
    });
  }
}

// ========================================
// Notificações (simulação)
// ========================================
function initNotifications() {
  // TODO: Implementar notificações em tempo real com Supabase Realtime
  // supabase
  //   .channel('notificacoes')
  //   .on('postgres_changes', { event: '*', schema: 'public', table: 'notificacoes' }, payload => {
  //     showToast(payload.new.mensagem, 'info');
  //   })
  //   .subscribe()
}


