// ============================================================
// BANCO DE DADOS - ANÁLISE DE FUNCIONÁRIOS
// ============================================================

const bancoDeDados = [

  // NECESSITA ACOMPANHAMENTO
  {
    produtividade: 35,
    atrasos: 18,
    tempoEmpresa: 1,
    satisfacao: "baixa",
    faltas: 12,
    perfil: "Necessita acompanhamento"
  },

  {
    produtividade: 40,
    atrasos: 15,
    tempoEmpresa: 2,
    satisfacao: "baixa",
    faltas: 10,
    perfil: "Necessita acompanhamento"
  },

  {
    produtividade: 45,
    atrasos: 13,
    tempoEmpresa: 1,
    satisfacao: "baixa",
    faltas: 9,
    perfil: "Necessita acompanhamento"
  },

  {
    produtividade: 50,
    atrasos: 10,
    tempoEmpresa: 3,
    satisfacao: "media",
    faltas: 8,
    perfil: "Necessita acompanhamento"
  },



  // FUNCIONÁRIOS ESTÁVEIS
  {
    produtividade: 65,
    atrasos: 5,
    tempoEmpresa: 4,
    satisfacao: "media",
    faltas: 3,
    perfil: "Funcionário estável"
  },

  {
    produtividade: 70,
    atrasos: 4,
    tempoEmpresa: 5,
    satisfacao: "media",
    faltas: 2,
    perfil: "Funcionário estável"
  },

  {
    produtividade: 72,
    atrasos: 3,
    tempoEmpresa: 6,
    satisfacao: "media",
    faltas: 2,
    perfil: "Funcionário estável"
  },

  {
    produtividade: 75,
    atrasos: 2,
    tempoEmpresa: 5,
    satisfacao: "alta",
    faltas: 1,
    perfil: "Funcionário estável"
  },



  // ALTO DESEMPENHO
  {
    produtividade: 90,
    atrasos: 1,
    tempoEmpresa: 8,
    satisfacao: "alta",
    faltas: 0,
    perfil: "Alto desempenho"
  },

  {
    produtividade: 95,
    atrasos: 0,
    tempoEmpresa: 10,
    satisfacao: "alta",
    faltas: 0,
    perfil: "Alto desempenho"
  },

  {
    produtividade: 88,
    atrasos: 1,
    tempoEmpresa: 7,
    satisfacao: "alta",
    faltas: 1,
    perfil: "Alto desempenho"
  },

  {
    produtividade: 92,
    atrasos: 0,
    tempoEmpresa: 9,
    satisfacao: "alta",
    faltas: 0,
    perfil: "Alto desempenho"
  },



  // OUTLIERS
  {
    produtividade: 100,
    atrasos: 25,
    tempoEmpresa: 1,
    satisfacao: "alta",
    faltas: 20,
    perfil: "Outlier"
  },

  {
    produtividade: 10,
    atrasos: 0,
    tempoEmpresa: 20,
    satisfacao: "baixa",
    faltas: 0,
    perfil: "Outlier"
  }

];

// ============================================================
// CODIFICAÇÃO
// ============================================================

function codificarSatisfacao(valor) {

  if (valor === "baixa") return 0;
  if (valor === "media") return 1;
  if (valor === "alta") return 2;

}

// ============================================================
// NORMALIZAÇÃO
// ============================================================

function normalizarFuncionario(funcionario) {

  return [

    funcionario.produtividade / 100,
    funcionario.atrasos / 30,
    funcionario.tempoEmpresa / 20,
    codificarSatisfacao(funcionario.satisfacao) / 2,
    funcionario.faltas / 30

  ];

}

// ============================================================
// DISTÂNCIA EUCLIDIANA
// ============================================================

function distancia(a, b) {

  let soma = 0;

  for (let i = 0; i < a.length; i++) {

    soma += Math.pow(a[i] - b[i], 2);

  }

  return Math.sqrt(soma);

}

// ============================================================
// DBSCAN
// ============================================================

