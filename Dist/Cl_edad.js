export default class Cl_edad {
    constructor(año) {
        this._año = 0;
        this._año = año;
    }
    set año(año) {
        this._año = +año;
    }
    get año() {
        return this._año;
    }
}
