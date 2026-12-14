function calcularTarifaDinamica(
    tarifaBase, cantidadHorasPico, hayCongestion){
        let tarifa=tarifaBase+cantidadHorasPico*25;
        if(hayCongestion){
            tarifa*=1.5;
        }
        return tarifa;
    }
function calcularRecaudacionDiaria(
    zonaPrincipal,
    zonaSecundaria,
    zonaAuxiliar
){
    return zonaPrincipal+
        zonaSecundaria+
        zonaAuxiliar
}

function procesarLecturaSensor(lectura){
    return Number(lectura);
}

module.exports = {calcularTarifaDinamica, calcularRecaudacionDiaria, procesarLecturaSensor};