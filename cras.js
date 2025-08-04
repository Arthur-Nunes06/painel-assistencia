const form = document.getElementById("formUsuario");
const lista = document.getElementById("listaUsuarios");
let editandoId = null;

form.addEventListener("submit", e => {
  e.preventDefault();

  const dados = {
    nome: form.nome.value,
    telefone: form.telefone.value,
    cpf: form.cpf.value,
    endereco: form.endereco.value,
    criadoEm: firebase.firestore.FieldValue.serverTimestamp()
  };

  if (editandoId) {
    db.collection("usuarios_cras").doc(editandoId).update(dados).then(() => {
      form.reset();
      editandoId = null;
      carregarUsuarios();
    });
  } else {
    db.collection("usuarios_cras").add(dados).then(() => {
      form.reset();
      carregarUsuarios();
    });
  }
});

function carregarUsuarios() {
  lista.innerHTML = "";
  db.collection("usuarios_cras").orderBy("criadoEm", "desc").get().then(snapshot => {
    snapshot.forEach(doc => {
      const dados = doc.data();
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${dados.nome}</strong> — ${dados.cpf}
        <button onclick="editarUsuario('${doc.id}', '${dados.nome}', '${dados.telefone}', '${dados.cpf}', '${dados.endereco}')">Editar</button>
        <button onclick="excluirUsuario('${doc.id}')">Excluir</button>
      `;
      lista.appendChild(li);
    });
  });
}

function editarUsuario(id, nome, telefone, cpf, endereco) {
  form.nome.value = nome;
  form.telefone.value = telefone;
  form.cpf.value = cpf;
  form.endereco.value = endereco;
  editandoId = id;
}

function excluirUsuario(id) {
  if (confirm("Deseja realmente excluir este usuário?")) {
    db.collection("usuarios_cras").doc(id).delete().then(carregarUsuarios);
  }
}

carregarUsuarios();
