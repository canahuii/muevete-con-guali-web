# Muévete con Guali (Versión Web)

![Estado](https://img.shields.io/badge/Estado-Completado%20(v1.0)-brightgreen?style=flat-square)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

> **Jugar en vivo:** [Probar Aventura con Guali en el navegador](https://canahuii.github.io/muevete-con-guali-web/)

> **Origen del Proyecto:** Esta aplicación nace como una migración a tecnologías web (HTML, CSS y JavaScript puro) de mi proyecto universitario desarrollado originalmente en **Java (Swing)** para el curso de *Programación 1* en la Universidad Mariano Gálvez de Guatemala (UMG).  
> **Versión original de escritorio:** [Muévete con Guali (Java Swing)](https://github.com/canahuii/muevete_con_guali)

## Vista Previa

![Muestra del funcionamiento del proyecto](./capturas/guali-web.gif)

Adaptación web interactiva de **Muévete con Guali** (*Aventura con Guali*), un simulador educativo diseñado para enseñar fundamentos de lógica secuencial, pensamiento crítico y orientación espacial mediante la programación de los movimientos de nuestra tortuga exploradora en una cuadrícula.

---

## Objetivo de la Aplicación

El usuario debe guiar a **Guali** a través de un tablero cuadriculado de `5×5` utilizando una secuencia de instrucciones básicas (`Avanzar`, `Izquierda`, `Derecha`) para recoger las tres figuras geométricas generadas aleatoriamente en forma y color sin salirse de los límites del tablero.

---

## Funcionalidades Implementadas

- **Tablero Cuadriculado Dinámico (`5×5`):** Generación aleatoria de posiciones y colores para las figuras objetivo (círculo, cuadrado y triángulo) en cada partida.
- **Programación por Secuencias:** Panel de controles interactivos (`Avanzar`, `Izquierda`, `Derecha`) con visualización paso a paso de la cola de movimientos ingresados.
- **Ejecución Animada (`Ejecutar recorrido`):** Desplazamiento y rotación paso a paso con resaltado del movimiento activo en la tabla.
- **Detección de Colisiones y Efectos Visuales:** Reconocimiento de cada figura capturada con alertas dinámicas por color, partículas de celebración y validación de límites del tablero.
- **Historial de Intentos (`Historial`):** Registro detallado por sesión con número de intento, hora de inicio, hora de finalización, duración exacta y resultado de la misión.
- **Guía Rápida e Interacción por Teclado:** Modal de instrucciones accesible desde el botón de ayuda (`?`) y cierre rápido de ventanas emergentes mediante las teclas `Enter` y `Esc`.

---



## Tecnologías Utilizadas

- **HTML5:** Estructura semántica del tablero, paneles de control y ventanas modales.
- **CSS3:** Maquetación con Flexbox y Grid, paleta temática ilustrada, animaciones de partículas y estados visuales.
- **JavaScript (Vanilla):** Manipulación del DOM, programación asíncrona (`async/await` para animaciones), manejo de eventos de teclado/ratón y lógica del juego.

---
## Aprendizajes y Retos Técnicos (Migración Java Swing → Web)

Migrar este proyecto desde una aplicación de escritorio en Java hacia el navegador implicó adaptar la arquitectura original al modelo de eventos de la web:

- **Animación asíncrona sin bloquear la interfaz:** En Java Swing el desplazamiento paso a paso se gestionaba mediante hilos (`Thread.sleep` / `Timer`), mientras que en JavaScript se implementó mediante funciones asíncronas (`async/await` combinado con `Promise`) para pausar cada movimiento visualmente sin congelar el hilo principal del navegador.
- **Manipulación dinámica del DOM:** Sustitución de componentes gráficos de Swing (`JPanel`, `JTable`, `ImageIcon`) por generación dinámica de nodos HTML, tablas de secuencia e historial de intentos en tiempo real.
- **Gestión de estados y accesibilidad:** Control de bloqueos de interfaz durante la ejecución del recorrido, ventanas modales superpuestas y navegación mediante atajos de teclado (`Enter` y `Esc`).


## Cómo ejecutarlo localmente

1. Clona este repositorio o descarga los archivos:
    ```bash
    git clone https://github.com/canahuii/muevete-con-guali-web.git
    ```
2. Abre la carpeta del proyecto y ejecuta el archivo muevete-con-guali-web.html en tu navegador web favorito.
## Autor
Desarrollado por José Eduardo Canahuí — @canahuii

