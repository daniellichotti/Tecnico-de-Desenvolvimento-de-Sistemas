// TESTE UNITÁRIO
import { describe, it, expect } from 'vitest'
import { calcularDesconto } from './discount'

describe('calcula desconto', () => {
    it('aplica 10% de desconto com o cupom PROMO10', () => {
        expect(calcularDesconto(100, 'PROMO10')).toBe(90)
    })
    it('Não aplica desconto', () => {
        expect(calcularDesconto(40, 'outraPromo')).toBe(40)
    })
    it('lança um erro quando o preço for zero', () => {
        expect(() => calcularDesconto(0, 'PROMO10')).toThrow('Preço inválido!')
    })
    it('lança um erro quando o preço for negativo', () => {
        expect(() => calcularDesconto(-100, 'PROMO10')).toThrow('Preço inválido!')
    })
})