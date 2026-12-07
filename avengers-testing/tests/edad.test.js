const {calcularEdad} 
        = require('../src/edad')
test('edad', () => {
    const resultado =
        calcularEdad(2026, 2005);
    expect(resultado).toBe(21);
});