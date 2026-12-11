const container = document.getElementById("conteudoCatalogo");
const campoBusca = document.getElementById("campoBusca");
const iconesCategoria = {
    pintura: "🎨",
    costura: "🧵",
    modelagem: "🖌️",
};

function exibirProdutos(lista) {
    container.innerHTML = "";
    if (lista.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.className = "col-12 text-center text-muted py-4";
        mensagem.setAttribute("role", "status");
        mensagem.textContent = "Nenhum produto encontrado.";
        container.appendChild(mensagem);
        return;
    }

    lista.forEach(produto => {
        const coluna = document.createElement("div");
        coluna.className = "col-12 col-sm-6 col-lg-3";
        const categoria = produto[2];
        const icone = iconesCategoria[categoria.toLowerCase()] || "🏷️";
        coluna.innerHTML = `
            <article class="card h-100">
                <img class="card-img-top" src="${produto[4]}" alt="${produto[0]}">
                <span class="icone-categoria" aria-label="Categoria: ${categoria}" title="${categoria}">${icone}</span>
                <div class="card-body">
                    <h2 class="card-title h5">${produto[0]}</h2>
                    <p class="categoria">${categoria}</p>
                    <p class="card-text">${produto[1]}</p>
                    <p class="preco fw-bold">R$ ${Number(produto[3]).toFixed(2)}</p>
                </div>
            </article>
        `;
        container.appendChild(coluna);
    });
}

function filtrarProdutos() {
    const texto = campoBusca.value.toLowerCase();
    const filtrados = produtos.filter(produtos =>
        produtos[0].toLowerCase().includes(texto) ||
        produtos[1].toLowerCase().includes(texto) ||
        produtos[2].toLowerCase().includes(texto)
    );
    exibirProdutos(filtrados);
}

campoBusca.addEventListener("input", filtrarProdutos);
exibirProdutos(produtos);