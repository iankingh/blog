"""Run six Java lessons, Python IP output and Git export in temporary directories.
Requires JDK 25 and Git/Python. Optional first argument writes a JSON result file.
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from jdk25 import check_class_versions, require_jdk25

root=Path(__file__).resolve().parents[2];results={}
versions=require_jdk25()
def blocks(s):return re.findall(r'^```(\w+)\s*\n(.*?)^```\s*$',s,re.MULTILINE|re.DOTALL)
with tempfile.TemporaryDirectory(prefix='blog-java-review-') as tmp:
 for p in sorted((root/'content/post/java').glob('*.md')):
  if p.name in ['HikariPool-1-error.md','java-DecimalFormat.md','polymorphism.md','Java-heap-space.md']:continue
  b=blocks(p.read_text());java=next((c for l,c in b if l=='java'),None)
  if not java:continue
  cls=re.search(r'public class (\w+)',java)[1];d=Path(tmp)/cls;d.mkdir();f=d/(cls+'.java');f.write_text(java,encoding="utf-8")
  subprocess.run(['javac','-encoding','UTF-8',str(f)],check=True,capture_output=True)
  class_count=check_class_versions(d)
  output=subprocess.check_output(['java','-Dfile.encoding=UTF-8','-cp',str(d),cls],text=True,encoding='utf-8',timeout=30)
  expected=next(c for l,c in b if l=='text').rstrip('\r\n')+'\n'
  if output!=expected:raise RuntimeError(f'{p.name}: documented output differs\nExpected: {expected!r}\nActual: {output!r}')
  results[str(p.relative_to(root))]=f'JDK 25 原生編譯與執行（java {versions["java"]}／javac {versions["javac"]}；{class_count} 個 class 均為版本 69），標準輸出與本文完全一致'
  print('PASS',p.name)
# Standalone Python subnet example and Git archive export.
p=root/'content/post/network/IP.md';code=next(c for l,c in blocks(p.read_text()) if l=='python')
expected=next(c for l,c in blocks(p.read_text()) if l=='text');output=subprocess.check_output([sys.executable,'-c',code],text=True);assert output.rstrip()==expected.rstrip()
results[str(p.relative_to(root))]='Python ipaddress實際執行，四行輸出一致'
with tempfile.TemporaryDirectory(prefix='git-export-review-') as tmp:
 d=Path(tmp)
 def git(*args):return subprocess.check_output(['git',*args],cwd=d,text=True).strip()
 git('init');git('config','user.name','Note Test');git('config','user.email','test@example.invalid')
 (d/'report1.txt').write_text('unchanged');(d/'old file.txt').write_text('old');(d/'delete.txt').write_text('gone');git('add','.');git('commit','-m','base');base=git('rev-parse','HEAD')
 (d/'report[1].txt').write_text('literal');(d/'old file.txt').write_text('new');(d/'delete.txt').unlink();(d/'new file.txt').write_text('added');git('add','.');git('commit','-m','target');target=git('rev-parse','HEAD')
 p=root/'content/post/git/GIT-export-diff-file.md';code=next(c for l,c in blocks(p.read_text()) if l=='python');script=d/'export.py';script.write_text(code)
 for name,b,t in [('changed',base,target),('empty',target,target)]:
  subprocess.run([sys.executable,str(script),b,t,str(d/name)],cwd=d,check=True,capture_output=True)
 import zipfile
 with zipfile.ZipFile(d/'changed/changed.zip') as z:assert set(z.namelist())=={'old file.txt','new file.txt','report[1].txt'};assert z.read('old file.txt')==b'new'
 assert json.loads((d/'changed/deleted.json').read_text())==['delete.txt']
 with zipfile.ZipFile(d/'empty/changed.zip') as z:assert z.namelist()==[]
 # Existing results must survive a second export, including a deletion-only one.
 (d/'report1.txt').unlink()
 git('add', '-u')
 git('commit', '-m', 'only delete')
 for name in ('changed', 'deleted'):
  attempt = subprocess.run([sys.executable, str(script), target, 'HEAD', str(d/name)],
                           cwd=d, capture_output=True, check=False)
  assert (attempt.returncode == 0) == (name == 'deleted'), attempt.stderr
 assert json.loads((d/'changed/deleted.json').read_text()) == ['delete.txt']
 assert json.loads((d/'deleted/deleted.json').read_text()) == ['report1.txt']
 with zipfile.ZipFile(d/'deleted/changed.zip') as z:
  assert not z.namelist()
 results[str(p.relative_to(root))]='隔離 Git 儲存庫測空白與方括號檔名、修改、新增、刪除、僅刪除、同版與拒絕覆寫。'
print('PASS IP and Git export')
if len(sys.argv)>1: Path(sys.argv[1]).write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
