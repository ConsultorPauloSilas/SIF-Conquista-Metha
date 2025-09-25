// Validadores - versão simplificada para funcionamento inicial
class Validators {
    
    // Validar CNPJ
    static cnpj(valor) {
        if (!valor) return false;
        
        const cnpj = valor.replace(/[^\d]/g, '');
        
        if (cnpj.length !== 14) return false;
        
        return true; // Simplificado para teste
    }
    
    // Validar CPF
    static cpf(valor) {
        if (!valor) return false;
        
        const cpf = valor.replace(/[^\d]/g, '');
        
        if (cpf.length !== 11) return false;
        
        return true; // Simplificado para teste
    }
    
    // Validar Email
    static email(valor) {
        if (!valor) return false;
        
        const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
        
        return regex.test(valor.toLowerCase());
    }
    
    // Validar Valor Monetário
    static valor(valor) {
        if (valor === null || valor === undefined || valor === '') return false;
        
        let numero = valor;
        if (typeof valor === 'string') {
            numero = valor.replace(/[R$\s.]/g, '').replace(',', '.');
        }
        
        numero = parseFloat(numero);
        
        return !isNaN(numero) && isFinite(numero) && numero >= 0;
    }
    
    // Validar Texto
    static texto(valor, minLength = 1, maxLength = null) {
        if (!valor || typeof valor !== 'string') return false;
        
        const texto = valor.trim();
        
        if (texto.length < minLength) return false;
        if (maxLength && texto.length > maxLength) return false;
        
        return true;
    }
}

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.Validators = Validators;
}
