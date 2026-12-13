import os
import json
from flask import Flask, send_from_directory, jsonify, request

app = Flask(__name__)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))


@app.route("/")
def home():
  # Make game menu as the home page
  return send_from_directory(os.path.join(BASE_DIR, "Menu"), "menu.html")

@app.route("/<folder>/<path:filename>")
def serve_menu(folder, filename):
  # Map game pages and assets from their folders
  return send_from_directory(os.path.join(BASE_DIR, folder), filename)

@app.route("/api/player_info", methods=["GET"])
def get_player_info():
    # Return the current saved player and room data
    with open("savegame.json", "r") as x:
        data = json.load(x)
    return data

@app.route("/api/change_room", methods=["POST"])
def change_room():
    # Read the room selection sent by the game
    request_data = request.get_json()

    with open("savegame.json", "r") as x:
        save_data = json.load(x)

    # Set current_room to the number sent from javascript
    save_data["current_room"] = request_data["room"]
    # Mark Gratos as joined once the player has met him
    save_data["gratos_joined"] = (
        save_data.get("gratos_joined", False) or request_data.get("gratos", False)
    )

    with open("savegame.json", "w") as x:
        json.dump(save_data, x, indent=2)

    return save_data

@app.route("/api/reset", methods=["POST"])
def reset():
    # reset game data to default values
    with open("savegame.json", "r") as x:
        data = json.load(x)

    data["current_room"] = 1
    data["gratos_joined"] = False
    data["player_hp"] = 100
    data["weapon_damage"] = 6

    with open("savegame.json", "w") as x:
        json.dump(data, x, indent=2)

    return data

@app.route("/api/upgrade", methods=["POST"])
def upgrade_player():
    # Load saved stats, apply the upgrade and save the updated values
    path = os.path.join(BASE_DIR, "savegame.json")

    with open (path, "r") as stats:
        data = json.load(stats)

    data["player_hp"] = data.get("player_hp", 100) + 50
    data["weapon_damage"] = data.get("weapon_damage", 6) + 10

    with open(path, "w") as stats:
        json.dump(data, stats, indent=2)
    return jsonify(data)

if __name__ == "__main__":
  app.run(host='0.0.0.0', port=10000, debug=True)