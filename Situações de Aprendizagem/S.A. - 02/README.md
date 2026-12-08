# Exercícios · Criação de código de testes

**Teste de Sistemas (TEC0125.02) · Estudo de caso: ReservaFácil**

> Para cada exercício, escreva o arquivo de teste completo: imports, `describe` e `it`. Use **Vitest** e siga o padrão **AAA** (Arrange, Act, Assert).
> Ferramentas: **Vitest** (unitário) · **Supertest** (API) · **React Testing Library + user-event** (componentes).

| Nº | Tema | Técnica / ferramenta |
|---|---|---|
| 1 | Taxa de limpeza | valor limite · `toThrow` |
| 2 | Faixa etária do hóspede | partição de equivalência + valor limite · `it.each` |
| 3 | Estacionamento | tabela de decisão · `it.each` |
| 4 | Do caso de teste ao código | roteiro → teste automatizado |
| 5 | Horário de check-in | achar o defeito, provar com testes e corrigir |
| 6 | Cadastro de hóspede | API (POST) · Supertest |
| 7 | Cancelamento de reserva | API (DELETE) · Supertest |
| 8 | Período da reserva | API · achar o defeito, provar e corrigir |
| 9 | Aceite dos termos | componente React · botão habilitado/desabilitado |
| 10 | Contador de hóspedes | componente React · limites mínimo e máximo |

---

## 1 · Taxa de limpeza (valor limite)

Regra RN14: estadias com **menos de 3 noites** pagam taxa de limpeza de **R$ 80**. Com 3 noites ou mais, a taxa é **zero**. Número de noites zero ou negativo é inválido.

```js
// src/limpeza.js
export function taxaLimpeza(noites) {
  if (noites <= 0) throw new Error('noites inválidas')
  return noites < 3 ? 80 : 0
}
```

Escreva **pelo menos 4 testes**: os valores ao redor do limite (2, 3 e 4 noites) e o caso inválido (0 noites).

---

## 2 · Faixa etária do hóspede (partição + valor limite)

Regra RN15: de **0 a 11** anos o hóspede é `'criança'`, de **12 a 17** é `'adolescente'` e de **18 em diante** é `'adulto'`. Idade negativa é inválida.

```js
// src/faixaEtaria.js
export function faixaEtaria(idade) {
  if (idade < 0) throw new Error('idade inválida')
  if (idade <= 11) return 'criança'
  if (idade <= 17) return 'adolescente'
  return 'adulto'
}
```

a) Liste as **classes de equivalência** e os **valores limite** que você vai testar.
b) Escreva **um** teste com `it.each` que cubra os limites (11, 12, 17 e 18) e um valor de cada classe, e um teste separado para a idade negativa.

---

## 3 · Estacionamento (tabela de decisão)

Regra RN16: o valor da diária do estacionamento depende de **duas condições**:

- hóspede com vaga coberta → R$ 30
- hóspede com vaga descoberta → grátis (R$ 0)
- visitante (não hóspede) com vaga coberta → R$ 60
- visitante com vaga descoberta → R$ 40

```js
// src/estacionamento.js
export function valorEstacionamento(hospede, coberta) {
  if (hospede) return coberta ? 30 : 0
  return coberta ? 60 : 40
}
```

a) Monte a **tabela de decisão** (condições, regras R1 a R4 e o valor de cada regra).
b) Escreva **um** teste com `it.each` em que cada linha corresponda a uma coluna da sua tabela.

---

## 4 · Do caso de teste manual ao teste automatizado

A equipe de QA escreveu os casos de teste abaixo para a função `calcularTotal` (a mesma das aulas). Transforme **cada caso** em um `it` do Vitest, usando os **dados** e o **resultado esperado** da tabela.

```js
// src/reservas.js
export function calcularTotal(diaria, noites, fidelidade = false) {
  if (noites <= 0) throw new Error('noites deve ser positivo')
  const total = diaria * noites
  let desconto = 0
  if (fidelidade && noites > 7) desconto = 0.15
  else if (fidelidade || noites > 7) desconto = 0.10
  return Math.round(total * (1 - desconto) * 100) / 100
}
```

