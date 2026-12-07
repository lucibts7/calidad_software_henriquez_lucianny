const {liberarCupos} 
        = require('../src/liberarCupos_mp_henriquez_lucianny');

test('liberarCupos', () => {
    const resultado =
        liberarCupos(100, 5);
    expect(resultado).toBe(105);
});

test('Calcular la liberacion de cupos', () => {
    const resultado =
        liberarCupos(80, 10);
    expect(resultado).toBe(90);
});