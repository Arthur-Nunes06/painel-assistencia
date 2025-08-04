async function carregarFicha() {
  const cpf = document.getElementById("cpfBusca").value;
  const doc = await db.collection("creas_usuarios").doc(cpf).get();

  if (!doc.exists) {
    alert("Pessoa não encontrada!");
    return;
  }

  const d = doc.data();
  const div = document.getElementById("ficha");
  div.style.display = "block";

  let html = `<h2>${d.nomeCompleto}</h2>`;
  if (d.fotoUrl) {
    html += `<img src="${d.fotoUrl}" alt="Foto"><br>`;
  }

  html += `
    <div class="grupo"><strong>Apelido:</strong> ${d.apelido}</div>
    <div class="grupo"><strong>Nome Social:</strong> ${d.nomeSocial}</div>
    <div class="grupo"><strong>Data de Nascimento:</strong> ${d.dataNascimento}</div>
    <div class="grupo"><strong>CPF:</strong> ${d.cpf}</div>
    <div class="grupo"><strong>Idade:</strong> ${d.idade}</div>
    <div class="grupo"><strong>Sexo:</strong> ${d.sexo}</div>
    <div class="grupo"><strong>Cor:</strong> ${d.cor}</div>
    <div class="grupo"><strong>Gênero:</strong> ${d.genero}</div>
    <div class="grupo"><strong>Filiação:</strong> ${d.filiacao}</div>
    <div class="grupo"><strong>Natural:</strong> ${d.natural}</div>
    <div class="grupo"><strong>Local onde fica:</strong> ${d.localFica}</div>
    <div class="grupo"><strong>Onde costuma dormir:</strong> ${d.dorme}</div>
    <div class="grupo"><strong>Tempo na cidade:</strong> ${d.tempoCidade}</div>
    <div class="grupo"><strong>Família na rua:</strong> ${d.familiaRua}</div>
    <div class="grupo"><strong>Cadastro Único:</strong> ${d.cadUnico}</div>
    <div class="grupo"><strong>Bolsa Família:</strong> ${d.bolsa}</div>
    <div class="grupo"><strong>Tem Doença:</strong> ${d.saude?.doenca ? "Sim" : "Não"}</div>
    <div class="grupo"><strong>Doença Transmissível:</strong> ${d.saude?.transmissivel ? "Sim" : "Não"}</div>
    <div class="grupo"><strong>Deficiência:</strong> ${d.saude?.deficiencia ? "Sim – " + (d.saude?.tipoDeficiencia || "") : "Não"}</div>
    <div class="grupo"><strong>Usuário de Drogas:</strong> ${d.saude?.drogas ? "Sim" : "Não"}</div>
    <div class="grupo"><strong>Alcoolismo:</strong> ${d.saude?.alcool ? "Sim" : "Não"}</div>
    <div class="grupo"><strong>Motivo da Ausência:</strong> ${d.ausencia?.motivo}</div>
    <div class="grupo"><strong>Confirmou baixa na cidade:</strong> ${d.ausencia?.confirmouBaixa}</div>
    <div class="grupo"><strong>Retorno ao município:</strong> ${d.retorno?.retornoCidade} (${d.retorno?.data || ""})</div>
    <div class="grupo"><strong>Parecer Técnico:</strong><br>${d.parecer || "(sem parecer)"}</div>
  `;

  div.innerHTML = html;
}

function gerarPDF() {
  const ficha = document.getElementById("ficha");
  html2canvas(ficha).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jspdf.jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("ficha.pdf");
  });
}
