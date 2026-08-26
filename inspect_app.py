import re

with open("js/app.js", "r", encoding="utf-8") as f:
    js = f.read()

with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

get_ids = set(re.findall(r"getElementById\(['\"]([^'\"]+)['\"]\)", js))
print("Total IDs in JS:", len(get_ids))

missing_ids = []
for i in get_ids:
    if f'id="{i}"' not in html and f"id='{i}'" not in html:
        missing_ids.append(i)

print("Missing IDs in HTML:", missing_ids)

classes = set(re.findall(r"querySelectorAll\(['\"]\.\s*([a-zA-Z0-9_-]+)['\"]\)", js))
missing_classes = []
for c in classes:
    if c not in html:
        missing_classes.append(c)

print("Missing Classes in HTML:", missing_classes)
