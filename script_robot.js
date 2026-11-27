// almacena las cordenadas de las figuras
let circulo = "";
let cuadrado = "";
let triangulo = "";
const mapaColores = {
    "rojo" : "#8b0000" ,
    "azul": "#0f5257",
    "verde": "#427611",
    "amarillo": "rgb(230, 157, 25)",
};

let yaInicio = false;
let inicioJuego = "";
let inicioMs = 0;

let robot = "00";

let contarAtrapados = 0; //contador de cuantas figuras se han capturado
let colores;

let movimientos = new Array();

function contarIntentos(final = false , resultadoIntento = "")
{
    if (!yaInicio)
    {
        inicioMs = Date.now();
        inicioJuego = new Date().toLocaleString().toString();
        yaInicio = true;
    }
    if(final)
    {
        insertarIntento(resultadoIntento);
        yaInicio = false;
        inicioJuego = "";
        inicioMs = 0;
    }
}

function insertarIntento(mensaje)
{
    const tabla =document.getElementById("intentosTBL");
    const nuevaFila = tabla.insertRow(-1);

    /* insertar las celdas */
    const celda1 = nuevaFila.insertCell(0);
    const celda2 = nuevaFila.insertCell(1);
    const celda3 = nuevaFila.insertCell(2);
    const celda4 = nuevaFila.insertCell(3)
    const celda5 = nuevaFila.insertCell(4)

    //asignamos texto a las celdas
    const noIntentos = document.getElementById("intentosTBL").rows.length;
    // const segundosTotales = ((Date.now() - inicioMs) / 1000).toFixed(1);

    celda1.textContent = parseInt(noIntentos) -2;
    celda2.textContent = inicioJuego;
    celda3.textContent = new Date().toLocaleString();
    celda4.textContent = calcularDuracion();
    celda5.textContent = mensaje.toString();
}
function calcularDuracion()
{
    const totalSeg = Math.round((Date.now() - inicioMs) / 1000);

    if (totalSeg < 60)
    {
        return totalSeg.toString() + " segundos"
    }

    const min = Math.floor(totalSeg / 60);
    const seg = totalSeg % 60;
    return `${min} min ${seg} seg`
}

function reiniciar()
{
    limpiar();
    let url;

    /*agregar el robot en la posicion 0,0 */
    document.getElementById("00").innerHTML = '<img src = "figuras/robotDerecha.png" height = "100" width = "100">';
    
    //genera las figuras de manera aleatoria 
    let figuras = aleatorio();

    url = "figuras/circulo/ci" + figuras[0]+".png"
    document.getElementById(circulo).innerHTML = '<img src="' + url + '" height="95" width="95">';
    
    url = "figuras/cuadrado/c"+ figuras[1]+".png";
    document.getElementById(cuadrado).innerHTML = '<img src="'+ url+'" height="95" width="95">';
    
    url =  "figuras/triangulo/t"+ figuras[2]+".png"
    document.getElementById(triangulo).innerHTML = '<img src="' + url + '" height="95" width="95">';
    
    //se crea la tabla con 1 fila y 5 columnas
    tabla(1, 5,"No se han ingresado movimientos");
}
function aleatorio()
{
    colores= ["Amarillo" , "Azul" , "Rojo"];

    // desordenar la matriz de colores de manera aleatoria
    for(let i = (colores.length - 1); i > 0;i--)
    {
         let j = Math.floor(Math.random()* (i + 1));
        [colores[i],colores[j]] = [colores[j] , colores[i]];
    }

    //genera las posiciones de la figuras de manera aleatoria
    do
    {
        triangulo = (Math.floor(Math.random() * 5) ).toString();
        triangulo += (Math.floor(Math.random() * 5)).toString();
    }while (triangulo == "00")

    do 
    {
        circulo = (Math.floor(Math.random() * 5)).toString();
        circulo += (Math.floor(Math.random() * 5)).toString();
    }while (triangulo == circulo || circulo == "00" ); // se asegura que dos figuras no tengan la misma posicion
    do 
    {
        cuadrado = (Math.floor(Math.random() * 5)).toString();
        cuadrado += (Math.floor(Math.random() * 5)).toString();
    }while (triangulo == cuadrado || circulo  == cuadrado || cuadrado == "00"); // para evitar colicion entre objetos

    return colores;
}

