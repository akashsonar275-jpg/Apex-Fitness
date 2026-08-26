import os

base_dir = r"C:\Users\hp\.gemini\antigravity\scratch\fitforge-fitness"
html_path = os.path.join(base_dir, "index.html")
css_path = os.path.join(base_dir, "css", "styles.css")
js_path = os.path.join(base_dir, "js", "app.js")

assert os.path.exists(html_path), "index.html missing"
assert os.path.exists(css_path), "styles.css missing"
assert os.path.exists(js_path), "app.js missing"

with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

required_ids = [
    'id="home"',
    'id="about"',
    'id="programs"',
    'id="why-us"',
    'id="trainers"',
    'id="membership"',
    'id="bmi"',
    'id="transformations"',
    'id="gallery"',
    'id="contact"',
    'id="bmi-form"',
    'id="bmi-needle"',
    'id="join-modal"',
    'id="program-modal"',
    'id="trainer-modal"',
    'id="lightbox-modal"',
    'id="toast-container"',
    'id="back-to-top"'
]

for rid in required_ids:
    assert rid in html, f"Missing element {rid} in index.html"

print("[SUCCESS] All required HTML sections and interactive elements exist!")
print(f"HTML size: {len(html):,} bytes")

with open(css_path, "r", encoding="utf-8") as f:
    css = f.read()
print(f"CSS size: {len(css):,} bytes")

with open(js_path, "r", encoding="utf-8") as f:
    js = f.read()
print(f"JS size: {len(js):,} bytes")
print("[SUCCESS] APEX FITNESS Website verification passed successfully!")
