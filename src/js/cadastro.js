const btnCadastrar = document.querySelector('button[type="submit"]');
const btnLimpar = document.querySelector('button[type="reset"]');


// BOTÃO DE CADASTRO
btnCadastrar.addEventListener("click", function (event) {
    event.preventDefault();

    const nome = document.querySelector('input[name="name"]').value.trim();
    const dataNasc = document.querySelector('input[name="dataNasc"]').value;
    const sexo = document.querySelector('input[name="sexo"]:checked');
    const estadoCivil = document.querySelector('select[name="estadoCivil"]').value;

    if (nome === "") {
        alert("Preencha o campo Nome.");
        return;
    }

    if (dataNasc === "") {
        alert("Preencha a data de nascimento.");
        return;
    }

    if (!sexo) {
        alert("Selecione o Sexo.");
        return;
    }

    if (estadoCivil === "escolha") {
        alert("Selecione o estado civil.");
        return;
    }

    alert("Cadastro realizado com sucesso!")
});


// BOTÃO DE LIMPAR
btnLimpar.addEventListener("click", function () {
    document.querySelector('input[name="name"]').value = "";
    document.querySelector('input[name="dataNasc"]').value = "";
    document.querySelectorAll('input[name="sexo"]').forEach(r => r.checked = false);
    document.querySelector('select[name="estadoCivil"]').value = "escolha";
});