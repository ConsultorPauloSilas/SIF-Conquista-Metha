// ========================================
// SISTEMA FINANCEIRO - GRUPO CONQUISTA & METHA
// APLICAÇÃO PRINCIPAL
// ========================================

'use strict';

// Classe Principal do Sistema
class SistemaFinanceiro {
    constructor() {
        this.version = '1.0.0';
        this.empresa = 'Grupo Conquista & Metha';
        this.empresaAtiva = null;
        this.usuarioAtivo = {
            nome: 'Sr. Paulo Silas',
            cargo: 'Diretor',
            foto: 'paulosilas.jpg',
            permissoes: ['admin']
        };
        
        // Estado global
        this.state = {
            secaoAtual: 'dashboard',
            modalAberto: null,
            filtrosAtivos: {},
            dadosCarregados: false
        };
        
        // Dados do sistema
        this.dados = {
            empresas: [],
            produtos: [],
            cestas: [],
            tiposCestas: [],
            contasPagar: [],
            contasReceber: [],
            despesas: [],
            receitas: [],
            clientes: [],
            fornecedores: [],
            categorias: [],
            formasPagamento: [],
            centrosCusto: []
        };
        
        // Configurações
        this.config = {
            impostos: 8,
            operacional: 12,
            comissao: 5,
            margem: 20,
            variaveis: 3,
            moeda: 'BRL',
            timezone: 'America/Sao_Paulo',
            formatoData: 'DD/MM/YYYY'
        };
        
        // Calculadora de cestas
        this.calculadora = {
            produtosSelecionados: new Map(),
            percentuais: { ...this.config },
            resultado: {
                custoBase: 0,
                custoTotal: 0,
                precoVenda: 0,
                lucro: 0,
                markup: 0,
                roi: 0
            }
        };
        
        this.init();
    }
    
    // Inicialização
    async init() {
        try {
            console.log('Inicializando Sistema Financeiro...');
            
            // Mostrar loading
            this.showLoading(true);
            
            // Carregar configurações
            this.loadConfig();
            
            // Carregar dados salvos
            await this.loadData();
            
            // Inicializar dados de exemplo se necessário
            if (!this.dados.produtos.length) {
                this.initSampleData();
            }
            
            // Inicializar componentes
            this.initNavigation();
            this.initSidebar();
            this.initDashboard();
            this.initNotifications();
            this.initShortcuts();
            
            // Configurar auto-save
            this.setupAutoSave();
            
            // Ocultar loading
            setTimeout(() => {
                this.hideLoadingScreen();
                this.showToast('Sistema carregado com sucesso!', 'success');
            }, 1500);
            
            // Marcar como carregado
            this.state.dadosCarregados = true;
            
        } catch (error) {
            console.error('Erro ao inicializar sistema:', error);
            this.showToast('Erro ao carregar o sistema', 'error');
            this.hideLoadingScreen();
        }
    }
    
    // Carregar Configurações
    loadConfig() {
        const saved = localStorage.getItem('sistemaConfig');
        if (saved) {
            try {
                const config = JSON.parse(saved);
                this.config = { ...this.config, ...config };
            } catch (e) {
                console.error('Erro ao carregar configurações:', e);
            }
        }
    }
    
    // Salvar Configurações
    saveConfig() {
        localStorage.setItem('sistemaConfig', JSON.stringify(this.config));
        this.showToast('Configurações salvas!', 'success');
    }
    
    // Carregar dados
    async loadData() {
        const keys = Object.keys(this.dados);
        for (let key of keys) {
            const saved = localStorage.getItem(`sistema_${key}`);
            if (saved) {
                try {
                    this.dados[key] = JSON.parse(saved);
                } catch (e) {
                    console.error(`Erro ao carregar ${key}:`, e);
                }
            }
        }
    }
    
    // Salvar dados
    saveData(key) {
        if (key && this.dados[key]) {
            localStorage.setItem(`sistema_${key}`, JSON.stringify(this.dados[key]));
        } else {
            // Salvar todos
            Object.keys(this.dados).forEach(k => {
                localStorage.setItem(`sistema_${k}`, JSON.stringify(this.dados[k]));
            });
        }
    }
    
    // Configurar auto-save
    setupAutoSave() {
        setInterval(() => {
            if (this.state.dadosCarregados) {
                this.saveData();
                console.log('Auto-save executado');
            }
        }, 60000); // A cada 1 minuto
    }
    
