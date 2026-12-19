let time = document.getElementById("clock");
let date = document.getElementById("date");

setInterval(() => {
  let d = new Date();
  time.innerHTML = d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}, 1000);

let day = new Date();
date.innerHTML = day.toLocaleDateString("en-GB", {
  year: "numeric",
  month: "long",
  day: "2-digit",
});
