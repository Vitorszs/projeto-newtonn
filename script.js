function toggleTexto(id, botao) {
    const texto = document.getElementById(id);

    texto.classList.toggle("ativo");

    if (texto.classList.contains("ativo")) {
        botao.innerText = "Esconder explicação";
    } else {
        botao.innerText = "Ver explicação";
    }
}

function toggleTexto(id, botao) {
    const texto = document.getElementById(id);
    texto.classList.toggle("ativo");

    if (texto.classList.contains("ativo")) {
        botao.innerText = "Esconder explicação";
    } else {
        botao.innerText = "Ver explicação";
    }
}

function toggleModo() {
    document.body.classList.toggle("dark");
}

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(card => {
        const topo = card.getBoundingClientRect().top;
        const alturaTela = window.innerHeight;

        if (topo < alturaTela - 100) {
            card.classList.add("ativo");
        }
    });
});

function toggleModo() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("modo", "dark");
    } else {
        localStorage.setItem("modo", "light");
    }
}

if (localStorage.getItem("modo") === "dark") {
    document.body.classList.add("dark");
}
