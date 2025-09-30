const asciiChars = "@%#*+=-:. "; // From dark to light

document.getElementById("imageInput").addEventListener("change", handleImage);

function handleImage(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.src = e.target.result;
    img.onload = function() {
      convertToAscii(img);
    };
  };
  reader.readAsDataURL(file);
}

function convertToAscii(img) {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  // Resize for better performance
  const width = 100; // fixed width for ASCII
  const scale = width / img.width;
  const height = img.height * scale * 0.5; // adjust height scaling for font ratio

  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(img, 0, 0, width, height);

  const imageData = ctx.getImageData(0, 0, width, height);
  let ascii = "";

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 4;
      const r = imageData.data[offset];
      const g = imageData.data[offset + 1];
      const b = imageData.data[offset + 2];

      const brightness = (r + g + b) / 3;
      const charIndex = Math.floor((brightness / 255) * (asciiChars.length - 1));
      ascii += asciiChars[charIndex];
    }
    ascii += "\n";
  }

  document.getElementById("asciiOutput").textContent = ascii;
}

function copyAscii() {
  const asciiText = document.getElementById("asciiOutput").textContent;
  navigator.clipboard.writeText(asciiText).then(() => {
    alert("ASCII art copied to clipboard!");
  });
}
