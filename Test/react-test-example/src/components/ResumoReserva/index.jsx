import { useState } from "react";




export function ResumoReserva({ diaria }) {
    const [noites, setNoites] = useState(1)
    const [fidelidade, setFidelidade] = useState(false)
    const resumo = noites > 0 
    ? `Total: R$ ${calcularTotal(diaria, noites, fidelidade)}`
    : 'Informe ao menos 1 noite'

    function calcularTotal(diarias, noites, fidelide) {
    if(fidelide && noites > 7) {
        return (diarias * noites) * 0.75
    }
    else if(fidelide || noites >= 7) {
        return (diarias * noites) * 0.9
    }
    else {
        return diarias * noites
    }
}

    return (
        <form>
            <label>Noites
                <input type="number" value={noites} onChange={(e) => setNoites(Number(e.target.value))}/>
            </label>

            <label>
                <input type="checkbox" checked={fidelidade} onChange={(e) => setFidelidade(e.target.checked)}/>
                Cliente fidelidade
            </label>

            <p>{resumo}</p>
        </form>
    )
}