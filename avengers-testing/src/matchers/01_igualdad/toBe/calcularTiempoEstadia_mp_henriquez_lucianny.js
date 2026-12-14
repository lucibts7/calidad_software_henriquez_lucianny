function calcularTiempoEstadia(
    saldoDisponible, costoPorMinuto) {
    const reserva=15;
    if(saldoDisponible <= reserva){
        return 0;
    }
    const saldoUtilizable = 
            saldoDisponible - reserva;
    return Math.floor(
        saldoUtilizable / costoPorMinuto);
}
module.exports = {calcularTiempoEstadia};