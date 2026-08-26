import os

base_dir = r"C:\Users\hp\.gemini\antigravity\scratch\fitforge-fitness"

files_to_update = [
    os.path.join(base_dir, "index.html"),
    os.path.join(base_dir, "js", "app.js"),
    os.path.join(base_dir, "css", "styles.css"),
    os.path.join(base_dir, "server.py"),
    os.path.join(base_dir, "verify.py"),
    os.path.join(base_dir, "README.md")
]

# Order matters: replace longer specific phrases first
replacements = [
    ('FITFORGE FITNESS', 'APEX FITNESS'),
    ('FitForge Fitness', 'Apex Fitness'),
    ('fitforgefitness.com', 'apexfitness.com'),
    ('info@fitforgefitness.com', 'info@apexfitness.com'),
    ('FITFORGE INSIDER', 'APEX INSIDER'),
    ('FITFORGE GALLERY', 'APEX GALLERY'),
    ('FITFORGE ADVANTAGE', 'APEX ADVANTAGE'),
    ('FIT<span class="text-gradient-fire">FORGE</span>', 'APEX <span class="text-gradient-fire">FITNESS</span>'),
    ('FITNESS PUNE', 'PUNE ELITE CLUB'),
    ('FITFORGE', 'APEX FITNESS'),
    ('FitForge', 'Apex Fitness'),
    ('APEX FITNESS FITNESS', 'APEX FITNESS'),
    ('Apex Fitness Fitness', 'Apex Fitness'),
    ('APEX FITNESS INSIDER', 'APEX INSIDER'),
    ('APEX FITNESS GALLERY', 'APEX GALLERY'),
    ('APEX FITNESS ADVANTAGE', 'APEX ADVANTAGE'),
    ('showFitForgeToast', 'showApexToast')
]

for fpath in files_to_update:
    if not os.path.exists(fpath):
        continue
    with open(fpath, "r", encoding="utf-8") as f:
        content = f.read()
    
    for old, new in replacements:
        content = content.replace(old, new)
    
    with open(fpath, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"[UPDATED] {os.path.basename(fpath)}")

print("[COMPLETED] Brand successfully updated to Apex Fitness across all files!")
