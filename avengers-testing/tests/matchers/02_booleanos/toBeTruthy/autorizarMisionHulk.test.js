const {autorizarMisionHulk} = 
    require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarMisionHulk');
describe('Autorización de misiones de Hulk', () => {
    test('Autoriza la misión si Hulk tiene suficiente energía y control emocional', () => {
        const energia = 60;
        const controlEmocional = 80;
        const lesionado = false;

        const resultado = autorizarMisionHulk(
            energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});       