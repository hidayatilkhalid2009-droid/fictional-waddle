const chatArea = document.getElementById("chatArea");
const messageInput = document.getElementById("messageInput");
const imageInput = document.getElementById("imageInput");

function sendMessage() {
  const text = messageInput.value.trim();
  if (text === "") return;

  const msg = document.createElement("div");
  msg.className = "message user";
  msg.innerText = text;

  chatArea.appendChild(msg);
  messageInput.value = "";
  scrollBottom();
}

function openImage() {
  imageInput.click();
}

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const msg = document.createElement("div");
    msg.className = "message user";

    const img = document.createElement("img");
    img.src = reader.result;

    msg.appendChild(img);
    chatArea.appendChild(msg);
    scrollBottom();
  };
  reader.readAsDataURL(file);
});

function scrollBottom() {
  chatArea.scrollTop = chatArea.scrollHeight;
}

/* KIRIM DENGAN ENTER */
messageInput.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});
