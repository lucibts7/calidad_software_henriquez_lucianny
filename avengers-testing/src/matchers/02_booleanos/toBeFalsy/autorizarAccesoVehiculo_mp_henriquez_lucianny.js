function autorizarAccesoVehiculo(
    saldo, barrera) {
    return saldo >= 50 && 
            barrera >= 50;
}
module.exports = { autorizarAccesoVehiculo };