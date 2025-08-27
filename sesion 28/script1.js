function verificarEdad() {
    // Obtiene el valor del input y lo convierte a un número entero
    const edad = parseInt(document.getElementById("edadInput").value);

    // Obtiene el elemento donde se mostrará el resultado
    const resultadoElement = document.getElementById("resultado");

    // Verifica si el valor ingresado es un número válido
    if (isNaN(edad) || edad < 0) {
        resultadoElement.textContent = "Por favor, ingresa una edad válida.";
        return; // Detiene la ejecución si la edad no es válida
    }

    // Compara la edad para determinar si es mayor de 18
    if (edad >= 18) {
        resultadoElement.textContent = "Eres mayor de edad.";
    } else {
        resultadoElement.textContent = "Eres menor de edad.";
    }
}