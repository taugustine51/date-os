console.log("DateOS is running!");

const desktopButton = document.querySelector(".desktop-button");
const invitationWindow = document.querySelector(".invitation-window");
const yesButtons = document.querySelectorAll(".yes-button");
const windowContent = document.querySelector(".window-content");
const confirmationContent = document.querySelector(".confirmation-content");

console.log(desktopButton);
console.log(invitationWindow);
console.log(yesButtons);

// click desktop button and hide it + open up invitation window
desktopButton.addEventListener("click", function () {
  console.log("The desktop button was clicked!");
  desktopButton.classList.add("hidden");
  invitationWindow.classList.remove("hidden");
});

yesButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log("one of the yes buttons was clicked!");
    acceptInvitation();
  });
});

function acceptInvitation() {
  windowContent.classList.add("hidden");
  confirmationContent.classList.remove("hidden");
}
