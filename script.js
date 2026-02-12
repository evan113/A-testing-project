const profileUpload = document.getElementById("profileUpload");
const profilePreview = document.getElementById("profilePreview");
const yearNode = document.getElementById("year");
const STORAGE_KEY = "evan-profile-photo";

yearNode.textContent = new Date().getFullYear();

const cachedImage = localStorage.getItem(STORAGE_KEY);
if (cachedImage) {
  profilePreview.src = cachedImage;
}

profileUpload?.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const result = typeof reader.result === "string" ? reader.result : "";
    if (!result) return;
    profilePreview.src = result;
    localStorage.setItem(STORAGE_KEY, result);
  };

  reader.readAsDataURL(file);
});
