document.addEventListener("DOMContentLoaded", () => {
  const uploadArea = document.getElementById("uploadArea");
  const fileInput = document.getElementById("fileInput");
  const preview = document.getElementById("preview");
  const placeholder = document.getElementById("placeholder");

  if (!uploadArea || !fileInput || !preview) return;

  let currentObjectUrl = null;

  uploadArea.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;

    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
    }

    currentObjectUrl = URL.createObjectURL(file);
    preview.src = currentObjectUrl;
    preview.style.display = "block";

    if (placeholder) {
      placeholder.style.display = "none";
    }
  });
});