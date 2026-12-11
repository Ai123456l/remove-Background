import { removeBackground } from "@imgly/background-removal";

const app = document.querySelector("#app");

app.innerHTML = `
  <div style="max-width:600px;margin:40px auto;font-family:sans-serif;text-align:center;padding:16px;">
    <h2>Background Remover</h2>
    <input type="file" id="fileInput" accept="image/png,image/jpeg,image/webp" />
    <p id="status"></p>
    <div id="output" style="margin-top:20px;"></div>
  </div>
`;

const fileInput = document.querySelector("#fileInput");
const statusEl = document.querySelector("#status");
const outputEl = document.querySelector("#output");

fileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  statusEl.textContent = "Processing image...";
  outputEl.innerHTML = "";

  try {
    const blob = await removeBackground(file, { debug: true });
    const url = URL.createObjectURL(blob);
    statusEl.textContent = "Done!";
    outputEl.innerHTML = `
      <img src="${url}" alt="Result" style="max-width:100%;border-radius:8px;" />
      <br/><br/>
      <a href="${url}" download="no-bg.png">Download PNG</a>
    `;
  } catch (err) {
    console.error("BG removal error:", err);
    statusEl.textContent =
      "Error: " + (err?.message || String(err)) + " | Type: " + file.type;
  }
});
