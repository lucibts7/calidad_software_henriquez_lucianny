const {registrarTicket} = 
    require('../../../../src/matchers/01_igualdad/toScrictEqual/registrarTicket_mp_henriquez_lucianny');
describe('Registro de tickets', () => {
    test('Registrar un ticket con placa, zona y descripción', () => {
        const placa = 'Ticket de prueba';
        const zona = 5;
        const descripcion = 'Descripción de prueba';

        const resultado = registrarTicket(
            placa, zona, descripcion);
        expect(resultado).toStrictEqual({
            placa:"Ticket de prueba",
            zona:5,
            descripcion:"Descripción de prueba",
            pagado: false,
            recargo: 500
        });
    });
});