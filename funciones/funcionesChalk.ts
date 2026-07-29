import chalk from "chalk";

export const imprimirPais = (nombrepais: string) => {
    console.log(
        chalk.
            bgBlueBright.
            red.
            italic(
                nombrepais.toUpperCase()
            )
    )
}

export const imprimirCapital = (capitalpais: string) => {
    console.log(
        chalk.
            bgGreenBright.
            blueBright.
            bold(
                capitalpais.toUpperCase()
            )
    )
}

export const imprimirDatosBasicosPais = (dato: string, valor: any) => {
    console.log(
        chalk.bgRedBright.blue(
            `${dato}: ${valor}`
        )
    )
}

const imprimirCiudades = (ciudades: string[]) => {
    console.log(chalk.yellow("Ciudades Principales:"))
    //recorrer el arreglo 
    ciudades.forEach((ciudad: string) => {
        console.log(
            chalk.
            bgYellowBright(`- ${ciudad}`)
        )
    })
}

export default imprimirCiudades