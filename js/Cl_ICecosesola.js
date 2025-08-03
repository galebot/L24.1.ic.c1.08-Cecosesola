 export default class Cl_ICecosesola {
    leercedula() {
        return prompt("Ingrese cedula");
    }
    leercantidadkilo() {
        return prompt("Ingrese cantidad kilo");
    }
    leermontokilo() {
        return prompt("Ingrese monto kilo");
    }

    reporteCecosesola(cedula,montocompra,montodescuento,montopagar) {
        return `
        <br> cedula: ${cedula} 
        <br> montocompra: ${montocompra}
        <br> montodescuento: ${montodescuento}
        <br> montopagar: ${montopagar}`
    } 

}