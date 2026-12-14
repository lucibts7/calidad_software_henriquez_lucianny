function obtenerSaldoEspacio(
    vehiculos, placa){
        const vehiculo =vehiculos.find(vehiculo=> vehiculo.placa=== placa)
        return vehiculo?.saldo;
    }

module.exports = {obtenerSaldoEspacio};