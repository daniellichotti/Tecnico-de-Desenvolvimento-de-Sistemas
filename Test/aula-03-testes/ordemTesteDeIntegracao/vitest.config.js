//npm install -D @vitest/ui vitest
//GERANDO RELATORIOS COM O VITEST

import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        reporters: ['default', 'html'],
        outputFile: {
            html: './reports/index.html'
        }
    }
})