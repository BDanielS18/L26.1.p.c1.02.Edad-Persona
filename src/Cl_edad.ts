export default class Cl_edad {
    private _año: number = 0;
constructor(año: number) {
    this._año = año;
}
set año(año: number) {
    this._año = +año;
}
get año(): number {
    return this._año;
}
}