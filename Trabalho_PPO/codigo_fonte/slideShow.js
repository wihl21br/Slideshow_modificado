"use strict";
const images = [
  { id: "1", url: "./img/homem_aranha.jpg" },
  { id: "2", url: "./img/batman.jpg" },
  { id: "3", url: "./img/superman.jpg" },
  { id: "4", url: "./img/wolverine.jpg" },
  { id: "5", url: "./img/homem_de_ferro.jpg" },
  { id: "6", url: "./img/deadpool.jpg" },
];
const containerItems = document.querySelector("#container-items");


let condicao_fundo = false;
let condicao = true;
let interval;
let condicao_especial = true;
let tempo = 4000;

const loadImages = (images, container) => {
  images.forEach((image) => {
    container.innerHTML += `
        <div class="item">
            <img src='${image.url}'>
        </div>
        `;
  });
};

const atualizarFundo = () => {
  if (condicao_fundo) {
    const imagens = containerItems.querySelectorAll("img");
    document.body.style.backgroundImage = `url('${imagens[1].src}')`;
  }
};

const reset = () => {
    clearInterval(interval);
    document.getElementById("velocidade").style.backgroundColor="greenyellow";
};

const aumenta_velocidade = () => {
  tempo = 1600;
  document.getElementById("velocidade").style.backgroundColor="orange";
};

const aumentar_diminuir = () => {
  const item = document.querySelector(".container-slide");
  if (condicao) {
    item.style.transform = "scale(2.0)";
    condicao = false;
  } else {
    item.style.transform = "scale(1.0)";
    condicao = true;
  }
};
const automatico = () => {
  clearInterval(interval);
  if (condicao_especial) {
    interval = setInterval(next, tempo);
    document.getElementById("direcao").src = "seta_direita.png";
    condicao_especial = false;
  } else {
    condicao_especial = true;
    interval = setInterval(previous, tempo);
    document.getElementById("direcao").src = "seta_esquerda.png";
  }
};

const fundo = () => {
  if (!condicao_fundo) {
    condicao_fundo = true;
    document.getElementById("fundo").src = "play.png";
  } else {
    condicao_fundo = false;
    document.getElementById("fundo").src = "pause_botao.png";
  }
};

let items = document.querySelectorAll(".item");

const next = () => {
  items = document.querySelectorAll(".item");
  containerItems.appendChild(items[0]);
  atualizarFundo();
};

const previous = () => {
  items = document.querySelectorAll(".item");
  const lastItem = items[items.length - 1];
  containerItems.insertBefore(lastItem, items[0]);
  atualizarFundo();
};

loadImages(images, containerItems);

document.querySelector("#previous").addEventListener("click", previous);
document.querySelector("#next").addEventListener("click", next);

document.querySelector("#aumentar_tela").addEventListener("click", aumentar_diminuir);

document.querySelector("#reset_div").addEventListener("click", reset);

document.querySelector("#controlar_fundo").addEventListener("click", fundo);

document.querySelector("#automatico").addEventListener("click", automatico);

document.querySelector("#velocidade").addEventListener("click", aumenta_velocidade);
