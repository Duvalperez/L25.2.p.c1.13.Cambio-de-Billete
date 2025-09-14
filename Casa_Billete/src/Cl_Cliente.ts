export default class Cl_Cliente{
    private _nombre:string = "";
    private _cambio:number = 0;
    private _cambio50:number = 0;
    private _cambio20:number = 0;
    private _cambio10:number = 0;

    constructor(Nombre:string,cambio:number,cambio50:number,cambio20:number,cambio10:number){
        this.Nombre = Nombre;
        this.cambio = cambio;
        this.cambio50 = cambio50;
        this.cambio20 = cambio20;
        this.cambio10 = cambio10;
    }
    set Nombre(Nombre:string){
        this._nombre = Nombre;
    }
    get Nombre():string{
        return this._nombre;
    }
    set cambio(cambio:number){
        this._cambio = cambio;
    }
    get cambio():number{
        return this._cambio;
    }
    set cambio50(cambio50:number){
        this._cambio50 = cambio50;
    }
    get cambio50():number{
        return this._cambio50;
    }
    set cambio20(cambio20:number){
        this._cambio20 = cambio20;
    }
    get cambio20():number{
        return this._cambio20;
    }
    set cambio10(cambio10:number){
        this._cambio10 = cambio10;
    }
    get cambio10():number{
        return this._cambio10;
    }
    CantidadBilletesCambiados():number{
        return this.cambio50 + this.cambio20 + this.cambio10;
    }
}