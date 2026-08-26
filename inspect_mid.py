with open("index.html", "r", encoding="utf-8") as f:
    lines = f.readlines()

print("Line 600-650:")
for i in range(599, min(650, len(lines))):
    print(f"{i+1}: {lines[i].strip()[:70]}")

print("Line 1200-1250:")
for i in range(1199, min(1250, len(lines))):
    print(f"{i+1}: {lines[i].strip()[:70]}")
