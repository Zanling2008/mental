
from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
import os

app = Flask(__name__)

# Cấu hình Gemini
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
model = genai.GenerativeModel("gemini-pro")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        print("DATA NHAN DUOC:", data)

        user_message = data.get("message")

        response = model.generate_content(user_message)

        print("GEMINI TRA VE:", response.text)

        return jsonify({"reply": response.text})

    except Exception as e:
        print("LOI GEMINI:", e)
        return jsonify({"reply": "AI đang gặp lỗi, bạn thử lại sau nhé 🌿"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)

