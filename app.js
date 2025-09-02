
//Variable para recargar el número secreto
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []; //Declaración de lista
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){ //Se indica que recibirá dos parámetros

    let elementoHTML = document.querySelector(elemento); //(Elemento Html)

    elementoHTML.innerHTML = texto; //Texto efectivo

    return;
}

//Declaración de la función
function verificarIntento(){

    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //Función para obtener con base al id del objeto, se convierte a entero    

    console.log(intentos);

    //con el triple igual indico que debe ser el mismo valor y el mismo tipo de objeto
    if(numeroDeUsuario === numeroSecreto){

        //Indico al usuario que acertó
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos == 1) ? 'vez' : 'veces'}`);//Comilla invertida para llamar objetos

        //Cuando el usuario acierta remuevo el disabled
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{

        //El usuario no acertó
        if(numeroDeUsuario > numeroSecreto){

            asignarTextoElemento('p', 'El número secreto es menor');

        }else{

            asignarTextoElemento('p', 'El número secreto es mayor');

        }
        intentos ++;
        //Limpio el input
        limpiarCaja();
    }

    return;
}

//Función para limpiar el objeto
function limpiarCaja() {
    
    let valorCaja = document.querySelector('#valorUsuario').value = ''; //Indico que debe quedar vacío el objeto
}

//Función para generar el número secreto aleatorio
function generarNumeroSecreto() {
    
    //Se crea la variable de número secreto
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; //Se multiplica por el número máximo, el Math.floor es para retornar solo la parte decimal
    
    //Si ya sorteamos todos los números
    if(listaNumerosSorteados.length == numeroMaximo){
        
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');

    }else{

        //Si el número generado está incluido en la lista
        if(listaNumerosSorteados.includes(numeroGenerado)){

            return generarNumeroSecreto();

        }else{

            //Agrega el número generado a la lista
            listaNumerosSorteados.push(numeroGenerado);

            //Se devuelve el número generado
            return numeroGenerado;
        }
    }
    
}

function condicionesIniciales() {

    //Invocación para el h1
    asignarTextoElemento('h1', '¡Juego del número secreto!'); //Lamo la función

    //Invocación para el p
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);

    //Generar el número aleatorio
    numeroSecreto = generarNumeroSecreto();

    //Reinicia el número de intentos
    intentos = 1;

}

//Función para reiniciar el juego cuando el usuairo haga clic en el botón
function reiniciarJuego() {
    
    //limpiar caja
    limpiarCaja();

    //Indicar mensaje intervalo de números
    condicionesIniciales();

    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true'); //Busco el nombre del objeto e indico que el atributo deshabilitado esté en verdadero
}

//Llamo a la función para que cargue las condiciones iniciales
condicionesIniciales();

//console.log(numerosSorteados[numerosSorteados.length-1]); para saber el último elemento del arreglo
//Se agregan elementos al arreglo con push y se elimina el último elemento con con pop