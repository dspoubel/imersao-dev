let cardContainer = document.querySelector(".card-container");
let searchInput = document.querySelector("#searchInput");
let searchButton = document.querySelector("#botao-busca");
let dados = [];
const DATA_URL = "data.json"; // Define o caminho do arquivo JSON como uma constante
 
// Verifica se os elementos de busca existem antes de adicionar os eventos
if (searchInput && searchButton) {
    searchButton.addEventListener("click", buscar);
} else {
    console.warn("Elemento de busca (input ou botão) não foi encontrado.");
}

async function iniciarBusca() {
    try {
        let resposta = await fetch(DATA_URL);
        if (!resposta.ok) {
            throw new Error(`Erro HTTP! status: ${resposta.status}`);
        }
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p>Não foi possível carregar as linguagens de programação. Tente novamente mais tarde.</p>";
    }
}
function buscar() {
    // Previne o comportamento padrão caso o botão esteja em um formulário
    event.preventDefault(); 
    if (!searchInput) return; // Garante que o input existe

    let termoBusca = searchInput.value.toLowerCase();
    let dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    if (dadosParaRenderizar.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
    }
    let htmlContent = "";
    for (let dado of dadosParaRenderizar) {
        htmlContent += `
            <article class="card">
                <h2>${dado.nome}</h2>
                <p>${dado.descricao}</p>
                <p>Ano: ${dado.data_criacao}</p>
                <a href="${dado.link}" target="_blank">Saiba Mais</a>
            </article>
        `;
    }
    cardContainer.innerHTML = htmlContent; // Insere todo o HTML de uma vez
}

iniciarBusca();