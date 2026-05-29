# 🪐 BioControl Center - Misión Stelar VII
### 🌿 *Matemáticas aplicadas al soporte de vida y seguridad en el espacio*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Despliegue](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=GitHub&logoColor=white)](https://pages.github.com/)

---

## 🚀 Enlaces del Proyecto
* **Sitio Web Publicado:** [Visitar la aplicación en vivo (Live Demo)](https://Estherqf.github.io/desafio-fibonacci-primos/)
* **Repositorio de Código:** [Ver código fuente en GitHub](https://github.com/Estherqf/desafio-fibonacci-primos)

---

## 📝 1. Descripción General
**BioControl Center** es una plataforma web interactiva e integrada diseñada para la gestión automatizada de un domo hidropónico en una simulación de colonización marciana (Misión Stelar VII). El proyecto unifica los conceptos de la **Sucesión de Fibonacci** y los **Números Primos**, aplicándolos de tres formas distintas pero interconectadas dentro de un ecosistema de ciencia ficción bio-espacial para resolver retos reales de soporte de vida.

---

## 🌌 2. Arquitectura de Módulos y Solución a Problemas Reales

El panel interactivo está dividido en tres secciones principales que repiten una estructura simétrica: Contexto narrativo $\rightarrow$ Explicación en lenguaje sencillo $\rightarrow$ Plano lógico (Pseudocódigo) $\rightarrow$ Formulario de entrada táctil $\rightarrow$ Renderizado de resultados en tiempo real $\rightarrow$ Conclusión.

### 🌿 Módulo 1: Simulador de Ramificación y Balance de Gases (Solo Fibonacci)
* **Problema Real:** Optimizar la distribución espacial de las hojas de cultivos hidropónicos para evitar que se tapen la luz unas a otras y proyectar la purificación atmosférica del domo.
* **Solución Aplicada:** Calcula la sucesión de Fibonacci para proyectar la cantidad de ramas por ciclo. Adicionalmente, evalúa el impacto ecológico multiplicando la biomasa resultante para calcular los kilogramos de $CO_2$ absorbidos y el Oxígeno ($O_2$) neto inyectado a la base.

### 🛰️ Módulo 2: Sistema de Riego Asíncrono Lunar (Solo Primos)
* **Problema Real:** Los parásitos e insectos marcianos desarrollan inmunidad biológica si el calendario de riego automatizado es lineal o predecible.
* **Solución Aplicada:** El sistema evalúa los días del mes y activa los aspersores de agua exclusivamente en **días primos**. Integra un filtro orbital extra: si el día primo coincide con la Luna Llena del satélite Phobos (múltiplos de 5), la interfaz activa una alerta visual de "Riesgo de Brote de Plaga" por exceso de humedad nocturna.

### 🧪 Módulo 3: Monitor de Bio-Alquimia y Cosecha Óptima (Combinado)
* **Problema Real:** Las raíces botánicas con fines médicos concentran sus propiedades curativas solo en ventanas moleculares específicas.
* **Solución Aplicada:** El módulo ejecuta una intersección matemática en tiempo real. Genera secuencialmente la escala de poblaciones (Fibonacci) y, de forma simultánea, somete cada valor a un filtro de primalidad. Si la población actual es un número primo, el panel enciende una alerta dorada indicando que el lote farmacéutico está listo para cosecha médica crítica.

---

## 💻 3. Requerimientos Técnicos Implementados
Este proyecto cumple estrictamente con las directrices de desarrollo ágil y maquetación web limpia:

* **Estructura Semántica:** Uso nativo de etiquetas estructurales de HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
* **Captura de Datos Dinámica:** Manipulación del DOM mediante el uso estricto de `document.getElementById()` vinculados a formularios reactivos.
* **Interactividad Limpia:** Control de eventos de envío (`submit`) previniendo la recarga por defecto de la página web (`event.preventDefault()`). Las respuestas se inyectan directamente en la pantalla (sin usar alertas molestas o salidas exclusivas por la consola).
* **Diseño Fluido y Moderno:** Interfaz de usuario espacial con un firmamento estrellado generado por CSS puro. Se empleó **CSS Grid** para la maquetación de los bloques y el calendario, junto con **Flexbox** para la alineación del menú y los controles.
* **Diseño Responsivo:** Adaptación responsiva optimizada minuciosamente mediante *Media Queries* para smartphones de pantallas pequeñas (360px - 390px) y tabletas estándares (768px x 1024px).

---

## 🗂️ 4. Estructura del Directorio
El código fuente se encuentra organizado y modularizado en subcarpetas independientes siguiendo las convenciones de la arquitectura web estándar:

```text
desafio-fibonacci-primos/
│
├── index.html         -> Interfaz y estructura semántica de la plataforma
├── css/
│   └── estilos.css    -> Estilos visuales, animaciones de alerta y diseño responsivo
├── js/
│   └── script.js      -> Algoritmos lógicos de Fibonacci, Primos e interacción con el DOM
└── README.md          -> Documentación técnica oficial del proyecto
