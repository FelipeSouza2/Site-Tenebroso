/* ==========================================================================
   FAZ PRAMIM — APP LOGIC (ALL 7 UX IMPROVEMENTS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // STATE
  // ==========================================
  const state = {
    loggedIn: false,
    user: {
      name: 'Visitante',
      email: '',
      role: 'guest',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80'
    },
    activeCategory: 'all',
    activeTab: 'recent',
    searchQuery: '',
    makerFilter: 'online',
    wizardStep: 1,
    selectedTemplate: null,

    draftRequest: {
      hasAudio: false,
      audioUrl: null,
      files: []
    },

    recordingState: {
      isRecording: false,
      timerSeconds: 0,
      timerInterval: null,
      mediaRecorder: null,
      chunks: []
    },

    liveSession: {
      active: false,
      type: null,
      timerSeconds: 0,
      intervalId: null,
      isMuted: false,
      isScreenSharing: true
    },

    wallet: {
      available: 145.00,
      escrow: 40.00,
      transactions: [
        { id: 'tx_1', title: 'Convite Digital Infantil', type: 'in', netAmount: 44.00, fee: 6.00, gross: 50.00, date: '25/07/2026' },
        { id: 'tx_2', title: 'Revisão de Currículo', type: 'in', netAmount: 30.80, fee: 4.20, gross: 35.00, date: '23/07/2026' }
      ]
    },

    requests: [
      {
        id: 'req_1',
        title: 'Me ajuda a arrumar essa planilha do Excel!',
        category: 'planilhas', categoryName: 'Planilhas & Excel',
        description: 'Tenho uma planilha de vendas mensal bagunçada com erros. Preciso de alguém pra entrar em chamada de voz/tela e resolver comigo.',
        price: 65.00, deadline: '30 minutos', isUrgent: true, isExpress: true, isLiveHelp: true,
        hasAudio: true, files: [{ name: 'Vendas_Julho.xlsx', size: '240 KB', type: 'excel' }],
        author: { name: 'Mariana Souza', city: 'São Paulo, SP', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80' },
        status: 'OPEN'
      },
      {
        id: 'req_2',
        title: 'Convite infantil tema Safari com fotos',
        category: 'convites', categoryName: 'Convites & Artes',
        description: 'Convite digital bonito para WhatsApp com fotos do aniversariante e botão de localização.',
        price: 40.00, deadline: '1 hora', isUrgent: true, isExpress: true, isLiveHelp: false,
        hasAudio: false, files: [{ name: 'Foto_Aniversariante.png', size: '1.2 MB', type: 'image' }],
        author: { name: 'Fernanda Rocha', city: 'Porto Alegre, RS', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
        status: 'OPEN'
      },
      {
        id: 'req_3',
        title: 'Preciso de um currículo bonito e profissional',
        category: 'curriculos', categoryName: 'Currículos',
        description: 'Tenho meu currículo num texto simples. Quero um layout moderno, bonito e pronto pra enviar em PDF.',
        price: 50.00, deadline: '3 horas', isUrgent: false, isExpress: true, isLiveHelp: false,
        hasAudio: true, files: [{ name: 'Meu_Curriculo.docx', size: '45 KB', type: 'doc' }],
        author: { name: 'Carlos Eduardo', city: 'Rio de Janeiro, RJ', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
        status: 'OPEN'
      },
      {
        id: 'req_4',
        title: 'Logo bonita pra minha loja de velas artesanais',
        category: 'design', categoryName: 'Design & Logos',
        description: 'Marca "Velas & Aroma". Quero um desenho delicado de chama com letras elegantes.',
        price: 80.00, deadline: '6 horas', isUrgent: false, isExpress: false, isLiveHelp: false,
        hasAudio: false, files: [],
        author: { name: 'Beatriz Lima', city: 'Curitiba, PR', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' },
        status: 'OPEN'
      },
      {
        id: 'req_5',
        title: 'Tirar fundo e melhorar 5 fotos de produtos',
        category: 'edicao', categoryName: 'Edição de Fotos',
        description: 'Fotos de bolsas tiradas com celular. Preciso recortar fundo, ajustar claridade e deixar bonito pro site.',
        price: 45.00, deadline: '12 horas', isUrgent: false, isExpress: false, isLiveHelp: false,
        hasAudio: false, files: [{ name: 'Produto_1.png', size: '2.8 MB', type: 'image' }],
        author: { name: 'Lucas Mendes', city: 'Belo Horizonte, MG', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
        status: 'OPEN'
      }
    ],

    makers: [
      { id: 'm1', name: 'Gabriel Santos', tagline: 'Especialista em planilhas e chamadas ao vivo', rating: 5.0, jobs: 64, isOnline: true, statusText: 'Online agora', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80' },
      { id: 'm2', name: 'Ana Clara', tagline: 'Convites e artes rápidas em minutos', rating: 4.9, jobs: 42, isOnline: true, statusText: 'Online agora', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80' },
      { id: 'm3', name: 'Juliana Paes', tagline: 'Edição de fotos e currículos profissionais', rating: 4.8, jobs: 29, isOnline: true, statusText: 'Online agora', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80' },
      { id: 'm4', name: 'Mateus Oliveira', tagline: 'Design de marcas e banners para redes sociais', rating: 4.9, jobs: 31, isOnline: false, statusText: 'Ativo há 18m', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
      { id: 'm5', name: 'Camila Torres', tagline: 'Revisão de textos e formatação de documentos', rating: 5.0, jobs: 19, isOnline: false, statusText: 'Ativo há 1h', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' }
    ],

    // IMPROVEMENT 6: Templates prontos
    templates: [
      { id: 'planilhas', icon: 'fa-table-cells-large', color: '#059669', label: 'Arrumar planilha', title: 'Preciso de ajuda pra arrumar uma planilha', desc: 'Tenho uma planilha bagunçada e preciso que alguém me ajude a organizar, corrigir fórmulas e deixar tudo certinho.', price: 50 },
      { id: 'curriculos', icon: 'fa-file-lines', color: '#2563EB', label: 'Fazer currículo', title: 'Quero um currículo bonito e profissional', desc: 'Preciso de um currículo com layout moderno e bonito, pronto para enviar em PDF.', price: 45 },
      { id: 'convites', icon: 'fa-envelope-open-text', color: '#D946EF', label: 'Criar convite', title: 'Preciso de um convite digital bonito', desc: 'Quero um convite bonito para enviar pelo WhatsApp, com as informações do evento.', price: 40 },
      { id: 'edicao', icon: 'fa-image', color: '#EA580C', label: 'Editar fotos', title: 'Preciso editar umas fotos', desc: 'Tenho fotos que precisam de ajustes: recortar fundo, clarear, melhorar cores.', price: 35 },
      { id: 'design', icon: 'fa-palette', color: '#7C3AED', label: 'Logo ou arte', title: 'Preciso de uma logo ou arte visual', desc: 'Quero uma logo bonita e profissional para meu negócio.', price: 70 },
      { id: 'escrita', icon: 'fa-pen-fancy', color: '#0891B2', label: 'Texto ou revisão', title: 'Preciso de ajuda com um texto', desc: 'Tenho um texto que precisa ser revisado, corrigido ou reescrito.', price: 30 },
      { id: 'videos', icon: 'fa-film', color: '#DC2626', label: 'Editar vídeo', title: 'Preciso editar um vídeo', desc: 'Tenho um vídeo que precisa de cortes, legendas ou efeitos simples.', price: 60 },
      { id: 'redes', icon: 'fa-share-nodes', color: '#0EA5E9', label: 'Redes sociais', title: 'Preciso de ajuda com redes sociais', desc: 'Quero criar posts, stories ou artes para minhas redes sociais.', price: 35 },
      { id: 'outros', icon: 'fa-ellipsis', color: '#6B7280', label: 'Outra coisa...', title: '', desc: '', price: 40 }
    ],

    // IMPROVEMENT 7: Testimonials
    testimonials: [
      { text: 'Pedi um currículo e em 40 minutos estava pronto e lindo! Recomendo demais.', author: 'Maria, São Paulo', stars: 5 },
      { text: 'O Gabriel me ajudou a arrumar minha planilha ao vivo por voz. Incrível!', author: 'Roberto, Rio de Janeiro', stars: 5 },
      { text: 'Convite do aniversário do meu filho ficou maravilhoso. Super rápido!', author: 'Juliana, Curitiba', stars: 5 },
      { text: 'Nunca imaginei que seria tão fácil pedir ajuda com essas coisas!', author: 'Carlos, Belo Horizonte', stars: 5 }
    ],

    activeChat: null,

    conversations: [],

    notifications: [
      { id: 'n1', type: 'success', icon: 'fa-check', title: 'Pedido concluído!', text: 'Seu convite digital ficou pronto.', time: 'Há 2h' },
      { id: 'n2', type: 'info', icon: 'fa-comment', title: 'Nova mensagem', text: 'Ana Clara enviou uma mensagem.', time: 'Há 4h' },
      { id: 'n3', type: 'warning', icon: 'fa-clock', title: 'Prazo se aproximando', text: 'Seu pedido de planilha vence em 30 min.', time: 'Há 6h' }
    ]
  };

  // ==========================================
  // DOM REFS
  // ==========================================
  const $ = id => document.getElementById(id);

  const modalAuth = $('modalAuth');
  const feedGrid = $('feedGrid');
  const makersGrid = $('makersGrid');
  const searchInput = $('searchInput');

  const formLogin = $('formLogin');
  const formRegister = $('formRegister');
  const guestMenu = $('guestMenu');
  const userMenu = $('btnProfile');

  const modalCreate = $('modalCreateRequest');
  const modalChat = $('modalChat');
  const modalWallet = $('modalWallet');
  const modalProfile = $('modalProfile');
  const modalSearching = $('modalSearching');

  const chatMessagesArea = $('chatMessagesArea');
  const chatInputText = $('chatInputText');

  // ==========================================
  // AUTH
  // ==========================================
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const isLogin = tab.dataset.auth === 'login';
      formLogin.classList.toggle('hidden', !isLogin);
      formRegister.classList.toggle('hidden', isLogin);
    });
  });

  document.querySelectorAll('.role-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.role-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });

  function openAuthModal(defaultTab = 'login') {
    modalAuth.classList.remove('hidden');
    const tabToClick = document.querySelector(`.auth-tab[data-auth="${defaultTab}"]`);
    if (tabToClick) tabToClick.click();
  }

  $('btnTopLogin')?.addEventListener('click', () => openAuthModal('login'));
  $('btnTopRegister')?.addEventListener('click', () => openAuthModal('register'));
  $('btnCloseAuthModal')?.addEventListener('click', () => modalAuth.classList.add('hidden'));

  formLogin.addEventListener('submit', e => {
    e.preventDefault();
    const email = $('loginEmail').value;
    const name = email.split('@')[0];
    const role = document.querySelector('input[name="loginRole"]:checked')?.value || 'client';
    loginUser({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email,
      role,
      avatar: role === 'maker'
        ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
    });
  });

  formRegister.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('regName').value;
    const email = $('regEmail').value;
    const role = document.querySelector('input[name="regRole"]:checked').value;
    loginUser({
      name,
      email,
      role,
      avatar: role === 'maker'
        ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
    });
  });

  function loginUser(userData) {
    state.loggedIn = true;
    state.user = userData;
    modalAuth.classList.add('hidden');
    updateUserUI();
    renderFeed();
    renderSidebarMakers();
    updateWalletDisplay();
    showToast(`Bem-vindo, ${state.user.name}! 🎉`, 'success');
  }

  function requireAuth(actionCallback) {
    if (state.loggedIn) {
      actionCallback();
    } else {
      showToast('Crie uma conta rápida para continuar! É grátis.');
      openAuthModal('register');
    }
  }

  function logoutUser() {
    state.loggedIn = false;
    state.user = { name: 'Visitante', email: '', role: 'guest', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80' };
    state.conversations = [];
    state.activeChat = null;
    $('profileDropdown')?.classList.add('hidden');
    updateUserUI();
    renderFeed();
    renderSidebarMakers();
    updateWalletDisplay();
    showToast('Você saiu da conta. Até logo! 👋');
  }

  function updateUserUI() {
    const heroWelcome = $('heroWelcome');

    if (!state.loggedIn) {
      guestMenu.classList.remove('hidden');
      userMenu.classList.add('hidden');
      $('sidebarUserName').textContent = 'Visitante';
      $('sidebarUserRole').textContent = 'Convidado';
      if (heroWelcome) heroWelcome.classList.remove('hidden');
      return;
    }

    guestMenu.classList.add('hidden');
    userMenu.classList.remove('hidden');
    if (heroWelcome) heroWelcome.classList.add('hidden');

    const displayName = state.user.name.split(' ')[0];
    const roleLabel = state.user.role === 'client' ? 'Cliente' : 'Ajudante';

    $('topbarUserName').textContent = displayName;
    $('topbarUserRole').textContent = roleLabel;
    $('sidebarUserName').textContent = state.user.name;
    $('sidebarUserRole').textContent = roleLabel;

    if (state.user.avatar) {
      $('headerUserAvatar').src = state.user.avatar;
      $('sidebarAvatar').src = state.user.avatar;
      $('composeAvatar').src = state.user.avatar;
    }

    if (state.user.role === 'maker') {
      const composeBar = $('composeBar');
      if (composeBar) composeBar.style.display = 'none';
    } else {
      const composeBar = $('composeBar');
      if (composeBar) composeBar.style.display = 'flex';
    }
  }

  // ==========================================
  // IMPROVEMENT 6: TEMPLATES PRONTOS
  // ==========================================
  function renderTemplates() {
    const grid = $('templateGrid');
    if (!grid) return;
    grid.innerHTML = '';

    state.templates.forEach(tpl => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'template-card';
      card.dataset.template = tpl.id;
      card.innerHTML = `
        <div class="template-card-icon" style="background: ${tpl.color}15; color: ${tpl.color};">
          <i class="fa-solid ${tpl.icon}"></i>
        </div>
        <span class="template-card-label">${esc(tpl.label)}</span>
      `;
      card.addEventListener('click', () => selectTemplate(tpl));
      grid.appendChild(card);
    });
  }

  function selectTemplate(tpl) {
    state.selectedTemplate = tpl;

    document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
    const selected = document.querySelector(`.template-card[data-template="${tpl.id}"]`);
    if (selected) selected.classList.add('selected');

    $('reqTitle').value = tpl.title;
    $('reqCategory').value = tpl.id;

    if (tpl.desc) {
      $('reqDescription').value = tpl.desc;
    }

    // Set suggested price
    const slider = $('reqPriceSlider');
    if (slider) {
      slider.value = tpl.price;
      updatePriceDisplay(tpl.price);
    }

    $('priceSuggestion').textContent = `💡 Sugerido: R$ ${tpl.price}`;
  }

  // ==========================================
  // WIZARD NAVIGATION (3 STEPS)
  // ==========================================
  function goToWizardStep(step) {
    state.wizardStep = step;

    // Update pages
    document.querySelectorAll('.wizard-page').forEach(p => p.classList.remove('active'));
    const page = $(`wizardPage${step}`);
    if (page) page.classList.add('active');

    // Update progress dots
    document.querySelectorAll('.wizard-step').forEach(s => {
      const sStep = parseInt(s.dataset.step);
      s.classList.remove('active', 'completed');
      if (sStep === step) s.classList.add('active');
      if (sStep < step) s.classList.add('completed');
    });

    // Update lines
    const lines = document.querySelectorAll('.wizard-step-line');
    lines.forEach((line, i) => {
      line.classList.toggle('active', i < step - 1);
    });

    // Update title
    const titles = {
      1: 'O que você precisa?',
      2: 'Mais detalhes',
      3: 'Tudo pronto! Confira e envie'
    };
    $('wizardTitle').textContent = titles[step] || '';

    // On step 3, render summary
    if (step === 3) renderWizardSummary();
  }

  function renderWizardSummary() {
    const summary = $('wizardSummary');
    if (!summary) return;

    const title = $('reqTitle').value || 'Seu pedido';
    const category = $('reqCategory').value;
    const deadline = $('reqDeadline').value;
    const desc = $('reqDescription').value;

    const tpl = state.templates.find(t => t.id === category);
    const catName = tpl ? tpl.label : 'Geral';

    summary.innerHTML = `
      <div class="wizard-summary-row">
        <i class="fa-solid fa-tag"></i>
        <span>Tipo:</span> <strong>${esc(catName)}</strong>
      </div>
      <div class="wizard-summary-row">
        <i class="fa-solid fa-heading"></i>
        <span>Pedido:</span> <strong>${esc(title)}</strong>
      </div>
      <div class="wizard-summary-row">
        <i class="fa-solid fa-clock"></i>
        <span>Prazo:</span> <strong>${esc(deadline)}</strong>
      </div>
      ${desc ? `<div class="wizard-summary-row">
        <i class="fa-solid fa-align-left"></i>
        <span>Descrição:</span> <strong>${esc(desc.substring(0, 80))}${desc.length > 80 ? '...' : ''}</strong>
      </div>` : ''}
      ${state.draftRequest.hasAudio ? `<div class="wizard-summary-row">
        <i class="fa-solid fa-microphone"></i>
        <span>Áudio:</span> <strong>Gravado ✓</strong>
      </div>` : ''}
      ${state.draftRequest.files.length > 0 ? `<div class="wizard-summary-row">
        <i class="fa-solid fa-paperclip"></i>
        <span>Arquivos:</span> <strong>${state.draftRequest.files.length} anexo(s) ✓</strong>
      </div>` : ''}
    `;
  }

  function updatePriceDisplay(val) {
    $('priceDisplayBig').textContent = `R$ ${val}`;
    $('reqPrice').value = val;
  }

  // ==========================================
  // FEED RENDERING
  // ==========================================
  function renderFeed() {
    feedGrid.innerHTML = '';

    let filtered = state.requests.filter(req => {
      const matchCat = state.activeCategory === 'all' || req.category === state.activeCategory;
      const matchQuery = !state.searchQuery ||
        req.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        req.description.toLowerCase().includes(state.searchQuery.toLowerCase());
      const matchTab = state.activeTab !== 'urgent' || req.isUrgent || req.isExpress;
      return matchCat && matchQuery && matchTab;
    });

    if (filtered.length === 0) {
      const emptyMsg = state.searchQuery
        ? `Nenhum resultado para "${esc(state.searchQuery)}". Tente outra busca.`
        : 'Nenhum pedido encontrado nesta categoria.';
      feedGrid.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; background: white; border-radius: 12px; border: 1px solid var(--border);">
          <i class="fa-solid fa-inbox" style="font-size: 2rem; color: var(--text-light); margin-bottom: 8px;"></i>
          <p style="font-size: 14px; color: var(--text-secondary);">${emptyMsg}</p>
        </div>`;
      return;
    }

    filtered.forEach(req => {
      const card = document.createElement('div');
      card.className = 'order-card';

      const actionLabel = state.user.role === 'maker' ? 'Quero resolver' : 'Me ajuda com isso!';
      const isExpress = req.deadline.includes('minuto') || req.deadline.includes('hora') || req.isUrgent;
      const deadlineBadgeClass = isExpress ? 'urgent express' : '';
      const isOwnPost = state.loggedIn && req.author.name === state.user.name;

      let statusHtml = '';
      if (req.status === 'SEARCHING') {
        statusHtml = `<span class="order-status-badge searching"><i class="fa-solid fa-magnifying-glass"></i> Buscando ajudante...</span>`;
      } else if (req.status === 'ACCEPTED') {
        statusHtml = `<span class="order-status-badge accepted"><i class="fa-solid fa-check"></i> Alguém aceitou!</span>`;
      } else if (req.status === 'IN_PROGRESS') {
        statusHtml = `<span class="order-status-badge in-progress"><i class="fa-solid fa-hammer"></i> Em andamento</span>`;
      } else if (req.status === 'DONE') {
        statusHtml = `<span class="order-status-badge done"><i class="fa-solid fa-circle-check"></i> Concluído ✓</span>`;
      }

      let mediaBadgesHtml = '';
      if (isOwnPost) {
        mediaBadgesHtml += `<span class="own-post-badge"><i class="fa-solid fa-user"></i> Seu pedido</span> `;
      }
      if (req.hasAudio) {
        mediaBadgesHtml += `<span class="badge-deadline" style="background:#F0FDF4;color:#16A34A;"><i class="fa-solid fa-microphone"></i> Áudio</span> `;
      }
      if (req.files && req.files.length > 0) {
        mediaBadgesHtml += `<span class="badge-deadline" style="background:#EFF6FF;color:#2563EB;"><i class="fa-solid fa-paperclip"></i> ${req.files.length} arquivo(s)</span> `;
      }
      if (req.isLiveHelp || req.category === 'planilhas') {
        mediaBadgesHtml += `<div class="badge-live-tag"><i class="fa-solid fa-headset"></i> Resolve ao vivo</div>`;
      }

      let actionButton = isOwnPost
        ? `<button class="btn-view-status btn-accept" data-id="${req.id}"><i class="fa-solid fa-eye"></i> Ver status</button>`
        : `<button class="btn btn-primary btn-sm btn-accept" data-id="${req.id}">${actionLabel}</button>`;

      card.innerHTML = `
        <div class="order-card-header">
          <img src="${req.author.avatar}" alt="${esc(req.author.name)}" class="author-avatar">
          <div class="author-meta">
            <h4>${esc(req.author.name)}</h4>
            <span>${esc(req.author.city)} · Prazo: <strong>${req.deadline}</strong></span>
          </div>
          <span class="badge-deadline ${deadlineBadgeClass}">⚡ ${req.deadline}</span>
        </div>
        <div class="order-body">
          <span class="order-category-tag">${esc(req.categoryName)}</span>
          <h3 class="order-title">${esc(req.title)}</h3>
          <p class="order-description">${esc(req.description)}</p>
          <div style="margin-top: 8px; display: flex; flex-wrap: wrap; gap: 4px;">
            ${mediaBadgesHtml}
            ${statusHtml}
          </div>
        </div>
        <div class="order-card-footer">
          <div class="price-display">
            <span class="price-label">Valor oferecido</span>
            <span class="price-value">R$ ${req.price.toFixed(2).replace('.', ',')}</span>
            <span class="escrow-hint"><i class="fa-solid fa-shield-halved"></i> Só paga se gostar</span>
          </div>
          ${actionButton}
        </div>
      `;

      feedGrid.appendChild(card);
    });

    feedGrid.querySelectorAll('.btn-accept').forEach(btn => {
      btn.addEventListener('click', () => {
        const reqId = btn.dataset.id;
        requireAuth(() => openChatForRequest(reqId));
      });
    });
  }

  // ==========================================
  // SIDEBAR RIGHT: MAKERS
  // ==========================================
  function renderSidebarMakers() {
    const container = $('sidebarMakers');
    const badgeCount = $('onlineMakersCount');
    if (!container) return;

    const onlineMakers = state.makers.filter(m => m.isOnline);
    if (badgeCount) badgeCount.textContent = onlineMakers.length;

    let displayList = state.makerFilter === 'online' ? onlineMakers : state.makers;
    container.innerHTML = '';

    if (displayList.length === 0) {
      container.innerHTML = `<p style="font-size:12px;color:var(--text-light);padding:10px 0;">Nenhum ajudante online no momento.</p>`;
      return;
    }

    displayList.forEach(m => {
      const el = document.createElement('div');
      el.className = 'maker-mini';
      el.innerHTML = `
        <img src="${m.avatar}" alt="${esc(m.name)}">
        <div class="maker-mini-info">
          <h5>
            <span class="maker-status-dot ${m.isOnline ? 'online' : 'offline'}"></span>
            ${esc(m.name)}
          </h5>
          <span class="rating">★ ${m.rating}</span> · <span>${m.jobs} trabalhos</span>
          <p style="font-size:11px;color:var(--text-secondary);margin-top:2px;">${esc(m.tagline)}</p>
        </div>
      `;
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        requireAuth(() => openChatSimulated(m.name, m.avatar));
      });
      container.appendChild(el);
    });
  }

  document.querySelectorAll('.maker-filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.maker-filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.makerFilter = tab.dataset.makerFilter;
      renderSidebarMakers();
    });
  });

  // Makers tab full view
  function renderMakersGrid() {
    makersGrid.innerHTML = '';

    const header = document.createElement('div');
    header.style.cssText = 'background:white;padding:12px 16px;border-radius:12px;border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;';
    header.innerHTML = `
      <div>
        <h3 style="font-size:14px;font-weight:600;"><i class="fa-solid fa-user-check" style="color:var(--green)"></i> Ajudantes Disponíveis</h3>
        <span style="font-size:12px;color:var(--text-secondary);">Prontos para resolver por chat, voz ou tela compartilhada</span>
      </div>
      <span class="online-pill"><i class="fa-solid fa-circle pulse-dot"></i> <strong>${state.makers.filter(m => m.isOnline).length}</strong> Online</span>
    `;
    makersGrid.appendChild(header);

    state.makers.forEach(m => {
      const card = document.createElement('div');
      card.className = 'order-card';
      card.innerHTML = `
        <div class="order-card-header">
          <img src="${m.avatar}" alt="${esc(m.name)}" class="author-avatar">
          <div class="author-meta">
            <h4>${esc(m.name)} <span class="maker-status-dot ${m.isOnline ? 'online' : 'offline'}"></span></h4>
            <span>★ ${m.rating} · ${m.jobs} trabalhos · <strong style="color:${m.isOnline ? 'var(--green)' : 'var(--text-light)'}">${m.statusText}</strong></span>
          </div>
        </div>
        <div class="order-body">
          <p class="order-description">${esc(m.tagline)}</p>
        </div>
        <div class="order-card-footer">
          <span style="font-size: 12px; color: var(--text-secondary);"><i class="fa-solid fa-headset"></i> Atende ao vivo</span>
          <button class="btn btn-ghost btn-sm btn-contact-maker" data-name="${esc(m.name)}">Conversar</button>
        </div>
      `;
      card.querySelector('.btn-contact-maker').addEventListener('click', () => {
        requireAuth(() => openChatSimulated(m.name, m.avatar));
      });
      makersGrid.appendChild(card);
    });
  }

  // ==========================================
  // IMPROVEMENT 7: TESTIMONIALS
  // ==========================================
  function renderTestimonials() {
    const container = $('testimonialCarousel');
    if (!container) return;
    container.innerHTML = '';

    state.testimonials.forEach(t => {
      const el = document.createElement('div');
      el.className = 'testimonial-item';
      el.innerHTML = `
        <div class="testimonial-stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
        <p class="testimonial-text">"${esc(t.text)}"</p>
        <span class="testimonial-author">— ${esc(t.author)}</span>
      `;
      container.appendChild(el);
    });
  }

  // ==========================================
  // CREATE REQUEST: AI HELPER, AUDIO & FILES
  // ==========================================
  const btnAiSuggest = $('btnAiSuggest');
  const aiSuggestionBox = $('aiSuggestionBox');
  const aiSuggestedText = $('aiSuggestedText');
  const btnAcceptAi = $('btnAcceptAi');
  const btnRejectAi = $('btnRejectAi');

  btnAiSuggest?.addEventListener('click', () => {
    const title = $('reqTitle').value.trim();
    const cat = $('reqCategory').value;
    const currentDesc = $('reqDescription').value.trim();

    let proposal = '';

    if (cat === 'planilhas') {
      proposal = `Preciso de ajuda urgente para organizar uma planilha Excel.\n\n• Organizar colunas e cabeçalhos\n• Corrigir fórmulas com erro\n• Aplicar formatação nos valores\n• Disponível para chamada de voz/tela`;
    } else if (cat === 'convites') {
      proposal = `Quero um convite digital bonito para enviar pelo WhatsApp.\n\n• Design harmonioso e moderno\n• Botão interativo pro mapa do local\n• Arquivo final em alta resolução (PNG/PDF)`;
    } else if (cat === 'curriculos') {
      proposal = `Preciso de uma reestruturação profissional do meu currículo.\n\n• Layout moderno e bonito\n• Destaque para experiências e habilidades\n• Entrega em PDF pronto pra enviar`;
    } else {
      proposal = `Preciso de ajuda profissional com: ${title || 'minha tarefa'}.\n\nDetalhes: ${currentDesc || 'Procuro alguém experiente e comunicativo para resolver rápido.'}`;
    }

    aiSuggestedText.textContent = proposal;
    aiSuggestionBox.classList.remove('hidden');
  });

  btnAcceptAi?.addEventListener('click', () => {
    $('reqDescription').value = aiSuggestedText.textContent;
    aiSuggestionBox.classList.add('hidden');
    showToast('Sugestão aplicada! ✨', 'success');
  });

  btnRejectAi?.addEventListener('click', () => {
    aiSuggestionBox.classList.add('hidden');
  });

  // Audio Recorder
  const btnRecordAudio = $('btnRecordAudio');
  const recBtnText = $('recBtnText');
  const recTimer = $('recTimer');
  const audioPreviewArea = $('audioPreviewArea');
  const reqAudioPlayer = $('reqAudioPlayer');
  const btnDeleteAudio = $('btnDeleteAudio');

  btnRecordAudio?.addEventListener('click', () => {
    if (!state.recordingState.isRecording) {
      state.recordingState.isRecording = true;
      state.recordingState.timerSeconds = 0;
      btnRecordAudio.classList.add('recording');
      recBtnText.textContent = 'Parar gravação';
      recTimer.classList.remove('hidden');

      state.recordingState.timerInterval = setInterval(() => {
        state.recordingState.timerSeconds++;
        const mins = String(Math.floor(state.recordingState.timerSeconds / 60)).padStart(2, '0');
        const secs = String(state.recordingState.timerSeconds % 60).padStart(2, '0');
        recTimer.textContent = `🔴 ${mins}:${secs}`;
      }, 1000);
    } else {
      clearInterval(state.recordingState.timerInterval);
      state.recordingState.isRecording = false;
      btnRecordAudio.classList.remove('recording');
      recBtnText.textContent = 'Regravar';
      recTimer.classList.add('hidden');

      state.draftRequest.hasAudio = true;
      audioPreviewArea.classList.remove('hidden');
      reqAudioPlayer.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
      showToast('Áudio gravado! 🎤', 'success');
    }
  });

  btnDeleteAudio?.addEventListener('click', () => {
    state.draftRequest.hasAudio = false;
    audioPreviewArea.classList.add('hidden');
    reqAudioPlayer.src = '';
    recBtnText.textContent = 'Gravar áudio';
    showToast('Áudio removido.');
  });

  // File Attachments
  const reqFileDropzone = $('reqFileDropzone');
  const reqFileInput = $('reqFileInput');
  const attachedFilesList = $('attachedFilesList');

  reqFileDropzone?.addEventListener('click', () => reqFileInput.click());

  reqFileInput?.addEventListener('change', e => {
    const files = Array.from(e.target.files);
    files.forEach(f => {
      const ext = f.name.split('.').pop().toLowerCase();
      let icon = 'fa-file';
      if (['xls', 'xlsx', 'csv'].includes(ext)) icon = 'fa-file-excel';
      if (['doc', 'docx'].includes(ext)) icon = 'fa-file-word';
      if (['pdf'].includes(ext)) icon = 'fa-file-pdf';
      if (['png', 'jpg', 'jpeg'].includes(ext)) icon = 'fa-file-image';

      state.draftRequest.files.push({
        name: f.name,
        size: `${(f.size / 1024).toFixed(0)} KB`,
        type: icon
      });
    });
    renderAttachedFiles();
  });

  function renderAttachedFiles() {
    attachedFilesList.innerHTML = '';
    state.draftRequest.files.forEach((f, idx) => {
      const chip = document.createElement('div');
      chip.className = 'file-chip';
      chip.innerHTML = `
        <i class="fa-solid ${f.type}"></i>
        <span>${esc(f.name)} (${f.size})</span>
        <i class="fa-solid fa-xmark remove-file" data-idx="${idx}"></i>
      `;
      chip.querySelector('.remove-file').addEventListener('click', e => {
        e.stopPropagation();
        state.draftRequest.files.splice(idx, 1);
        renderAttachedFiles();
      });
      attachedFilesList.appendChild(chip);
    });
  }

  // ==========================================
  // CHAT & LIVE SESSION
  // ==========================================
  const btnStartVoiceCall = $('btnStartVoiceCall');
  const btnStartScreenShare = $('btnStartScreenShare');
  const liveSessionOverlay = $('liveSessionOverlay');
  const liveSessionTitle = $('liveSessionTitle');
  const liveSessionTimer = $('liveSessionTimer');
  const btnToggleMic = $('btnToggleMic');
  const btnToggleScreen = $('btnToggleScreen');
  const btnLiveAnnotate = $('btnLiveAnnotate');
  const btnEndLiveSession = $('btnEndLiveSession');
  const micStatusText = $('micStatusText');
  const screenStatusText = $('screenStatusText');

  btnStartVoiceCall?.addEventListener('click', () => startLiveSession('voice'));
  btnStartScreenShare?.addEventListener('click', () => startLiveSession('screen'));

  function startLiveSession(type) {
    state.liveSession.active = true;
    state.liveSession.type = type;
    state.liveSession.timerSeconds = 0;
    state.liveSession.isMuted = false;
    state.liveSession.isScreenSharing = true;

    liveSessionTitle.textContent = type === 'voice'
      ? 'Chamada de Voz ao Vivo'
      : 'Tela Compartilhada + Voz';

    liveSessionOverlay.classList.remove('hidden');

    if (state.liveSession.intervalId) clearInterval(state.liveSession.intervalId);

    state.liveSession.intervalId = setInterval(() => {
      state.liveSession.timerSeconds++;
      const m = String(Math.floor(state.liveSession.timerSeconds / 60)).padStart(2, '0');
      const s = String(state.liveSession.timerSeconds % 60).padStart(2, '0');
      liveSessionTimer.textContent = `${m}:${s}`;
    }, 1000);

    if (state.activeChat) {
      state.activeChat.messages.push({
        sender: 'system',
        text: `🔴 ${type === 'voice' ? 'Chamada de voz' : 'Sessão de tela compartilhada'} iniciada.`
      });
      renderChat();
    }

    showToast(`Conectado! ${type === 'voice' ? 'Voz' : 'Tela + Voz'} ao vivo.`, 'success');
  }

  btnEndLiveSession?.addEventListener('click', () => {
    if (!state.liveSession.active) return;
    clearInterval(state.liveSession.intervalId);
    state.liveSession.active = false;
    liveSessionOverlay.classList.add('hidden');

    const m = String(Math.floor(state.liveSession.timerSeconds / 60)).padStart(2, '0');
    const s = String(state.liveSession.timerSeconds % 60).padStart(2, '0');

    if (state.activeChat) {
      state.activeChat.messages.push({
        sender: 'system',
        text: `Sessão encerrada (Duração: ${m}:${s}).`
      });
      renderChat();
    }
    showToast(`Chamada encerrada. Duração: ${m}:${s}`);
  });

  btnToggleMic?.addEventListener('click', () => {
    state.liveSession.isMuted = !state.liveSession.isMuted;
    btnToggleMic.classList.toggle('active', !state.liveSession.isMuted);
    micStatusText.textContent = state.liveSession.isMuted ? 'Muted' : 'Mic ON';
    showToast(state.liveSession.isMuted ? 'Microfone silenciado' : 'Microfone ativado');
  });

  btnToggleScreen?.addEventListener('click', () => {
    state.liveSession.isScreenSharing = !state.liveSession.isScreenSharing;
    btnToggleScreen.classList.toggle('active', state.liveSession.isScreenSharing);
    screenStatusText.textContent = state.liveSession.isScreenSharing ? 'Tela ON' : 'Tela OFF';
    showToast(state.liveSession.isScreenSharing ? 'Tela compartilhada ativa' : 'Tela pausada');
  });

  btnLiveAnnotate?.addEventListener('click', () => {
    btnLiveAnnotate.classList.toggle('active');
    showToast('Ferramenta de anotação alternada!');
  });

  function openChatForRequest(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (!req) return;

    // Determine partner based on role
    const isOwner = state.loggedIn && req.author.name === state.user.name;
    const partnerName = isOwner
      ? (state.makers.find(m => m.isOnline) || state.makers[0]).name
      : req.author.name;
    const partnerAvatar = isOwner
      ? (state.makers.find(m => m.isOnline) || state.makers[0]).avatar
      : req.author.avatar;

    state.activeChat = {
      requestId: req.id,
      title: req.title,
      price: req.price,
      partnerName,
      partnerAvatar,
      messages: [
        { sender: 'system', text: `\ud83d\udcb0 R$ ${req.price.toFixed(2).replace('.', ',')} seguro com a plataforma. Voc\u00ea s\u00f3 paga se aprovar.`, time: 'Agora' },
        { sender: 'them', text: `Oi! Vi seu pedido "${req.title}". Posso te ajudar agora mesmo \u2014 por voz, tela compartilhada ou mensagem. Como prefere?`, time: 'Agora' }
      ]
    };

    // Save to conversations if not already there
    if (!state.conversations.find(c => c.requestId === req.id)) {
      state.conversations.push({
        requestId: req.id,
        title: req.title,
        partnerName,
        partnerAvatar,
        lastMessage: 'Conversa iniciada',
        time: getTime()
      });
    }

    renderChat();
    modalChat.classList.remove('hidden');
  }

  function openChatSimulated(name, avatar) {
    state.activeChat = {
      requestId: 'sim',
      title: 'Conversa com ajudante',
      price: 50.00,
      partnerName: name,
      partnerAvatar: avatar || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
      messages: [
        { sender: 'them', text: `Oi! Sou ${name}. Posso te ajudar agora por voz ou tela compartilhada. O que você precisa?`, time: 'Agora' }
      ]
    };
    renderChat();
    modalChat.classList.remove('hidden');
  }

  function renderChat() {
    if (!state.activeChat) return;
    $('chatPartnerName').textContent = state.activeChat.partnerName;
    $('chatPartnerAvatar').src = state.activeChat.partnerAvatar;
    $('chatOrderTitle').textContent = state.activeChat.title;
    $('chatOrderPrice').textContent = `R$ ${state.activeChat.price.toFixed(2).replace('.', ',')}`;

    // Bug #5: Conditional buttons based on role
    const btnApprove = $('btnApproveDelivery');
    const btnDeliver = $('btnDeliverWork');
    if (state.user.role === 'maker') {
      btnApprove?.classList.add('hidden');
      btnDeliver?.classList.remove('hidden');
    } else {
      btnApprove?.classList.remove('hidden');
      btnDeliver?.classList.add('hidden');
    }

    chatMessagesArea.innerHTML = '';
    state.activeChat.messages.forEach(msg => {
      const el = document.createElement('div');
      if (msg.sender === 'system') {
        el.style.cssText = 'align-self:center;background:#E2E8F0;color:#475569;font-size:11px;padding:4px 12px;border-radius:99px;font-weight:600;text-align:center;';
        el.textContent = msg.text;
      } else {
        el.className = `chat-bubble ${msg.sender === 'me' ? 'sent' : 'received'}`;
        el.innerHTML = `<div>${esc(msg.text)}</div><span class="timestamp">${msg.time}</span>`;
      }
      chatMessagesArea.appendChild(el);
    });
    chatMessagesArea.scrollTop = chatMessagesArea.scrollHeight;
  }

  function sendMessage() {
    const text = chatInputText.value.trim();
    if (!text || !state.activeChat) return;
    state.activeChat.messages.push({ sender: 'me', text, time: getTime() });
    chatInputText.value = '';
    renderChat();

    setTimeout(() => {
      if (state.activeChat) {
        state.activeChat.messages.push({
          sender: 'them',
          text: 'Perfeito! Recebi sua mensagem. Se quiser me mostrar na tela ou falar por voz, é só clicar no botão no topo!',
          time: getTime()
        });
        renderChat();
      }
    }, 1200);
  }

  // Approve delivery (CLIENT action — Bug #6 fix)
  $('btnApproveDelivery')?.addEventListener('click', () => {
    if (!state.activeChat) return;
    const gross = state.activeChat.price;
    const fee = gross * 0.12;
    const net = gross - fee;

    // Client: subtract from escrow, money leaves
    state.wallet.escrow = Math.max(0, state.wallet.escrow - gross);
    state.wallet.transactions.unshift({
      id: `tx_${Date.now()}`, title: state.activeChat.title,
      type: 'out', gross, fee, netAmount: -gross, date: 'Hoje'
    });
    updateWalletDisplay();

    // Bug #14: Update request status to DONE
    const req = state.requests.find(r => r.id === state.activeChat.requestId);
    if (req) {
      req.status = 'DONE';
      renderFeed();
    }

    state.activeChat.messages.push({
      sender: 'system',
      text: `\u2705 Aprovado! R$ ${net.toFixed(2).replace('.', ',')} enviados para ${state.activeChat.partnerName}. Obrigado!`
    });
    renderChat();
    showToast(`Entrega aprovada! R$ ${net.toFixed(2).replace('.', ',')} enviados para ${state.activeChat.partnerName}. \ud83c\udf89`, 'success');

    // Add notification
    state.notifications.unshift({
      id: `n_${Date.now()}`, type: 'success', icon: 'fa-check',
      title: 'Pagamento enviado!',
      text: `R$ ${net.toFixed(2).replace('.', ',')} enviados para ${state.activeChat.partnerName}.`,
      time: 'Agora'
    });
  });

  // Deliver work (MAKER action — Bug #5)
  $('btnDeliverWork')?.addEventListener('click', () => {
    if (!state.activeChat) return;

    // Update request status
    const req = state.requests.find(r => r.id === state.activeChat.requestId);
    if (req) req.status = 'IN_PROGRESS';

    state.activeChat.messages.push({
      sender: 'system',
      text: '\ud83d\udce6 Trabalho entregue! Aguardando aprova\u00e7\u00e3o do cliente.'
    });
    renderChat();
    renderFeed();
    showToast('Trabalho marcado como entregue! Aguardando aprova\u00e7\u00e3o. \ud83d\udce6', 'success');
  });

  // ==========================================
  // WALLET & PROFILE
  // ==========================================
  function updateWalletDisplay() {
    const fmt = v => `R$ ${v.toFixed(2).replace('.', ',')}`;
    $('walletAvailableDisplay').textContent = fmt(state.wallet.available);
    $('walletEscrowDisplay').textContent = fmt(state.wallet.escrow);
    $('walletBalanceDisplay').textContent = fmt(state.wallet.available);
    $('sidebarBalance').textContent = fmt(state.wallet.available);

    const list = $('transactionsList');
    if (!list) return;
    list.innerHTML = '';
    state.wallet.transactions.forEach(tx => {
      const el = document.createElement('div');
      el.className = 'tx-item';
      const positive = tx.netAmount > 0;
      el.innerHTML = `
        <div class="tx-info">
          <h5>${esc(tx.title)}</h5>
          <span>${tx.date}</span>
        </div>
        <div class="tx-amount ${positive ? 'positive' : 'fee'}">
          ${positive ? '+' : ''}R$ ${Math.abs(tx.netAmount).toFixed(2).replace('.', ',')}
        </div>
      `;
      list.appendChild(el);
    });
  }

  function renderProfile() {
    const roleLabel = state.user.role === 'client' ? 'Cliente' : (state.user.role === 'maker' ? 'Ajudante' : 'Convidado');
    $('profileModalBody').innerHTML = `
      <div style="text-align:center;margin-bottom:20px;">
        <img src="${state.user.avatar}" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--primary);margin-bottom:8px;">
        <h3 style="font-size:16px;font-weight:600;">${esc(state.user.name)}</h3>
        <p style="font-size:13px;color:var(--text-secondary);">${roleLabel}</p>
        ${!state.loggedIn ? `<button class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="document.getElementById('modalProfile').classList.add('hidden');document.getElementById('btnTopRegister').click();">Criar minha conta</button>` : ''}
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;margin-bottom:20px;">
        <div style="background:var(--bg);padding:10px;border-radius:8px;">
          <strong style="display:block;font-size:16px;color:var(--primary);">${state.requests.length}</strong>
          <span style="font-size:11px;color:var(--text-light);">Pedidos</span>
        </div>
        <div style="background:var(--bg);padding:10px;border-radius:8px;">
          <strong style="display:block;font-size:16px;color:var(--green);">5.0</strong>
          <span style="font-size:11px;color:var(--text-light);">Avaliação</span>
        </div>
        <div style="background:var(--bg);padding:10px;border-radius:8px;">
          <strong style="display:block;font-size:16px;color:var(--primary);">15m</strong>
          <span style="font-size:11px;color:var(--text-light);">Resp. média</span>
        </div>
      </div>
    `;
    modalProfile.classList.remove('hidden');
  }

  // ==========================================
  // IMPROVEMENT 5: SEARCHING ANIMATION + NOTIFICATION
  // ==========================================
  function showSearchingAndNotify(newReq) {
    modalSearching.classList.remove('hidden');

    // After 3 seconds, update title
    setTimeout(() => {
      $('searchingTitle').textContent = 'Quase lá...';
      $('searchingSubtitle').textContent = 'Encontramos ajudantes disponíveis!';
    }, 3000);

    // After 5 seconds, "find" a maker
    setTimeout(() => {
      modalSearching.classList.add('hidden');

      // Update request status
      newReq.status = 'ACCEPTED';
      renderFeed();

      // Pick random online maker
      const onlineMakers = state.makers.filter(m => m.isOnline);
      const maker = onlineMakers[Math.floor(Math.random() * onlineMakers.length)] || state.makers[0];

      showToast(`🎉 ${maker.name} aceitou seu pedido! Clique para conversar.`, 'success');

      // Auto-open chat after a beat
      setTimeout(() => {
        openChatForRequest(newReq.id);
      }, 1500);
    }, 5000);
  }

  // ==========================================
  // EVENT LISTENERS SETUP
  // ==========================================
  function setupEvents() {
    // Search
    searchInput?.addEventListener('input', e => {
      state.searchQuery = e.target.value.trim();
      renderFeed();
    });

    // Sidebar categories
    document.querySelectorAll('.cat-link').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('.cat-link').forEach(c => c.classList.remove('active'));
        el.classList.add('active');
        state.activeCategory = el.dataset.category;
        renderFeed();
      });
    });

    // Feed tabs
    document.querySelectorAll('.tab-btn').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.activeTab = tab.dataset.tab;

        if (tab.dataset.tab === 'makers') {
          feedGrid.classList.add('hidden');
          makersGrid.classList.remove('hidden');
          renderMakersGrid();
        } else {
          makersGrid.classList.add('hidden');
          feedGrid.classList.remove('hidden');
          renderFeed();
        }
      });
    });

    // Hero CTA & example cards
    $('btnHeroCta')?.addEventListener('click', () => {
      requireAuth(() => {
        modalCreate.classList.remove('hidden');
        goToWizardStep(1);
      });
    });

    document.querySelectorAll('.hero-example-card').forEach(card => {
      card.addEventListener('click', () => {
        requireAuth(() => {
          const tplId = card.dataset.template;
          modalCreate.classList.remove('hidden');
          goToWizardStep(1);
          const tpl = state.templates.find(t => t.id === tplId);
          if (tpl) selectTemplate(tpl);
        });
      });
    });

    // Create request modal openers
    [$('btnOpenCreate'), $('fabCreate'), $('navCenterCreate'), $('btnComposeAttach'), $('btnComposeUrgent')].forEach(el => {
      if (el) {
        el.addEventListener('click', () => {
          requireAuth(() => {
            modalCreate.classList.remove('hidden');
            goToWizardStep(1);
          });
        });
      }
    });

    $('btnCloseCreateModal')?.addEventListener('click', () => modalCreate.classList.add('hidden'));
    $('btnCancelCreate')?.addEventListener('click', () => modalCreate.classList.add('hidden'));

    // Wizard navigation
    $('wizardNext1')?.addEventListener('click', () => {
      const title = $('reqTitle').value.trim();
      if (!title && !state.selectedTemplate) {
        showToast('Escolha um tipo de ajuda ou descreva o que precisa.');
        return;
      }
      if (!$('reqCategory').value && state.selectedTemplate) {
        $('reqCategory').value = state.selectedTemplate.id;
      } else if (!$('reqCategory').value) {
        $('reqCategory').value = 'outros';
      }
      goToWizardStep(2);
    });

    $('wizardBack2')?.addEventListener('click', () => goToWizardStep(1));
    $('wizardNext2')?.addEventListener('click', () => goToWizardStep(3));
    $('wizardBack3')?.addEventListener('click', () => goToWizardStep(2));

    // Deadline buttons
    document.querySelectorAll('.deadline-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.deadline-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        $('reqDeadline').value = btn.dataset.deadline;
      });
    });

    // Price slider
    $('reqPriceSlider')?.addEventListener('input', e => {
      updatePriceDisplay(e.target.value);
    });

    // Submit new request
    $('formCreateRequest')?.addEventListener('submit', e => {
      e.preventDefault();
      const title = $('reqTitle').value.trim();
      const category = $('reqCategory').value;
      const deadline = $('reqDeadline').value;
      const description = $('reqDescription').value.trim();
      const price = parseFloat($('reqPrice').value);

      if (!title) {
        showToast('Dê um título para o seu pedido.');
        return;
      }

      const tpl = state.templates.find(t => t.id === category);
      const categoryName = tpl ? tpl.label : 'Geral';

      const newReq = {
        id: `req_${Date.now()}`,
        title,
        category,
        categoryName,
        description,
        price,
        deadline,
        isUrgent: deadline.includes('minuto') || deadline.includes('hora') || deadline === 'Hoje',
        isExpress: deadline.includes('minuto') || deadline.includes('hora'),
        isLiveHelp: category === 'planilhas',
        hasAudio: state.draftRequest.hasAudio,
        files: [...state.draftRequest.files],
        author: {
          name: state.user.name || 'Você',
          city: 'Sua Cidade',
          avatar: state.user.avatar
        },
        status: 'SEARCHING'
      };

      state.requests.unshift(newReq);
      state.wallet.escrow += price;
      updateWalletDisplay();

      // Reset form and draft state
      modalCreate.classList.add('hidden');
      $('formCreateRequest').reset();
      updatePriceDisplay(40); // Bug #8 fix: reset price display
      state.draftRequest = { hasAudio: false, audioUrl: null, files: [] };
      state.selectedTemplate = null;
      audioPreviewArea?.classList.add('hidden');
      attachedFilesList.innerHTML = '';
      document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));

      renderFeed();

      // IMPROVEMENT 5: Show searching animation + simulated notification
      showSearchingAndNotify(newReq);
    });

    // Chat events
    $('btnCloseChat')?.addEventListener('click', () => modalChat.classList.add('hidden'));
    $('btnSendChatMessage')?.addEventListener('click', sendMessage);
    chatInputText?.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

    // Wallet
    $('navWallet')?.addEventListener('click', () => requireAuth(() => modalWallet.classList.remove('hidden')));
    $('btnCloseWallet')?.addEventListener('click', () => modalWallet.classList.add('hidden'));
    $('btnWithdrawPix')?.addEventListener('click', () => {
      if (state.wallet.available <= 0) { showToast('Sem saldo disponível.'); return; }
      showToast(`Saque de R$ ${state.wallet.available.toFixed(2).replace('.', ',')} via PIX solicitado! 💸`, 'success');
      state.wallet.available = 0;
      updateWalletDisplay();
    });

    // Profile dropdown (Bug #15 + #10)
    const profileDropdown = $('profileDropdown');
    $('btnProfile')?.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown?.classList.toggle('hidden');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
      profileDropdown?.classList.add('hidden');
    });
    profileDropdown?.addEventListener('click', e => e.stopPropagation());

    $('dropdownProfile')?.addEventListener('click', () => {
      profileDropdown?.classList.add('hidden');
      renderProfile();
    });
    $('dropdownMyOrders')?.addEventListener('click', () => {
      profileDropdown?.classList.add('hidden');
      renderMyOrders();
    });
    $('dropdownSettings')?.addEventListener('click', () => {
      profileDropdown?.classList.add('hidden');
      $('modalSettings')?.classList.remove('hidden');
    });
    $('dropdownLogout')?.addEventListener('click', () => {
      profileDropdown?.classList.add('hidden');
      logoutUser();
    });
    $('btnCloseProfile')?.addEventListener('click', () => modalProfile.classList.add('hidden'));

    // Notifications (Bug #4)
    $('btnCloseNotifications')?.addEventListener('click', () => $('modalNotifications')?.classList.add('hidden'));
    
    // Settings (Bug #7)
    $('btnCloseSettings')?.addEventListener('click', () => $('modalSettings')?.classList.add('hidden'));

    // Chat list (Bug #3)
    $('btnCloseChatList')?.addEventListener('click', () => $('modalChatList')?.classList.add('hidden'));

    // Sidebar navigation
    document.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const nav = link.dataset.nav;
        if (nav === 'wallet') requireAuth(() => modalWallet.classList.remove('hidden'));
        if (nav === 'my-orders') requireAuth(() => renderMyOrders());
        if (nav === 'settings') requireAuth(() => $('modalSettings')?.classList.remove('hidden'));
      });
    });

    // Mobile nav
    document.querySelectorAll('.mob-nav-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.mob-nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const nav = item.dataset.nav;
        if (nav === 'wallet') requireAuth(() => modalWallet.classList.remove('hidden'));
        if (nav === 'profile') renderProfile();
        if (nav === 'chat-list') requireAuth(() => openChatList());
      });
    });

    // Topbar nav
    document.querySelectorAll('.topbar-nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const nav = item.dataset.nav;
        if (nav === 'wallet') requireAuth(() => modalWallet.classList.remove('hidden'));
        if (nav === 'chat-list') requireAuth(() => openChatList());
        if (nav === 'notif') requireAuth(() => openNotifications());
      });
    });

    // Close modals on overlay click
    const allModals = [modalAuth, modalCreate, modalChat, modalWallet, modalProfile, modalSearching,
      $('modalNotifications'), $('modalSettings'), $('modalChatList')];
    allModals.forEach(modal => {
      if (modal) {
        modal.addEventListener('click', e => {
          if (e.target === modal) modal.classList.add('hidden');
        });
      }
    });
  }

  // ==========================================
  // MY ORDERS (Bug #2)
  // ==========================================
  function renderMyOrders() {
    const myOrders = state.requests.filter(r => r.author.name === state.user.name);
    
    if (myOrders.length === 0) {
      showToast('Você ainda não fez nenhum pedido.');
      return;
    }

    // Show in profile modal as a list
    const body = $('profileModalBody');
    body.innerHTML = `
      <h3 style="font-size:16px;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
        <i class="fa-solid fa-clipboard-list" style="color:var(--primary)"></i> Meus Pedidos (${myOrders.length})
      </h3>
      ${myOrders.map(req => {
        let statusColor = 'var(--text-light)';
        let statusLabel = 'Aberto';
        if (req.status === 'SEARCHING') { statusColor = '#D97706'; statusLabel = 'Buscando...'; }
        if (req.status === 'ACCEPTED') { statusColor = 'var(--green)'; statusLabel = 'Aceito'; }
        if (req.status === 'IN_PROGRESS') { statusColor = '#2563EB'; statusLabel = 'Em andamento'; }
        if (req.status === 'DONE') { statusColor = 'var(--green)'; statusLabel = 'Concluído ✓'; }
        return `
          <div style="padding:12px;border:1px solid var(--border);border-radius:8px;margin-bottom:8px;cursor:pointer;" class="my-order-item" data-id="${req.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong style="font-size:13px;color:var(--text);">${esc(req.title)}</strong>
              <span style="font-size:11px;font-weight:600;color:${statusColor};">${statusLabel}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);">
              <span>${esc(req.categoryName)} · ${req.deadline}</span>
              <span style="font-weight:600;color:var(--primary);">R$ ${req.price.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>
        `;
      }).join('')}
    `;
    modalProfile.classList.remove('hidden');

    // Add click handlers to open chat for each order
    body.querySelectorAll('.my-order-item').forEach(item => {
      item.addEventListener('click', () => {
        modalProfile.classList.add('hidden');
        openChatForRequest(item.dataset.id);
      });
    });
  }

  // ==========================================
  // CHAT LIST (Bug #3)
  // ==========================================
  function openChatList() {
    const chatListBody = $('chatListBody');
    const modalChatList = $('modalChatList');
    if (!chatListBody || !modalChatList) return;

    if (state.conversations.length === 0) {
      chatListBody.innerHTML = `
        <div class="chat-list-empty">
          <i class="fa-solid fa-comments"></i>
          <p>Nenhuma conversa ainda.<br>Inicie um pedido para começar a conversar!</p>
        </div>
      `;
    } else {
      chatListBody.innerHTML = state.conversations.map(conv => `
        <div class="chat-list-item" data-req-id="${conv.requestId}">
          <img src="${conv.partnerAvatar}" alt="${esc(conv.partnerName)}">
          <div class="chat-list-info">
            <h5>${esc(conv.partnerName)}</h5>
            <p>${esc(conv.title)}</p>
          </div>
          <span class="chat-list-time">${conv.time}</span>
        </div>
      `).join('');

      chatListBody.querySelectorAll('.chat-list-item').forEach(item => {
        item.addEventListener('click', () => {
          modalChatList.classList.add('hidden');
          openChatForRequest(item.dataset.reqId);
        });
      });
    }

    modalChatList.classList.remove('hidden');
  }

  // ==========================================
  // NOTIFICATIONS (Bug #4)
  // ==========================================
  function openNotifications() {
    const list = $('notificationsList');
    const modal = $('modalNotifications');
    if (!list || !modal) return;

    if (state.notifications.length === 0) {
      list.innerHTML = `
        <div class="notif-empty">
          <i class="fa-regular fa-bell"></i>
          <p>Nenhuma notificação por enquanto.</p>
        </div>
      `;
    } else {
      list.innerHTML = state.notifications.map(n => `
        <div class="notif-item">
          <div class="notif-icon ${n.type}"><i class="fa-solid ${n.icon}"></i></div>
          <div class="notif-text">
            <strong>${esc(n.title)}</strong>
            <span>${esc(n.text)}</span>
          </div>
          <span class="notif-time">${n.time}</span>
        </div>
      `).join('');
    }

    modal.classList.remove('hidden');
  }

  // ==========================================
  // UTILITIES
  // ==========================================
  function showToast(msg, type = 'default') {
    const container = $('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
    const icon = type === 'success'
      ? '<i class="fa-solid fa-check-circle"></i>'
      : '<i class="fa-solid fa-info-circle"></i>';
    toast.innerHTML = `${icon} ${esc(msg)}`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 200); }, 3500);
  }

  function getTime() {
    const n = new Date();
    return `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
  }

  function esc(s) {
    if (!s) return '';
    return String(s).replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c] || c));
  }

  // ==========================================
  // INIT
  // ==========================================
  setupEvents();
  updateUserUI();
  renderTemplates();
  renderFeed();
  renderSidebarMakers();
  renderTestimonials();
  updateWalletDisplay();
  goToWizardStep(1);
});
