function calcularTemperatura(){

    let T0 = parseFloat(document.getElementById("t0").value);
    let Ts = parseFloat(document.getElementById("ts").value);
    let k = parseFloat(document.getElementById("k").value);
    let t = parseFloat(document.getElementById("t").value);

    let T = Ts + (T0 - Ts) * Math.exp(-k * t);

    T = Math.round(T);

    document.getElementById("resultado1").innerHTML =
    "Resultado: " + T;
}


// factorial
function factorial(n){

    let f = 1;

    for(let i = 1; i <= n; i++){
        f = f * i;
    }

    return f;
}


// combinaciones
function combinacion(n,r){

    return factorial(n) / (factorial(r) * factorial(n-r));
}


function calcularCombinaciones(){

    let n1 = parseFloat(document.getElementById("n1").value);
    let r1 = parseFloat(document.getElementById("r1").value);

    let n2 = parseFloat(document.getElementById("n2").value);
    let r2 = parseFloat(document.getElementById("r2").value);

    let c1 = combinacion(n1,r1);
    let c2 = combinacion(n2,r2);

    let total = c1 * c2;

    document.getElementById("resultado2").innerHTML =
    "Resultado: " + total;
}