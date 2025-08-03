 export default class Cl_Cecosesola{
    constructor(cedula, cantidadkilo, montokilo) {
        this._cedula = cedula;
        this._cantidadkilo = cantidadkilo;
        this._montokilo = montokilo;
    }

    set cedula(c) {
        this._cedula = +c;
    }
    get cedula() {
        return this._cedula;
    }  

    set cantidadkilo(ck) {
        this._cantidadkilo = +ck;
    }
    get cantidadkilo() {
        return this._cantidadkilo;
    }  

    set montokilo(mk) {
        this._montokilo = +mk;
    }
    get montokilo() {
        return this._montokilo;
    }
    
    montocompra() {
        return this.cantidadkilo * this.montokilo;
    }

    montodescuento() {
        return this.montocompra() * 0.05;
    }

    montopagar() {
        return this.montocompra() - this.montodescuento();
    }
}
