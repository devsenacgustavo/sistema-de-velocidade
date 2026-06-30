function verificarVelocidade() {
  const velocidadePermitida = Number(
    document.getElementById("permitida").value,
  );
  const velocidadeCondutor = Number(document.getElementById("condutor").value);
  const resultado = document.getElementById("resultado");
  const mensagem = document.getElementById("mensagem");
  const caixa = document.getElementById("resultadoBox");

  caixa.className = "resultado-box";

  if (
    !Number.isFinite(velocidadePermitida) ||
    !Number.isFinite(velocidadeCondutor) ||
    velocidadePermitida <= 0 ||
    velocidadeCondutor <= 0
  ) {
    caixa.classList.add("erro");
    resultado.textContent = "⚠️ Dados inválidos";
    mensagem.textContent =
      "Informe valores numéricos maiores que zero para continuar.";
    return;
  }

  if (velocidadeCondutor <= velocidadePermitida) {
    caixa.classList.add("sucesso");
    resultado.textContent = "✅ Sem multa";
    mensagem.textContent =
      "A velocidade registrada está dentro do limite permitido.";
    return;
  }

  const limiteLeve = velocidadePermitida * 1.2;
  const excesso = velocidadeCondutor - velocidadePermitida;

  if (velocidadeCondutor <= limiteLeve) {
    caixa.classList.add("aviso");
    resultado.textContent = "⚠️ Multa leve";
    mensagem.textContent = `Você excedeu o limite em ${excesso.toFixed(0)} km/h.`;
  } else {
    caixa.classList.add("grave");
    resultado.textContent = "🚨 Multa grave";
    mensagem.textContent = `Você ultrapassou o limite de 20% em ${excesso.toFixed(0)} km/h.`;
  }
}
