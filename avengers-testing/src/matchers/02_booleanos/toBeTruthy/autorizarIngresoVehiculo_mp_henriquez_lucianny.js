function autorizarIngresoVehiculo(saldo, espaciosLibres, bloqueado) {
    return saldo >= 50 && 
            espaciosLibres >= 50 
            && !bloqueado;
}
module.exports = { autorizarIngresoVehiculo };