// limpiar toda la tabla 
function limpiar()
{
    for(let i = 0; i < 5; i++)
    {
        for(let j = 0; j < 5; j++)
        {
            let posicion = i.toString() + j.toString();
            document.getElementById(posicion).innerHTML = "";
        }
    }
    
    document.getElementById("historial").innerHTML = ""; //limpia el hostorial visual 
    listaMov = [] //limpia la liusta de movimientos numericos
    robot = "00"; //resetea la posicion del robot
    direccionRob = 1; //resetea la orientacion del robot
    contarAtrapados = 0; // resetea la cantidad de objetos recogidos
    salir = false; 
    limpiarParticulas() // limpia las particulas del tablero
    bloquearBotones(); //desbloquea los botones
    if(inicioMs != 0)
    {
        contarIntentos(true, "Intento interrumpido.")
    }
    inicioJuego = "";
    yaInicio = false;
}


/*crear una tabla desde javaScript*/
function tabla(filas,columnas, text)
{
    //crear el elemento table 
    let tbl = document.createElement("table");
    tbl.border = "1"; //bordes visibles
    tbl.id = "movimientos"

    // generar filas y columnas
    for (let i = 0; i < filas; i++)
    {
        let fila = document.createElement("tr");
        for(let j = 0; j < columnas; j++)
        {
            let celda = document.createElement("td");

            celda.id = "h" + i.toString() + j.toString(); // asignacion de id unico
            
               // celda.innerHTML= text;
            

            fila.appendChild(celda);
        } 
        tbl.appendChild(fila);
    }
    document.getElementById("historial").appendChild(tbl);
    let primera = document.getElementById("h00");
    primera.innerHTML = text; 
}

function agregarFila() {
    let tabla = document.getElementById("movimientos");
    let noFila = tabla.rows.length; // índice de la fila actual

    // Crear nueva fila
    let fila = document.createElement("tr");
    fila.id = "h" + noFila; // id de la fila
    tabla.appendChild(fila);

    // Crear 5 celdas en esa fila
    for (let colIndex = 0; colIndex < 5; colIndex++) {
        let celda = document.createElement("td");
        celda.id = "h" + noFila + colIndex; // coordenada fila-columna
        fila.appendChild(celda);
    }
}

function agregar(direccion) {
    contarIntentos();
    let tabla = document.getElementById("movimientos");
    let numFilas = tabla.rows.length;

    // Buscar una celda vacía
    for (let i = 0; i < numFilas; i++) {
        let fila = tabla.rows[i];
        for (let j = 0; j < fila.cells.length; j++) {
            let celda = fila.cells[j];
            if (celda.innerHTML === "" || celda.innerHTML === "No se han ingresado movimientos") {
                celda.innerHTML = '<img src="' + direccion + '" height="50" width="50">';
                return; // salir después de insertar
            }
        }
    }

    // Si no hay celda vacía, crear nueva fila y volver a intentar
    agregarFila();
    agregar(direccion);
}
//__________________________________________________________________________
//ejecutar recorrido
//-------------------------------------------------------------------------------

// se guarda la lista de movimientos 
let listaMov = [];
let salir = false;
function agregarMov(mov)
{
        listaMov.push(mov);
}

let direccionRob = 1; // la direccion a la que ve el robot (hacia la derecha)

function nuevaPosicion()
{
    //posicion x,y 
    let fila = parseInt(robot[0]);
    let columna = parseInt(robot[1]);

    switch (direccionRob)
    {
        case 0:
            fila -= 1;
            break;
        case 1:
            columna += 1;
            break;
        case 2: 
            fila += 1;
            break;
        case 3:
            columna -= 1;
    }
    if (fila < 0 || columna < 0 || columna > 4 || fila > 4)
    {
        yaGano(true);
        salir = true;
        return;
    }

    robot =  fila.toString() + columna.toString();
}

// se encarga de dibujar al robot en cada posicion y direccion correspondiente
async function dibujarRobot()
{
    if (listaMov.length ==0) 
    {
        mostrarMensaje("Debes de agrega movimientos antes de poder ejecutar el recorrido", mapaColores.rojo);
        return;
    }

    bloquearBotones(true); // bloquea los movimientos
    const celdasMov = document.querySelectorAll("#movimientos td"); // guardamos todos las celdas con movimientos

    for(let i = 0;  i < listaMov.length; i++)
    {   

        if (i > 0){ celdasMov[i-1].classList.remove("movimiento-activo"); } // quita el resaltado del mov anterior

        celdasMov[i].classList.add("movimiento-activo");

        let mov = listaMov[i];
        switch (mov)
        {
            case 1:
                document.getElementById(robot).innerHTML = "";
                nuevaPosicion();
                if (salir) return;
                nuevaDireccion(0);
                break;
            case 2:
                nuevaDireccion(1);
                break;
            case 3:
                nuevaDireccion(-1);
                break;
        }

        if(salir) return;
        await pausar(500);
    }

    if(celdasMov[listaMov.length - 1]) 
        {
            celdasMov[listaMov.length - 1 ].classList.remove("movimiento-activo")
        }
    yaGano();
}

