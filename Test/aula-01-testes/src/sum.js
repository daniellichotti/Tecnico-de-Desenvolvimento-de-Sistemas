import { createRequire } from 'module';

// mathjs-simple-integral só funciona com a API antiga do mathjs (v3),
// então usamos a versão do mathjs que vem junto com o plugin
const require = createRequire(import.meta.url);
const pluginPath = require.resolve('mathjs-simple-integral');
const math = createRequire(pluginPath)('mathjs');
math.import(require('mathjs-simple-integral'));



export function sum(a, b) {
    return a + b
}
export function sub(a, b) {
    return a - b
}

export function mult(a, b) {
    return a * b
}

export function div(a, b) {
    return a / b
}

export function integral(x) {
    return math.integral(x, 'x').toString()
}