
const endereco = "https://api.tvmaze.com/shows";

const areaSeries = document.getElementById("series");
const pesquisa = document.getElementById("pesquisa");

let listaSeries = [];

// Buscar séries na API
async function carregarSeries() {

    try {

        const resposta = await fetch(endereco);

        const dados = await resposta.json();

        listaSeries = dados;

        mostrarSeries(listaSeries);

    } catch (erro) {

        areaSeries.innerHTML = "<p>Erro ao carregar as séries.</p>";

    }

}

// Mostrar séries na tela
function mostrarSeries(series) {

    areaSeries.innerHTML = "";

    if (series.length === 0) {
        areaSeries.innerHTML = "<p>Nenhuma série encontrada.</p>";
        return;
    }

    series.forEach(serie => {

        const imagem = serie.image
            ? serie.image.medium
            : "https://placehold.co/210x295?text=Sem+Imagem";

        const descricao = serie.summary
            ? serie.summary.replace(/<[^>]*>/g, "")
            : "Descrição não disponível.";

        const card = document.createElement("div");

        card.classList.add("card");

        const img = document.createElement("img");
        img.src = imagem;
        img.alt = serie.name;

        const nome = document.createElement("h3");
        nome.textContent = serie.name;

        const data = document.createElement("p");
        data.textContent = "Lançamento: " + (serie.premiered || "Não informado");

        const genero = document.createElement("p");
        genero.textContent = "Gênero: " +
            (serie.genres.join(", ") || "Não informado");

        const nota = document.createElement("p");
        nota.textContent = "Nota: " +
            (serie.rating.average || "Sem avaliação");

        const texto = document.createElement("p");
        texto.classList.add("descricao");
        texto.textContent = descricao;

        card.appendChild(img);
        card.appendChild(nome);
        card.appendChild(data);
        card.appendChild(genero);
        card.appendChild(nota);
        card.appendChild(texto);

        areaSeries.appendChild(card);

    });

}

// Pesquisar séries pelo nome
pesquisa.addEventListener("input", function() {

    const nome = pesquisa.value.toLowerCase();

    const resultado = listaSeries.filter(serie =>
        serie.name.toLowerCase().includes(nome)
    );

    mostrarSeries(resultado);

});

// Iniciar aplicação
carregarSeries();
