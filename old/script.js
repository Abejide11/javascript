const form = document.getElementById("song-form");
const lyricsContainer = document.getElementById("lyrics-container");
const songTitle = document.getElementById("song-title");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  lyricsContainer.innerHTML = "Loading...";
  songTitle.textContent = "";

  const artist = document.getElementById("artist").value.trim();
  const song = document.getElementById("song").value.trim();

  try {
    const res = await fetch("/lyrics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ artist, song })
    });
    const data = await res.json();

    if (data.error) {
      lyricsContainer.innerHTML = data.error;
      return;
    }

    songTitle.textContent = data.title;

    let i = 0;
    function displayLine() {
      lyricsContainer.innerHTML = "";
      data.lines.forEach((line, index) => {
        const div = document.createElement("div");
        div.textContent = line;
        if (index === i) div.classList.add("current-line");
        lyricsContainer.appendChild(div);
      });

      i++;
      if (i < data.lines.length) {
        let delay = 1000;
        const current = data.lines[i].toLowerCase();
        if (current.includes("[chorus]")) delay = 1500;
        else if (current.includes("[verse]")) delay = 900;
        else if (current.includes("[intro]") || current.includes("[outro]")) delay = 1200;
        setTimeout(displayLine, delay);
      }
    }

    displayLine();
  } catch (err) {
    lyricsContainer.innerHTML = "Error fetching lyrics";
    console.error(err);
  }
});