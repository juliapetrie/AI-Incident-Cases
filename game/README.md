# Trustworthy AI Visual Novel Prototype

Run the game from this folder:  cd "C:\Users\julia2\Documents\AI Safety Game"

```powershell
python.exe -m http.server 5177 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:5177/
```

## File Layout

```text
game/
  index.html
  style.css
  game.js
  scenes/
    01-missing-pet-scam/
      cards.json
      scene.svg
    02-fake-evidence-court/
      cards.json
      scene.svg
```

Each scene has its own folder. The card data lives in that scene's `cards.json`.

## Card Shape

```json
{
  "id": "1_2_scene",
  "title": "Someone Found Your Dog",
  "image": "scene.svg",
  "imageAlt": "A phone showing a photo of a dog at a veterinary clinic.",
  "body": "Scene text or dialogue goes here.",
  "options": [
    {
      "label": "Option text",
      "nextCard": "1_3_scene"
    }
  ]
}
```

Use one option when the player is just continuing the story. Use two options when they are making a choice.

To jump to another scene:

```json
{
  "label": "Continue to the next incident",
  "nextScene": "02-fake-evidence-court"
}
```

To save simple game state:

```json
{
  "label": "Investigate before paying",
  "set": { "trustScore": 1 },
  "nextCard": "1_2_scene"
}
```