| Caso | Dados | Resultado esperado |
|---|---|---|
| CT10 | diária R$ 150 · 2 noites · sem fidelidade | R$ 300 |
| CT11 | diária R$ 150 · 2 noites · fidelidade | R$ 270 |
| CT12 | diária R$ 150 · 10 noites · sem fidelidade | R$ 1.350 |
| CT13 | diária R$ 150 · 10 noites · fidelidade | R$ 1.275 |
| CT14 | diária R$ 150 · −2 noites | erro |

Dica: coloque o código do caso (CT10, CT11…) no nome de cada `it`, para manter a **rastreabilidade**.

---

## 5 · Horário de check-in (achar o defeito, provar e corrigir)

Regra RN17: o check-in pode ser feito **das 14h às 22h, inclusive** (horas inteiras de 0 a 23). O desenvolvedor escreveu:

```js
// src/horario.js
export function podeFazerCheckin(hora) {
  return hora >= 14 && hora < 22
}
```

a) Qual é o defeito? Qual técnica de teste ajuda a encontrá-lo?
b) Escreva testes para as horas **13, 14, 22 e 23**, com o resultado esperado **pelo requisito**.
c) Corrija a função e diga qual teste falhava antes da correção.

---

## 6 · API: cadastro de hóspede (POST)

```js
// src/hospedesApp.js
import express from 'express'

export const app = express()
app.use(express.json())

let proximoId = 1

app.post('/api/hospedes', (req, res) => {
  const { nome, email } = req.body
  if (!nome) return res.status(400).json({ erro: 'Nome obrigatório' })
  if (!email || !email.includes('@'))
    return res.status(400).json({ erro: 'E-mail inválido' })
  res.status(201).json({ id: proximoId++, nome, email })
})
```

Escreva os testes com **Vitest + Supertest** para **três cenários**:

1. dados corretos → status 201, com o `nome` no corpo e um `id` definido;
2. sem nome → status 400 e mensagem `'Nome obrigatório'`;
3. e-mail sem `@` → status 400 e mensagem `'E-mail inválido'`.

---

## 7 · API: cancelamento de reserva (DELETE)

```js
// src/cancelarApp.js
import express from 'express'

export const app = express()

const reservas = [{ id: 1, quarto: 12 }, { id: 2, quarto: 15 }]

app.delete('/api/reservas/:id', (req, res) => {
  const i = reservas.findIndex((r) => r.id === Number(req.params.id))
  if (i === -1) return res.status(404).json({ erro: 'Reserva não encontrada' })
  reservas.splice(i, 1)
  res.status(204).send()
})
```

Escreva os testes com **Vitest + Supertest**:

1. cancelar a reserva 1 → status **204**;
2. cancelar a reserva 1 **de novo** → status **404**, porque ela já foi removida;
3. cancelar a reserva 999 → status 404 e mensagem `'Reserva não encontrada'`.

Explique em uma frase por que a **ordem** dos testes 1 e 2 importa aqui.

---

## 8 · API: período da reserva (achar o defeito, provar e corrigir)

Regra RN18: se a data de **check-out não for depois** da data de **check-in**, a API deve responder **400** com `{ erro: 'Período inválido' }`.

```js
// src/periodoApp.js
import express from 'express'
import { calcularTotal } from './reservas.js'

export const app = express()
app.use(express.json())

const DIA = 24 * 60 * 60 * 1000

app.post('/api/reservas', (req, res) => {
  const checkin = new Date(req.body.checkin)
  const checkout = new Date(req.body.checkout)
  if (checkin < new Date())
    return res.status(400).json({ erro: 'Data no passado' })
  const noites = (checkout - checkin) / DIA
  const total = calcularTotal(262.5, noites)
  res.status(201).json({ quarto: req.body.quarto, total })
})
```

a) Escreva um teste com Supertest que **revele o defeito**: envie check-in `2030-03-12` e check-out `2030-03-10` e espere a resposta definida na RN18. O que acontece hoje quando você roda esse teste?
b) Escreva também um teste para check-in e check-out **na mesma data** (0 noites).
c) Corrija a rota para que os dois testes passem.

---

## 9 · Componente: aceite dos termos

