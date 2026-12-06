# wrapup.py — آخر الجلسة: يجمع ملفات الذاكرة بملف واحد ويبدّل مصدر الدفتر فيه
# عشان الدفتر يبقى فيه مصدر واحد بس (ما يمتلي بالخطة المجانية)
# من «اختيار ذكي» · ikhtiardhaki.com/v/65 · رخصة MIT
# الاستخدام:  python wrapup.py
import datetime, json, os, pathlib, shutil, subprocess, sys, time
sys.stdout.reconfigure(encoding='utf-8')

NOTEBOOK_ID = os.environ.get('MEMORY_NOTEBOOK_ID', 'حط-رقم-دفترك-هنا')
MEMORY_FILES = ['CLAUDE.md', 'HANDOFF.md']        # ملفات ذاكرتك (المسار من مجلد المشروع)
NLM = shutil.which('nlm') or 'nlm'

here = pathlib.Path.cwd(); t0 = time.time()
stamp = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
parts = []
for name in MEMORY_FILES:
    p = here / name
    if p.exists():
        parts.append(f'# {name}\n' + p.read_text(encoding='utf-8'))
    else:
        print('ما لقيت', name)
if not parts:
    sys.exit('ما فيه ولا ملف ذاكرة. عدّل MEMORY_FILES فوق.')
out = here / 'memory_latest.txt'
out.write_text('\n\n'.join(parts), encoding='utf-8')

old = json.loads(subprocess.run([NLM, 'source', 'list', NOTEBOOK_ID, '--json'], capture_output=True, text=True, encoding='utf-8').stdout or '[]')
r = subprocess.run([NLM, 'source', 'add', NOTEBOOK_ID, '--file', str(out), '--title', f'الذاكرة {stamp}', '--wait'],
                   capture_output=True, text=True, encoding='utf-8')
print(r.stdout.strip()[-300:])
if 'Added source' in r.stdout and old:            # نحذف القديم بس بعد ما ينضاف الجديد
    subprocess.run([NLM, 'source', 'delete', *[s['id'] for s in old], '--confirm'], capture_output=True, text=True, encoding='utf-8')
print(f'خلص بـ{time.time()-t0:.0f} ثانية، وبدّلنا {len(old)} مصدر قديم')
