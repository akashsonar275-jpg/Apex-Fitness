with open("index.html", "r", encoding="utf-8") as f:
    lines = f.readlines()

print("Line 1 to 50:")
for i, l in enumerate(lines[:30]):
    print(f"{i+1}: {l[:60].strip()}")

print("\nWhere is the end of body/html?")
for i, l in enumerate(lines):
    if "</body>" in l or "</html>" in l:
        print(f"Line {i+1}: {l.strip()}")
