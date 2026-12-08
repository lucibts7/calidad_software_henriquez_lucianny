const {autorizarIngresoVehiculo} = 
    require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarIngresoVehiculo_mp_henriquez_lucianny');
describe('Autorización de ingreso de vehículos', () => {
    test('Autoriza el ingreso si el vehículo tiene suficiente saldo y espacios libres', () => {
        const saldo = 60;
        const espaciosLibres = 80;
        const bloqueado = false;

        const resultado = autorizarIngresoVehiculo(
            saldo, espaciosLibres, bloqueado);
        expect(resultado).toBeTruthy();
    });
});