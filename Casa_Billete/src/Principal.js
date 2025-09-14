import Cl_CasaCambio from "./Cl_CasaCambio.js";
import Cl_Cliente from "./Cl_Cliente.js";
const cliente1 = new Cl_Cliente("Luis", 100, 2, 0, 0);
const cliente2 = new Cl_Cliente("Maria", 50, 0, 2, 1);
const cliente3 = new Cl_Cliente("Carlos", 100, 0, 4, 2);
const cliente4 = new Cl_Cliente("Ana", 20, 0, 0, 2);
const cliente5 = new Cl_Cliente("Eva", 50, 0, 1, 3);
const casaCambio = new Cl_CasaCambio();
casaCambio.procesarCliente(cliente1);
casaCambio.procesarCliente(cliente2);
casaCambio.procesarCliente(cliente3);
casaCambio.procesarCliente(cliente4);
casaCambio.procesarCliente(cliente5);
let Salida = document.getElementById("Salida");
if (Salida != null) {
    Salida.innerText = `El Cliente ${cliente1.Nombre} ha cambiado ${cliente1.CantidadBilletesCambiados()} billetes\nEl Cliente ${cliente2.Nombre} ha cambiado ${cliente2.CantidadBilletesCambiados()} billetes\nEl Cliente ${cliente3.Nombre} ha cambiado ${cliente3.CantidadBilletesCambiados()} billetes\nEl Cliente ${cliente4.Nombre} ha cambiado ${cliente4.CantidadBilletesCambiados()} billetes\nEl Cliente ${cliente5.Nombre} ha cambiado ${cliente5.CantidadBilletesCambiados()} billetes\n\nDinero total cambiado por la casa de cambio: $${casaCambio.TotalCambiado()} \n\nDinero actual en la casa de cambio:\n${casaCambio.DineroActualReporte()}`;
}
else {
    console.log("No se encontró el elemento con id 'Salida'");
}
