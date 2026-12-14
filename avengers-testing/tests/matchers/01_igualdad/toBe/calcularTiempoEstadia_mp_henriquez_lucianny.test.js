const {calcularTiempoEstadia} = 
    require('../../../../src/matchers/01_igualdad/toBe/calcularTiempoEstadia_mp_henriquez_lucianny');
describe('Calculo de tiempo de estadia', () => {    
    test('Calculo los minutos de estacionamiento', () => {
        const saldo = 100;
        const costo = 5;
        const resultado = 
            calcularTiempoEstadia(saldo, costo);
        expect(resultado).toBe(17);
    });
        test('Calculo los minutos de estacionamiento con reserva', () => {
        const resultado = 
        calcularTiempoEstadia(20, 5);
        expect(resultado).toBe(1);
    });
        test('Calculo los minutos de estacionamiento con reserva insuficiente', () => {
        const resultado = 
            calcularTiempoEstadia(10,5);
        expect(resultado).toBe(0);
    });
});