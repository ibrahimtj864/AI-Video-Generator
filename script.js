async function generateVideo() {
    const prompt = document.getElementById("prompt").value.trim();
    const message = document.getElementById("message");

    if (!prompt) {
        message.textContent = "Please enter a video prompt.";
        return;
    }

    message.textContent = "Connecting to server...";

    try {
        const response = await fetch(
            "https://ai-video-generator-1zb2.onrender.com/generate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ prompt: prompt })
            }
        );

        const data = await response.json();

        message.textContent = data.message || "Request received!";
    } catch (error) {
        message.textContent = "Connection failed. Please try again.";
    }
}