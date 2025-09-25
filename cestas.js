// Módulo Cestas - simplificado para funcionamento inicial
class CestasModule {
    constructor(sistema) {
        this.sistema = sistema;
    }
    
    init() {
        console.log('Cestas módulo inicializado');
    }
}

// Exportar para uso
if (typeof window !== 'undefined') {
    window.CestasModule = CestasModule;
}
