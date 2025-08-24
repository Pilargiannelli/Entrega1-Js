function pedirDatosUsu(){
    let nom = prompt("Ingrese su nombre: ");
    let genero = prompt("Ingrese su genero (M: Masculino; F: Femenino): ").toUpperCase();
    let edad = parseInt(prompt("Ingrese su edad: "));
    let peso = parseFloat(prompt("Ingrese su peso: "));
    let altura = parseFloat(prompt("Ingrese su altura: "));

    
    let actividad = parseInt(prompt(
        "Selecciona tu nivel de actividad:\n" +
        "1. Sedentario (poco o nada de ejercicio)\n" +
        "2. Ligero (ejercicio 1-3 días/semana)\n" +
        "3. Moderado (ejercicio 3-5 días/semana)\n" +
        "4. Intenso (ejercicio 6-7 días/semana)\n" +
        "5. Muy intenso (atletas)"
    ));

    let objetivo = parseInt(prompt(
        "¿Cuál es tu objetivo?\n" +
        "1. Bajar de peso\n" +
        "2. Mantener peso\n" +
        "3. Subir de peso"
    ));

    return {nom, genero, edad, peso, altura, actividad, objetivo};
}

function calcularTMB(genero, peso, altura, edad){
    if(genero === "M"){
        return 88.36 + (13.4 * peso) + (4.8 * altura) - (5.7 * edad);
    } else {
        return 447.6 + (9.2 * peso) + (3.1 * altura) - (4.3 * edad);
    }
}

function aplicarActividad(tmb, actividad) {
    const factores = [1.2, 1.375, 1.55, 1.725, 1.9];
    return tmb * factores[actividad - 1];
}

function ajustarObjetivo(calorias, objetivo) {
    if (objetivo === 1) return calorias - 500; // bajar
    if (objetivo === 3) return calorias + 500; // subir
    return calorias; // mantener
}

function mostrarResultado(nom, calorias) {
    alert(`${nom}, tus calorías diarias recomendadas son: ${calorias.toFixed(0)} kcal.\n\n` +
    "Recuerda que este cálculo es aproximado y puede variar según otros factores.");
}

function iniciarSimuladorNutricional() {
    let continuar = true;

    while (continuar) {
        let datos = pedirDatosUsu();

        let tmb = calcularTMB(datos.genero, datos.peso, datos.altura, datos.edad);
        let calorias = aplicarActividad(tmb, datos.actividad);
        let caloriasFinales = ajustarObjetivo(calorias, datos.objetivo);

        mostrarResultado(datos.nom, caloriasFinales);

        continuar = confirm("¿Quieres realizar otro cálculo?");
    }

    console.log("El usuario finalizó el simulador.");
}

// Iniciar el programa
iniciarSimuladorNutricional();