    // Inicializar dados de exemplo
    initSampleData() {
        // Empresas
        this.dados.empresas = [
            {id: 1, razaoSocial: "CONFIDENCE", cnpj: "11.111.111/0001-11", status: "ativa", responsavel: "Paulo Silas", telefone: "(11) 1111-1111", email: "contato@confidence.com.br"},
            {id: 2, razaoSocial: "CONQUISTA CESTAS BÁSICAS", cnpj: "22.222.222/0001-22", status: "ativa", responsavel: "Paulo Silas", telefone: "(11) 2222-2222", email: "contato@conquista.com.br"},
            {id: 3, razaoSocial: "CONQUISTA DISTRIBUIDORA", cnpj: "33.333.333/0001-33", status: "ativa", responsavel: "Paulo Silas", telefone: "(11) 3333-3333", email: "contato@distribuidora.com.br"},
            {id: 4, razaoSocial: "MC MEIRELES", cnpj: "44.444.444/0001-44", status: "ativa", responsavel: "Paulo Silas", telefone: "(11) 4444-4444", email: "contato@mcmeireles.com.br"},
            {id: 5, razaoSocial: "MEIRILO", cnpj: "55.555.555/0001-55", status: "ativa", responsavel: "Paulo Silas", telefone: "(11) 5555-5555", email: "contato@meirilo.com.br"},
            {id: 6, razaoSocial: "METHA ALIMENTOS", cnpj: "66.666.666/0001-66", status: "ativa", responsavel: "Paulo Silas", telefone: "(11) 6666-6666", email: "contato@metha.com.br"}
        ];
        
        // Produtos
        this.dados.produtos = [
            {id: 1, codigo: "001", descricao: "Arroz Tipo 1 - 5kg", marca: "Tio João", unidade: "PCT", precoCusto: 24.90, precoVenda: 29.90, estoque: 100, estoqueMinimo: 20, status: "ativo"},
            {id: 2, codigo: "002", descricao: "Feijão Carioca - 1kg", marca: "Camil", unidade: "PCT", precoCusto: 8.50, precoVenda: 10.90, estoque: 150, estoqueMinimo: 30, status: "ativo"},
            {id: 3, codigo: "003", descricao: "Óleo de Soja - 900ml", marca: "Soya", unidade: "UN", precoCusto: 6.90, precoVenda: 8.90, estoque: 200, estoqueMinimo: 40, status: "ativo"},
            {id: 4, codigo: "004", descricao: "Açúcar Cristal - 1kg", marca: "União", unidade: "PCT", precoCusto: 5.20, precoVenda: 6.90, estoque: 180, estoqueMinimo: 35, status: "ativo"},
            {id: 5, codigo: "005", descricao: "Café Torrado - 500g", marca: "Pilão", unidade: "PCT", precoCusto: 15.90, precoVenda: 19.90, estoque: 80, estoqueMinimo: 15, status: "ativo"},
            {id: 6, codigo: "006", descricao: "Macarrão Espaguete - 500g", marca: "Renata", unidade: "PCT", precoCusto: 4.80, precoVenda: 6.50, estoque: 120, estoqueMinimo: 25, status: "ativo"},
            {id: 7, codigo: "007", descricao: "Leite UHT - 1L", marca: "Piracanjuba", unidade: "UN", precoCusto: 4.90, precoVenda: 6.50, estoque: 90, estoqueMinimo: 20, status: "ativo"},
            {id: 8, codigo: "008", descricao: "Farinha de Trigo - 1kg", marca: "Dona Benta", unidade: "PCT", precoCusto: 5.50, precoVenda: 7.50, estoque: 110, estoqueMinimo: 20, status: "ativo"},
            {id: 9, codigo: "009", descricao: "Sal Refinado - 1kg", marca: "Cisne", unidade: "PCT", precoCusto: 2.50, precoVenda: 3.90, estoque: 200, estoqueMinimo: 40, status: "ativo"},
            {id: 10, codigo: "010", descricao: "Molho de Tomate - 340g", marca: "Quero", unidade: "UN", precoCusto: 3.20, precoVenda: 4.90, estoque: 150, estoqueMinimo: 30, status: "ativo"}
        ];
        
        // Gerar dados financeiros de exemplo
        this.gerarDadosFinanceiros();
        
        // Salvar tudo
        this.saveData();
    }
    
