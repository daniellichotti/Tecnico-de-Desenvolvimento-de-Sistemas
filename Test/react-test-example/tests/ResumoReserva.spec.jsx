import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import { ResumoReserva } from '../src/components/ResumoReserva'

describe('<ResumoReserva/>', () => {
    beforeEach(() => render(<ResumoReserva diaria={200}/>))

    it('mostra o total de 1 noite', () => {
        expect(screen.getByText('Total: R$ 200')).toBeInTheDocument()
    })

    it('Aplica 10% de desconto ao marcar fidelidade', async () => {
        await userEvent.click(screen.getByLabelText("Cliente fidelidade"))
        expect(screen.getByText('Total: R$ 180')).toBeInTheDocument()
    })

    it('Avisa quando o campo noites está vazio', async () => {
        await userEvent.clear(screen.getByLabelText("Noites"))
        expect(screen.getByText('Informe ao menos 1 noite')).toBeInTheDocument()
    })
})