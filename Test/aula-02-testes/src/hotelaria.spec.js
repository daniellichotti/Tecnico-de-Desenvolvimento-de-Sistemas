import { describe, expect, it } from 'vitest'
import { calcularTotal } from './hotelaria.js'


describe('calcularTotal', () => {
    it('sem desconto', () => {
        expect(calcularTotal(200, 3, false)).toBe(600)
    })

    it('10% de desconto', () => {
        expect(calcularTotal(242, 8, false)).toBe(1742.4)
    })

    it('15% de desconto', () => {
        expect(calcularTotal(300, 10, true)).toBe(2250)
    })
})