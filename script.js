const cards = document.querySelectorAll(".audio-card");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const rem = Math.floor(s % 60);
  return `${m}:${String(rem).padStart(2, "0")}`;
}

function setPlayingUI(card, isPlaying) {
  const btnPlay = card.querySelector(".btn-play");
  if (!btnPlay) return;
  btnPlay.textContent = isPlaying ? "⏸ Pausar" : "▶ Tocar";
}

function updateProgressUI(card) {
  const audio = card.querySelector("audio");
  const currentEl = card.querySelector(".progress .current");
  const durationEl = card.querySelector(".progress .duration");
  const fillEl = card.querySelector(".progress .bar-fill");

  if (!audio || !currentEl || !durationEl || !fillEl) return;

  const duration = audio.duration;
  const current = audio.currentTime;

  currentEl.textContent = formatTime(current);
  durationEl.textContent = formatTime(duration);

  const pct = duration > 0 ? (current / duration) * 100 : 0;
  fillEl.style.width = `${pct}%`;
}

cards.forEach((card) => {
  const audio = card.querySelector("audio");
  const btnPlay = card.querySelector(".btn-play");
  const btnRestart = card.querySelector(".btn-restart");

  // inicializar progresso
  updateProgressUI(card);

  btnPlay.addEventListener("click", () => {
    // Pausa todos os outros áudios antes de tocar este
    document.querySelectorAll("audio").forEach((outroAudio) => {
      if (outroAudio !== audio) {
        outroAudio.pause();

        const outroCard = outroAudio.closest(".audio-card");
        setPlayingUI(outroCard, false);
        updateProgressUI(outroCard);
      }
    });

    if (audio.paused) {
      audio.play();
      setPlayingUI(card, true);
    } else {
      audio.pause();
      setPlayingUI(card, false);
    }
  });

  btnRestart.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.play();
    setPlayingUI(card, true);
  });

  audio.addEventListener("loadedmetadata", () => updateProgressUI(card));
  audio.addEventListener("timeupdate", () => updateProgressUI(card));

  audio.addEventListener("ended", () => {
    setPlayingUI(card, false);
    updateProgressUI(card);
  });
});
