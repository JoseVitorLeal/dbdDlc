const API = "http://localhost:3000/produtos";



if (document.getElementById("lista")) {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById("lista");

      data.forEach(dlc => {
        lista.innerHTML += `
          <div>
            <h3>${dlc.nome}</h3>
            <p><b>Killer:</b> ${dlc.killer}</p>
            <p><b>Sobrevivente:</b> ${dlc.sobrevivente}</p>
            <p>${dlc.descricao}</p>
            <hr>
          </div>
        `;
      });
    });
}


if (document.getElementById("form")) {
  document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = {
      nome: document.getElementById("nome").value,
      killer: document.getElementById("killer").value,
      sobrevivente: document.getElementById("sobrevivente").value,
      descricao: document.getElementById("descricao").value
    };

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });

    alert("DLC cadastrada!");
  });
}