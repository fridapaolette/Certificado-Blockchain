// app_index.js ------------- SOLO para index.html

// Este archivo asegura que los botones solo aparezcan DESPUÉS de conectar

window.addEventListener("DOMContentLoaded", () => {

  const connectBtn = document.getElementById("mainConnect");
  const afterConnect = document.getElementById("afterConnect");

  connectBtn.addEventListener("click", async () => {
    if (!window.ethereum) {
      alert("Instala MetaMask para continuar.");
      return;
    }

    try {
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      const account = accounts[0];

      // Mostrar botones después de conectar
      afterConnect.style.display = "block";

      // Cambiar texto del botón
      connectBtn.innerText = "MetaMask conectada ✓";

    } catch (error) {
      console.error(error);
      alert("Error conectando MetaMask.");
    }
  });

  // Navegaciones
  const verificarBtn = document.getElementById("verificarBtn");
  const solicitarBtn = document.getElementById("solicitarBtn");

  if (verificarBtn) {
    verificarBtn.addEventListener("click", () => {
      window.location.href = "verificar.html";
    });
  }
  if (solicitarBtn) {
    solicitarBtn.addEventListener("click", () => {
      window.location.href = "solicitar.html";
    });
  }

});
