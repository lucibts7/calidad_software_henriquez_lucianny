const {autorizarAccesoVehiculo} = 
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarAccesoVehiculo_mp_henriquez_lucianny');
describe('Autorización de acceso de vehículo', () => {
    test('Esperar negativa de autorización de acceso de vehículo', () => {
        const saldo = 60;
        const barrera = 40;
        const resultado = autorizarAccesoVehiculo(
            saldo, barrera);
        expect(resultado).toBeFalsy();
    });
});