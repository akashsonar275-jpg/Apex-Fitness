with open("js/app.js", "r", encoding="utf-8") as f:
    code = f.read()

print("Line count:", len(code.splitlines()))

# Let's check where each section starts and if there are syntax issues
import re
functions = re.findall(r"(function\s+\w+|const\s+\w+\s*=\s*\(|class\s+\w+)", code)
print("Found functions/classes:", len(functions))
