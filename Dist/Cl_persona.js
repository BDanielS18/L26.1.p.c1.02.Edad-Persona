export default class Cl_persona {
    constructor() {
        this.acaño = 0;
        this.cntpersonas = 0;
    }
    procesarEdad(e) {
        this.acaño += e.año;
        this.cntpersonas++;
    }
    edadPromedio() {
        if (this.cntpersonas === 0)
            return 0;
        return this.acaño / this.cntpersonas;
    }
}
