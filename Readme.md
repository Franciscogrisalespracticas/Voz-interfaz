
# Voz Informática

### Narrador educativo con HTML, CSS y JavaScript

## Descripción del proyecto

**Voz Informática** es una aplicación web educativa que permite narrar contenido académico utilizando la voz del navegador. El proyecto está diseñado para demostrar cómo, usando únicamente **HTML, CSS y JavaScript**, es posible construir una herramienta interactiva, accesible y profesional, sin depender de frameworks ni servicios externos.

El sistema lee información desde archivos internos del proyecto, permite cambiar entre **español e inglés**, y ofrece controles de voz como velocidad, tono y volumen, simulando una experiencia de clase guiada.

Este proyecto tiene un enfoque **formativo**, ideal para estudiantes que están aprendiendo desarrollo web y desean comprender cómo integrar lógica, diseño y APIs nativas del navegador.

---

## Objetivos de aprendizaje

Al desarrollar y analizar este proyecto, el estudiante será capaz de:

* Comprender la separación de responsabilidades entre HTML, CSS y JavaScript
* Manipular el DOM de forma estructurada
* Consumir archivos JSON usando `fetch`
* Utilizar la API `SpeechSynthesis` del navegador
* Implementar accesibilidad básica en formularios web
* Crear una aplicación escalable y reutilizable

---

## Tecnologías utilizadas

* HTML5 (estructura semántica)
* CSS3 (diseño moderno y responsive)
* JavaScript (lógica y comportamiento)
* Web Speech API (Text to Speech)
* JSON (gestión de contenido)
* Visual Studio Code
* Live Server (servidor local)

---

## Estructura del proyecto

```
voz-informatica-pro/
│
├── index.html          # Estructura principal de la aplicación
├── style.css           # Estilos visuales
├── app.js              # Lógica del sistema y control de la voz
│
└── data/
    ├── topics.es.json  # Contenido en español
    └── topics.en.json  # Contenido en inglés
```

---

## Funcionamiento general

1. El usuario selecciona un idioma (español o inglés).
2. El sistema carga dinámicamente los temas desde archivos JSON.
3. El usuario puede elegir:

   * Leer todo el tema (modo clase)
   * Leer solo una sección
4. El contenido se divide en frases para lograr una narración más natural.
5. Los títulos se leen con un ligero énfasis en el tono.
6. El navegador reproduce la voz según la configuración seleccionada.

---

## Requisitos para ejecutar el proyecto

* Tener instalado **Visual Studio Code**
* Instalar la extensión **Live Server**
* Navegador moderno (Chrome, Edge o Firefox)

---

## Cómo ejecutar el proyecto

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Verificar que la estructura de archivos sea correcta.
3. Hacer clic derecho sobre `index.html`.
4. Seleccionar **Open with Live Server**.
5. El proyecto se abrirá automáticamente en el navegador.

> Nota: No se recomienda abrir el archivo con doble clic, ya que el navegador bloquea la carga de archivos JSON sin un servidor local.

---

## Archivos de contenido (JSON)

Los archivos `topics.es.json` y `topics.en.json` contienen los temas que la voz narrará.
Cada tema se estructura en secciones con título y contenido, lo que permite una lectura ordenada y comprensible.

Esto facilita:

* Agregar nuevos temas
* Traducir contenido
* Reutilizar la aplicación con otros textos educativos

---

## Accesibilidad y buenas prácticas

El proyecto implementa:

* Etiquetas `<label>` correctamente asociadas
* Atributos `aria-label`
* Uso de HTML semántico
* Compatibilidad con lectores de pantalla

Estas prácticas mejoran la calidad del software y lo alinean con estándares profesionales.

---

## Posibles extensiones del proyecto

* Agregar más idiomas
* Incorporar pronunciación personalizada de términos técnicos
* Añadir resaltado visual del texto mientras se lee
* Exportar contenido a PDF o TXT
* Convertir el proyecto en una herramienta docente más amplia

---

## Enfoque educativo

Este proyecto no busca solo que el código funcione, sino que el estudiante:

* Comprenda cada parte del sistema
* Analice el porqué de cada decisión técnica
* Experimente modificando el contenido y la lógica
* Desarrolle pensamiento crítico como programador

---

## Autor y uso académico

Proyecto desarrollado con fines **educativos y formativos**.
Puede ser utilizado, modificado y adaptado para clases, talleres, portafolios o prácticas académicas.

---
