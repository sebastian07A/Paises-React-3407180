import pais from "../interfaces/Pais.interface.js";

//la lista de paises que se va a mostrar 
export const listaPaises = [] = [
    {
        nombre: "Colombia",
        capital: "Bogotá",
        moneda: "COP",
        ciudades: [
            "Bogotá",
            "Medellín",
            "Cali",
            "Barranquilla"
        ],
        datosDemograficos: {
            poblacion: 50_000_000,
            densidadPoblacional: 46.84
        },
        datosEconomicos: {
            ingresoPerCapita: "7900 USD",
            gini: 0.531,
            pib: "539B USD",

        }
    },
    {
        nombre:  "España",
        capital: "Madrid",
        moneda: "EUR",
        ciudades: [
            "Madrid",
            "Barcelona",
            "Valencia"
        ],
        datosDemograficos: {
            poblacion: 47_000_000,
            densidadPoblacional: 94.2
        },
        datosEconomicos: {
            ingresoPerCapita: "7900 USD",
            gini: 0.531,
            pib: "539B USD",

        }
    },
    {
        nombre: "México",
        capital: "Ciudad de México",
        moneda: "MXN",
        ciudades: [
            "Ciudad de México",
            "Guadalajara",
            "Monterrey"
        ],
        datosDemograficos: {
            poblacion: 126_000_000,
            densidadPoblacional: 65.6
        },
        datosEconomicos: {
            ingresoPerCapita: "12000 USD",
            gini: 0.478,
            pib: "1.3T USD"
        }
    },
    {
        nombre: "Chile",
        capital: "Santiago",
        moneda: "CLP",
        ciudades: [
            "Santiago",
            "Puerto Montt",
            "Valparaíso"
        ],
        datosDemograficos: {
            poblacion: 19_000_000,
            densidadPoblacional: 25.1
        },
        datosEconomicos: {
            ingresoPerCapita: "15000 USD",
            gini: 0.458,
            pib: "280B USD"
        }
    },
    {
        nombre: "Peru",
        capital: "Lima",
        moneda: "PEN",
        ciudades: [
            "Lima",
            "Arequipa",
            "Trujillo"
        ],
        datosDemograficos: {
            poblacion: 33_000_000,
            densidadPoblacional: 25.1
        },
        datosEconomicos: {
            ingresoPerCapita: "12000 USD",
            gini: 0.458,
            pib: "280B USD"
        }
    }
]

