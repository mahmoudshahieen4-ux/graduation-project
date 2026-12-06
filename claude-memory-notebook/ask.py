# ask.py — اسأل دفتر Gemini Notebook سؤال واحد واطبع الجواب بس
# من «اختيار ذكي» · ikhtiardhaki.com/v/65 · رخصة MIT
# الاستخدام:  python ask.py "وش آخر شي سويناه بمشروع الموقع؟"
# يحتاج: pip install notebooklm-mcp-cli  ثم  nlm login  (مرة وحدة)
import json, os, shutil, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')

NOTEBOOK_ID = os.environ.get('MEMORY_NOTEBOOK_ID', 'حط-رقم-دفترك-هنا')   # من: nlm notebook list
NLM = shutil.which('nlm') or 'nlm'

if len(sys.argv) < 2:
    sys.exit('اكتب السؤال بين علامتي تنصيص:  python ask.py "سؤالك"')
r = subprocess.run([NLM, 'notebook', 'query', NOTEBOOK_ID, sys.argv[1], '--new-conversation'],
                   capture_output=True, text=True, encoding='utf-8')
try:
    print(json.loads(r.stdout)['answer'])          # الجواب بس، بدون نصوص المصادر الطويلة
except Exception:
    print(r.stdout[-2000:], r.stderr[-1000:])
