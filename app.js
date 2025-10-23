function realizarCalculo() {
    // Obtendo os valores dos campos
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const operacao = document.getElementById("operacao").value;

    // Verificando se os números foram fornecidos
    if (isNaN(num1) || isNaN(num2)) {
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Por favor, insira dois números válidos!',
        });
        return;
    }

    let resultado;

    // Realizando a operação escolhida
    if (operacao === "multiplicar") {
        resultado = num1 * num2;
    } else if (operacao === "dividir") {
        if (num2 === 0) {
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Não é possível dividir por zero!',
            });
            return;
        }
        resultado = num1 / num2;
    }

    // Exibindo o resultado na tela
    document.getElementById("resultado").innerHTML = `Resultado: ${resultado}`;

    // Exibindo o alerta de sucesso usando SweetAlert2
    Swal.fire({
        icon: 'success',
        title: 'Cálculo realizado com sucesso!',
        text: `O resultado da operação foi: ${resultado}`,
    });
}
Explicação:
HTML:

O formulário permite ao usuário inserir dois números e escolher entre multiplicar ou dividir.

O botão chama a função realizarCalculo() para executar a operação.

O resultado é exibido em um <div> com o id resultado.

JavaScript:

A função realizarCalculo() obtém os valores dos campos de entrada e da operação escolhida.

Dependendo da operação selecionada, ele calcula o resultado e exibe-o na tela.

Caso algum erro ocorra (por exemplo, divisão por zero ou campos vazios), um alerta de erro é exibido.

Após o cálculo, a biblioteca SweetAlert2 exibe um alerta de sucesso com o resultado.

SweetAlert2:

A biblioteca é incluída via CDN tanto no arquivo HTML quanto no JavaScript.

O alerta é mostrado ao final do cálculo para informar o sucesso da operação e mostrar o resultado.

Como Rodar:
Crie os dois arquivos: index.html e script.js no mesmo diretório.

Abra o arquivo index.html em um navegador.

Digite dois números, escolha a operação e clique em "Calcula