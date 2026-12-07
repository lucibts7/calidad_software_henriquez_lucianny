function calcularCuposDisponibles(
    cuposIniciales,
    cantidadVehiculos,
    cuposPorVehiculo) {
        const cuposOcupados = cantidadVehiculos * cuposPorVehiculo;
        const cuposRestantes = cuposIniciales - cuposOcupados;
        return cuposRestantes;
}

module.exports = {calcularCuposDisponibles};