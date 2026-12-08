const {autorizarCapitanAmerica} = 
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
describe('Autorización de mision de Capitán América', () => {
    test('Esperar Negativa de Autorización Capitán América', () => {
        const energia = 60;
        const escudo=40;
        const resultado = autorizarCapitanAmerica(
            energia, escudo);
        expect(resultado).toBeFalsy();
    });
});       