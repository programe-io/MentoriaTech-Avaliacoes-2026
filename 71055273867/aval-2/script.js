* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background: #f1f5f9;
    color: #1e293b;
    padding: 30px 15px;
}

.container {
    max-width: 950px;
    margin: auto;
}

header {
    margin-bottom: 30px;
}

header h1 {
    color: #2563eb;
    margin-bottom: 8px;
}

header p {
    color: #64748b;
}

.dashboard {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin-bottom: 25px;
}

.card {
    background: white;
    padding: 22px;
    border-radius: 12px;
    box-shadow: 0 3px 10px #00000008;
}

.card h3 {
    font-size: 14px;
    color: #64748b;
    margin-bottom: 12px;
}

.card strong {
    font-size: 28px;
}

.formulario,
.tarefas {
    background: white;
    padding: 25px;
    border-radius: 12px;
    margin-bottom: 25px;
    box-shadow: 0 3px 10px #00000008;
}

h2 {
    font-size: 20px;
    margin-bottom: 20px;
}

input,
textarea {
    width: 100%;
    padding: 12px;
    margin-bottom: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    outline: none;
    font-size: 14px;
}

input:focus,
textarea:focus {
    border-color: #2563eb;
}

textarea {
    resize: vertical;
    min-height: 75px;
}

button {
    border: none;
    padding: 11px 16px;
    border-radius: 7px;
    cursor: pointer;
    font-weight: bold;
    transition: .2s;
}

.adicionar {
    background: #2563eb;
    color: white;
}

.adicionar:hover {
    background: #1d4ed8;
}

.filtros {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 18px;
}

.filtros button {
    background: #e2e8f0;
    color: #334155;
}

.filtros button.ativo {
    background: #2563eb;
    color: white;
}

.tarefa {
    border: 1px solid #e2e8f0;
    padding: 17px;
    border-radius: 9px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    gap: 15px;
    align-items: center;
}

.tarefa.concluida {
    background: #f0fdf4;
    opacity: .8;
}

.tarefa.concluida h3 {
    text-decoration: line-through;
    color: #64748b;
}

.tarefa-info {
    flex: 1;
    overflow-wrap: anywhere;
}

.tarefa-info h3 {
    margin-bottom: 7px;
}

.tarefa-info p {
    color: #64748b;
    font-size: 13px;
    margin-bottom: 5px;
}

.acoes {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
}

.concluir {
    background: #dcfce7;
    color: #166534;
}

.editar {
    background: #fef3c7;
    color: #92400e;
}

.excluir {
    background: #fee2e2;
    color: #991b1b;
}

.vazio {
    text-align: center;
    padding: 30px;
    color: #94a3b8;
}

@media(max-width: 600px) {

    .dashboard {
        grid-template-columns: 1fr;
    }

    .tarefa {
        flex-direction: column;
        align-items: stretch;
    }

    .acoes button {
        flex: 1;
    }

}
