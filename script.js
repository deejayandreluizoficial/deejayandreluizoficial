// Cole abaixo a URL pública do seu streaming (Icecast/Shoutcast).
// Exemplo: https://servidor.exemplo.com:8000/stream
const STREAM_URL = "";
const audio = document.getElementById("radio");
const button = document.getElementById("play");
const status = document.getElementById("status");
audio.src = STREAM_URL;
button.addEventListener("click", async () => {
  if (!STREAM_URL) {
    status.textContent = "Player preparado! Falta configurar a URL do streaming da rádio no arquivo script.js.";
    return;
  }
  if (audio.paused) {
    try { await audio.play(); button.textContent = "Ⅱ"; status.textContent = "Você está ouvindo a Rádio Flashback Mania."; }
    catch { status.textContent = "Não foi possível iniciar. Verifique o endereço do streaming."; }
  } else { audio.pause(); button.textContent = "▶"; status.textContent = "Rádio pausada."; }
});
audio.addEventListener("pause", () => { button.textContent = "▶"; });
document.getElementById("year").textContent = new Date().getFullYear();