function dbscan(dados, eps, minPts) {

  const grupos = [];
  const visitado = new Array(dados.length).fill(false);
  const grupoDoPonto = new Array(dados.length).fill(-1);

  function encontrarVizinhos(indice) {

    const vizinhos = [];

    for (let i = 0; i < dados.length; i++) {

      if (distancia(dados[indice], dados[i]) <= eps) {

        vizinhos.push(i);

      }

    }

    return vizinhos;

  }

  function expandirGrupo(indice, vizinhos, grupoAtual) {

    grupos[grupoAtual].push(indice);
    grupoDoPonto[indice] = grupoAtual;

    for (let i = 0; i < vizinhos.length; i++) {

      const vizinho = vizinhos[i];

      if (!visitado[vizinho]) {

        visitado[vizinho] = true;

        const novosVizinhos = encontrarVizinhos(vizinho);

        if (novosVizinhos.length >= minPts) {

          vizinhos = vizinhos.concat(novosVizinhos);

        }

      }

      if (grupoDoPonto[vizinho] === -1) {

        grupos[grupoAtual].push(vizinho);
        grupoDoPonto[vizinho] = grupoAtual;

      }

    }

  }

  for (let i = 0; i < dados.length; i++) {

    if (visitado[i]) continue;

    visitado[i] = true;

    const vizinhos = encontrarVizinhos(i);

    if (vizinhos.length >= minPts) {

      const grupoAtual = grupos.length;

      grupos.push([]);

      expandirGrupo(i, vizinhos, grupoAtual);

    }

  }

  return { grupos, grupoDoPonto };

}

// ============================================================
// PERFIL MAIS COMUM
// ============================================================

function perfilMaisComum(indices) {

  const contagem = {};

  indices.forEach(i => {

    const perfil = bancoDeDados[i].perfil;

    contagem[perfil] = (contagem[perfil] || 0) + 1;

  });

  let perfilFinal = "";
  let maior = 0;

  for (let perfil in contagem) {

    if (contagem[perfil] > maior) {

      maior = contagem[perfil];
      perfilFinal = perfil;

    }

  }

  return perfilFinal;

}

// ============================================================
// AÇÃO RECOMENDADA
// ============================================================

function acaoRecomendada(perfil) {

  if (perfil === "Necessita acompanhamento") {

    return "Aplicar plano de melhoria e acompanhamento.";

  }

  if (perfil === "Funcionário estável") {

    return "Manter acompanhamento normal.";

  }

  if (perfil === "Alto desempenho") {

    return "Oferecer promoção, bônus ou liderança.";

  }

  return "Funcionário fora do padrão. Encaminhar ao RH.";

}

// ============================================================
// CLASSIFICAR FUNCIONÁRIO
// ============================================================

function classificarFuncionario() {

  const funcionario = {

    produtividade: Number(document.getElementById("produtividade").value),

    atrasos: Number(document.getElementById("atrasos").value),

    tempoEmpresa: Number(document.getElementById("tempoEmpresa").value),

    satisfacao: document.getElementById("satisfacao").value,

    faltas: Number(document.getElementById("faltas").value)

  };

  const dadosNormalizados =
    bancoDeDados.map(normalizarFuncionario);

  const funcionarioNormalizado =
    normalizarFuncionario(funcionario);

  const todosOsDados = [
    ...dadosNormalizados,
    funcionarioNormalizado
  ];

  const resultado =
    dbscan(todosOsDados, 0.25, 2);

  const indiceFuncionarioNovo =
    todosOsDados.length - 1;

  const grupoFuncionario =
    resultado.grupoDoPonto[indiceFuncionarioNovo];

  let perfil;
  let acao;

  if (grupoFuncionario === -1) {

    perfil = "Funcionário fora do padrão";

    acao =
      "O DBSCAN considerou este funcionário um outlier. Recomendada análise do RH.";

  } else {

    const indicesGrupo =
      resultado.grupos[grupoFuncionario]
      .filter(i => i !== indiceFuncionarioNovo);

    perfil = perfilMaisComum(indicesGrupo);

    acao = acaoRecomendada(perfil);

  }

  document.getElementById("resultado").innerHTML = `

    <strong>Perfil identificado:</strong> ${perfil}<br><br>

    <strong>Ação recomendada:</strong> ${acao}<br><br>

    <strong>Grupo DBSCAN:</strong>

    ${
      grupoFuncionario === -1
      ? "Ruído / Outlier"
      : grupoFuncionario
    }

    <br><br>

    <strong>Resumo:</strong><br>

    Produtividade: ${funcionario.produtividade}%<br>

    Atrasos: ${funcionario.atrasos}<br>

    Tempo de empresa: ${funcionario.tempoEmpresa} anos<br>

    Satisfação: ${funcionario.satisfacao}<br>

    Faltas: ${funcionario.faltas}

  `;

}