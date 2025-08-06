const form = document.getElementById("form-diario");
const lista = document.getElementById("lista-entradas");
const botaoLimpar = document.getElementById("limpar-tudo");
const botaoTema = document.getElementById("toggle-tema");

window.onload = atualizarLista;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const materia = document.getElementById("materia").value.trim();
  const horas = document.getElementById("horas").value.trim();
  const comentario = document.getElementById("comentario").value.trim();

  if (!materia || !horas || !comentario) return;

  const entrada = {
    materia,
    horas,
    comentario,
    data: new Date().toLocaleDateString("pt-BR")
  };

  const entradas = JSON.parse(localStorage.getItem("entradas")) || [];
  entradas.push(entrada);
  localStorage.setItem("entradas", JSON.stringify(entradas));

  atualizarLista();
  form.reset();
});

function exibirEntrada(entrada, indice) {
  const div = document.createElement("div");
  div.classList.add("entrada");

  const botoes = document.createElement("div");
  botoes.style.textAlign = "right";

  const btnEditar = document.createElement("button");
  btnEditar.textContent = "🖊️";
  btnEditar.classList.add("editar");
  btnEditar.dataset.indice = indice;

  const btnExcluir = document.createElement("button");
  btnExcluir.textContent = "🗑️";
  btnExcluir.classList.add("excluir");
  btnExcluir.dataset.indice = indice;

  botoes.appendChild(btnEditar);
  botoes.appendChild(btnExcluir);

  const conteudo = document.createElement("div");
  conteudo.innerHTML = `
    <strong>📘Matéria:</strong> ${entrada.materia}<br>
    <strong>⏱️Horas:</strong> ${entrada.horas}<br>
    <strong>📝Anotação:</strong> ${entrada.comentario}<br>
    <small>📅 ${entrada.data}</small>
  `;

  div.appendChild(botoes);
  div.appendChild(conteudo);
  lista.prepend(div);

  btnExcluir.addEventListener("click", () => excluirEntrada(indice));
  btnEditar.addEventListener("click", () => editarEntrada(indice));
}

function atualizarLista() {
  lista.innerHTML = "";
  const entradas = JSON.parse(localStorage.getItem("entradas")) || [];
  entradas.forEach((entrada, i) => exibirEntrada(entrada, i));
}

function excluirEntrada(indice) {
  const entradas = JSON.parse(localStorage.getItem("entradas")) || [];
  entradas.splice(indice, 1);
  localStorage.setItem("entradas", JSON.stringify(entradas));
  atualizarLista();
}

function editarEntrada(indice) {
  const entradas = JSON.parse(localStorage.getItem("entradas")) || [];
  const entrada = entradas[indice];

  document.getElementById("materia").value = entrada.materia;
  document.getElementById("horas").value = entrada.horas;
  document.getElementById("comentario").value = entrada.comentario;

  entradas.splice(indice, 1);
  localStorage.setItem("entradas", JSON.stringify(entradas));
  atualizarLista();
}

botaoLimpar.addEventListener("click", function () {
  Swal.fire({
    title: "Apagar tudo?",
    text: "Essa ação vai excluir todos os registros do diário!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#c0392b",
    cancelButtonColor: "#aaa",
    confirmButtonText: "Sim, apagar tudo!",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("entradas");
      lista.innerHTML = "";
      Swal.fire({
        title: "Pronto!",
        text: "Todas as entradas foram apagadas.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
});

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("escuro");
  const temaClaro = !document.body.classList.contains("escuro");
  botaoTema.textContent = temaClaro ? "🌙" : "☀️";
  localStorage.setItem("tema", temaClaro ? "claro" : "escuro");
});

window.addEventListener("DOMContentLoaded", () => {
  const temaSalvo = localStorage.getItem("tema");
  if (temaSalvo === "escuro") {
    document.body.classList.add("escuro");
    botaoTema.textContent = "☀️";
  }
});
