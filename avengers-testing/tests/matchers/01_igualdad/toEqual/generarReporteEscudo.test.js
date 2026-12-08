const {generarReporteEscudo} = 
    require('../../../../src/matchers/01_igualdad/toEqual/generarReporteEscudo');
describe('Generar reporte de escudo', () => {
    test('Generar reporte de escudo con 100 de daño inicial y 50% de absorción', () => {
        const danioInicial = 100;
        const porcentajeAbsorcion = 50;
        const resultado = generarReporteEscudo(
            danioInicial, porcentajeAbsorcion);
        expect(resultado).toEqual({
            danioInicial,
            porcentajeAbsorcion,
            danioAbsorbido: 50,
            danioRestante: 50
        });
    });
});       