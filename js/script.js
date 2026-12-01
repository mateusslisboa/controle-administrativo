// Lista inicial de atividades para demonstração do painel
let atividades = [
    { descricao: "Conferência de relatórios diários", setor: "Administrativo", concluida: true },
    { descricao: "Inspeção de padrão de qualidade", setor: "Controle de Qualidade", concluida: false },
    { descricao: "Atualização de cadastro de clientes", setor: "Atendimento", concluida: true }
];

const tabelaCorpo = document.getElementById("tabela-corpo");
const formAtividade = document.getElementById("form-atividade");

// Atualiza a tabela e recalcula os indicadores de produtividade
function renderizarPainel() {
    tabelaCorpo.innerHTML = "";

    atividades.forEach((item, indice) => {
        const linha = document.createElement("tr");
        linha.innerHTML = `
            <td>${item.descricao}</td>
            <td>${item.setor}</td>
            <td>${item.concluida ? "Concluída" : "Pendente"}</td>
            <td>
                <button class="btn-status" onclick="alternarStatus(${indice})">
                    ${item.concluida ? "Reabrir" : "Concluir"}
                </button>
            </td>
        `;
        tabelaCorpo.appendChild(linha);
    });

    const total = atividades.length;
    const concluidas = atividades.filter(a => a.concluida).length;
    const eficiencia = total > 0 ? Math.round((concluidas / total) * 100) : 0;

    document.getElementById("total-tarefas").textContent = total;
    document.getElementById("total-concluidas").textContent = concluidas;
    document.getElementById("taxa-eficiencia").textContent = eficiencia + "%";
}

// Alterna o status entre pendente e concluída
function alternarStatus(indice) {
    atividades[indice].concluida = !atividades[indice].concluida;
    renderizarPainel();
}

// Adiciona nova atividade pelo formulário
formAtividade.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const descricao = document.getElementById("descricao").value.trim();
    const setor = document.getElementById("setor").value;

    if (descricao !== "") {
        atividades.push({ descricao, setor, concluida: false });
        formAtividade.reset();
        renderizarPainel();
    }
});

renderizarPainel();