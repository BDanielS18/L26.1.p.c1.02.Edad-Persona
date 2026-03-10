import Cl_persona from "./Cl_persona.js";
import Cl_edad from "./Cl_edad.js";
const p1 = new Cl_edad(15);
const p2 = new Cl_edad(14);
const p3 = new Cl_edad(19);
const p4 = new Cl_edad(20);
const p5 = new Cl_edad(16);
const p6 = new Cl_edad(18);
const persona = new Cl_persona();
persona.procesarEdad(p1);
persona.procesarEdad(p2);
persona.procesarEdad(p3);
persona.procesarEdad(p4);
persona.procesarEdad(p5);
persona.procesarEdad(p6);
let body = document.getElementById("body");
if (body)
    body.innerHTML = `La edad promedio es ${persona.edadPromedio()}%`;
