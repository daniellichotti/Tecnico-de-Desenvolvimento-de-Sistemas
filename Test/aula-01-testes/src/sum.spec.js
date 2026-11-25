import { expect, test } from 'vitest'
import { div, mult, sub, sum, integral } from './sum.js'

test('soma 1 e 2 e retorna 3', () => {
    expect(sum(1, 2)).toBe(3)
})

test('multiplica 10 e 3 e retorna 30', () => {
    expect(mult(10, 3)).toBe(30)
})

test('divide 4 e 2 e retorna 2', () => {
    expect(div(4, 2)).toBe(2)
})

test('subtrai 3 e 2 e retorna 1', () => {
    expect(sub(3, 2)).toBe(1)
})

test('Integra x^4 e retyorna x^5/5', () => {
    expect(integral("x^4")).toBe("x ^ 5 / 5")
})