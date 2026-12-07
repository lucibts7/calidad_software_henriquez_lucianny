function costoTotalEstacionamiento(
    horas,
    tarifaHora, impuesto) {
        const subtotal =
            horas * tarifaHora;
        const total =
            subtotal + (subtotal * impuesto);
        return total;

}

module.exports = {costoTotalEstacionamiento};
