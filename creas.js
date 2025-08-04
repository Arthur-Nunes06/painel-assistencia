const form = document.getElementById("formCreas");
const fotoInput = document.getElementById("foto");
const previewFoto = document.getElementById("previewFoto");
const storage = firebase.storage();
const db = firebase.firestore();

let fotoFile = null;
let urlFoto = "";

fotoInput.addEventListener("change", () => {
  fotoFile = fotoInput.files[0];
  if (fotoFile) {
    const reader = new FileReader();
    reader.onload = e => previewFoto.src = e.target.result;
    reader.readAsDataURL(fotoFile);
  } else {
    previewFoto.src = "";
  }
});

form.addEventListener("submit", async e => {
  e.preventDefault();

  // Upload da foto para Storage
  if (fotoFile) {
    const refFoto = storage.ref().child(`fotos_creas/${Date.now()}_${fotoFile.name}`);
    await refFoto.put(fotoFile);
    urlFoto = await refFoto.getDownloadURL();
  }

  // Monta objeto com dados
  const dados = {
    fotoUrl: urlFoto,
    nomeCompleto: form.nomeCompleto.value,
    apelido: form.apelido.value,
    nomeSocial: form.nomeSocial.value,
    dataNascimento: form.dataNascimento.value,
    cpf: form.cpf.value,
    filiacao: form.filiacao.value,
    natural: form.natural.value,
    idade: Number(form.idade.value) || null,
    sexo: form.sexo.value,
    cor: form.cor.value,
    informouGenero: form.informouGenero.value,
    genero: form.genero.value,
    localFica: form.localFica.value,
    dorme: form.dorme.value,
    tempoCidade: form.tempoCidade.value,
    familiaRua: form.familiaRua.value,
    criadoEm: firebase.firestore.FieldValue.serverTimestamp()
  };

  try {
    await db.collection("usuarios_creas").add(dados);
    alert("Cadastro salvo com sucesso!");
    form.reset();
    previewFoto.src = "";
    fotoFile = null;
  } catch (err) {
    alert("Erro ao salvar: " + err.message);
  }
});
