function registrarTicket(placa, zona, descripcion) {
    return {
        placa: placa,
        zona: zona,
        descripcion: descripcion,
        pagado: false,
        recargo:zona * 100
    };
}
module.exports = { registrarTicket };