function nuevaDireccion(giro)
{
    let orientacion = parseInt(direccionRob) + parseInt(giro);
    if (orientacion < 0)
    {
        orientacion = 3;
        direccionRob= orientacion;
    }
    else if (orientacion > 3 )
    {    
        orientacion = 0;
        direccionRob = orientacion;
    }
    else
    {
        direccionRob = orientacion
    }
    
    
    switch (orientacion)
    {
        case 0:
            document.getElementById(robot).innerHTML = "";
            document.getElementById(robot).innerHTML = '<img src="figuras/robotArriba.png" height="100" width="100">';
            break
        case 1:
            document.getElementById(robot).innerHTML = "";
            document.getElementById(robot).innerHTML =  '<img src="figuras/robotDerecha.png" height="100" width="100">';
            break
        case 2:
            document.getElementById(robot).innerHTML = "";
            document.getElementById(robot).innerHTML = '<img src="figuras/robotAbajo.png" height="100" width="100">';
            break
        case 3:
            document.getElementById(robot).innerHTML = "";
            document.getElementById(robot).innerHTML = '<img src="figuras/robotIzquierda.png" height="100" width="100">';
            break
    }

    //verificar si hubo alguna colision
    colision();
}
function pausar(ms)
{
    return new Promise(resolve => setTimeout(resolve, ms));
}

//------------------------------------------------------------------------
//colisiones con los objetos 
function colision()
{
    if (robot == circulo)
    {
        //alert(`Has atrapado el circulo de color ${colores[0]}`); //mensaje
        mostrarMensaje(`Has atrapado el circulo de color ${colores[0]}`, mapaColores[colores[0].toLowerCase()]);

        trozos(colores[0]); //generar particulas del color de la figura

        circulo = ""; // se limpia la posicion del objeto
        contarAtrapados++; //cuenta cuantas figura sean han atrapado
    }
    if (robot == cuadrado)
    {
        mostrarMensaje(`Has atrapado el cuadrado de color ${colores[1]}`, mapaColores[colores[1].toLowerCase()]);


        trozos(colores[1])
        cuadrado = "";
        contarAtrapados++;
    }
        if (robot == triangulo)
    {
        mostrarMensaje(`Has atrapado el triangulo de color ${colores[2]}`, mapaColores[colores[2].toLowerCase()]);

        trozos(colores[2])
        triangulo = "";
        contarAtrapados++;
        
    }
}
function  yaGano(posicionInvalida = false)
{
        let mensaje = "";

    if (posicionInvalida)
    {   
        contarIntentos(true, "has Perdio :´( ")
        mensaje = `Te has salido del tablero!!, <br> Has perdido, lo siento mucho :'( `;
        mostrarMensaje(mensaje, mapaColores.rojo, true)
        return;
    }
    if (contarAtrapados >= 3)
    {
        contarIntentos(true, "Has Ganado!! :') ")
        mensaje = `FELICIDADES HAS GANADO, RECOGISTE TODOS LOS OBJETOS`;
        mostrarMensaje(mensaje, mapaColores.verde, true)
    }
    else
    {
        contarIntentos(true, "has Perdio :´( ")
        mensaje = `LO SIENTO MUCHO PERO PERDISTE :'(  <br> no recogiste todos los objetos `
        mostrarMensaje(mensaje, mapaColores.rojo, true);
    }

}
//--------------------------------------------------------------------------
//particulas de celebracion
//____________________________________________________________________________
function lanzarParticulas(celdaElemento, color) {
    // Obtenemos el centro exacto de la celda en la pantalla
    const rect = celdaElemento.getBoundingClientRect();
    const centroX = rect.left + rect.width / 2;
    const centroY = rect.top + rect.height / 2;

    const colores = [color, '#FFD700', '#FFFFFF']; // Color de la figura + dorado + blanco

    for (let i = 0; i < 20; i++) {
        const particula = document.createElement('div');
        particula.className = 'particula';
        particula.style.left = `${centroX}px`;
        particula.style.top = `${centroY}px`;
        particula.style.backgroundColor = colores[i % colores.length];

        // Calculamos una dirección y distancia aleatoria para cada partícula
        const angulo = Math.random() * Math.PI * 2;
        const distancia = 30 + Math.random() * 60;
        particula.style.setProperty('--dx', `${Math.cos(angulo) * distancia}px`);
        particula.style.setProperty('--dy', `${Math.sin(angulo) * distancia}px`);

        document.body.appendChild(particula);

        // Eliminamos el div cuando termina la animación para no saturar la memoria
        setTimeout(() => particula.remove(), 700);
    }
}

