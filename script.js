// VARIÁVEIS GLOBAIS
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const filtersContainer = document.getElementById('filters');
let currentFilter = 'all'; // Estado inicial do filtro

// ==========================================================
// No script.js, adicione após o código do taskForm:
// FUNÇÃO PARA ADICIONAR NOVA TAREFA
// ==========================================================
taskForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede o recarregamento da página

    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        addTaskToDOM(taskText);
        taskInput.value = ''; // Limpa o input
    }
});

function addTaskToDOM(text, isCompleted = false) {
    const li = document.createElement('li');
    li.textContent = text;
    li.className = isCompleted ? 'completed' : '';
    li.dataset.completed = isCompleted; // Para facilitar a filtragem

    // Adiciona botões de ação (Marcar Concluída/Editar/Remover)
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Botão Marcar/Desmarcar Concluída
    const completeBtn = document.createElement('button');
    completeBtn.textContent = isCompleted ? 'Desmarcar' : 'Concluir';
    completeBtn.classList.add('complete-btn'); // Classe para identificação no clique

    // Botão Editar
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Editar';
    editBtn.classList.add('edit-btn'); // Classe para identificação no clique

    // O texto menciona "+ filtros", mas vamos incluir um botão de remover
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remover';
    removeBtn.classList.add('remove-btn');

    actions.append(completeBtn, editBtn, removeBtn);
    li.appendChild(actions);

    taskList.appendChild(li);

    applyFilter(); // Garante que a nova tarefa apareça de acordo com o filtro atual
}


// ==========================================================
// No Final do script.js:
// DELEGAÇÃO DE EVENTOS NA LISTA DE TAREFAS
// Objetivo: Controlar cliques em toda a lista (mesmo itens criados dinamicamente)
// ==========================================================
taskList.addEventListener('click', (e) => {
    const target = e.target;
    const li = target.closest('li'); // Encontra o elemento <li> pai

    if (!li) return; // Se não for um <li>, ignora

    // 1. Marcar como concluída & Editar tarefa
    if (target.classList.contains('complete-btn')) {
        // Alterna a classe 'completed'
        li.classList.toggle('completed');

        // Atualiza o data-set e o texto do botão
        const isNowCompleted = li.classList.contains('completed');
        li.dataset.completed = isNowCompleted;
        target.textContent = isNowCompleted ? 'Desmarcar' : 'Concluir';

        applyFilter(); // Refiltra após a mudança de status

    } else if (target.classList.contains('edit-btn')) {
        // Lógica de Edição: Simplesmente um alerta ou prompt para esta demonstração
        const currentText = li.firstChild.textContent.trim();
        const newText = prompt('Editar tarefa:', currentText);
        if (newText !== null && newText.trim() !== '') {
            li.firstChild.textContent = newText.trim();
        }

    } else if (target.classList.contains('remove-btn')) {
        // Lógica para remover a tarefa
        li.remove();
    }
});

// ==========================================================
// EVENTOS PARA OS BOTÕES DE FILTRO
// =ção: Event listener para a div pai dos filtros
// ==========================================================
filtersContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        // Remove a classe 'active' de todos os botões de filtro
        document.querySelectorAll('#filters button').forEach(btn => {
            btn.classList.remove('active');
        });

        // Adiciona a classe 'active' ao botão clicado
        e.target.classList.add('active');

        // Atualiza o filtro atual e aplica
        currentFilter = e.target.dataset.filter;
        applyFilter();
    }
});

// FUNÇÃO PARA APLICAR O FILTRO
function applyFilter() {
    const tasks = taskList.querySelectorAll('li');

    tasks.forEach(task => {
        const isCompleted = task.classList.contains('completed');

        switch (currentFilter) {
            case 'all':
                task.style.display = 'flex';
                break;
            case 'pending':
                task.style.display = isCompleted ? 'none' : 'flex';
                break;
            case 'completed':
                task.style.display = isCompleted ? 'flex' : 'none';
                break;
        }
    });
}