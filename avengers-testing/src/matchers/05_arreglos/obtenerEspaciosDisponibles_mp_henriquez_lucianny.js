function obtenerEspaciosDisponibles(
    espacios){
        return espacios.filter(espacio=>
            espacio.saldo>=50 && !espacio.ocupado
        ).map(espacio=>espacio.codigo);
}

function obtenerObjetosEspaciosDisponibles(
    espacios){
        return espacios.filter(espacio=>
            espacio.saldo>=50 && !espacio.ocupado
        );
}

module.exports = {obtenerEspaciosDisponibles, 
    obtenerObjetosEspaciosDisponibles};