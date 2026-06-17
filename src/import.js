const fileInput = document.getElementById("file-input")
const importButton = document.getElementById("import-btn")


importButton.addEventListener("click", (e) => {
    fileInput.click();
})

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  console.log("File name:", file.name);
  console.log("File size:", file.size);
  console.log("File type:", file.type);

  // To read its contents:
  const reader = new FileReader();
  reader.onload = (event) => {
    const contents = event.target.result;
    console.log("Contents:", contents);
  };
  reader.readAsText(file); // or readAsDataURL(), readAsArrayBuffer(), etc.
});