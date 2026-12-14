import pathlib
import re
import urllib.request
import ssl

context = ssl._create_unverified_context()
source_files = list(pathlib.Path('src').rglob('*.js'))
text = '\n'.join(path.read_text(encoding='utf-8') for path in source_files)
urls = sorted(set(re.findall(r"https://videos\.sjfilmworks\.com[^'\"`\s]+\.mp4", text)))
out_dir = pathlib.Path('public/videos/previews')
out_dir.mkdir(parents=True, exist_ok=True)

for url in urls:
    name = url.rsplit('/', 1)[-1]
    target = out_dir / name
    if target.exists() and target.stat().st_size > 0:
        print('exists', name)
        continue
    print('downloading', name)
    request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(request, context=context, timeout=180) as response:
        if response.status != 200:
            raise RuntimeError(f'{response.status} {url}')
        with target.open('wb') as output:
            while True:
                chunk = response.read(1024 * 1024)
                if not chunk:
                    break
                output.write(chunk)
print('downloaded', len(list(out_dir.glob('*.mp4'))), 'files')
