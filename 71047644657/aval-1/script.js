CSS***********************************************

/* CONFIGURAÇÕES GERAIS */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, Helvetica, sans-serif;
}

body {
    background: #f1f5f9;
    padding: 30px;
    color: #1e293b;
}

/* CONTAINER PRINCIPAL */
.container {
    max-width: 1000px;
    margin: auto;
    background: #ffffff;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

/* TÍTULOS */
h1 {
    text-align: center;
    margin-bottom: 25px;
    color: #123047;
    font-size: 28px;
}

h2 {
    margin: 25px 0 15px;
    color: #123047;
    font-size: 21px;
}

/* FORMULÁRIO */
.formulario {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

/* CAMPOS DE ENTRADA */
input {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 15px;
    outline: none;
    transition: 0.3s;
}

input:focus {
    border-color: #16a085;
    box-shadow: 0 0 5px rgba(22, 160, 133, 0.3);
}

/* BOTÕES */
button {
    padding: 12px 18px;
    border: none;
    border-radius: 6px;
    background: #16a085;
    color: white;
    font-size: 14px;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background: #117a65;
}

/* ÁREA DOS BOTÕES */
.botoes {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 15px;
}

/* BOTÃO DE EDIÇÃO */
.editar {
    background: #2563eb;
}

.editar:hover {
    background: #1d4ed8;
}

/* BOTÃO DE EXCLUSÃO */
.excluir {
    background: #dc2626;
}

.excluir:hover {
    background: #b91c1c;
}

/* CAMPO DE PESQUISA */
.pesquisa {
    margin-top: 20px;
    margin-bottom: 10px;
}

/* TABELA */
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}

th, td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #ddd;
}

th {
    background: #123047;
    color: white;
}

td {
    font-size: 14px;
}

tr:hover {
    background: #f8fafc;
}

/* RESUMO DO ESTOQUE */
.resumo {
    background: #e0f2fe;
    padding: 18px;
    margin-top: 25px;
    border-radius: 8px;
    font-size: 18px;
    font-weight: bold;
    color: #123047;
}

/* RESPONSIVIDADE PARA CELULARES */
@media (max-width: 650px) {

    body {
        padding: 10px;
    }

    .container {
        padding: 15px;
    }

    h1 {
        font-size: 22px;
    }

    .formulario {
        grid-template-columns: 1fr;
    }

    table {
        font-size: 12px;
    }

    th, td {
        padding: 8px 5px;
    }

    button {
        padding: 10px;
    }
}
