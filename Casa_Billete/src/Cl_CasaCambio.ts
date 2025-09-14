import Cl_Cliente from "./Cl_Cliente";

export default class Cl_CasaCambio{
    private _acumBilletes100:number = 0;
    private _acumBilletes50:number = 6;
    private _acumBilletes20:number = 10;
    private _acumBilletes10:number = 20;
    private _acumTotalBilletesCambiados:number = 0;
    constructor(){}
    procesarCliente(Cliente:Cl_Cliente):void{
        this._acumBilletes50 -= Cliente.cambio50;
        this._acumBilletes20 -= Cliente.cambio20;
        this._acumBilletes10 -= Cliente.cambio10;
        this._acumTotalBilletesCambiados += Cliente.cambio
        if(Cliente.cambio == 100){
            this._acumBilletes100 += 1;
        }
        else if(Cliente.cambio == 50){
            this._acumBilletes50 += 1;
        }
        else if(Cliente.cambio == 20){
            this._acumBilletes20 += 1;
        }
        else if(Cliente.cambio == 10){
            this._acumBilletes10 += 1;
        }
    }
    TotalCambiado():number{
        return this._acumTotalBilletesCambiados;
    }
    DineroActualReporte():string{
        return `Billetes de $100: ${this._acumBilletes100}\nBilletes de $50: ${this._acumBilletes50}\nBilletes de $20: ${this._acumBilletes20}\nBilletes de $10: ${this._acumBilletes10}`;
    }
}