```jsx
// src/AceiteTermos.jsx
import { useState } from 'react'

export function AceiteTermos() {
  const [aceito, setAceito] = useState(false)
  const [msg, setMsg] = useState('')

  return (
    <div>
      <label>
        <input type="checkbox" checked={aceito}
          onChange={(e) => setAceito(e.target.checked)} />
        Li e aceito os termos
      </label>
      <button disabled={!aceito} onClick={() => setMsg('Reserva confirmada!')}>
        Reservar
      </button>
      <p>{msg}</p>
    </div>
  )
}
```

Escreva os testes com **React Testing Library + user-event**:

1. ao abrir, o botão **Reservar** está **desabilitado** (`toBeDisabled`);
2. ao marcar os termos, o botão fica **habilitado** (`toBeEnabled`);
3. ao marcar os termos e clicar em Reservar, aparece **"Reserva confirmada!"**.

---

## 10 · Componente: contador de hóspedes (limites)

Regra RN19: cada quarto aceita **de 1 a 4 hóspedes**.

```jsx
// src/ContadorHospedes.jsx
import { useState } from 'react'

export function ContadorHospedes() {
  const [qtd, setQtd] = useState(1)
  return (
    <div>
      <button onClick={() => setQtd(Math.max(1, qtd - 1))}>Remover hóspede</button>
      <span>Hóspedes: {qtd}</span>
      <button onClick={() => setQtd(Math.min(4, qtd + 1))}>Adicionar hóspede</button>
    </div>
  )
}
```

Escreva os testes, aplicando **valor limite** na interface:

1. começa com **"Hóspedes: 1"**;
2. clicar em **Remover hóspede** com 1 hóspede continua mostrando **"Hóspedes: 1"** (limite mínimo);
3. clicar **3 vezes** em Adicionar mostra **"Hóspedes: 4"**;
4. clicar **5 vezes** em Adicionar continua mostrando **"Hóspedes: 4"** (limite máximo).

---
---

# Respostas-modelo (professor)

> Todas as respostas abaixo foram executadas com Vitest e passaram. Aceite variações equivalentes (`test` no lugar de `it`, `beforeEach` com o `render`, nomes diferentes etc.).

### 1 · Taxa de limpeza

```js
// src/limpeza.test.js
import { describe, it, expect } from 'vitest'
import { taxaLimpeza } from './limpeza'

describe('taxaLimpeza (RN14)', () => {
  it('2 noites: paga R$ 80', () => {
    expect(taxaLimpeza(2)).toBe(80)
  })
  it('3 noites (limite): isento', () => {
    expect(taxaLimpeza(3)).toBe(0)
  })
  it('4 noites: isento', () => {
    expect(taxaLimpeza(4)).toBe(0)
  })
  it('0 noites lança erro', () => {
    expect(() => taxaLimpeza(0)).toThrow()
  })
})
```

### 2 · Faixa etária do hóspede

**a)** Classes: inválida (< 0) · criança (0–11) · adolescente (12–17) · adulto (≥ 18). Limites: −1 e 0 · 11 e 12 · 17 e 18.

**b)**

```js
// src/faixaEtaria.test.js
import { describe, it, expect } from 'vitest'
import { faixaEtaria } from './faixaEtaria'

describe('faixaEtaria (RN15)', () => {
  it.each([
    [0, 'criança'],
    [6, 'criança'],
    [11, 'criança'],       // limite
    [12, 'adolescente'],   // limite
    [15, 'adolescente'],
    [17, 'adolescente'],   // limite
    [18, 'adulto'],        // limite
    [40, 'adulto'],
  ])('%i anos → %s', (idade, esperado) => {
    expect(faixaEtaria(idade)).toBe(esperado)
  })

  it('idade negativa lança erro', () => {
    expect(() => faixaEtaria(-1)).toThrow()
  })
})
```

### 3 · Estacionamento

**a)**

| Condições / ação | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Hóspede? | S | S | N | N |
| Vaga coberta? | S | N | S | N |
| **Valor (R$)** | **30** | **0** | **60** | **40** |

**b)**

