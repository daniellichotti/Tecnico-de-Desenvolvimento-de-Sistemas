// src/limpeza.js
export function taxaLimpeza(noites) {
    if (noites <= 0) throw new Error('noites inválidas')
    return noites < 3 ? 80 : 0
}

// src/faixaEtaria.js
export function faixaEtaria(idade) {
    if (idade < 0) throw new Error('idade inválida')
    if (idade <= 11) return 'criança'
    if (idade <= 17) return 'adolescente'
    return 'adulto'
}