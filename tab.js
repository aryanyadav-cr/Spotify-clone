document.addEventListener('DOMContentLoaded', () => {
   
document.querySelectorAll(".song").forEach(song => {
  song.addEventListener("click", () => {
    window.location.href = song.dataset.page;
  });
});
document.querySelectorAll(".premium-link").forEach(premiumLinks => {
  premiumLinks.addEventListener("click", () => {
    window.location.href = premiumLinks.dataset.page;
  });
});
document.querySelectorAll(".log-in").forEach(logInButton => {
  logInButton.addEventListener("click", () => {
    window.location.href = logInButton.dataset.page;
  });
});
document.querySelectorAll(".sign-up").forEach(signUpButton => {
  signUpButton.addEventListener("click", () => {
    window.location.href = signUpButton.dataset.page;
  });
});

});
 