function buscarEspacio(
    espacios, codigo){
        const espacio = espacios.find(elemento=>elemento.codigo===codigo)

        return espacio || null;
}
module.exports={buscarEspacio};