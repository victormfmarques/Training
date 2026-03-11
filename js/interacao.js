// ELEMENTOS

const exercicioInput = document.getElementById("exercicio");
const serieInput = document.getElementById("series");
const repsInput = document.getElementById("reps");
const botaoAdicionar = document.getElementById("addExercicio");
const progressBar = document.querySelector(".progress-bar");
const listaExercicios = document.querySelector(".cards-exercicios");
const somAlarme = new Audio("./sounds/alarme.mp3");


function formatarTempo(segundos){

    let minutos = Math.floor(segundos / 60);
    let seg = segundos % 60;

    minutos = minutos < 10 ? "0" + minutos : minutos;
    seg = seg < 10 ? "0" + seg : seg;

    return minutos + ":" + seg;

}

// ADICIONAR EXERCÍCIO

botaoAdicionar.addEventListener("click", function(){

    const exercicio = exercicioInput.value;
    const series = serieInput.value;
    const reps = repsInput.value;

    if(exercicio === "" || series === "" || reps === ""){
        alert("Preencha todos os campos!");
        return;
    }

    const card = document.createElement("div");
    card.classList.add("exercicio-card");

    card.innerHTML = `

        <img src="./img/flexao.jpeg">

        <div class="exercicio-info">

            <h3>${exercicio}</h3>

            <p>Série: ${series} &nbsp;&nbsp; Reps: ${reps}</p>

            <button class="btn-remover">
                🗑 Remover
            </button>

        </div>
    
    `;

    listaExercicios.appendChild(card);

    // limpar campos

    exercicioInput.value = "";
    serieInput.value = "";
    repsInput.value = "";

});


// REMOVER EXERCÍCIO

listaExercicios.addEventListener("click", function(e){

    if(e.target.classList.contains("btn-remover")){
        e.target.closest(".exercicio-card").remove();
    }

});


// CRONÔMETRO

const tempoInput = document.getElementById("tempoDescanso");
const timer = document.querySelector(".timer");

const botaoStart = document.querySelector(".start");
const botaoReset = document.querySelector(".reset");

let intervalo;
let tempoRestante;


botaoStart.addEventListener("click", function(){

    tempoRestante = Number(tempoInput.value);

    if(!tempoRestante){
        alert("Digite o tempo de descanso");
        return;
    }

    const tempoTotal = tempoRestante;

    clearInterval(intervalo);

    intervalo = setInterval(function(){

        timer.textContent = formatarTempo(tempoRestante);

        // progresso

        let progresso = ((tempoTotal - tempoRestante) / tempoTotal) * 100;

        progressBar.style.width = progresso + "%";
        progressBar.style.background = "white";

        tempoRestante--;

        if(tempoRestante < 0){

            clearInterval(intervalo);

            timer.textContent = "00:00";

            progressBar.style.width = "100%";

            somAlarme.currentTime = 0;
            somAlarme.play();
        }

        if(tempoRestante <= 10){
            progressBar.style.transition = "background 0.5s, width 1s linear";
            progressBar.style.background = "red";
        }

    },1000);

});

tempoInput.addEventListener("input", function(){

    let segundos = Number(tempoInput.value);

    if(segundos >= 0){
        timer.textContent = formatarTempo(segundos);
    }

});

botaoReset.addEventListener("click", function(){

    clearInterval(intervalo);

    timer.textContent = "00:00";

    progressBar.style.width = "0%";

});