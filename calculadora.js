function calcularDiversidade() {
    const totalInput = document.getElementById('totalColaboradores');
    const total = parseFloat(totalInput.value) || 0; 
    
    const resultadosDiv = document.getElementById('resultados');
    resultadosDiv.innerHTML = ''; 

    if (total <= 0) {
        resultadosDiv.className = 'alert alert-danger';
        resultadosDiv.innerHTML = '<p>Erro: Insira um número total de colaboradores válido e maior que zero.</p>';
        return; 
    }

    const gruposParaCalcular = [
        { id: 'minoriasEtnicas', nome: '% Minorias Étnicas' },
        { id: 'mulheres', nome: '% Mulheres no Total' },
        { id: 'acima45', nome: '% Etário Acima de 45 anos' },
        { id: 'pcd', nome: '% Pessoas com Deficiência (PCD)' },
        { id: 'mulheresGestao', nome: '% Mulheres em Posição de Gestão' },
        { id: 'lgbtqia', nome: '% LGBTQIA+' }
    ];

    let htmlResultados = '<ul>';

    gruposParaCalcular.forEach(grupo => {
        const parteInput = document.getElementById(grupo.id);
        const parte = parseFloat(parteInput.value) || 0; 

        // Fórmula: (Parte / Todo) * 100
        const porcentagem = (parte / total) * 100;
        
        const porcentagemFormatada = porcentagem.toFixed(2);
        
        htmlResultados += `
            <li>
                <strong>${grupo.nome}:</strong> 
                <span class="fs-5 text-success">${porcentagemFormatada}%</span> 
                (${parte} de ${total} colaboradores)
            </li>
        `;
    });

    htmlResultados += '</ul>';
    
    resultadosDiv.className = 'alert alert-success'; 
    resultadosDiv.innerHTML = htmlResultados;
}

// Inicializa a função de cálculo ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    const btnCalcular = document.getElementById('btnCalcular');
    btnCalcular.addEventListener('click', calcularDiversidade);
});
