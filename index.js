/**
 * Data extracted from the January 2026 payroll.
 * Contains employee name, role, days worked, and remuneration.
 */
const funcionarios = [
    { nome: "Domingos", funcao: "Pedreiro", dias: 19, remuneracao: 3200 },
    { nome: "Antônio Soares", funcao: "Servente", dias: 11, remuneracao: 1800 },
    { nome: "Betowem", funcao: "Carpinteiro", dias: 13, remuneracao: 2500 },
    { nome: "Alberte", funcao: "Ajudante", dias: 21, remuneracao: 2000 },
    { nome: "Genilson", funcao: "Pedreiro", dias: 26, remuneracao: 3500 },
    { nome: "Renilson", funcao: "Ajudante", dias: 5, remuneracao: 800 },
    { nome: "Rogério", funcao: "Serralheiro", dias: 15, remuneracao: 2700 },
    { nome: "Cláudio", funcao: "Pedreiro", dias: 25, remuneracao: 3400 },
    { nome: "Florisvaldo", funcao: "Pintor", dias: 23, remuneracao: 2800 },
    { nome: "José Gersso", funcao: "Servente", dias: 2, remuneracao: 400 },
    { nome: "Alan", funcao: "Ajudante", dias: 5, remuneracao: 900 },
    { nome: "Humberto", funcao: "Pedreiro", dias: 18, remuneracao: 3000 },
    { nome: "Messias", funcao: "Pedreiro", dias: 24, remuneracao: 3300 },
    { nome: "Evandro", funcao: "Pedreiro", dias: 22, remuneracao: 3100 }
];

// Selects the table body element where rows will be injected
const corpoTabela = document.getElementById('corpoTabela');

/**
 * Renders the list of employees into the HTML table.
 * Uses .map() to generate rows dynamically.
 * @param {Array} lista - Array of employees to display
 */
function exibirFuncionarios(lista) {
    corpoTabela.innerHTML = lista.map(f => `
        <tr>
            <td>${f.nome}</td> <!-- Employee name -->
            <td>${f.funcao}</td> <!-- Employee role -->
            <td>${f.dias} dias</td> <!-- Days worked -->
            <td>R$ ${f.remuneracao.toFixed(2)}</td> <!-- Salary formatted with 2 decimals -->
        </tr>
    `).join('');
}

/**
 * Search function triggered by typing in the input field.
 * Filters employees by name, role, days worked, or remuneration.
 */
function filtrarFuncionarios() { 
    // Get search term and convert to lowercase for case-insensitive comparison
    const termo = document.getElementById('inputBusca').value.toLowerCase(); 
    
    // Filter employees based on multiple fields
    const filtrados = funcionarios.filter(f => 
        f.nome.toLowerCase().includes(termo) ||          // Match by name
        f.funcao.toLowerCase().includes(termo) ||        // Match by role
        f.dias.toString().includes(termo) ||             // Match by days worked
        f.remuneracao.toString().includes(termo)         // Match by remuneration
    ); 
    
    // Update the table with filtered results
    exibirFuncionarios(filtrados); 
}

// Initial rendering of the full employee list when the page loads
exibirFuncionarios(funcionarios);
