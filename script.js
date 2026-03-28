import key from "./config.js"

function colocarNaTela(dados){
    console.log(dados)
    document.querySelector(".tempo-cidade").innerHTML = "Tempo em " + dados.name
    document.querySelector(".tempo").innerHTML = Math.floor(dados.main.temp) + "°C"
    document.querySelector(".previsao").innerHTML = dados.weather[0].description
    document.querySelector(".umidade").innerHTML= dados.main.humidity + "% Umidade"
    document.querySelector(".icone").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`
}


async function buscarCidade(cidade) {
    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`).then(resposta => resposta.json());
    
    colocarNaTela(dados)
}


function buttonClick(){
    const cidade = document.querySelector(".cidade").value;
    buscarCidade(cidade)
}

document.querySelector(".buscar").addEventListener("click", buttonClick);


