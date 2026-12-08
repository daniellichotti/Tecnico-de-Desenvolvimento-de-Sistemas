import { describe, it, expect } from 'vitest'
import { calcularTotal, faixaEtaria, podeFazerCheckin, taxaLimpeza, valorEstacionamento } from './ReservaFacil.js'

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

describe('ValorEstacionamento (RN16)', () => {
    it.each([
        [true, true, 30],
        [true, false, 0],
        [false, true, 60],
        [false, false, 40],
    ])('hospede estacionamento', (hospede, coberta, esperado) => {
        expect(valorEstacionamento(hospede, coberta)).toBe(esperado)
    })
})

describe('calcularTotal', () => {
    it('CT10	diária R$ 150 · 2 noites · sem fidelidade', () => {
        expect(calcularTotal(150, 2)).toBe(300)
    })
    it('CT11	diária R$ 150 · 2 noites · fidelidade', () => {
        expect(calcularTotal(150, 2, true)).toBe(270)
    })
    it('CT12	diária R$ 150 · 10 noites · sem fidelidade', () => {
        expect(calcularTotal(150, 10)).toBe(1350)
    })
    it('CT13	diária R$ 150 · 10 noites · fidelidade', () => {
        expect(calcularTotal(150, 10, true)).toBe(1275)
    })
    it('CT14	diária R$ 150 · -2 noites', () => {
        expect(() => calcularTotal(150, -2)).toThrow()
    })
})

describe('PodeFazerCheckin RN17', () => {
    it('13h: nao pode', () => {
        expect(podeFazerCheckin(13)).toBe(false)
    })
    it('14h: pode', () => {
        expect(podeFazerCheckin(14)).toBe(true)
    })
    it('22h: pode', () => {
        expect(podeFazerCheckin(22)).toBe(true)
    })
    it('23h: n pode', () => {
        expect(podeFazerCheckin(23)).toBe(false)
    })
})