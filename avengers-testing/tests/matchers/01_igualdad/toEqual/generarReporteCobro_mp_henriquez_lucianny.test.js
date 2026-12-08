const {generarReporteCobro} = 
    require('../../../../src/matchers/01_igualdad/toEqual/generarReporteCobro_mp_henriquez_lucianny');
describe('Generar reporte de cobro', () => {
    test('Generar reporte de cobro con 100 de monto inicial y 50% de descuento', () => {
        const montoInicial = 100;
        const porcentajeDescuento = 50;
        const resultado = generarReporteCobro(
            montoInicial, porcentajeDescuento);
        expect(resultado).toEqual({
            montoInicial,
            porcentajeDescuento,
            montoDescontado: 50,
            montoRestante: 50
        });
    });
});