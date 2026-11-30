function inicio() {

    const clave = 1234;
    let saldo = 500;
    let acceso;

    acceso = prompt("ingrese clave");
    if (acceso == clave) {
        document.getElementById('demo').innerHTML = "<h3 style='text-align:center;margin-top:80px;'>" + "Bienvenido" + "</h3>";


    } else {
        document.getElementById('demo').innerHTML = "Clave incorrecta";
    }
}


function consultar() {
    let saldo = 500;

    document.getElementById('demo').innerHTML = "<h3 style='text-align:center;margin-top:80px;'>" + "Disponible:" + "<br>" + saldo + "</h3>";

}


function retiro() {
    let saldo = 500;
    let retiro;
    let disponible;

    retiro = prompt("indique el monto a retirar");
    disponible = saldo - retiro;
    if(saldo>500){

        document.getElementById('demo').innerHTML = "<h3 style='text-align:center;margin-top:80px;'>" + "Saldo no disponible:" + "<br>" + "dispone de:" + saldo + "</h3>";
    }else{
        document.getElementById('demo').innerHTML = "<h3 style='text-align:center;margin-top:80px;'>" + "Ha retirado:" + "<br>" + retiro + "<br>" + "Tiene disponible:" + "<br>" + disponible + "</h3>";

}

}

function deposito() {
    let saldo = 500;
    let deposito;
    let disponible;

    deposito = prompt("Indique la cantidad a depositar");
    disponible = Number(saldo)+Number(deposito);
 if(deposito <= 0){
    alert("Por favor, introduce una cantidad válida.");

 }else{

    document.getElementById('demo').innerHTML = "<h3 style='text-align:center;margin-top:80px;'>" + "Ha depositado:" + "<br>" + deposito +"<br>" + "Tiene disponible:" + "<br>" + disponible + "</h3>";

}
}

