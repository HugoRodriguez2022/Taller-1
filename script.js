// ------------------------------------
// Función de Ayuda para obtener valores y resultados
// ------------------------------------
function getInputValue(id, isFloat = false) {
    const element = document.getElementById(id);
    if (!element) return NaN;
    return isFloat ? parseFloat(element.value) : parseInt(element.value);
}

function showResult(elementId, message, isError = false) {
    const resultDiv = document.getElementById(elementId);
    if (!resultDiv) return;

    resultDiv.innerHTML = `<strong>Resultado:</strong> ${message}`;
    resultDiv.style.display = 'block';

    // Manejo de clases CSS para el estilo de éxito/error
    resultDiv.classList.remove('success', 'error');
    if (isError) {
        resultDiv.classList.add('error');
    } else {
        resultDiv.classList.add('success');
    }
}

// ------------------------------------
// Problema 1: Entrada al Parque
// ------------------------------------
function calcularEntrada() {
    // Usar el ID del input específico de la página problema1.html
    const edad = getInputValue('edad', false); 
    const resultadoDivId = 'resultado';
    
    if (isNaN(edad) || edad < 0) {
        showResult(resultadoDivId, "Por favor, ingresa una edad válida y positiva.", true);
        return;
    }

    let costo = 0;
    let mensaje = "";

    if (edad <= 1) {
        costo = 0;
        mensaje = `Para una edad de ${edad} año(s), el costo es GRATIS.`;
    } else if (edad < 4) { // Entre 2 y 3 años
        costo = 0;
        mensaje = `Para una edad de ${edad} años, la entrada es GRATIS. ¡A disfrutar!`;
    } else if (edad >= 4 && edad <= 8) {
        costo = 2;
        mensaje = `Para una edad de ${edad} años, el costo de entrada es de $${costo}.`;
    } else if (edad >= 9 && edad <= 16) {
        costo = 5;
        mensaje = `Para una edad de ${edad} años, el costo de entrada es de $${costo}.`;
    } else if (edad >= 17 && edad <= 35) {
        costo = 7;
        mensaje = `Para una edad de ${edad} años, el costo de entrada es de $${costo}.`;
    } else { // Más de 35 años
        costo = 10;
        mensaje = `Para una edad de ${edad} años, el costo de entrada es de $${costo}.`;
    }

    showResult(resultadoDivId, mensaje, false);
}


function determinarCategoria() {
    // Usar el ID del input específico de la página problema2.html
    const codigoInput = document.getElementById('codigo');
    const codigo = codigoInput ? codigoInput.value.trim() : '';
    const resultadoDivId = 'resultado';

    // Validar que sean 3 dígitos
    if (!/^\d{3}$/.test(codigo)) {
        showResult(resultadoDivId, "Error: Por favor, ingresa exactamente 3 dígitos numéricos (000-999).", true);
        return;
    }

    let pares = 0;
    
    // Contar dígitos pares
    for (let i = 0; i < codigo.length; i++) {
        const digito = parseInt(codigo[i]);
        // Un número es par si el residuo al dividir por 2 es 0.
        // Cero (0) se considera un dígito par.
        if (digito % 2 === 0) {
            pares++;
        }
    }

    let categoria = "";
    switch (pares) {
        case 3:
            categoria = `El código ${codigo} tiene ${pares} dígitos pares. Categoría: <strong>Director General</strong>.`;
            break;
        case 2:
            categoria = `El código ${codigo} tiene ${pares} dígitos pares. Categoría: <strong>Directivo</strong>.`;
            break;
        case 1:
            categoria = `El código ${codigo} tiene ${pares} dígito par. Categoría: <strong>Staff</strong>.`;
            break;
        case 0:
            categoria = `El código ${codigo} tiene ${pares} dígitos pares. Categoría: <strong>Seguridad</strong>.`;
            break;
    }

    showResult(resultadoDivId, categoria, false);
}

// ------------------------------------
// Problema 3: Pendiente de Recta
// ------------------------------------
function calcularPendiente() {
    const x1 = getInputValue('x1', true);
    const y1 = getInputValue('y1', true);
    const x2 = getInputValue('x2', true);
    const y2 = getInputValue('y2', true);
    const resultadoDivId = 'resultado';
    let mensaje = "";

    // Validar que todas las entradas sean números
    if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
        showResult(resultadoDivId, "Error: Por favor, ingresa valores numéricos válidos para todas las coordenadas.", true);
        return;
    }
    
    const deltaX = x2 - x1;
    const deltaY = y2 - y1;

    if (deltaX === 0) {
        // División por cero (línea vertical)
        if (deltaY === 0) {
            mensaje = "Los puntos son idénticos. La pendiente no está definida como una recta única.";
        } else {
            // Se eliminó la sintaxis LaTeX: x_1 = x_2 y <strong> indefinida </strong>
            mensaje = "La recta es una línea vertical (x1 es igual a x2). La pendiente es <strong>indefinida</strong> (división por cero).";
        }
    } else {
        const pendiente = deltaY / deltaX;
        mensaje = `Los puntos son P1(${x1}, ${y1}) y P2(${x2}, ${y2}).<br>`;
        // Se eliminó la sintaxis LaTeX: \Delta Y y \Delta X
        mensaje += `El cambio en Y (Delta Y) es ${deltaY} y el cambio en X (Delta X) es ${deltaX}.<br>`;
        // Se eliminó la sintaxis LaTeX: ($m$)
        mensaje += `La pendiente (m) es: <strong>${pendiente.toFixed(4)}</strong>.`;
    }

    showResult(resultadoDivId, mensaje, false);
}

function determinarClima() {
    const temperatura = getInputValue('temperatura', true);
    const humedad = getInputValue('humedad', true);
    const resultadoDivId = 'resultado';
    let estado = "";

    // Validar entradas
    if (isNaN(temperatura) || isNaN(humedad) || humedad < 0 || humedad > 100) {
        showResult(resultadoDivId, "Error: Por favor, ingresa una temperatura válida y una humedad entre 0 y 100%.", true);
        return;
    }
    
    // Lógica de clasificación
    if (temperatura < 10) {
        estado = "Clima frío";
    } else if (temperatura >= 10 && temperatura <= 25) {
        if (humedad < 60) {
            estado = "Clima templado y seco";
        } else {
            estado = "Clima templado y húmedo";
        }
    } else if (temperatura >= 26 && temperatura <= 35) {
        estado = "Clima cálido";
    } else { // temperatura > 35
        estado = "Clima caluroso extremo";
    }
    
    const mensaje = `Con una Temperatura de ${temperatura}°C y una Humedad de ${humedad}%, el estado del clima es: <strong>${estado}</strong>.`;

    showResult(resultadoDivId, mensaje, false);
}