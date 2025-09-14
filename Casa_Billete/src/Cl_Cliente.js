export default class Cl_Cliente {
    constructor(Nombre, cambio, cambio50, cambio20, cambio10) {
        this._nombre = "";
        this._cambio = 0;
        this._cambio50 = 0;
        this._cambio20 = 0;
        this._cambio10 = 0;
        this.Nombre = Nombre;
        this.cambio = cambio;
        this.cambio50 = cambio50;
        this.cambio20 = cambio20;
        this.cambio10 = cambio10;
    }
    set Nombre(Nombre) {
        this._nombre = Nombre;
    }
    get Nombre() {
        return this._nombre;
    }
    set cambio(cambio) {
        this._cambio = cambio;
    }
    get cambio() {
        return this._cambio;
    }
    set cambio50(cambio50) {
        this._cambio50 = cambio50;
    }
    get cambio50() {
        return this._cambio50;
    }
    set cambio20(cambio20) {
        this._cambio20 = cambio20;
    }
    get cambio20() {
        return this._cambio20;
    }
    set cambio10(cambio10) {
        this._cambio10 = cambio10;
    }
    get cambio10() {
        return this._cambio10;
    }
    CantidadBilletesCambiados() {
        return this.cambio50 + this.cambio20 + this.cambio10;
    }
}
