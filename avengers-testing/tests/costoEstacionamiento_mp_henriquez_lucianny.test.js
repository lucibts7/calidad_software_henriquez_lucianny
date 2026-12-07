const {costoTotalEstacionamiento} 
        = require('../src/costoEstacionamiento_mp_henriquez_lucianny');

test('costoTotalEstacionamiento', () => {
    const resultado =
        costoTotalEstacionamiento(55, 10, 0.1);
    expect(resultado).toBe(605);
});

test('Calcular el costo total del estacionamiento', () => {
    const resultado =
        costoTotalEstacionamiento(80, 10, 0.1);
    expect(resultado).toBe(880);
});