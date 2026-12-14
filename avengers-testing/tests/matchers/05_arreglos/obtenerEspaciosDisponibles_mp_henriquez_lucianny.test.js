const {obtenerEspaciosDisponibles, obtenerObjetosEspaciosDisponibles} = require('../../../src/matchers/05_arreglos/obtenerEspaciosDisponibles_mp_henriquez_lucianny.js');

describe('Prueba obtener espacios disponibles', () => {
    test('Incluye A01 entre los espacios disponibles', () => {
        const espacios = [
            {codigo: 'A01', saldo:90, ocupado: false},
            {codigo: 'B02', saldo:80, ocupado: true},
            {codigo: 'C03', saldo:70, ocupado: false},
        ]
        const resultado = obtenerEspaciosDisponibles(espacios);
        console.log(resultado);
        expect(resultado).toContain('A01');
    });
});
describe('Prueba obtener objetos espacios disponibles', () => {
    test('Incluye A01 entre los espacios disponibles', () => {
        const espacios = [
            {codigo: 'A01', saldo:90, ocupado: false},
            {codigo: 'B02', saldo:80, ocupado: true},
            {codigo: 'C03', saldo:70, ocupado: false},
        ]
        const resultado = obtenerObjetosEspaciosDisponibles(espacios);
        console.log(resultado);
        expect(resultado).toContainEqual(
            {codigo: 'A01', saldo:90, ocupado: false});
    });
    test('Determinar tamaño del arreglo', () => {
        const espacios = [
            {codigo: 'A01', saldo:90, ocupado: false},
            {codigo: 'B02', saldo:80, ocupado: true},
            {codigo: 'C03', saldo:70, ocupado: false},
        ]
        const resultado = obtenerObjetosEspaciosDisponibles(espacios);
        console.log(resultado);
        expect(resultado).toHaveLength(2);
    });
});