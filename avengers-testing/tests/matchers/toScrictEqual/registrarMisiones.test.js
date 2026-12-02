const {registrarMisiones} = 
    require('../../../src/matchers/toScrictEqual/registrarMisiones');
describe('Registro de misiones', () => {
    test('Registrar una misión con nombre, dificultad y descripción', () => {
        const nombre = 'Misión de prueba';
        const dificultad = 5;
        const descripcion = 'Descripción de prueba';

        const resultado = registrarMisiones(
            nombre, dificultad, descripcion);
        expect(resultado).toStrictEqual({
            nombre:"Misión de prueba",
            dificultad:5,
            descripcion:"Descripción de prueba",
            completada: false,
            recompensa: 500
        });
    });
});       