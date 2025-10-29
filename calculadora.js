function calcularDiversidade() {
    const totalInput = document.getElementById('totalColaboradores');
    const total = parseFloat(totalInput.value) || 0; 
    
    const resultadosDiv = document.getElementById('resultados');
    resultadosDiv.innerHTML = ''; 

    // Índice de Diversidade Ideal (IDI) baseado na meta de paridade com a população brasileira (aprox. 56% de pessoas negras no IBGE).
    const INDICE_MERCADO_IDEAL = 50.0; // Definido como meta alta para fins de análise na PEX

    if (total <= 0) {
        resultadosDiv.className = 'alert alert-danger';
        resultadosDiv.innerHTML = '<p>Erro: Insira um número total de colaboradores válido e maior que zero.</p>';
        return; 
    }

    const gruposParaCalcular = [
        { id: 'minoriasEtnicas', nome: '% Minorias Étnicas/Raciais' },
        { id: 'mulheres', nome: '% Mulheres no Total' },
        { id: 'acima45', nome: '% Etário Acima de 45 anos' },
        { id: 'pcd', nome: '% Pessoas com Deficiência (PCD)' },
        { id: 'mulheresGestao', nome: '% Mulheres em Posição de Gestão' },
        { id: 'lgbtqia', nome: '% LGBTQIA+' }
    ];

    let somaPorcentagens = 0;
    let numGrupos = 0;
    let htmlResultados = '<ul>';

    gruposParaCalcular.forEach(grupo => {
        const parteInput = document.getElementById(grupo.id);
        const parte = parseFloat(parteInput.value) || 0; 

        // Fórmula de Porcentagem
        const porcentagem = (parte / total) * 100;
        
        const porcentagemFormatada = porcentagem.toFixed(2);
        
        htmlResultados += `
            <li>
                <strong>${grupo.nome}:</strong> 
                <span class="fs-5 text-success">${porcentagemFormatada}%</span> 
                (${parte} de ${total} colaboradores)
            </li>
        `;

        // Acumula porcentagens para o IDT (Excluindo Mulheres em Gestão para não distorcer o quadro geral)
        if (grupo.id !== 'mulheresGestao') {
             somaPorcentagens += porcentagem;
             numGrupos++;
        }
    });

    htmlResultados += '</ul>';
    
    // 1. CÁLCULO DO ÍNDICE DE DIVERSIDADE TOTAL (IDT)
    const idtSuaEmpresa = (somaPorcentagens / numGrupos).toFixed(2);
    const idtFloat = parseFloat(idtSuaEmpresa); // Converte para float para comparação

    // 2. LÓGICA DO SEMÁFORO
    let classeSemafoto = '';
    let mensagemSemafoto = '';

    if (idtFloat >= INDICE_MERCADO_IDEAL) {
        // VERDE: Acima ou no ideal
        classeSemafoto = 'alert-success';
        mensagemSemafoto = `ÓTIMO! O **Índice de Diversidade Total (IDT)** da sua empresa é de ${idtSuaEmpresa}%, **acima** da meta de mercado (${INDICE_MERCADO_IDEAL}%).`;
    } else if (idtFloat >= INDICE_MERCADO_IDEAL * 0.85) {
        // AMARELO: Entre 85% e 100% do ideal
        classeSemafoto = 'alert-warning';
        mensagemSemafoto = `ATENÇÃO: O **Índice de Diversidade Total (IDT)** é de ${idtSuaEmpresa}%. Está **próximo** da meta de mercado (${INDICE_MERCADO_IDEAL}%), mas precisa de ajustes.`;
    } else {
        // VERMELHO: Abaixo de 85% do ideal
        classeSemafoto = 'alert-danger';
        mensagemSemafoto = `CRÍTICO: O **Índice de Diversidade Total (IDT)** é de ${idtSuaEmpresa}%. Está **abaixo** do ideal de ${INDICE_MERCADO_IDEAL}%. Necessita de ações urgentes para a Redução das Desigualdades.`;
    }
    
    // 3. EXIBIÇÃO FINAL
    resultadosDiv.className = 'alert alert-info'; 

    // Adiciona o resultado final no topo da seção
    const htmlIDT = `
        <div class="alert ${classeSemafoto} fs-5 text-center p-3 mb-4">
            ${mensagemSemafoto}
        </div>
    `;

    resultadosDiv.innerHTML = htmlIDT + htmlResultados;
}

// Inicializa a função de cálculo ao carregar a página e associa ao botão
document.addEventListener('DOMContentLoaded', () => {
    const btnCalcular = document.getElementById('btnCalcular');
    btnCalcular.addEventListener('click', calcularDiversidade);
});
