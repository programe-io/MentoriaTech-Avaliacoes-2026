/button>

        <p id="resultado"></p>

    </div>

    <script>
        function calcularIdade() {

            let ano = document.getElementById("ano").value;

            let anoAtual = new Date().getFullYear();

            let idade = anoAtual - Number(ano);

            if (ano === "" || ano < 1900 || ano > anoAtual) {
                document.getElementById("resultado").innerHTML =
                    "Digite um ano válido!";
            \} else {
                document.getElementById("resultado").innerHTML =
                    "Você tem aproximadamente " + idade + " anos! 🎉";
            \}
        \}
    </script>

</body>
</html>$0