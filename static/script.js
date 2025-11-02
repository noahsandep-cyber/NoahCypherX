document.addEventListener("DOMContentLoaded", () => {
  const textBtn = document.getElementById("textModeBtn");
  const fileBtn = document.getElementById("fileModeBtn");
  const mode = document.getElementById("mode");
  const decMode = document.getElementById("decMode");
  const textInput = document.getElementById("textInput");
  const fileInput = document.getElementById("fileInput");
  const decText = document.getElementById("decTextInput");
  const decFile = document.getElementById("decFileInput");
  const loader = document.getElementById("loader");
  const resultBox = document.getElementById("resultBox");

  function switchMode(type) {
    if (type === "text") {
      mode.value = "text";
      decMode.value = "text";
      textInput.classList.remove("hidden");
      decText.classList.remove("hidden");
      fileInput.classList.add("hidden");
      decFile.classList.add("hidden");
      textBtn.classList.add("active");
      fileBtn.classList.remove("active");
    } else {
      mode.value = "file";
      decMode.value = "file";
      fileInput.classList.remove("hidden");
      decFile.classList.remove("hidden");
      textInput.classList.add("hidden");
      decText.classList.add("hidden");
      fileBtn.classList.add("active");
      textBtn.classList.remove("active");
    }
  }

  textBtn.onclick = () => switchMode("text");
  fileBtn.onclick = () => switchMode("file");

  // Encrypt (text + download option)
  document.getElementById("encryptForm").onsubmit = async (e) => {
    if (mode.value !== "text") return;
    e.preventDefault();
    loader.classList.remove("hidden");
    const formData = new FormData(e.target);
    const res = await fetch("/encrypt", { method: "POST", body: formData });
    const data = await res.json();
    loader.classList.add("hidden");
    resultBox.classList.remove("hidden");

    if (data.result) {
      resultBox.innerHTML = `
        <p class="mb-2">🔒 <b>Encrypted Text:</b></p>
        <textarea readonly class="w-full p-2 bg-gray-900 text-cyan-300 rounded mb-3 h-32">${data.result}</textarea>
        <button id="downloadEncBtn" class="cyber-btn mt-2 px-3 py-2 rounded">⬇️ Download Encrypted File</button>
      `;

      // Enable download of encrypted text as .enc file
      document.getElementById("downloadEncBtn").onclick = () => {
        const blob = new Blob([data.result], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "encrypted_text.enc";
        link.click();
      };
    } else {
      resultBox.textContent = "❌ Error: " + (data.error || "Unknown error");
    }
  };

  // Decrypt (text)
  document.getElementById("decryptForm").onsubmit = async (e) => {
    if (decMode.value !== "text") return;
    e.preventDefault();
    loader.classList.remove("hidden");
    const formData = new FormData(e.target);
    const res = await fetch("/decrypt", { method: "POST", body: formData });
    const data = await res.json();
    loader.classList.add("hidden");
    resultBox.classList.remove("hidden");
    resultBox.textContent = data.result
      ? "🔓 Decrypted Text:\n" + data.result
      : "❌ " + data.error;
  };
});
