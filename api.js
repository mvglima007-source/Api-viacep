function coletarDados() {

    let inputCep = document.getElementById('cep').value

    buscarAPI(inputCep)

}

async function buscarAPI(inputCep) {

    let dados = await fetch(`https://viacep.com.br/ws/${inputCep}/json/`).then(res => res.json());
    console.log(dados)
    mostrarDados(dados)

}

function mostrarDados(dados) {
    document.getElementById('estado').value = dados.uf
    document.getElementById('cidade').value = dados.logradouro
    document.getElementById('bairro').value = dados.bairro
    document.getElementById('endereco').value = dados.localidade
}

$(document).ready(() => {
    $("cep").mash("00000-000")
})