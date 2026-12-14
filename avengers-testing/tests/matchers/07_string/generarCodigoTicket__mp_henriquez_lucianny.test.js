const { generarCodigoTicket, transferirSaldo} = require('../../../src/matchers/07_string/generarCodigoTicket__mp_henriquez_lucianny');

describe('Prueba generar código ticket', () => {
    test('El código comienza con PARK', () => {
        const resultado = generarCodigoTicket('alta', 25);
        console.log(resultado)
        expect(resultado).toMatch(/^PARK/);
    });
});

describe('Transferencia de saldo', () => {
    test('Transferencia saldo correctamente', () => {
        const resultado = transferirSaldo(80, 40, 20);
        console.log(resultado)
        expect(resultado).toEqual({
            saldoOrigen: 60,
            saldoDestino: 60
        });
    });
    test('Rechaza una transferencia de cero unidades', () => {
        expect(()=> {
            transferirSaldo(20,40,-30)
        }).toThrow('La cantidad debe de ser mayor a cero')
    });
    test('Rechaza una transferencia con saldo insuficiente', () => {
        expect(()=> {
            transferirSaldo(20,40,30)
        }).toThrow('Saldo insuficiente')
    });
    test('Impide superar la capacidad maxima', () => {
        expect(()=> {
            transferirSaldo(80,90,20)
        }).toThrow('Capacidad maxima superada')
    });
    test('Comprueba el tipo de excepcion', () => {
        expect(()=> {
            transferirSaldo(80,90,20)
        }).toThrow(Error)
    });
});