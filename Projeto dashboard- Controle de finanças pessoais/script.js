const form = document.getElementById("form");
const tabelaBody = document.getElementById("tabelaBody");

const totalReceita = document.getElementById("totalReceita");
const totalDespesa = document.getElementById("totalDespesa");
const saldoTotal = document.getElementById("saldoTotal");

let transacoes =
  JSON.parse(localStorage.getItem("transacoes")) || [];

function salvarDados(){
  localStorage.setItem(
    "transacoes",
    JSON.stringify(transacoes)
  );
}

function atualizarDashboard(){

  tabelaBody.innerHTML = "";

  let receitas = 0;
  let despesas = 0;

  transacoes.forEach((transacao, index) => {

    if(transacao.tipo === "receita"){
      receitas += transacao.valor;
    }else{
      despesas += transacao.valor;
    }

    tabelaBody.innerHTML += `
      <tr>
        <td>${transacao.descricao}</td>
        <td>${transacao.categoria}</td>
        <td>R$ ${transacao.valor}</td>
        <td>${transacao.tipo}</td>
        <td>
          <button onclick="remover(${index})">
            ❌
          </button>
        </td>
      </tr>
    `;
  });

  totalReceita.innerText = R$ ${receitas};
  totalDespesa.innerText = R$ ${despesas};
  saldoTotal.innerText = R$ ${receitas - despesas};

  atualizarGrafico(receitas, despesas);
}

function remover(index){

  transacoes.splice(index,1);

  salvarDados();

  atualizarDashboard();
}

form.addEventListener("submit",(e)=>{

  e.preventDefault();

  const descricao =
    document.getElementById("descricao").value;

  const valor =
    Number(document.getElementById("valor").value);

  const categoria =
    document.getElementById("categoria").value;

  const tipo =
    document.getElementById("tipo").value;

  const novaTransacao = {
    descricao,
    valor,
    categoria,
    tipo
  };

  transacoes.push(novaTransacao);

  salvarDados();

  atualizarDashboard();

  form.reset();
});

let grafico;

function atualizarGrafico(receitas, despesas){

  const ctx =
    document.getElementById("graficoFinanceiro");

  if(grafico){
    grafico.destroy();
  }

  grafico = new Chart(ctx, {

    type:"doughnut",

    data:{
      labels:["Receitas","Despesas"],

      datasets:[{
        data:[receitas, despesas],
        borderWidth:1
      }]
    }

  });
}

atualizarDashboard();