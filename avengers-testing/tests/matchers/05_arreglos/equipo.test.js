const {obtenerHeroesDisponibles, obtenerObjetosHeroesDisponibles} = require('../../../src/matchers/05_arreglos/equipo.js');

describe('Prueba Obtener Heroes Disponibles', () => {
    test('Incluye Thor entre los heroes disponibles', () => {
        const heroes = [
            {nombre: 'Thor', energia:90, ocupado: false},
            {nombre: 'Hulk', energia:80, ocupado: true},
            {nombre: 'Iron Man', energia:70, ocupado: false},
        ]
        const resultado = obtenerHeroesDisponibles(heroes);
        //resultado=['Thor', 'Iron Man']
        console.log(resultado);
        expect(resultado).toContain('Thor');
    });
});    
describe('Prueba Obtener Objetos Heroes Disponibles', () => {
    test('Incluye Thor entre los heroes disponibles', () => {
        const heroes = [
            {nombre: 'Thor', energia:90, ocupado: false},
            {nombre: 'Hulk', energia:80, ocupado: true},
            {nombre: 'Iron Man', energia:70, ocupado: false},
        ]
        const resultado = obtenerObjetosHeroesDisponibles(heroes);
        //resultado=['Thor', 'Iron Man']
        console.log(resultado);
        expect(resultado).toContainEqual(
            {nombre: 'Thor', energia:90, ocupado: false});
    });
    test('Determinar tamaño del arreglo', () => {
        const heroes = [
            {nombre: 'Thor', energia:90, ocupado: false},
            {nombre: 'Hulk', energia:80, ocupado: true},
            {nombre: 'Iron Man', energia:70, ocupado: false},
        ]
        const resultado = obtenerObjetosHeroesDisponibles(heroes);
        //resultado=['Thor', 'Iron Man']
        console.log(resultado);
        expect(resultado).toHaveLength(2);
    });
});
