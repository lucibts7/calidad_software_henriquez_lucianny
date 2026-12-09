const {generarFichaArmadura} = require('../../../src/matchers/06_objetos/fichaArmadura.js');

describe('Prueba Generar Ficha Armadura', () => {
    test('Contiene la propiedad modelo', () => {
        const resultado = generarFichaArmadura('Mark 85', 90);
        console.log(resultado);
        expect(resultado).toHaveProperty('modelo');
    });
    test('Compreuba los sistemas por valores de la propiedades', () => {
        const resultado = generarFichaArmadura('Mark 90', 80);
        console.log(resultado);
        expect(resultado).toMatchObject(
            {
                estado: 'OPERATIVA',
                sistemas:{
                    vuelo: true
                }
            }
        );
    });
});    