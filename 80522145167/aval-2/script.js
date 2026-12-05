
print("=== LEITOR DE NOTAS ===")

nome = input("Digite o nome do aluno: ")

nota1 = float(input("Digite a 1ª nota: "))
nota2 = float(input("Digite a 2ª nota: "))
nota3 = float(input("Digite a 3ª nota: "))

media = (nota1 + nota2 + nota3) / 3

print("\n--- RESULTADO ---")
print(f"Aluno: {nome}")
print(f"Notas: {nota1}, {nota2}, {nota3}")
print(f"Média: {media:.1f}")

if media >= 7:
    print("Situação: APROVADO! 🎉")
    elif media >= 5:
        print("Situação: RECUPERAÇÃO! 📚")
        else:
            print("Situação: REPROVADO! 😢")