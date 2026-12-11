// Selfie capture starter. Sends the image to your backend, which calls the FaceOnLive SDK.
// Replace VERIFY_URL with your own route. Keep license keys on the server only.
const VERIFY_URL = "/api/verify";

const video = document.getElementById("camera");
const canvas = document.getElementById("snapshot");
const button = document.getElementById("capture");
const status = document.getElementById("status");
const result = document.getElementById("result");

async function startCamera() {
  try {
    video.srcObject = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
  } catch (err) {
    status.textContent = "Camera access was denied or is unavailable.";
    button.disabled = true;
  }
}

function captureJpeg() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
}

button.addEventListener("click", async () => {
  button.disabled = true;
  status.textContent = "Checking...";
  result.hidden = true;
  try {
    const form = new FormData();
    form.append("image", await captureJpeg(), "capture.jpg");
    const response = await fetch(VERIFY_URL, { method: "POST", body: form });
    if (!response.ok) throw new Error("server returned " + response.status);
    const data = await response.json();
    status.textContent = data.passed ? "Verified." : "Not verified. Please try again.";
    result.textContent = JSON.stringify(data, null, 2);
    result.hidden = false;
  } catch (err) {
    status.textContent = "Verification failed: " + err.message;
  } finally {
    button.disabled = false;
  }
});

startCamera();
