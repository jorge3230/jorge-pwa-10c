function funcion1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Función 1: resultado positivo");
        }, 3000);
    });
}

function funcion2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Función 2: resultado negativo");
        }, 5000);
    });
}

function funcion3() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Función 3: resultado negativo");
        }, 2000);
    });
}

// PROMISE ALL
Promise.all([funcion1(), funcion2(), funcion3()])
    .then(resultados => {
        console.log("Promise.all:");
        console.log(resultados);
    })
    .catch(error => {
        console.log("Promise.all:");
        console.log(error);
    });

// PROMISE RACE
Promise.race([funcion1(), funcion2(), funcion3()])
    .then(resultado => {
        console.log("Promise.race:");
        console.log(resultado);
    })
    .catch(error => {
        console.log("Promise.race:");
        console.log(error);
    });