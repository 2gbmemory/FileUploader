const fileInput = document.getElementById("fileInput");
const btn = document.getElementById("btn");
const info = document.getElementById("info");

btn.addEventListener("click", () => {
  const file = fileInput.files[0];

  if (!file) {
    info.textContent = "ファイルを選択してください";
    return;
  }

  info.textContent = `
ファイル名: ${file.name}
サイズ: ${(file.size / 1024).toFixed(2)} KB
タイプ: ${file.type || "不明"}
  `;
});