```js
// src/estacionamento.test.js
import { describe, it, expect } from 'vitest'
import { valorEstacionamento } from './estacionamento'

describe('valorEstacionamento (RN16)', () => {
  it.each([
    // hospede, coberta, esperado
    [true,  true,  30],  // R1
    [true,  false, 0],   // R2
    [false, true,  60],  // R3
    [false, false, 40],  // R4
  ])('hóspede=%s coberta=%s → R$ %i', (hospede, coberta, esperado) => {
    expect(valorEstacionamento(hospede, coberta)).toBe(esperado)
  })
})
```

### 4 · Do caso de teste ao código

```js
// src/reservasCT.test.js
import { describe, it, expect } from 'vitest'
import { calcularTotal } from './reservas'

describe('calcularTotal · roteiro CT10 a CT14', () => {
  it('CT10: 2 noites sem fidelidade = 300', () => {
    expect(calcularTotal(150, 2)).toBe(300)
  })
  it('CT11: 2 noites com fidelidade = 270', () => {
    expect(calcularTotal(150, 2, true)).toBe(270)
  })
  it('CT12: 10 noites sem fidelidade = 1350', () => {
    expect(calcularTotal(150, 10)).toBe(1350)
  })
  it('CT13: 10 noites com fidelidade = 1275', () => {
    expect(calcularTotal(150, 10, true)).toBe(1275)
  })
  it('CT14: noites negativas lançam erro', () => {
    expect(() => calcularTotal(150, -2)).toThrow()
  })
})
```

### 5 · Horário de check-in

**a)** O requisito diz "até 22h, inclusive", mas o código usa `hora < 22` e recusa as 22h. A técnica que revela esse defeito é a **análise de valor limite**.

**b)**

```js
// src/horario.test.js
import { describe, it, expect } from 'vitest'
import { podeFazerCheckin } from './horario'

describe('podeFazerCheckin (RN17)', () => {
  it('13h: não pode', () => {
    expect(podeFazerCheckin(13)).toBe(false)
  })
  it('14h (limite): pode', () => {
    expect(podeFazerCheckin(14)).toBe(true)
  })
  it('22h (limite): pode', () => {
    expect(podeFazerCheckin(22)).toBe(true)
  })
  it('23h: não pode', () => {
    expect(podeFazerCheckin(23)).toBe(false)
  })
})
```

**c)**

```js
// src/horario.js
export function podeFazerCheckin(hora) {
  return hora >= 14 && hora <= 22
}
```

Antes da correção, só o teste das **22h** falhava.

### 6 · API: cadastro de hóspede

```js
// src/hospedesApp.test.js
import request from 'supertest'
import { describe, it, expect } from 'vitest'
import { app } from './hospedesApp.js'

describe('POST /api/hospedes', () => {
  it('dados corretos: 201 com id', async () => {
    const res = await request(app).post('/api/hospedes')
      .send({ nome: 'Ana', email: 'ana@email.com' })
    expect(res.status).toBe(201)
    expect(res.body.nome).toBe('Ana')
    expect(res.body.id).toBeDefined()
  })

  it('sem nome: 400', async () => {
    const res = await request(app).post('/api/hospedes')
      .send({ email: 'ana@email.com' })
    expect(res.status).toBe(400)
    expect(res.body.erro).toBe('Nome obrigatório')
  })

  it('e-mail sem @: 400', async () => {
    const res = await request(app).post('/api/hospedes')
      .send({ nome: 'Ana', email: 'ana.email.com' })
    expect(res.status).toBe(400)
    expect(res.body.erro).toBe('E-mail inválido')
  })
})
```

### 7 · API: cancelamento de reserva

```js
// src/cancelarApp.test.js
import request from 'supertest'
import { describe, it, expect } from 'vitest'
import { app } from './cancelarApp.js'

describe('DELETE /api/reservas/:id', () => {
  it('cancela a reserva 1: 204', async () => {
    const res = await request(app).delete('/api/reservas/1')
    expect(res.status).toBe(204)
  })

  it('cancelar a reserva 1 de novo: 404', async () => {
    const res = await request(app).delete('/api/reservas/1')
    expect(res.status).toBe(404)
  })

  it('reserva inexistente: 404 com mensagem', async () => {
    const res = await request(app).delete('/api/reservas/999')
    expect(res.status).toBe(404)
    expect(res.body.erro).toBe('Reserva não encontrada')
  })
})
```

