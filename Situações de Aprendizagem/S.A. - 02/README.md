# Exercícios · Criação de código de testes

**Teste de Sistemas (TEC0125.02) · Estudo de caso: ReservaFácil**

> Para cada exercício, escreva o arquivo de teste completo: imports, `describe` e `it`. Use **Vitest** e siga o padrão **AAA** (Arrange, Act, Assert).
> Ferramentas: **Vitest** (unitário) · **Supertest** (testes de integração da API em Fastify) · **React Testing Library + user-event** (componentes).

| Nº | Tema | Técnica / ferramenta |
|---|---|---|
| 1 | Taxa de limpeza | valor limite · `toThrow` |
| 2 | Faixa etária do hóspede | partição de equivalência + valor limite · `it.each` |
| 3 | Estacionamento | tabela de decisão · `it.each` |
| 4 | Do caso de teste ao código | roteiro → teste automatizado |
| 5 | Horário de check-in | achar o defeito, provar com testes e corrigir |
| 6 | Cadastro de hóspede | integração · API Fastify (POST) · Supertest |
| 7 | Cancelamento de reserva | integração · API Fastify (DELETE) · Supertest |
| 8 | Período da reserva | integração · API Fastify · achar o defeito, provar e corrigir |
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
import Fastify from 'fastify'

export const app = Fastify()

let proximoId = 1

app.post('/api/hospedes', async (request, reply) => {
  const { nome, email } = request.body
  if (!nome) return reply.code(400).send({ erro: 'Nome obrigatório' })
  if (!email || !email.includes('@'))
    return reply.code(400).send({ erro: 'E-mail inválido' })
  return reply.code(201).send({ id: proximoId++, nome, email })
})
```

Escreva os testes de integração com **Vitest + Supertest** para **três cenários**:

1. dados corretos → status 201, com o `nome` no corpo e um `id` definido;
2. sem nome → status 400 e mensagem `'Nome obrigatório'`;
3. e-mail sem `@` → status 400 e mensagem `'E-mail inválido'`.

> Dica: com Fastify, chame `await app.ready()` antes dos testes (no `beforeAll`) e passe `app.server` para o Supertest: `request(app.server)`. Não é preciso `listen`. Feche o app no fim com `app.close()`.

---

## 7 · API: cancelamento de reserva (DELETE)

```js
// src/cancelarApp.js
import Fastify from 'fastify'

export const app = Fastify()

const reservas = [{ id: 1, quarto: 12 }, { id: 2, quarto: 15 }]

app.delete('/api/reservas/:id', async (request, reply) => {
  const i = reservas.findIndex((r) => r.id === Number(request.params.id))
  if (i === -1) return reply.code(404).send({ erro: 'Reserva não encontrada' })
  reservas.splice(i, 1)
  return reply.code(204).send()
})
```

Escreva os testes de integração com **Vitest + Supertest**:

1. cancelar a reserva 1 → status **204**;
2. cancelar a reserva 1 **de novo** → status **404**, porque ela já foi removida;
3. cancelar a reserva 999 → status 404 e mensagem `'Reserva não encontrada'`.

Explique em uma frase por que a **ordem** dos testes 1 e 2 importa aqui.

---

## 8 · API: período da reserva (achar o defeito, provar e corrigir)

Regra RN18: se a data de **check-out não for depois** da data de **check-in**, a API deve responder **400** com `{ erro: 'Período inválido' }`.

```js
// src/periodoApp.js
import Fastify from 'fastify'
import { calcularTotal } from './reservas.js'

export const app = Fastify()

const DIA = 24 * 60 * 60 * 1000

app.post('/api/reservas', async (request, reply) => {
  const checkin = new Date(request.body.checkin)
  const checkout = new Date(request.body.checkout)
  if (checkin < new Date())
    return reply.code(400).send({ erro: 'Data no passado' })
  const noites = (checkout - checkin) / DIA
  const total = calcularTotal(262.5, noites)
  return reply.code(201).send({ quarto: request.body.quarto, total })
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