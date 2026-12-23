from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({
        "status": "online",
        "project": "AI Video Generator",
        "model": "Wan 2.2"
    })

@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json()

    prompt = data.get("prompt", "").strip()

    if not prompt:
        return jsonify({
            "error": "Please enter a video prompt"
        }), 400

    return jsonify({
        "status": "pending",
        "message": "Video generation backend is being prepared."
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)