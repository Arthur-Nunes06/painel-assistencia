const auth = firebase.auth();
const db = firebase.firestore();

function login() {
  document.getElementById("mensagemErro").textContent = "";
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value;

  if (!email || !senha) {
    document.getElementById("mensagemErro").textContent = "Preencha email e senha.";
    return;
  }

  auth.signInWithEmailAndPassword(email, senha)
    .then(({ user }) => {
      return db.collection("profissionais").doc(user.uid).get();
    })
    .then(doc => {
      if (!doc.exists) {
        auth.signOut();
        throw new Error("Usuário não autorizado.");
      }
      const tipo = doc.data().tipo;
      if (tipo === "CRAS") {
        window.location.href = "cras.html";
      } else if (tipo === "CREAS") {
        window.location.href = "creas.html";
      } else {
        auth.signOut();
        throw new Error("Tipo de profissional inválido.");
      }
    })
    .catch(error => {
      document.getElementById("mensagemErro").textContent = error.message;
    });
}
