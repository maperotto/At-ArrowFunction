const precoGasolina = 6.79;
const precoEtanol = 5.40;
const precoDiesel = 6.20;

const precos = {
    gasolina: precoGasolina,
    etanol: precoEtanol,
    diesel: precoDiesel
};

const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litrosStr = document.getElementById("litros").value.trim();

    if (tipo === "") {
        alert("Escolha um tipo de combustivel");
        document.getElementById("resultado").textContent = "";
        return;
    }

    if (litrosStr === "") {
        alert("Informe a quantidade de litros");
        document.getElementById("resultado").textContent = "";
        return;
    }

    const litros = Number(litrosStr);

    if (Number.isNaN(litros)) {
        alert("Digite um numero valido");
        document.getElementById("resultado").textContent = "";
        return;
    }

    if (litros <= 0) {
        alert("Informe um valor maior que zero");
        document.getElementById("resultado").textContent = "";
        return;
    }

    const precoPorLitro = precos[tipo];
    calcularAbastecimento(precoPorLitro, litros);
};

const calcularAbastecimento = (precoCombustivel, litros) => {
    const valorTotal = precoCombustivel * litros;
    document.getElementById("resultado").textContent = formatarMoeda(valorTotal);
};

const formatarMoeda = (valor) => {
    return "R$ " + valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};

const tipoCombustivel = document.getElementById("combustivel");
tipoCombustivel.addEventListener("change", atualizarValor);

const litros = document.getElementById("litros");
litros.addEventListener("input", atualizarValor);

litros.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        atualizarValor();
    }
});
