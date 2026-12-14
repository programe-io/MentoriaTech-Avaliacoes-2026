
/* =================================
   CONFIGURAÇÕES GERAIS
================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f1f5f9;
    color: #1e293b;
    min-height: 100vh;
}

/* =================================
   CABEÇALHO
================================= */

.header {
    background: #123b50;
    color: white;
    padding: 22px 6%;
}

.header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.logo {
    display: flex;
    align-items: center;
    gap: 13px;
}

.logo-icon {
    background: #0d9488;
    width: 45px;
    height: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    font-size: 26px;
}

.logo h1 {
    font-size: 21px;
}

.logo p {
    color: #cbd5e1;
    font-size: 12px;
    margin-top: 4px;
}

.system-status {
    font-size: 13px;
    color: #86efac;
}

/* =================================
   CONTEÚDO
================================= */

.container {
    width: 90%;
    max-width: 850px;
    margin: 45px auto;
}

.welcome {
    margin-bottom: 28px;
}

.tag {
    display: inline-block;
    color: #0d9488;
    font-weight: bold;
    font-size: 11px;
    letter-spacing: 1px;
    margin-bottom: 12px;
}

.welcome h2 {
    font-size: 30px;
    margin-bottom: 10px;
}

.welcome p {
    color: #64748b;
    line-height: 1.6;
    font-size: 14px;
    max-width: 600px;
}

/* =================================
   PAINEL
================================= */

.panel,
.result-panel {
    background: white;
    padding: 30px;
    border-radius: 14px;
    border: 1px solid #e2e8f0;
    box-shadow: 0 5px 20px rgba(0,0,0,0.04);
    margin-bottom: 25px;
}

.section-title {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 28px;
}

.icon-circle {
    background: #ccfbf1;
    color: #0f766e;
    width: 48px;
    height: 48px;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 23px;
}

.section-title h3 {
    font-size: 19px;
    margin-bottom: 6px;
}

.section-title p {
    color: #64748b;
    font-size: 13px;
}

/* =================================
   FORMULÁRIO
================================= */

.form-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
    margin-bottom: 25px;
}

.input-group {
    display: flex;
    flex-direction: column;
    gap: 9px;
}

.full-width {
    grid-column: 1 / -1;
}

.input-group label {
    font-weight: bold;
    font-size: 13px;
}

.input-group input {
    width: 100%;
    padding: 15px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 14px;
    outline: none;
    transition: 0.2s;
}

.input-group input:focus {
    border-color: #0d9488;
    box-shadow: 0 0 0 3px rgba(13,148,136,0.12);
}

/* =================================
   BOTÕES
================================= */

button {
    border: none;
    cursor: pointer;
    border-radius: 8px;
    transition: 0.2s;
}

.btn-primary {
    width: 100%;
    padding: 16px;
    background: #0d9488;
    color: white;
    font-size: 15px;
    font-weight: bold;
}

.btn-primary:hover {
    background: #0f766e;
}

.btn-secondary {
    width: 100%;
    padding: 15px;
    background: #e2e8f0;
    color: #334155;
    font-weight: bold;
    margin-top: 25px;
}

.btn-secondary:hover {
    background: #cbd5e1;
}

/* =================================
   RESULTADO
================================= */

.hidden {
    display: none;
}

.result-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.result-header h3 {
    font-size: 21px;
}

.result-icon {
    font-size: 28px;
}

.patient-info {
    background: #f8fafc;
    border-radius: 9px;
    padding: 18px;
    margin-bottom: 20px;
}

.patient-info p {
    font-size: 12px;
    color: #64748b;
    margin-bottom: 6px;
}

.patient-info h4 {
    font-size: 17px;
}

/* CARTÃO DO IMC */

.imc-card {
    background: #ecfeff;
    border: 1px solid #a5f3fc;
    padding: 28px;
    border-radius: 12px;
    text-align: center;
    margin-bottom: 20px;
}

.imc-card p {
    color: #475569;
    font-size: 14px;
}

.imc-card h2 {
    font-size: 48px;
    color: #0f766e;
    margin: 15px 0;
}

.classification {
    display: inline-block;
    padding: 9px 17px;
    background: #0d9488;
    color: white;
    border-radius: 30px;
    font-size: 13px;
    font-weight: bold;
}

/* CORES DAS CLASSIFICAÇÕES */

.classification.underweight {
    background: #2563eb;
}

.classification.normal {
    background: #15803d;
}

.classification.overweight {
    background: #d97706;
}

.classification.obesity {
    background: #dc2626;
}

/* =================================
   DETALHES
================================= */

.details-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-bottom: 20px;
}

.detail-item {
    padding: 18px;
    background: #f8fafc;
    border-radius: 9px;
}

.detail-item span {
    display: block;
    font-size: 12px;
    color: #64748b;
    margin-bottom: 8px;
}

.detail-item strong {
    font-size: 16px;
}

/* =================================
   INTERPRETAÇÃO
================================= */

.interpretation {
    background: #f0fdfa;
    border-left: 4px solid #0d9488;
    padding: 20px;
    border-radius: 5px;
    margin-bottom: 25px;
}

.interpretation h4 {
    margin-bottom: 10px;
    font-size: 15px;
}

.interpretation p {
    font-size: 14px;
    color: #475569;
    line-height: 1.7;
}

/* =================================
   TABELA DE REFERÊNCIA
================================= */

.reference {
    border-top: 1px solid #e2e8f0;
    padding-top: 20px;
}

.reference h4 {
    font-size: 14px;
    margin-bottom: 14px;
}

.reference ul {
    list-style: none;
}

.reference li {
    padding: 10px;
    font-size: 13px;
    color: #475569;
    border-bottom: 1px solid #f1f5f9;
}

/* =================================
   AVISO
================================= */

.disclaimer {
    display: flex;
    gap: 12px;
    background: #fffbeb;
    border: 1px solid #fde68a;
    padding: 17px;
    border-radius: 9px;
    color: #92400e;
    font-size: 12px;
    line-height: 1.7;
}

.disclaimer span {
    font-size: 18px;
}

/* =================================
   RODAPÉ
================================= */

footer {
    background: #123b50;
    color: white;
    text-align: center;
    padding: 25px;
    font-size: 13px;
}

footer span {
    display: block;
    color: #cbd5e1;
    font-size: 11px;
    margin-top: 7px;
}

/* =================================
   RESPONSIVIDADE
================================= */

@media (max-width: 600px) {

    .container {
        width: 92%;
        margin: 30px auto;
    }

    .header {
        padding: 18px 4%;
    }

    .logo h1 {
        font-size: 18px;
    }

    .system-status {
        font-size: 10px;
    }

    .welcome h2 {
        font-size: 25px;
    }

    .form-grid {
        grid-template-columns: 1fr;
    }

    .full-width {
        grid-column: auto;
    }

    .panel,
    .result-panel {
        padding: 20px;
    }

    .details-grid {
        grid-template-columns: 1fr;
    }

    .imc-card h2 {
        font-size: 40px;
    }
}
