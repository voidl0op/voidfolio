const gmail = document.getElementById("gmail");
const discord = document.getElementById("discord");

gmail.addEventListener("click", () => {
  navigator.clipboard.writeText("ss.sarghini@gmail.com");
  alert("Email adress copied to clip board");
});

discord.addEventListener("click", () => {
  navigator.clipboard.writeText("voidl0op");
  alert("Discord tag copied to clip board");
});
