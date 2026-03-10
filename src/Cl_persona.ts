import Cl_edad from "./Cl_edad";



export default class Cl_persona {
    private acaño: number;
    private cntpersonas: number;

    constructor() {
        this.acaño = 0;
        this.cntpersonas =0;
    }
    procesarEdad(e: Cl_edad): void {
        this.acaño += e.año;
        this.cntpersonas ++;
    }
    edadPromedio(): number {
        if(this.cntpersonas === 0) 
            return 0;
        return this.acaño/this.cntpersonas; 
         }
}