export function calcularTotal(diarias, noites, fidelide) {
    if(fidelide && noites > 7) {
        return (diarias * noites) * 0.75
    }
    else if(fidelide || noites > 7) {
        return (diarias * noites) * 0.9
    }
    else {
        return diarias * noites
    }
}