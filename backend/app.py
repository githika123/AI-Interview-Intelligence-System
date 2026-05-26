from feedback import get_feedback
from flask import Flask, render_template, request
import os
from speech_to_text import convert_audio
from sentiment_analysis import analyze_sentiment
from score_analysis import communication_score

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/")
def home():

    return render_template("index.html")


@app.route("/interview")
def interview():

    return render_template("interview.html")


@app.route("/upload", methods=["POST"])
def upload():

    audio = request.files["audio"]

    filepath = os.path.join(
        UPLOAD_FOLDER,
        audio.filename
    )

    audio.save(filepath)

    text = convert_audio(filepath)

    sentiment = analyze_sentiment(text)

    score, fillers = communication_score(text)

    feedback = get_feedback(
    score,
    fillers
    )

    return {

        "text":text,

        "sentiment":sentiment,

        "score":score,

        "fillers":fillers,

        "feedback":feedback

    }


if __name__ == "__main__":

    app.run(debug=True,use_reloader=False)