// Módulo Dashboard - simplificado para funcionamento inicial
class DashboardModule {
    constructor(sistema) {
        this.sistema = sistema;
    }
    
    init() {
        console.log('Dashboard módulo inicializado');
    }
}

// Exportar para uso
if (typeof window !== 'undefined') {
    window.DashboardModule = DashboardModule;
}
