#!/usr/bin/env python3
"""Copy the bundled design-language showcase into a project."""
from pathlib import Path
import argparse, shutil
ROOT = Path(__file__).resolve().parents[1]
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', default='.', help='Destination directory')
    parser.add_argument('--force', action='store_true', help='Overwrite existing index.html')
    args = parser.parse_args(); dest = Path(args.output).resolve(); dest.mkdir(parents=True, exist_ok=True)
    target = dest / 'index.html'
    if target.exists() and not args.force: raise SystemExit(f'Refusing to overwrite {target}; pass --force')
    shutil.copy2(ROOT / 'assets/templates/index.html', target)
    asset_dest = dest / 'assets/design-language'; asset_dest.mkdir(parents=True, exist_ok=True)
    for source in (ROOT / 'assets/images').iterdir():
        if source.is_file(): shutil.copy2(source, asset_dest / source.name)
    print(f'Created {target}'); print(f'Copied reusable artwork to {asset_dest}')
if __name__ == '__main__': main()
