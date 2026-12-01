import json
from pathlib import Path

ARQUIVO_DADOS = Path("despesas.json")


def carregar_despesas(caminho: Path = ARQUIVO_DADOS) -> list[dict]:
    if not caminho.exists():
        return []
    try:
        with caminho.open("r", encoding="utf-8") as arquivo:
            dados = json.load(arquivo)
            return dados if isinstance(dados, list) else []
    except (json.JSONDecodeError, OSError):
        print("Aviso: não foi possível ler o arquivo existente. Iniciando lista vazia.")
        return []


def salvar_despesas(despesas: list[dict], caminho: Path = ARQUIVO_DADOS) -> None:
    try:
        with caminho.open("w", encoding="utf-8") as arquivo:
            json.dump(despesas, arquivo, ensure_ascii=False, indent=2)
    except OSError as erro:
        print(f"Erro ao salvar dados: {erro}")


def ler_valor_positivo(mensagem: str) -> float | None:
    texto = input(mensagem).strip().replace(",", ".")
    try:
        valor = float(texto)
        if valor <= 0:
            print("O valor deve ser maior que zero.")
            return None
        return round(valor, 2)
    except ValueError:
        print("Digite um número válido (ex.: 45.90).")
        return None


def adicionar_despesa(despesas: list[dict]) -> None:
    descricao = input("Descrição da despesa: ").strip()
    if not descricao:
        print("A descrição não pode ficar vazia.")
        return

    categoria = input("Categoria (ex.: Alimentação, Transporte, Lazer): ").strip().title()
    if not categoria:
        categoria = "Geral"

    valor = ler_valor_positivo("Valor (R$): ")
    if valor is None:
        return

    despesa = {
        "descricao": descricao,
        "categoria": categoria,
        "valor": valor,
    }
    despesas.append(despesa)
    salvar_despesas(despesas)
    print(f"Despesa '{descricao}' (R$ {valor:.2f}) registrada em '{categoria}'.")


def listar_despesas(despesas: list[dict]) -> None:
    if not despesas:
        print("Nenhuma despesa registrada ainda.")
        return

    print("\n--- Despesas Registradas ---")
    for i, item in enumerate(despesas, start=1):
        print(f"{i:>2}. {item['descricao']} | {item['categoria']} | R$ {item['valor']:.2f}")


def exibir_resumo(despesas: list[dict]) -> None:
    if not despesas:
        print("Sem dados para gerar resumo.")
        return

    totais_por_categoria: dict[str, float] = {}
    total_geral = 0.0

    for item in despesas:
        cat = item["categoria"]
        val = float(item["valor"])
        totais_por_categoria[cat] = totais_por_categoria.get(cat, 0.0) + val
        total_geral += val

    print("\n--- Resumo por Categoria ---")
    for cat, total in sorted(totais_por_categoria.items(), key=lambda x: x[1], reverse=True):
        percentual = (total / total_geral) * 100 if total_geral else 0
        print(f"- {cat:<15}: R$ {total:7.2f} ({percentual:.1f}%)")
    print(f"Total geral        : R$ {total_geral:7.2f}")


def mostrar_menu() -> None:
    print("\n=== Controle de Despesas ===")
    print("1. Adicionar despesa")
    print("2. Listar despesas")
    print("3. Ver resumo por categoria")
    print("4. Sair")


def main() -> None:
    despesas = carregar_despesas()
    while True:
        mostrar_menu()
        opcao = input("Escolha uma opção: ").strip()

        if opcao == "1":
            adicionar_despesa(despesas)
        elif opcao == "2":
            listar_despesas(despesas)
        elif opcao == "3":
            exibir_resumo(despesas)
        elif opcao == "4":
            print("Encerrando o programa.")
            break
        else:
            print("Opção inválida.")


if __name__ == "__main__":
    main()