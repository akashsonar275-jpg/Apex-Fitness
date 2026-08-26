with open("js/app.js", "r", encoding="utf-8") as f:
    lines = f.readlines()

print(f"Total lines in app.js: {len(lines)}")
for i, line in enumerate(lines):
    if "/* ---" in line:
        print(f"Line {i+1}: {line.strip()}")
