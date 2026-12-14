import re
import pathlib
import urllib.request
import ssl

context = ssl._create_unverified_context()
source_files = list(pathlib.Path('src').rglob('*.js'))
text = '\n'.join(path.read_text(encoding='utf-8') for path in source_files)
urls = sorted(set(re.findall(r"https://videos\.sjfilmworks\.com[^'\"`\s]+\.mp4", text)))
print('count', len(urls))
total = 0
for url in urls:
    request = urllib.request.Request(url, method='HEAD')
    response = urllib.request.urlopen(request, context=context, timeout=30)
    size = int(response.headers.get('Content-Length') or 0)
    total += size
    print(size, url.rsplit('/', 1)[-1])
print('total_bytes', total)