function trozos(color)
{
        const colorActual = mapaColores[color.toLowerCase()];
        const celda = document.getElementById(robot);


        lanzarParticulas(celda, colorActual);
        
        celda.classList.add('restos-figura');
        celda.style.color = colorActual;
}

let temporizadorMensaje;


function mostrarMensaje(mensaje, colorBorde, esFinDeJuego = false ) //mostrarmensaje("felicidades has recogid..." , verde, )
{
    const caja = document.getElementById("mensaje-juego");
    clearTimeout(temporizadorMensaje);
    caja.style.borderColor = colorBorde;

    if(esFinDeJuego)
    {
        caja.innerHTML =
        `
            <div class="mensaje-final-contenido">
                <p>${mensaje}</p>
                <button onclick="cerrarYReiniciar()">Jugar de nuevo</button>
            </div>
            
        `;
        caja.classList.add("mensaje-final", "mostrar");
        //contarIntentos(true,"gano");
    }
    else
    {
        caja.textContent = mensaje;
        caja.classList.remove("mensaje-final");
        caja.classList.add("mostrar");

        temporizadorMensaje = setTimeout(() => 
        {
            caja.classList.remove("mostrar");
        }, 1500);
    }
}

function cerrarYReiniciar() {
    const caja = document.getElementById("mensaje-juego");
    caja.classList.remove("mostrar", "mensaje-final");
    juegoTerminado = false;
    reiniciar(); // Tu función de reinicio (que ya limpia las partículas)
}

function limpiarParticulas()
{
    //buscar elementos que rengan la clase trozo
    const restos = document.querySelectorAll(".restos-figura");

    // le quita la clase a cada celda
    restos.forEach((celda) => 
    {
        celda.classList.remove("restos-figura");
        celda.style.color = "";   
    });
}

//bloquear/desbloquear los botones
function bloquearBotones(estado)
{
    const ids = ["avanzar", "izquierda", "derecha", "ejecutar", "reiniciar", "cargar"];

    ids.forEach((id) => 
    {
        const celda = document.getElementById(id);

        if (celda )
        {
            if (estado)
            {
                celda.classList.add("bloqueado");
            }
            else
            {
                celda.classList.remove("bloqueado");
            }
        }
    });
}

/*motrar historial */
/*--------------------------------------------------------------------------- */
function mostrarIntentos()
{
    document.getElementById("intentos").classList.add("intentos", "mostrar")
    bloquearBotones(true);
}
function cerrarHistorial()
{
    const hist = document.getElementById("intentos");
    hist.classList.remove("mostrar")
    bloquearBotones();
}
/*------------------------------------------------------------------------------ */
/*script para la ventana de ayuda */
document.addEventListener('DOMContentLoaded', () => {
  const btnAyuda = document.getElementById('btn-ayuda');
  const modalAyuda = document.getElementById('modal-ayuda');
  const cerrarAyuda = document.getElementById('cerrar-ayuda');

  if (btnAyuda && modalAyuda && cerrarAyuda) {
    btnAyuda.addEventListener('click', () => {
      modalAyuda.classList.remove('oculto');
    });

    cerrarAyuda.addEventListener('click', () => {
      modalAyuda.classList.add('oculto');
    });

    modalAyuda.addEventListener('click', (e) => {
      if (e.target === modalAyuda) {
        modalAyuda.classList.add('oculto');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modalAyuda.classList.contains('oculto')) {
        modalAyuda.classList.add('oculto');
      }
    });
  }
});


/*--------------------------------------------------------------------------------*/
/* para cerrar con Enter las pantallas de información */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;

  // 1. Si está abierta la pantalla final (Ganar o Perder)
  const cajaFinal = document.getElementById('mensaje-juego');
  if (cajaFinal && cajaFinal.classList.contains('mensaje-final') && cajaFinal.classList.contains('mostrar')) {
    e.preventDefault();
    cerrarYReiniciar();
    return;
  }

  // 2. Si está abierta la ventana de Historial de intentos
  const hist = document.getElementById('intentos');
  if (hist && hist.classList.contains('mostrar')) {
    e.preventDefault();
    cerrarHistorial();
    return;
  }

  // 3. Si está abierta la ventana de Ayuda
  const modalAyuda = document.getElementById('modal-ayuda');
  if (modalAyuda && !modalAyuda.classList.contains('oculto')) {
    e.preventDefault();
    modalAyuda.classList.add('oculto');
  }
});