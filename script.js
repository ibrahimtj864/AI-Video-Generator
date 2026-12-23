async function generateVideo() {
    const prompt = document.getElementById("prompt").value;
    const preview = document.getElementById("preview");

    if (!prompt.trim()) {
        alert("Please enter a video description.");
        return;
    }

    preview.innerHTML = `
        <p>Preparing your video...</p>
        <p>Prompt: ${prompt.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <p>Wan 2.2 backend integration is not connected yet.</p>
    `;
}