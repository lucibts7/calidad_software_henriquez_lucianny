function generarFichaEspacio(
    zona, saldo){
        return {
            zona: zona,
            saldo,
            sensores: {
                camara: saldo>= 30,
                barrera: saldo>= 20,
                sensorPiso: saldo>=40
            },
            estado: saldo >= 50 ? 'OPERATIVA' :'RECARGA'
        }
}

module.exports = {generarFichaEspacio};