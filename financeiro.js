// Módulo Financeiro - simplificado para funcionamento inicial
class FinanceiroModule {
    constructor(sistema) {
        this.sistema = sistema;
    }
    
    init() {
        console.log('Financeiro módulo inicializado');
    }
}

// Exportar para uso
if (typeof window !== 'undefined') {
    window.FinanceiroModule = FinanceiroModule;
}
