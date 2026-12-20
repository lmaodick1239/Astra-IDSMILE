from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,re,sys
from urllib.parse import urlsplit
from pathlib import Path
class Serve(SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def send_head(self):
        self.remaining=None
        url=urlsplit(self.path)
        if url.path.startswith('/Astra_2/final/'):
            self.path=self.path[len('/Astra_2/final'):]
        if url.path in ('/Astra_2/web/', '/Astra_2/web/index.html'):
            self.path='/web/entry.html'
        if self.path=='/':
            self.send_response(302)
            self.send_header('Location','/web/')
            self.send_header('Content-Length','0')
            self.end_headers()
            return None
        path=Path(self.translate_path(self.path))
        header=self.headers.get('Range','')
        m=re.fullmatch(r'bytes=(\d*)-(\d*)',header)
        if not (path.is_file() and m and any(m.groups())):
            return super().send_head()
        size=path.stat().st_size
        a,b=m.groups()
        lo=int(a) if a else max(0,size-int(b))
        hi=min(int(b),size-1) if b and a else size-1
        if not 0<=lo<=hi<size:
            self.send_response(416)
            self.send_header('Content-Range',f'bytes */{size}')
            self.send_header('Content-Length','0')
            self.end_headers()
            return None
        f=path.open('rb')
        f.seek(lo)
        self.remaining=hi-lo+1
        self.send_response(206)
        self.send_header('Content-Type',self.guess_type(str(path)))
        self.send_header('Content-Length',str(self.remaining))
        self.send_header('Content-Range',f'bytes {lo}-{hi}/{size}')
        self.end_headers()
        return f
    def end_headers(self):
        self.send_header('Accept-Ranges','bytes')
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
    def copyfile(self,source,output):
        try:
            if self.remaining is None:return super().copyfile(source,output)
            while self.remaining:
                data=source.read(min(65536,self.remaining))
                if not data:break
                output.write(data)
                self.remaining-=len(data)
        except (BrokenPipeError,ConnectionResetError):pass
if __name__=='__main__':
    os.chdir(Path(__file__).resolve().parents[1])
    port=int(sys.argv[1])
    with ThreadingHTTPServer(('127.0.0.1',port),Serve) as http:
        print(f'http://127.0.0.1:{port}/web/',flush=True)
        http.serve_forever()
