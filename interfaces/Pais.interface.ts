//Las interfaces permiten definen estructura base de un objeto,(atributos, metodos)
interface Pais {
    nombre: string,
    capital: string,
    moneda: string,
    ciudades: string[],
    datosDemograficos: {
        poblacion: number,
        densidadPoblacional: number
    }, 
    datosEconomicos?: {
        pib: string,
        ingresoPerCapita: string,
        gini: number
    }
}

export default Pais;
