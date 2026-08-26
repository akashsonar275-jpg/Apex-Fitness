import re

with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

with open("js/app.js", "r", encoding="utf-8") as f:
    js = f.read()

print("--- Data attributes in HTML ---")
for attr in ["data-program", "data-plan", "data-trainer", "data-filter", "data-gender"]:
    matches = set(re.findall(rf'{attr}=["\']([^"\']+)["\']', html))
    print(f"{attr}: {matches}")

print("\n--- Program keys in JS ---")
prog_keys = re.findall(r"['\"]([a-z0-9-]+)['\"]\s*:\s*\{", js)
print("Keys in programData:", prog_keys)
