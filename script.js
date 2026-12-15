"use strict";

// Para trocar os dados do centro acadêmico, abra apenas config.js.
const pagina = document.documentElement;
for (const [nome, cor] of Object.entries(config.cores)) {
  pagina.style.setProperty("--" + nome, cor);
}

const endereco = config.endereco.trim() || location.href.split(/[?#]/)[0];
const usuario = config.instagram.trim().replace(/^@/, "");
document.title = config.nome;
document.querySelector("h1").textContent = config.nome;
document.querySelector("#chamada").textContent = config.chamada;
document.querySelector("#perfil").hidden = !usuario;
document.querySelector("#perfil span").textContent = "@" + usuario;
document.querySelector("#foto").src = config.capa;
const logo = document.querySelector("#logo");
logo.src = config.logo;
logo.alt = "Logotipo de " + config.nome;
document.querySelector('link[rel="icon"]').href = config.logo;

function atualizarMetadados() {
  const imagem = new URL(config.previa, endereco).href;
  document.querySelector('meta[name="theme-color"]').content = config.cores.marinho;
  document.querySelector('meta[name="description"]').content = config.descricao;
  for (const tipo of ["og", "twitter"]) {
    const atributo = tipo === "og" ? "property" : "name";
    const campos = { title: config.nome, description: config.descricao, image: imagem };
    for (const [campo, valor] of Object.entries(campos)) {
      document.querySelector('meta[' + atributo + '="' + tipo + ':' + campo + '"]').content = valor;
    }
  }
}

// Uma URL digitada incorretamente não deve impedir a criação dos botões.
try {
  atualizarMetadados();
} catch {
  console.warn("Confira os campos endereco e previa em config.js.");
}

function criarIcone(nome) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const desenho = document.createElementNS(ns, "use");
  const simbolo = document.getElementById(nome);
  desenho.setAttribute("href", simbolo?.localName === "symbol" ? "#" + nome : "#link");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.append(desenho);
  return svg;
}

const lista = document.querySelector("#botoes");
for (const botao of config.botoes) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  const texto = document.createElement("span");
  link.className = "botao";
  const destino = botao.link.trim();
  const email = /^[^\s@:/]+@[^\s@/]+$/.test(destino);
  link.href = email ? "mailto:" + destino : destino;
  if (!destino || /^https?:\/\/exemplo\.com(\/|$)|@example\.com$/i.test(destino)) {
    link.addEventListener("click", (evento) => {
      evento.preventDefault();
      document.querySelector("#destino").textContent = botao.texto;
      document.querySelector("#pendente").showModal();
    });
  }
  link.style.setProperty("--icone", config.cores[botao.cor] || config.cores.azul);
  texto.textContent = botao.texto;
  link.append(criarIcone(botao.icone), texto, criarIcone("seta"));
  item.append(link);
  lista.append(item);
}

const janela = document.querySelector("#partilha");
const campo = janela.querySelector("input");
const mensagem = document.querySelector("#mensagem");
document.querySelector("#compartilhar").addEventListener("click", async () => {
  const publicado = /^https?:\/\//i.test(endereco);
  if (publicado && navigator.share) {
    try {
      await navigator.share({ title: config.nome, url: endereco });
      return;
    } catch (erro) {
      if (erro.name === "AbortError") return;
    }
  }
  campo.value = endereco;
  document.querySelector("#selecao").hidden = !publicado;
  mensagem.textContent = publicado ? "" : "Você abriu a página no computador. Depois de publicar, abra o site pelo link público para compartilhá-lo.";
  janela.showModal();
});

document.querySelector("#copiar").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(campo.value);
    mensagem.textContent = "Link copiado!";
  } catch {
    campo.focus();
    campo.select();
    mensagem.textContent = "Selecione a opção Copiar no seu aparelho.";
  }
});

// O Analytics só é carregado quando o ID foi preenchido.
if (/^G-[A-Z0-9]+$/.test(config.analytics) && location.protocol === "https:") {
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", config.analytics);
  const analytics = document.createElement("script");
  analytics.async = true;
  analytics.src = "https://www.googletagmanager.com/gtag/js?id=" + config.analytics;
  document.head.append(analytics);
  lista.addEventListener("click", (evento) => {
    const link = evento.target.closest("a");
    if (link) gtag("event", "clique_no_botao", { nome_botao: link.textContent });
  });
}
