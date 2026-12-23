"""Build a local-only, portable Graphify code index from tracked project files."""
from html.parser import HTMLParser
from pathlib import Path
import hashlib
import json
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
VERSION = '0.9.132'
SOURCE_SUFFIXES = {'.kt', '.kts', '.java', '.js', '.ts', '.tsx', '.jsx', '.py', '.sql', '.md', '.html'}
EXCLUDED_DIRS = {'.git', '.agents', '.codex', '.idea', 'build', 'node_modules', 'graphify-out', 'graphify-inline'}

class InlineScripts(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.parts = []
        self.capture = False
    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            props = dict(attrs)
            self.capture = not props.get('src') and props.get('type', '').lower() in ('', 'text/javascript', 'application/javascript', 'module')
    def handle_data(self, data):
        if self.capture:
            self.parts.append((self.getpos()[0], data))
    def handle_endtag(self, tag):
        if tag == 'script': self.capture = False

def git(*args):
    return subprocess.check_output(['git', '-C', str(ROOT), *args])

def main():
    cli = shutil.which('graphify')
    if not cli:
        raise SystemExit(f'Install: uv tool install "graphifyy[sql]=={VERSION}"')
    commit = git('rev-parse', 'HEAD').decode().strip()
    tracked = git('ls-files', '-z').decode().split('\0')
    selected = []
    with tempfile.TemporaryDirectory(prefix='charn1k-graphify-') as tmp:
        snapshot = Path(tmp)
        for name in tracked:
            if not name: continue
            rel = Path(name)
            src = ROOT / rel
            if (rel.suffix.lower() not in SOURCE_SUFFIXES or any(p in EXCLUDED_DIRS for p in rel.parts)
                or any(p.startswith('.env') or p.lower() in {'secrets.md', 'credentials.md'} for p in rel.parts)
                or not src.is_file() or src.is_symlink()): continue
            target = snapshot / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, target)
            selected.append({'path': name, 'sha256': hashlib.sha256(target.read_bytes()).hexdigest()})
        if (snapshot / 'index.html').is_file():
            parser = InlineScripts()
            parser.feed((snapshot / 'index.html').read_text(encoding='utf-8'))
            generated = snapshot / 'graphify-inline'
            generated.mkdir()
            for i, (line, content) in enumerate(parser.parts, 1):
                (generated / f'index-inline-{i:02}.js').write_text('\n' * (line - 1) + content, encoding='utf-8')
        subprocess.run([cli, 'update', '.'], cwd=snapshot, check=True)
        source = snapshot / 'graphify-out'
        output = ROOT / 'graphify-out'
        output.mkdir(exist_ok=True)
        for name in ('graph.json', 'graph.html', 'GRAPH_REPORT.md'):
            shutil.copyfile(source / name, output / name)
        (output / 'SOURCE_MANIFEST.json').write_text(json.dumps({'base_commit': commit, 'tracked_files': selected, 'note': 'Current tracked worktree contents; generated inline JS maps to index.html at the same line numbers.'}, ensure_ascii=False, indent=2), encoding='utf-8')
    print('Local graph refreshed; do not commit graphify-out or publish it.')

if __name__ == '__main__': main()
