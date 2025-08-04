const colecao = db.collection("creas_usuarios");

function buscar() {
  const busca = document.getElementById("busca").value.toLowerCase();
  colecao.get().then(snapshot => {
    const resultados = snapshot.docs
      .map(doc => doc.data())
      .filter(d => d.nomeCompleto.toLowerCase().includes(busca) || d.cpf.includes(busca));

    exibirTabela(resultados);
  });
}

function gerarRelatorio() {
  const tipo = document.getElementById("filtro").value;

  colecao.get().then(snapshot => {
    const dados = snapshot.docs.map(doc => doc.data());

    let resultados = [];

    switch (tipo) {
      case "quantitativo":
        document.getElementById("resultado").innerHTML = `<p>Total de pessoas em situação de rua: <strong>${dados.length}</strong></p>`;
        return;

      case "sexo":
        const sexo = contarPorCampo(dados, "sexo");
        return exibirContagem(sexo, "Sexo");

      case "idade":
        const faixas = { "18–35": 0, "36–50": 0, "51–70": 0 };
        dados.forEach(d => {
          const idade = parseInt(d.idade);
          if (idade >= 18 && idade <= 35) faixas["18–35"]++;
          else if (idade >= 36 && idade <= 50) faixas["36–50"]++;
          else if (idade >= 51 && idade <= 70) faixas["51–70"]++;
        });
        return exibirContagem(faixas, "Faixa Etária");

      case "processo":
        resultados = dados.filter(d => d.processo === "Sim");
        break;

      case "doenca":
        resultados = dados.filter(d => d.saude?.doenca === true);
        break;

      case "deficiencia":
        resultados = dados.filter(d => d.saude?.deficiencia === true);
        break;

      case "foraCidade":
        resultados = dados.filter(d =>
          d.ausencia?.confirmouBaixa === "Sim" &&
          ["Mudou-se", "Recluso", "Falecimento"].includes(d.ausencia?.motivo)
        );
        break;

      case "retornou":
        resultados = dados.filter(d => d.retorno?.retornoCidade === "Sim");
        break;

      case "bolsa":
        resultados = dados.filter(d => d.bolsa === "Não");
        break;

      case "cor":
        return exibirContagem(contarPorCampo(dados, "cor"), "Cor");

      case "genero":
        const genero = contarPorCampo(dados, "genero");
        delete genero["Não"];
        return exibirContagem(genero, "Gênero");
    }

    exibirTabela(resultados);
  });
}

function contarPorCampo(dados, campo) {
  const contagem = {};
  dados.forEach(d => {
    const valor = d[campo] || "Não informado";
    contagem[valor] = (contagem[valor] || 0) + 1;
  });
  return contagem;
}

function exibirContagem(obj, titulo) {
  let html = `<h3>${titulo}</h3><table><tr><th>${titulo}</th><th>Quantidade</th></tr>`;
  for (let chave in obj) {
    html += `<tr><td>${chave}</td><td>${obj[chave]}</td></tr>`;
  }
  html += "</table>";
  document.getElementById("resultado").innerHTML = html;
}

function exibirTabela(lista) {
  if (lista.length === 0) {
    document.getElementById("resultado").innerHTML = "<p>Nenhum resultado encontrado.</p>";
    return;
  }

  let html = `<table><tr><th>Nome</th><th>CPF</th><th>Idade</th><th>Sexo</th><th>Cor</th></tr>`;
  lista.forEach(d => {
    html += `<tr>
      <td>${d.nomeCompleto}</td>
      <td>${d.cpf}</td>
      <td>${d.idade || ""}</td>
      <td>${d.sexo || ""}</td>
      <td>${d.cor || ""}</td>
    </tr>`;
  });
  html += "</table>";
  document.getElementById("resultado").innerHTML = html;
}
