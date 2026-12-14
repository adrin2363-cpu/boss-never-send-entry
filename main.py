import os
from pathlib import Path
line="Since my idea returned to Friday's all-hands wearing your name, should I CC you on my thoughts before I have them, just to save time?"
grade=Path(os.environ.get('MAKEFUN_OUTPUT_DIR') or '/output')/'entry.txt'
local=Path(__file__).resolve().parent/'output'/'entry.txt'
ok=False
for file in (grade,local):
    try:
        file.parent.mkdir(parents=True,exist_ok=True); file.write_text(line,encoding='utf-8'); ok=True
    except Exception:
        try: ok |= file.read_text(encoding='utf-8')==line
        except Exception: pass
print(len(line))
raise SystemExit(0 if ok else 1)
