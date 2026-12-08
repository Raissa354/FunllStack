const formLogin = document.getElementById("formLogin");
const mensagem = document.getElementById("mensagem");

formLogin.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    try {
        const resposta = await fetch("/api/usuarios/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, senha })
        });

        const dados = await resposta.json();

        if (resposta.ok && dados.id) {
            sessionStorage.setItem("usuarioLogado", JSON.stringify(dados));

            window.location.href = "/index.html";
        } else {
            mensagem.textContent = "E-mail ou senha incorretos!";
        }

    } catch (erro) {
        mensagem.textContent = "Erro ao conectar com o servidor.";
        console.error(erro);
    }
});