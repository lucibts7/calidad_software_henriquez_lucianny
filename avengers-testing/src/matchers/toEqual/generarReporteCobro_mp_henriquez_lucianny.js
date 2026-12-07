function generarReporteCobro(
    montoInicial, 
    porcentajeDescuento
) {
    const montoDescontado = 
        montoInicial * (porcentajeDescuento / 100);
    const montoRestante = 
        montoInicial - montoDescontado;
    return {
        montoInicial,
        porcentajeDescuento,
        montoDescontado,
        montoRestante
    };
}
module.exports = { generarReporteCobro };