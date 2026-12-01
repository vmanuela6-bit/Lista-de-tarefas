function adicionarTarefa() {
  let campo = document.getElementById("campoTarefa");
  let texto = campo.value;

  if (texto === "") {
    alert("Escreva uma tarefa antes de adicionar!");
    return;
  }

  let item = document.createElement("li");
  item.innerHTML = texto + ' <button onclick="removerTarefa(this)">X</button>';

  document.getElementById("lista").appendChild(item);
  campo.value = "";
}

function removerTarefa(botao) {
  botao.parentElement.remove();
}
