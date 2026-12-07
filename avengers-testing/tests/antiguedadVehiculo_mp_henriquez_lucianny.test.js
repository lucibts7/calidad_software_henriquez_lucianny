const {calcularAntiguedadVehiculo} 
        = require('../src/antiguedadVehiculo_mp_henriquez_lucianny')
test('antiguedadVehiculo', () => {
    const resultado =
        calcularAntiguedadVehiculo(2026, 2005);
    expect(resultado).toBe(21);
});