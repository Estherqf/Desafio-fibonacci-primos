document.addEventListener('DOMContentLoaded', () => {
    
    document.getElementById('form-fibonacci').addEventListener('submit', (e) => {
        e.preventDefault();
        calcularFibonacciCO2();
    });

    document.getElementById('form-primos').addEventListener('submit', (e) => {
        e.preventDefault();
        calcularRiegoLunar();
    });

    document.getElementById('form-combinado').addEventListener('submit', (e) => {
        e.preventDefault();
        calcularCosechaMaestra();
    });
});

/**
 * Comprueba si un número es primo mediante optimización de raíz cuadrada.
 */
function esNumeroPrimo(num) {
    if (num <= 1) return false; 
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; 
        }
    }
    return true; 
}

// 1. FIBONACCI & IMPACTO ATMOSFÉRICO (CO2 / OXÍGENO ENRIQUECIDO)

function calcularFibonacciCO2() {
    const ciclos = parseInt(document.getElementById('input-ciclos').value);
    const contenedor = document.getElementById('resultado-fibonacci');
    
    let a = 0, b = 1;
    let tablaHTML = `<table class="tabla-reporte">
                        <thead>
                            <tr>
                                <th>Ciclo Evolutivo</th>
                                <th>Estructura Celular</th>
                                <th>Absorción CO₂</th>
                                <th>Inyección Oxígeno (O₂)</th>
                            </tr>
                        </thead>
                        <tbody>`;
    
    for (let i = 1; i <= ciclos; i++) {
        let ramasActuales = a;
        let co2Absorbido = ramasActuales * 0.5; 
        let oxigenoLiberado = co2Absorbido * 0.7; // Extra: 1kg CO2 = 0.7kg O2
        
        tablaHTML += `<tr>
                        <td><strong>Ciclo #${i}</strong></td>
                        <td>${ramasActuales} ramas</td>
                        <td><span style="color: #bc4fff;">${co2Absorbido.toFixed(1)} kg</span></td>
                        <td><span style="color: #00ff88; font-weight: bold;">+${oxigenoLiberado.toFixed(2)} kg</span></td>
                      </tr>`;
        
        let siguiente = a + b;
        a = b;
        b = siguiente;
    }
    
    tablaHTML += `</tbody></table>`;
    contenedor.innerHTML = tablaHTML;
}

// 2. NÚMEROS PRIMOS Y CALENDARIO CON ALERTA DE PHOBOS

function calcularRiegoLunar() {
    const diasMes = parseInt(document.getElementById('input-dias-mes').value);
    const contenedor = document.getElementById('resultado-primos');
    
    let tarjetasHTML = `<div class="grid-calendario">`;
    let contadorRiegos = 0;
    let alertasLuna = 0;
    
    for (let dia = 1; dia <= diasMes; dia++) {
        if (esNumeroPrimo(dia)) {
            contadorRiegos++;
            
            // Extra: Si el día primo es múltiplo de 5, la Luna de Phobos altera las plagas
            if (dia % 5 === 0) {
                alertasLuna++;
                tarjetasHTML += `<div class="dia-card primo-luna">
                                    <span class="numero-dia">${dia}</span>
                                    <span class="estado-dia">🌕 Brote Plaga</span>
                                 </div>`;
            } else {
                tarjetasHTML += `<div class="dia-card primo-riego">
                                    <span class="numero-dia">${dia}</span>
                                    <span class="estado-dia">💧 Riego ok</span>
                                 </div>`;
            }
        } else {
            tarjetasHTML += `<div class="dia-card dia-normal">
                                <span class="numero-dia">${dia}</span>
                                <span class="estado-dia">🚫 Bloqueo</span>
                             </div>`;
        }
    }
    
    tarjetasHTML += `</div>`;
    
    let resumen = `<p class="resumen-calculo">
                    Análisis mensual completo para <strong>${diasMes} días</strong>.<br>
                    • Riegos seguros programados: <strong style="color: #00ff88;">${contadorRiegos - alertasLuna} días</strong>.<br>
                    • Ventanas críticas por Luna Llena de Phobos: <strong style="color: #ffeb3b;">${alertasLuna} alertas activas</strong>.
                   </p>`;
    
    contenedor.innerHTML = resumen + tarjetasHTML;
}

// 3. COSECHA MAESTRA CRÍTICA (FIBONACCI + PRIMOS)

function calcularCosechaMaestra() {
    const generaciones = parseInt(document.getElementById('input-generaciones').value);
    const contenedor = document.getElementById('resultado-combinado');
    
    let a = 0, b = 1;
    let reporteHTML = `<div class="lista-biomasa">`;
    
    for (let g = 1; g <= generaciones; g++) {
        let poblacion = a;
        
        if (esNumeroPrimo(poblacion)) {
            reporteHTML += `<div class="item-biomasa cosecha-oro">
                                <p><strong>Generación ${g}:</strong> Densidad molecular de <strong>${poblacion}</strong> unidades.</p>
                                <span class="tag-alerta">✨ CRÍTICA: COSECHA EXCELENTE ✨</span>
                            </div>`;
        } else {
            reporteHTML += `<div class="item-biomasa cosecha-normal">
                                <p><strong>Generación ${g}:</strong> Densidad molecular de ${poblacion} unidades.</p>
                                <span class="tag-normal">Inmaduro para síntesis</span>
                            </div>`;
        }
        
        let siguiente = a + b;
        a = b;
        b = siguiente;
    }
    
    reporteHTML += `</div>`;
    contenedor.innerHTML = reporteHTML;
}