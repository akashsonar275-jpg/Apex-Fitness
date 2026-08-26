with open("js/app.js", "r", encoding="utf-8") as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "/* ---" in line:
        next_lines = [lines[j].strip() for j in range(i, min(i+5, len(lines)))]
        print(f"At line {i+1}:")
        print("\n".join(next_lines))
        print("="*40)
