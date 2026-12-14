const {generarFichaEspacio} = require('../../../src/matchers/06_objetos/generarFichaEspacio_mp_henriquez_lucianny.js');

describe('Prueba generar ficha espacio', () => {
    test('Contiene la propiedad zona', () => {
        const resultado = generarFichaEspacio('Zona A', 90);
        console.log(resultado);
        expect(resultado).toHaveProperty('zona');
    });
    test('Comprueba los sensores por valores de las propiedades', () => {
        const resultado = generarFichaEspacio('Zona B', 80);
        console.log(resultado);
        expect(resultado).toMatchObject(
            {
                estado: 'OPERATIVA',
                sensores:{
                    camara: true
                }
            }
        );
    });
});