document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("magicButton");
  const message = document.getElementById("message");

  button.addEventListener("click", () => {
    const messages = [
      "You’re awesome!",
      "Keep learning 💪",
      "This website rocks 😎",
      "Coding is fun!",
      "The boys did great 🔥"
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    message.textContent = randomMessage;
  });
});
