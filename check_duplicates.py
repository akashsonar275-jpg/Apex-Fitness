with open("index.html", "r", encoding="utf-8") as f:
    lines = f.readlines()

print("Total lines:", len(lines))

# Check for duplicated sections
import collections
section_tags = [line.strip() for line in lines if "<section" in line or "<header" in line or "<footer" in line]
print("Sections/Headers count:", collections.Counter(section_tags))
