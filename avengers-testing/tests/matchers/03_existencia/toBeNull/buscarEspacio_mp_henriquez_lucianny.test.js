const {buscarEspacio} = 
    require('../../../../src/matchers/03_existencia/toBeNull/buscarEspacio_mp_henriquez_lucianny');
describe('Prueba de buscar espacio', () => {
    test('Buscar espacio que devuelva null', () => {
        const espaciosAEvaluar = [
            {placa:"ABC123", codigo:"A01", saldo:80},
            {placa:"DEF456", codigo:"B02", saldo:70},
            {placa:"GHI789", codigo:"C03", saldo:80},
        ];
        const codigoABuscar = 'Z99';
        const resultado = buscarEspacio(
            espaciosAEvaluar, codigoABuscar);
        expect(resultado).toBeNull();
    });
});