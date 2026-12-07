function calcularAntiguedadVehiculo(
    anioActual,
    anioFabricacion) {
        const antiguedad = anioActual - anioFabricacion;
        return antiguedad;
}

module.exports = {calcularAntiguedadVehiculo};