**Por que a ordem importa:** o primeiro teste **remove** a reserva 1 da lista, e o segundo depende disso. Os testes compartilham o mesmo estado. Em projetos reais, o ideal é recriar os dados antes de cada teste (com `beforeEach`), para que um teste não dependa do outro.

### 8 · API: período da reserva

**a) e b)**

```js
// src/periodoApp.test.js
import request from 'supertest'
import { describe, it, expect } from 'vitest'
import { app } from './periodoApp.js'

describe('POST /api/reservas · RN18', () => {
  it('check-out antes do check-in: 400', async () => {
    const res = await request(app).post('/api/reservas').send({
      quarto: 12, checkin: '2030-03-12', checkout: '2030-03-10',
    })
    expect(res.status).toBe(400)
    expect(res.body.erro).toBe('Período inválido')
  })

  it('check-in e check-out na mesma data: 400', async () => {
    const res = await request(app).post('/api/reservas').send({
      quarto: 12, checkin: '2030-03-12', checkout: '2030-03-12',
    })
    expect(res.status).toBe(400)
    expect(res.body.erro).toBe('Período inválido')
  })
})
```

**O que acontece hoje:** as noites dão −2 (ou 0), e a `calcularTotal` lança um erro que a rota não trata. A API responde **500** (erro interno) em vez de 400, então os dois testes **falham** e revelam o defeito.

**c)**

```js
// src/periodoApp.js
import express from 'express'
import { calcularTotal } from './reservas.js'

export const app = express()
app.use(express.json())

const DIA = 24 * 60 * 60 * 1000

app.post('/api/reservas', (req, res) => {
  const checkin = new Date(req.body.checkin)
  const checkout = new Date(req.body.checkout)
  if (checkin < new Date())
    return res.status(400).json({ erro: 'Data no passado' })
  if (checkout <= checkin)
    return res.status(400).json({ erro: 'Período inválido' })
  const noites = (checkout - checkin) / DIA
  const total = calcularTotal(262.5, noites)
  res.status(201).json({ quarto: req.body.quarto, total })
})
```

### 9 · Componente: aceite dos termos

```jsx
// src/AceiteTermos.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import { AceiteTermos } from './AceiteTermos'

describe('<AceiteTermos />', () => {
  beforeEach(() => render(<AceiteTermos />))

  it('botão começa desabilitado', () => {
    expect(screen.getByRole('button', { name: 'Reservar' })).toBeDisabled()
  })

  it('marcar os termos habilita o botão', async () => {
    await userEvent.click(screen.getByLabelText('Li e aceito os termos'))
    expect(screen.getByRole('button', { name: 'Reservar' })).toBeEnabled()
  })

  it('confirma a reserva após aceitar os termos', async () => {
    await userEvent.click(screen.getByLabelText('Li e aceito os termos'))
    await userEvent.click(screen.getByRole('button', { name: 'Reservar' }))
    expect(screen.getByText('Reserva confirmada!')).toBeInTheDocument()
  })
})
```

### 10 · Componente: contador de hóspedes

```jsx
// src/ContadorHospedes.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import { ContadorHospedes } from './ContadorHospedes'

describe('<ContadorHospedes /> (RN19)', () => {
  beforeEach(() => render(<ContadorHospedes />))

  const adicionar = () => screen.getByRole('button', { name: 'Adicionar hóspede' })
  const remover = () => screen.getByRole('button', { name: 'Remover hóspede' })

  it('começa com 1 hóspede', () => {
    expect(screen.getByText('Hóspedes: 1')).toBeInTheDocument()
  })

  it('não fica abaixo de 1 (limite mínimo)', async () => {
    await userEvent.click(remover())
    expect(screen.getByText('Hóspedes: 1')).toBeInTheDocument()
  })

  it('chega a 4 hóspedes', async () => {
    for (let i = 0; i < 3; i++) await userEvent.click(adicionar())
    expect(screen.getByText('Hóspedes: 4')).toBeInTheDocument()
  })

  it('não passa de 4 (limite máximo)', async () => {
    for (let i = 0; i < 5; i++) await userEvent.click(adicionar())
    expect(screen.getByText('Hóspedes: 4')).toBeInTheDocument()
  })
})
```