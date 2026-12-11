# Exam identity check in Linux Flask

Verifies the test taker when the exam starts. I put this together in Python for Linux Flask.

Single capture at login, with a second check if the proctor flags the session.

I used the FaceOnLive SDK for the biometric part. Its docs cover the engine settings.

## Setup

1. Install the requirements with `pip install -r requirements.txt`.
2. Start the recognition service on port 8092 and activate it with your key.
3. Run `REFERENCE_IMAGE=/path/to/ref.jpg python app.py` and open http://127.0.0.1:8000.

## Files

- `app.py`
- `requirements.txt`
- `frontend/index.html`
- `frontend/styles.css`
- `frontend/app.js`

## Gotchas

The Flask app is a thin proxy. Keep the reference photo on the server, not in the browser.

Not production code. Review the thresholds before you ship anything.
