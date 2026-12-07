const {costoTotalCombustible} 
        = require('../src/costoCombustible');

test('costoTotalCombustible', () => {
    const resultado =
        costoTotalCombustible(55, 10, 0.1);
    expect(resultado).toBe(605);
});

test('Calcular el costo total del combustible', () => {
    const resultado =
        costoTotalCombustible(80, 10, 0.1);
    expect(resultado).toBe(880);
});

