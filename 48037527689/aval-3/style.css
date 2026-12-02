import json
import os

ARQUIVO_DADOS = "mentoria.json"

def carregar_dados():
    if os.path.exists(ARQUIVO_DADOS):
        with open(ARQUIVO_DADOS, "r", encoding="utf-8") as f:
            return json.load(f)
    return {"mentores": [], "mentorados": [], "sessoes": []}

def salvar_dados(dados):
    with open(ARQUIVO_DADOS, "w", encoding="utf-8") as f:
        json.dump(dados, f, indent=4, ensure_ascii=False)

def cadastrar_mentor(dados):
    nome = input("Nome do Mentor: ").strip()
    especialidade = input("Especialidade (ex: Python, Carreira, Finanças): ").strip()
    disponibilidade = input("Disponibilidade (ex: Seg e Qua às 19h): ").strip()

    mentor = {
        "id": len(dados["mentores"]) + 1,
        "nome": nome,
        "especialidade": especialidade,
        "disponibilidade": disponibilidade
    }
    dados["mentores"].append(mentor)
    salvar_dados(dados)
    print(f"✅ Mentor(a) {nome} cadastrado(a) com ID {mentor['id']}!\n")

def cadastrar_mentorado(dados):
    nome = input("Nome do Mentorado: ").strip()
    objetivo = input("Objetivo principal da mentoria: ").strip()

    mentorado = {
        "id": len(dados["mentorados"]) + 1,
        "nome": nome,
        "objetivo": objetivo
    }
    dados["mentorados"].append(mentorado)
    salvar_dados(dados)
    print(f"✅ Mentorado(a) {nome} cadastrado(a) com ID {mentorado['id']}!\n")

def agendar_sessao(dados):
    if not dados["mentores"] or not dados["mentorados"]:
        print("❌ Cadastre pelo menos um mentor e um mentorado antes de agendar.\n")
        return

    print("\n--- Mentores Disponíveis ---")
    for m in dados["mentores"]:
        print(f"ID {m['id']}: {m['nome']} ({m['especialidade']}) - {m['disponibilidade']}")

    print("\n--- Mentorados ---")
    for a in dados["mentorados"]:
        print(f"ID {a['id']}: {a['nome']} - Objetivo: {a['objetivo']}")

    try:
        id_mentor = int(input("\nDigite o ID do Mentor: "))
        id_mentorado = int(input("Digite o ID do Mentorado: "))
    except ValueError:
        print("❌ ID inválido. Digite apenas números.\n")
        return

    mentor = next((m for m in dados["mentores"] if m["id"] == id_mentor), None)
    mentorado = next((a for a in dados["mentorados"] if a["id"] == id_mentorado), None)

    if not mentor or not mentorado:
        print("❌ Mentor ou Mentorado não encontrado.\n")
        return

    data_hora = input("Data e Hora da sessão (ex: 15/12/2026 19:00): ").strip()
    tema = input("Tema/Pauta da sessão: ").strip()

    sessao = {
        "id": len(dados["sessoes"]) + 1,
        "mentor": mentor["nome"],
        "mentorado": mentorado["nome"],
        "data_hora": data_hora,
        "tema": tema,
        "status": "Agendada",
        "feedback": ""
    }
    dados["sessoes"].append(sessao)
    salvar_dados(dados)
    print(f"✅ Sessão #{sessao['id']} agendada com sucesso!\n")

def concluir_sessao(dados):
    pendentes = [s for s in dados["sessoes"] if s["status"] == "Agendada"]
    if not pendentes:
        print("\n📭 Nenhuma sessão agendada pendente.\n")
        return

    print("\n--- Sessões Agendadas ---")
    for s in pendentes:
        print(f"ID {s['id']} | {s['data_hora']} | {s['mentor']} -> {s['mentorado']} (Tema: {s['tema']})")

    try:
        id_sessao = int(input("\nDigite o ID da sessão concluída: "))
    except ValueError:
        print("❌ ID inválido.\n")
        return

    sessao = next((s for s in pendentes if s["id"] == id_sessao), None)
    if not sessao:
        print("❌ Sessão não encontrada.\n")
        return

    sessao["feedback"] = input("Registre o resumo/feedback e próximos passos: ").strip()
    sessao["status"] = "Concluída"
    salvar_dados(dados)
    print("✅ Sessão marcada como concluída e feedback salvo!\n")

def listar_sessoes(dados):
    if not dados["sessoes"]:
        print("\n📭 Nenhuma sessão registrada.\n")
        return

    print("\n--- HISTÓRICO DE MENTORIAS ---")
    for s in dados["sessoes"]:
        print(f"#{s['id']} [{s['status']}] {s['data_hora']} | Mentor: {s['mentor']} | Mentorado: {s['mentorado']}")
        print(f"   Tema: {s['tema']}")
        if s["feedback"]:
            print(f"   Feedback: {s['feedback']}")
    print("------------------------------\n")

def menu():
    dados = carregar_dados()

    while True:
        print("=== SISTEMA DE MENTORIA ===")
        print("1. Cadastrar Mentor")
        print("2. Cadastrar Mentorado")
        print("3. Agendar Sessão de Mentoria")
        print("4. Concluir Sessão e Registrar Feedback")
        print("5. Listar Todas as Sessões")
        print("6. Sair")

        opcao = input("Escolha uma opção: ").strip()

        if opcao == "1":
            cadastrar_mentor(dados)
        elif opcao == "2":
            cadastrar_mentorado(dados)
        elif opcao == "3":
            agendar_sessao(dados)
        elif opcao == "4":
            concluir_sessao(dados)
        elif opcao == "5":
            listar_sessoes(dados)
        elif opcao == "6":
            print("Encerrando o sistema de mentoria. Até mais!")
            break
        else:
            print("❌ Opção inválida.\n")

if __name__ == "__main__":
    menu()
