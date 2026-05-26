import whisper

model=None

def convert_audio(filepath):

    global model

    if model is None:
        model=whisper.load_model("tiny")

    result=model.transcribe(filepath)

    return result["text"]