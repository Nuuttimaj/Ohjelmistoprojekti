import os
import json
from flask import Flask, send_from_directory, jsonify

app = Flask(__name__)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))


@app.route("/")
def home():
  return send_from_directory(os.path.join(BASE_DIR, "Menu"), "menu.html")

@app.route("/<folder>/<path:filename>")
def serve_menu(folder, filename):
  return send_from_directory(os.path.join(BASE_DIR, folder), filename)

@app.route("/api/player_info", methods=["GET"])
def get_player_info():
    with open("savegame.json", "r") as x:
        data = json.load(x)
    return data

@app.route("/api/change_room", methods=["POST"])
def change_room():
    with open("savegame.json", "r") as x:
        data = json.load(x)

    data["current_room"] += 1

    with open("savegame.json", "w") as x:
        json.dump(data, x, indent=2)

    return data

@app.route("/api/reset", methods=["POST"])
def reset():
    with open("savegame.json", "r") as x:
        data = json.load(x)

    data["current_room"] = 1

    with open("savegame.json", "w") as x:
        json.dump(data, x, indent=2)

    return data

if __name__ == "__main__":
  app.run(host='0.0.0.0', port=10000, debug=True)