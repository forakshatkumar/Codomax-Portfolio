const menu = document.querySelector("#menu");
const close = document.querySelector("#close");
const sidebar = document.querySelector(".sidebar");
const cv = document.querySelector("#download-cv");
const side_menu = document.querySelectorAll(".sidebar-menu");

const send = document.querySelector("#send");
const enter_name = document.querySelector("#enter-name");
const enter_mail = document.querySelector("#enter-mail");
const msg = document.querySelector("#message");

menu.addEventListener("click", () => {
  sidebar.style.display = "flex";
  menu.style.display = "none";
});

close.addEventListener("click", () => {
  sidebar.style.display = "none";
  menu.style.display = "flex";
});
side_menu.forEach((item) => {
  item.addEventListener("click", () => {
    sidebar.style.display = "none";
    menu.style.display = "flex";
  });
});

send.addEventListener("click", (event) => {
  event.preventDefault();

  if (enter_name.value.trim() === "") {
    alert("Enter your name first!");
    return;
  }

  if (enter_mail.value.trim() === "") {
    alert("Enter your Email first!");
    return;
  }

  if (msg.value.trim() === "") {
    alert("Enter your message first!");
    return;
  }

  alert("Message sent!");

  enter_name.value = "";
  enter_mail.value = "";
  msg.value = "";
});

cv.addEventListener("click", () => {
  alert("CV is not added yet");
});
