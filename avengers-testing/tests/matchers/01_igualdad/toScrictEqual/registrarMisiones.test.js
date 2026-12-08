const { registrarMisiones } = require('../../../../src/matchers/01_igualdad/toScrictEqual/registrarMisiones.js');
describe('Registro de misiones', () =>{
    test('Se registra una mision con nombre, dificultad y descipcion', () => {
        const nombre = 'Mision de prueba';
        const dificultad = 5;
        const descripcion = 'Descripcion de prueba';
        const resultado = registrarMisiones(
            nombre, dificultad, descripcion);
            expect(resultado).toStrictEqual({
                nombre: "Mision de prueba",
                dificultad: 5,
                descripcion: "Descripcion de prueba",
                completada: false,
                recompensa: 500
            });
    });
})