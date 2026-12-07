const {recargarEnergia} 
        = require('../src/recargarEnergia');

test('recargarEnergia', () => {
    const resultado =
        recargarEnergia(100, 5);
    expect(resultado).toBe(105);
});

test('Calcular la recarga de energia', () => {
    const resultado =
        recargarEnergia(80, 10);
    expect(resultado).toBe(90);
});

