"""Run with Python 3.9+ and SHEETTOQUOTE_KEY set in your environment."""
import http.client
import os
from pathlib import Path

sample = Path(__file__).with_name("quote.json")
target = Path("python-quote.pdf")
key = os.environ.get("SHEETTOQUOTE_KEY")
if not key:
    raise SystemExit("Set SHEETTOQUOTE_KEY in your environment.")
if target.exists():
    raise SystemExit(f"Move {target} before running this example again.")

connection = http.client.HTTPSConnection("sheettoquote.com", timeout=30)
try:
    connection.request("POST", "/v1/quotes", sample.read_bytes(), {
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
        "Accept": "application/pdf",
    })
    response = connection.getresponse()
    if response.status != 200 or response.headers.get_content_type() != "application/pdf":
        raise SystemExit(f"Unexpected response (HTTP {response.status}). See https://sheettoquote.com/docs")
    pdf = response.read()
    if not pdf.startswith(b"%PDF-"):
        raise SystemExit("Response did not contain a PDF.")
    with target.open("xb") as output:
        output.write(pdf)
    print(f"Saved {target}")
finally:
    connection.close()
