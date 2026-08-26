import re

with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

icons = set(re.findall(r'data-lucide=["\']([^"\']+)["\']', html))
print("All icon names used in HTML:", sorted(list(icons)))
