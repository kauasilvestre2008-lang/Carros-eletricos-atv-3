"use strict";

const CHAVE_FAVORITOS = "carros-eletricos:favoritos";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });

let carros = [];
let favoritos = carregarFavoritos();

const el = {};

document.addEventListener("DOMContentLoaded", iniciar);

async function iniciar() {
  el.busca = document.getElementById("busca");
  el.categoria = document.getElementById("categoria");
  el.ordem = document.getElementById("ordem");
  el.soFavoritos = document.getElementById("so-favoritos");
  el.lista = document.getElementById("lista");
  el.contador = document.getElementById("contador");
  el.erro = document.getElementById("erro");
  el.vazio = document.getElementById("vazio");
  el.modelo = document.getElementById("tpl-carro");

  try {
    const r = await fetch("dados.json");
    if (!r.ok) throw new Error("HTTP " + r.status);
    carros = await r.json();
  } catch (e) {
    el.contador.textContent = "";
    el.erro.hidden = false;
    el.erro.textContent = "Não foi possível carregar o catálogo. Se você abriu o arquivo direto no navegador, use o site publicado ou o Live Server.";
    console.error(e);
    return;
  }

  preencherCategorias();
  [el.busca, el.categoria, el.ordem, el.soFavoritos].forEach((campo) => {
    campo.addEventListener("input", atualizar);
    campo.addEventListener("change", atualizar);
  });
  atualizar();
}

function preencherCategorias() {
  const categorias = [...new Set(carros.map((c) => c.categoria))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  categorias.forEach((cat) => {
    const op = document.createElement("option");
    op.value = cat;
    op.textContent = cat;
    el.categoria.append(op);
  });
}

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function filtrar() {
  const termo = normalizar(el.busca.value.trim());
  const categoria = el.categoria.value;
  const soFav = el.soFavoritos.checked;

  return carros.filter((c) => {
    const alvo = normalizar([c.nome, c.origem.fabricante, ...c.tags].join(" "));
    return (
      (!termo || alvo.includes(termo)) &&
      (!categoria || c.categoria === categoria) &&
      (!soFav || favoritos.includes(c.id))
    );
  });
}

function ordenar(lista) {
  const copia = [...lista];
  switch (el.ordem.value) {
    case "preco-asc": return copia.sort((a, b) => a.preco - b.preco);
    case "preco-desc": return copia.sort((a, b) => b.preco - a.preco);
    case "autonomia-desc": return copia.sort((a, b) => b.autonomia_km - a.autonomia_km);
    default: return copia.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  }
}

function atualizar() {
  const lista = ordenar(filtrar());
  renderizar(lista);
  resumir(lista);
}

function renderizar(lista) {
  el.lista.replaceChildren();
  el.vazio.hidden = lista.length > 0;
  el.contador.textContent = lista.length === 1 ? "1 carro encontrado" : lista.length + " carros encontrados";

  const fragmento = document.createDocumentFragment();
  lista.forEach((c) => fragmento.append(criarCartao(c)));
  el.lista.append(fragmento);
}

function criarCartao(c) {
  const no = el.modelo.content.cloneNode(true);
  const item = no.querySelector(".item");

  no.querySelector(".nome").textContent = c.nome;
  no.querySelector(".selo").textContent = c.tipo;
  no.querySelector(".categoria").textContent = c.categoria;
  no.querySelector(".preco").textContent = brl.format(c.preco);
  no.querySelector(".autonomia").textContent = c.autonomia_km > 0 ? num.format(c.autonomia_km) + " km" : "Não recarrega na tomada";
  no.querySelector(".fabricante").textContent = c.origem.fabricante + " (" + c.origem.pais + ")";
  no.querySelector(".disponivel").textContent = c.ativo ? "À venda no Brasil" : "Fora de linha";
  if (!c.ativo) item.classList.add("indisponivel");

  const tags = no.querySelector(".tags");
  c.tags.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    tags.append(li);
  });

  const botao = no.querySelector(".fav");
  definirBotao(botao, c);
  botao.addEventListener("click", () => alternarFavorito(c.id));

  return no;
}

function definirBotao(botao, c) {
  const ativo = favoritos.includes(c.id);
  botao.setAttribute("aria-pressed", String(ativo));
  botao.textContent = ativo ? "★ Favorito" : "☆ Favoritar";
  botao.setAttribute("aria-label", (ativo ? "Remover dos favoritos: " : "Adicionar aos favoritos: ") + c.nome);
}

function alternarFavorito(id) {
  favoritos = favoritos.includes(id) ? favoritos.filter((f) => f !== id) : [...favoritos, id];
  salvarFavoritos();
  atualizar();
}

function resumir(lista) {
  const tracos = "–";
  const campos = {
    total: document.getElementById("r-total"),
    media: document.getElementById("r-media"),
    menor: document.getElementById("r-menor"),
    maior: document.getElementById("r-maior"),
    autonomia: document.getElementById("r-autonomia"),
  };

  campos.total.textContent = String(lista.length);
  if (lista.length === 0) {
    campos.media.textContent = campos.menor.textContent = campos.maior.textContent = campos.autonomia.textContent = tracos;
    return;
  }

  const r = lista.reduce(
    (acc, c) => ({
      soma: acc.soma + c.preco,
      autonomia: acc.autonomia + c.autonomia_km,
      menor: c.preco < acc.menor.preco ? c : acc.menor,
      maior: c.preco > acc.maior.preco ? c : acc.maior,
    }),
    { soma: 0, autonomia: 0, menor: lista[0], maior: lista[0] }
  );

  campos.media.textContent = brl.format(r.soma / lista.length);
  campos.menor.textContent = brl.format(r.menor.preco);
  campos.maior.textContent = brl.format(r.maior.preco);
  campos.autonomia.textContent = num.format(r.autonomia / lista.length) + " km";
}

function carregarFavoritos() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS));
    return Array.isArray(salvo) ? salvo : [];
  } catch (e) {
    return [];
  }
}

function salvarFavoritos() {
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
  } catch (e) {
    console.warn("Não foi possível salvar os favoritos.", e);
  }
}
