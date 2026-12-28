// Datas à escolha. Para mudar, basta editar esta lista (formato: ano-mês-diaThora).
const DATAS = [
  "2027-01-15T18:00",
  "2027-01-18T18:00",
  "2027-01-22T18:00",
  "2027-01-25T18:00",
];

const DURACAO_ANIMACAO = 850;

const elemento = (id) => document.getElementById(id);
const formatar = (data, opcoes) => data.toLocaleString("pt-PT", opcoes);

let mensagem = "";

function abrirPresente() {
  const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)").matches;

  elemento("abrir").disabled = true;
  elemento("surpresa").classList.add("a-abrir");

  setTimeout(() => {
    elemento("surpresa").hidden = true;
    elemento("voucher").hidden = false;
    window.scrollTo(0, 0);
    elemento("titulo").focus({ preventScroll: true });
  }, semAnimacao ? 0 : DURACAO_ANIMACAO);
}

function criarCartao(dataISO) {
  const data = new Date(dataISO);
  const semana = formatar(data, { weekday: "long" });
  const dia = data.getDate();
  const mes = formatar(data, { month: "long" });
  const hora = `${data.getHours()}h`;

  const cartao = elemento("modelo-data").content.cloneNode(true);
  cartao.querySelector(".semana").textContent = semana;
  cartao.querySelector(".dia").textContent = dia;
  cartao.querySelector(".hora").textContent = `${mes}, ${hora}`;
  cartao.querySelector("input").addEventListener("change", () => {
    escolherData(`${semana}, ${dia} de ${mes}, às ${hora}`);
  });

  return cartao;
}

function escolherData(escolha) {
  mensagem = `Já escolhi! O meu dia é ${escolha}. Podem marcar 💛`;

  elemento("escolha").textContent = `Escolheste ${escolha}.`;
  elemento("whatsapp").href = `https://wa.me/?text=${encodeURIComponent(mensagem)}`;
  elemento("copiar").textContent = "Copiar mensagem";
  elemento("enviar").hidden = false;
}

async function copiarMensagem() {
  try {
    await navigator.clipboard.writeText(mensagem);
    elemento("copiar").textContent = "Mensagem copiada";
  } catch {
    window.prompt("Copia a mensagem:", mensagem);
  }
}

elemento("datas").append(...DATAS.map(criarCartao));
elemento("abrir").addEventListener("click", abrirPresente);
elemento("copiar").addEventListener("click", copiarMensagem);
