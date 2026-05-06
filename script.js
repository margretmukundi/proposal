function respond(answer) {
  const response = document.getElementById('response');
  const music = document.getElementById('bg-music');

  if (answer === 'yes') {
    response.innerHTML = "OMG 😭 I knew you’d say yes. 💘";
    showLoveLetter();
    launchConfetti();
    music.play();
  } else {
    response.innerHTML = "It’s okay. I just had to shoot my shot 🤍";
  }

  response.style.opacity = 1;
}

function showLoveLetter() {
  const letter = document.getElementById('love-letter');
  letter.classList.remove('hidden');
  setTimeout(() => {
    letter.classList.add('show');
  }, 100);
}

function launchConfetti() {
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}