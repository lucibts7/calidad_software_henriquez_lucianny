const { buscarArmadura, obtenerEnergia } = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia.js');

describe('Prueba de buscar Heroe', () => {
    test('Buscar y mostrar energia undefined', () => {
        const heroes = [
            {nombre: "IronMan", modelo: 'X35', energia: 80},
            {nombre: "Thor", modelo: 'Z54', energia: 70},
            {nombre: "Loki", modelo: 'X75', energia: 80},
        ];
        const nombreHeroe = 'Thanos';
        const resultado = obtenerEnergia(heroes, nombreHeroe);
        expect(resultado).toBeUndefined();
    });
    test('Buscar y mostrar energia defined', () => {
        const heroes = [
            {nombre: "IronMan", modelo: 'X35', energia: 80},
            {nombre: "Thor", modelo: 'Z54', energia: 70},
            {nombre: "Loki", modelo: 'X75', energia: 80},
        ];
        const nombreHeroe = 'IronMan';
        const resultado = obtenerEnergia(heroes, nombreHeroe);
        expect(resultado).toBeDefined();
    });
});