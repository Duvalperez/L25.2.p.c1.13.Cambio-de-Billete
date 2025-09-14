export default class Cl_CasaCambio {
    constructor() {
        this._acumBilletes100 = 0;
        this._acumBilletes50 = 6;
        this._acumBilletes20 = 10;
        this._acumBilletes10 = 20;
        this._acumTotalBilletesCambiados = 0;
    }
    procesarCliente(Cliente) {
        this._acumBilletes50 -= Cliente.cambio50;
        this._acumBilletes20 -= Cliente.cambio20;
        this._acumBilletes10 -= Cliente.cambio10;
        this._acumTotalBilletesCambiados += Cliente.cambio;
        if (Cliente.cambio == 100) {
            this._acumBilletes100 += 1;
        }
        else if (Cliente.cambio == 50) {
            this._acumBilletes50 += 1;
        }
        else if (Cliente.cambio == 20) {
            this._acumBilletes20 += 1;
        }
        else if (Cliente.cambio == 10) {
            this._acumBilletes10 += 1;
        }
    }
    TotalCambiado() {
        return this._acumTotalBilletesCambiados;
    }
    DineroActualReporte() {
        return `Billetes de $100: ${this._acumBilletes100}\nBilletes de $50: ${this._acumBilletes50}\nBilletes de $20: ${this._acumBilletes20}\nBilletes de $10: ${this._acumBilletes10}`;
    }
}