    // Gerar dados financeiros de exemplo
    gerarDadosFinanceiros() {
        const hoje = new Date();
        
        // Receitas
        for (let i = 0; i < 35; i++) {
            this.dados.receitas.push({
                id: i + 1,
                data: new Date(hoje.getTime() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(),
                cliente: `Cliente ${Math.floor(Math.random() * 15) + 1}`,
                descricao: `Venda ${i + 1}`,
                categoria: ['cestas', 'produtos', 'servicos'][Math.floor(Math.random() * 3)],
                valor: Math.random() * 5000 + 500,
                formaPagamento: ['dinheiro', 'pix', 'cartao', 'boleto'][Math.floor(Math.random() * 4)],
                status: 'confirmado',
                empresa: Math.floor(Math.random() * 6) + 1
            });
        }
        
        // Despesas
        for (let i = 0; i < 30; i++) {
            this.dados.despesas.push({
                id: i + 1,
                data: new Date(hoje.getTime() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(),
                descricao: `Despesa ${i + 1}`,
                categoria: ['alimentacao', 'transporte', 'pessoal', 'material', 'servicos', 'outros'][Math.floor(Math.random() * 6)],
                fornecedor: `Fornecedor ${Math.floor(Math.random() * 10) + 1}`,
                valor: Math.random() * 2000 + 100,
                status: Math.random() > 0.3 ? 'pago' : 'pendente',
                empresa: Math.floor(Math.random() * 6) + 1,
                vencimento: new Date(hoje.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
            });
        }
    }
    
    // Sistema de Navegação
    initNavigation() {
        // Menu items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                if (section) {
                    this.navigateTo(section);
                }
            });
        });
    }
    
    // Navegar para seção
    navigateTo(sectionId) {
        // Ocultar todas as seções
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Mostrar seção alvo
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.state.secaoAtual = sectionId;
            
            // Atualizar menu ativo
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.section === sectionId) {
                    item.classList.add('active');
                }
            });
            
            // Carregar dados específicos da seção
            this.loadSectionData(sectionId);
            
            // Fechar menu mobile se estiver aberto
            if (window.innerWidth <= 768) {
                this.toggleSidebar();
            }
        }
    }
    
    // Carregar dados da seção
    loadSectionData(section) {
        switch(section) {
            case 'dashboard':
                this.atualizarDashboard();
                break;
        }
    }
    
    // Sidebar
    initSidebar() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');
        
        menuToggle?.addEventListener('click', () => {
            this.toggleSidebar();
        });
        
        // Fechar sidebar ao clicar fora (mobile)
        if (window.innerWidth <= 768) {
            document.addEventListener('click', (e) => {
                if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && !sidebar.classList.contains('sidebar-hidden')) {
                    this.toggleSidebar();
                }
            });
        }
        
        // Ajustar no resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');
        
        sidebar.classList.toggle('sidebar-hidden');
        mainContent.classList.toggle('full-width');
    }
    
    handleResize() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');
        
        if (window.innerWidth > 768) {
            sidebar.classList.remove('sidebar-hidden');
            mainContent.classList.remove('full-width');
        } else {
            sidebar.classList.add('sidebar-hidden');
            mainContent.classList.add('full-width');
        }
    }
    
    // Dashboard
    initDashboard() {
        // Carregar KPIs
        this.loadKPIs();
        
        // Carregar widgets
        this.loadWidgets();
    }
    
    atualizarDashboard() {
        this.loadKPIs();
        this.loadWidgets();
    }
    
    loadKPIs() {
        // Calcular KPIs
        const receitas = this.calcularTotalReceitas();
        const despesas = this.calcularTotalDespesas();
        const lucro = receitas - despesas;
        const contasVencer = this.contarContasAVencer();
        
        // Atualizar interface
        const kpiReceita = document.getElementById('kpiReceita');
        const kpiDespesas = document.getElementById('kpiDespesas');
        const kpiLucro = document.getElementById('kpiLucro');
        const kpiVencer = document.getElementById('kpiVencer');
        
        if (kpiReceita) kpiReceita.textContent = this.formatMoeda(receitas);
        if (kpiDespesas) kpiDespesas.textContent = this.formatMoeda(despesas);
        if (kpiLucro) kpiLucro.textContent = this.formatMoeda(lucro);
        if (kpiVencer) kpiVencer.textContent = contasVencer;
    }
    
    calcularTotalReceitas() {
        return this.dados.receitas.reduce((total, r) => total + r.valor, 0);
    }
    
    calcularTotalDespesas() {
        return this.dados.despesas.reduce((total, d) => total + d.valor, 0);
    }
    
    contarContasAVencer() {
        const hoje = new Date();
        const seteDias = new Date();
        seteDias.setDate(seteDias.getDate() + 7);
        
        return this.dados.contasPagar.filter(conta => {
            const venc = new Date(conta.vencimento);
            return venc >= hoje && venc <= seteDias && conta.status === 'pendente';
        }).length;
    }
    
    loadWidgets() {
        // Últimas transações
        this.loadUltimasTransacoes();
        
        // Alertas importantes
        this.loadAlertasImportantes();
    }
    
    loadUltimasTransacoes() {
        const container = document.getElementById('ultimasTransacoes');
        if (!container) return;
        
        // Combinar receitas e despesas
        const transacoes = [
            ...this.dados.receitas.map(r => ({...r, tipo: 'receita'})),
            ...this.dados.despesas.map(d => ({...d, tipo: 'despesa'}))
        ];
        
        // Ordenar por data
        transacoes.sort((a, b) => new Date(b.data) - new Date(a.data));
        
        // Pegar últimas 10
        const ultimas = transacoes.slice(0, 10);
        
        container.innerHTML = ultimas.map(t => `
            <div class="transaction-item">
                <div class="transaction-icon ${t.tipo}">
                    <i class="fas fa-${t.tipo === 'receita' ? 'arrow-up' : 'arrow-down'}"></i>
                </div>
                <div class="transaction-info">
                    <div class="transaction-desc">${t.descricao}</div>
                    <div class="transaction-date">${this.formatDateBR(t.data)}</div>
                </div>
                <div class="transaction-amount ${t.tipo}">
                    ${this.formatMoeda(t.valor)}
                </div>
            </div>
        `).join('');
    }
    
    loadAlertasImportantes() {
        const container = document.getElementById('alertasImportantes');
        if (!container) return;
        
        const alertas = [];
        
        // Estoque baixo
        const produtosBaixoEstoque = this.dados.produtos.filter(p => {
            return p.estoque <= p.estoqueMinimo;
        }).length;
        
        if (produtosBaixoEstoque > 0) {
            alertas.push({
                tipo: 'warning',
                icone: 'box',
                titulo: 'Estoque Baixo',
                mensagem: `${produtosBaixoEstoque} produto(s) com estoque baixo`
            });
        }
        
        container.innerHTML = alertas.map(a => `
            <div class="alert-item ${a.tipo}">
                <div class="alert-icon">
                    <i class="fas fa-${a.icone}"></i>
                </div>
                <div class="alert-content">
                    <div class="alert-title">${a.titulo}</div>
                    <div class="alert-message">${a.mensagem}</div>
                </div>
            </div>
        `).join('') || '<p class="text-muted text-center">Nenhum alerta no momento</p>';
    }
    
    // Notificações
    initNotifications() {
        this.updateNotificationBadge();
        
        const notificationBtn = document.getElementById('notificationBtn');
        notificationBtn?.addEventListener('click', () => {
            this.navigateTo('alertas');
        });
    }
    
    updateNotificationBadge() {
        const badge = document.getElementById('notificationBadge');
        if (!badge) return;
        
        const count = this.contarNotificacoes();
        
        if (count > 0) {
            badge.textContent = count > 99 ? '99+' : count;
            badge.classList.add('active');
        } else {
            badge.classList.remove('active');
        }
    }
    
    contarNotificacoes() {
        let count = 0;
        
        // Estoque baixo
        count += this.dados.produtos.filter(p => 
            p.estoque <= p.estoqueMinimo
        ).length;
        
        return count;
    }
    
    // Toast
    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = {
            success: 'check-circle',
            error: 'times-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        }[type];
        
        toast.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideUp 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // Loading
    showLoading(fullscreen = false) {
        if (fullscreen) {
            const loadingScreen = document.getElementById('loadingScreen');
            if (loadingScreen) {
                loadingScreen.classList.remove('hidden');
            }
        } else {
            const overlay = document.getElementById('loadingOverlay');
            if (overlay) {
                overlay.classList.add('active');
            }
        }
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }
    
    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
    }
    
    // Atalhos de teclado
    initShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S = Salvar
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                this.saveData();
                this.showToast('Dados salvos!', 'success');
            }
            
            // Alt + D = Dashboard
            if (e.altKey && e.key === 'd') {
                e.preventDefault();
                this.navigateTo('dashboard');
            }
        });
    }
    
    // Utilities
    formatMoeda(valor) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor || 0);
    }
    
    formatDate(date) {
        if (!date) return '';
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    }
    
    formatDateBR(date) {
        if (!date) return '';
        const d = new Date(date);
        return d.toLocaleDateString('pt-BR');
    }
    
    formatDateTime(date) {
        if (!date) return '';
        const d = new Date(date);
        return d.toLocaleString('pt-BR');
    }
    
    debounce(func, wait) {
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
}

// Variável global para o sistema
window.sistema = null;

// Funções auxiliares globais
window.atualizarDashboard = () => sistema?.atualizarDashboard();
window.navigateTo = (section) => sistema?.navigateTo(section);

// Inicializar sistema quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM carregado, inicializando sistema...');
    window.sistema = new SistemaFinanceiro();
});

// Prevenir perda de dados não salvos
window.addEventListener('beforeunload', (e) => {
    if (sistema?.state.dadosCarregados) {
        sistema.saveData();
    }
});
