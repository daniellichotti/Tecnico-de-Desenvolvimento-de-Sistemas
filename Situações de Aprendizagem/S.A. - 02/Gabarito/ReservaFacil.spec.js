import { describe, it, expect } from 'vitest'
import { faixaEtaria, taxaLimpeza } from './ReservaFacil.js'

describe('TaxaLimpeza (RN14)', () => {
    it('2 noites: 80', () => {
        expect(taxaLimpeza(2)).toBe(80)
    })
    it('3 noites: isento', () => {
        expect(taxaLimpeza(3)).toBe(0)
    })
    it('4 noites: isento', () => {
        expect(taxaLimpeza(4)).toBe(0)
    })
    it('0 noites: lança erro', () => {
        expect(() => taxaLimpeza(0)).toThrow('noites inválidas')
    })
})

describe('faixaEtaria (RN15)', () => {
    it.each([
        [0, 'criança'],
        [6, 'criança'],
        [11, 'criança'],
        [12, 'adolescente'],
        [15, 'adolescente'],
        [17, 'adolescente'],
        [18, 'adulto'],
        [40, 'adulto'],
    ])('%i anos -> %s', (idade, esperado) => {
        expect(faixaEtaria(idade)).toBe(esperado)
    })

    it('idade negativa lança erro', () => {
        expect(() => faixaEtaria(-1)).toThrow()
    })
})