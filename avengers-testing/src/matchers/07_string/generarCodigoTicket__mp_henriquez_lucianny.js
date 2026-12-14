function generarCodigoTicket(
    nivel, numeroTicket){
        const numero = String(numeroTicket).padStart(4, '0')
        return `PARK-${nivel.toUpperCase()}-${numero}`;
}

function transferirSaldo(
    saldoOrigen,
    saldoDestino,
    cantidad
){
    if (cantidad<=0){
        throw new Error ('La cantidad debe de ser mayor a cero')
    }
    if (cantidad>saldoOrigen){
        throw new Error ('Saldo insuficiente')
    }
    if (saldoDestino + cantidad>100){
        throw new Error ('Capacidad maxima superada')
    }
    return {
        saldoOrigen: saldoOrigen - cantidad,
        saldoDestino: saldoDestino + cantidad
    }
}

module.exports = {generarCodigoTicket, transferirSaldo};