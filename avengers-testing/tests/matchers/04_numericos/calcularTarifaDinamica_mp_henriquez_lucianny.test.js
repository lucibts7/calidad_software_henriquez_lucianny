const { calcularTarifaDinamica, calcularRecaudacionDiaria, procesarLecturaSensor} = require('../../../src/matchers/04_numericos/calcularTarifaDinamica_mp_henriquez_lucianny.js');

describe('Prueba de mayor de la tarifa dinámica', () => {
    test('Prueba de mayor que', () => {
        const resultado = calcularTarifaDinamica(100,4,true);
        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(200);

    });

    test('Prueba de menor que', () => {
        const resultado = calcularTarifaDinamica(20,4,true);
        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqual(1000);
    });
});


describe('Recaudación diaria', () => {
    test('Cercano', () => {
        const resultado = calcularRecaudacionDiaria(
            0.1,0.2,0.3);
        expect(resultado).toBeCloseTo(0.6,5);
    });
});

describe('Procesar lectura de sensor', () => {
    test('Recibir número', () => {
        const resultado = procesarLecturaSensor(
            "20.5");
        expect(resultado).toBe(20.5);
    });
    test('Recibir NaN', () => {
        const resultado = procesarLecturaSensor(
            "ERROR_SENSOR");
        expect(resultado).toBeNaN();
    });
});