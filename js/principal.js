import Cl_Cecosesola from "./Cl_ Cecosesola.js";
import Cl_ICecosesola from "./Cl_ICecosesola.js";

let ICecosesola = new Cl_ICecosesola(),
    cedula = ICecosesola.leercedula(),
    cantidadkilo = ICecosesola.leercantidadkilo(),
    montokilo = ICecosesola.leermontokilo(),

    cecosesola = new Cl_Cecosesola(cedula, cantidadkilo, montokilo);

   let salida = document.getElementById("salida");


salida.innerHTML = ICecosesola.reporteCecosesola(cecosesola.cedula, cecosesola.montocompra(), cecosesola.montodescuento(), cecosesola.montopagar());