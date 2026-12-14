const { buscarEspacio, obtenerSaldoEspacio } = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerSaldoEspacio_mp_henriquez_lucianny.js');

describe('Prueba de buscar vehículo', () => {
    test('Buscar y mostrar saldo undefined', () => {
        const vehiculos = [
            {placa: "ABC123", codigo: 'A01', saldo: 80},
            {placa: "DEF456", codigo: 'B02', saldo: 70},
            {placa: "GHI789", codigo: 'C03', saldo: 80},
        ];
        const placaVehiculo = 'XYZ000';
        const resultado = obtenerSaldoEspacio(vehiculos, placaVehiculo);
        expect(resultado).toBeUndefined();
    });
    test('Buscar y mostrar saldo defined', () => {
        const vehiculos = [
            {placa: "ABC123", codigo: 'A01', saldo: 80},
            {placa: "DEF456", codigo: 'B02', saldo: 70},
            {placa: "GHI789", codigo: 'C03', saldo: 80},
        ];
        const placaVehiculo = 'ABC123';
        const resultado = obtenerSaldoEspacio(vehiculos, placaVehiculo);
        expect(resultado).toBeDefined();
    });
});