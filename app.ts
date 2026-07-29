

import imprimirCiudades, {
    imprimirPais,
    imprimirCapital,
    imprimirDatosBasicosPais
}
    from './funciones/funcionesChalk.js';
import {listaPaises}
    from './data/listaPaises.js';
import pais
    from './interfaces/Pais.interface.js';
import chalk from 'chalk';


//recorrer paises:
listaPaises.forEach((pais: pais) => { 
    imprimirPais(pais.nombre);
    imprimirDatosBasicosPais("Capital", pais.capital);
    imprimirCiudades(pais.ciudades);
    imprimirDatosBasicosPais(chalk.
        bgCyanBright.
        black("datosDemograficos"),
        `${pais.datosDemograficos.poblacion} habitantes, 
        densidad poblacional: ${pais.datosDemograficos.densidadPoblacional} hab/km2)`);
        
    console.log("--------------------------------------------------")
})