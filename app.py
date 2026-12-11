# Exam identity check. Sends the selfie to the recognition service and compares it with one reference photo.
import os

import requests
from flask import Flask, jsonify, request, send_from_directory

HERE = os.path.dirname(os.path.abspath(__file__))
SERVICE = os.getenv("FACE_SDK_URL", "http://127.0.0.1:8092")
REFERENCE = os.getenv("REFERENCE_IMAGE")

app = Flask(__name__)


@app.get("/")
def home():
    return send_from_directory(os.path.join(HERE, "frontend"), "index.html")


@app.get("/<path:name>")
def assets(name):
    return send_from_directory(os.path.join(HERE, "frontend"), name)


@app.post("/api/verify")
def verify():
    probe = request.files.get("image")
    if probe is None:
        return jsonify(error="no image in the request"), 400
    if not REFERENCE:
        return jsonify(error="set REFERENCE_IMAGE first"), 501

    with open(REFERENCE, "rb") as fh:
        ref = fh.read()
    resp = requests.post(
        f"{SERVICE}/api/v1/faces/compare",
        files={"image1": ("ref.jpg", ref, "image/jpeg"),
               "image2": ("probe.jpg", probe.read(), "image/jpeg")},
        timeout=30,
    )
    data = resp.json()
    # the verdict lives in data["result"]; set your own cutoff there
    return jsonify(passed=bool(data.get("success")), sdk=data)


if __name__ == "__main__":
    app.run(port=8000)
