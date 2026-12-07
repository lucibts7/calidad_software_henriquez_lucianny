const {calcularCuposDisponibles} 
        = require('../src/cupos_mp_henriquez_lucianny');

test('calcularCuposDisponibles', () => {
    const resultado =
        calcularCuposDisponibles(100, 5, 10);
    expect(resultado).toBe(50);
});

test('calcula los cupos de un turno normal', () => {
    const resultado =
        calcularCuposDisponibles(100, 3, 15);
    expect(resultado).toBe(55);
});


test('calcula los cupos de un turno de madrugada', () => {
    const resultado =
        calcularCuposDisponibles(80, 2, 10);
    expect(resultado).toBe(60);
});