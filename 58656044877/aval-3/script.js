
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f1f5f9;
    color: #1e293b;
    padding: 30px 15px;
}

.container {
    max-width: 1100px;
    margin: auto;
}

header {
    text-align: center;
    margin-bottom: 30px;
}

header h1 {
    color: #2563eb;
    font-size: 32px;
    margin-bottom: 8px;
}

header p {
    color: #64748b;
}

.card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    margin-bottom: 25px;
    box-shadow: 0 3px 12px #00000010;
}

.card h2 {
    margin-bottom: 20px;
    color: #1e40af;
}

.campo {
    margin-bottom: 18px;
}

.campo label {
    display: block;
    margin-bottom: 7px;
    font-weight: bold;
}

.campo input {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    font-size: 15px;
}

.campo input:focus {
    outline: 2px solid #93c5fd;
    border-color: #2563eb;
}

.botoes {
    display: flex;
    gap: 12px;
    margin-top: 20px;
}

button {
    padding: 12px 18px;
    border: none;
    border-radius: 7px;
    cursor: pointer;
    font-weight: bold;
}

.salvar {
    background: #2563eb;
    color: white;
}

.cancelar {
    background: #e2e8f0;
    color: #334155;
}

.excluir {
    background: #dc2626;
    color: white;
    padding: 8px 12px;
}

button:hover {
    opacity: 0.85;
}

.erro {
    color: #dc2626;
    background: #fee2e2;
    padding: 10px;
    border-radius: 6px;
    margin-top: 10px;
}

.tabela-container {
    overflow-x: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
    min-width: 750px;
}

th, td {
    padding: 13px;
    text-align: center;
    border-bottom: 1px solid #e2e8f0;
}

th {
    background: #eff6ff;
    color: #1e40af;
}

.selo {
    padding: 6px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: bold;
    display: inline-block;
}

.abaixo {
    background: #dbeafe;
    color: #1d4ed8;
}

.normal {
    background: #dcfce7;
    color: #15803d;
}

.sobrepeso {
    background: #fef3c7;
    color: #92400e;
}

.obesidade {
    background: #fee2e2;
    color: #b91c1c;
}

.vazio {
    padding: 25px;
    color: #64748b;
}

@media (max-width: 600px) {
    .botoes {
        flex-direction: column;
    }

    header h1 {
        font-size: 26px;
    }
}
