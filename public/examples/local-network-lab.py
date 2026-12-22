#!/usr/bin/env python3
"""VANYU beginner lab: only localhost, no external traffic or VPS changes.

Requires Python 3. Optional TLS exercise uses the installed openssl CLI.
All demo files and keys are temporary and automatically removed.
"""
import gzip
import hashlib
import http.server
import ipaddress
from pathlib import Path
import shutil
import socket
import sqlite3
import ssl
import subprocess
import tarfile
import tempfile
import threading
import urllib.error
import urllib.request

class DemoHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/old":
            self.send_response(302)
            self.send_header("Location", "/new")
            self.end_headers()
            return
        data = b"x" * (1024 * 1024) if self.path == "/blob" else b"ok"
        self.send_response(200)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *_):
        pass

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def demo_http():
    print("\n1. 本地 HTTP 响应与下载")
    no_redirect = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    follow_redirect = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    v4 = http.server.ThreadingHTTPServer(("127.0.0.1", 0), DemoHandler)
    threading.Thread(target=v4.serve_forever, daemon=True).start()
    try:
        base = f"http://127.0.0.1:{v4.server_port}"
        try:
            no_redirect.open(base + "/old", timeout=3)
        except urllib.error.HTTPError as err:
            print("首个响应:", err.code, "Location:", err.headers.get("Location"))
            err.close()
        with follow_redirect.open(base + "/old", timeout=3) as resp:
            print("跟随跳转:", resp.status, "下载字节:", len(resp.read()))
        with follow_redirect.open(base + "/blob", timeout=3) as resp:
            print("本机 IPv4 下载:", resp.status, "下载字节:", len(resp.read()))
        class V6Server(http.server.ThreadingHTTPServer):
            address_family = socket.AF_INET6
        try:
            v6 = V6Server(("::1", 0), DemoHandler)
        except OSError:
            print("本机 IPv6 回环不可用：跳过，不代表公网 IPv6 状态。")
        else:
            threading.Thread(target=v6.serve_forever, daemon=True).start()
            try:
                with follow_redirect.open(f"http://[::1]:{v6.server_port}/new", timeout=3) as resp:
                    print("本机 IPv6:", resp.status, "下载字节:", len(resp.read()))
            finally:
                v6.shutdown()
                v6.server_close()
    finally:
        v4.shutdown()
        v4.server_close()

def demo_backup():
    print("\n2. SQLite 本地备份与恢复")
    with tempfile.TemporaryDirectory(prefix="vanyu-lab-") as directory:
        p = Path(directory)
        with sqlite3.connect(p / "demo.db") as db:
            db.execute("CREATE TABLE notes(id INTEGER PRIMARY KEY, title TEXT)")
            db.executemany("INSERT INTO notes(title) VALUES (?)", [("alpha",), ("beta",), ("gamma",)])
            db.commit()
            backup = sqlite3.connect(p / "backup.db")
            try:
                db.backup(backup)
            finally:
                backup.close()
        with tarfile.open(p / "demo.tar.gz", "w:gz") as tar:
            tar.add(p / "backup.db", arcname="backup.db")
        shutil.copy2(p / "demo.tar.gz", p / "copy.tar.gz")
        with gzip.open(p / "demo.tar.gz") as stream:
            print("压缩流可读:", bool(stream.read()))
        print("副本 SHA-256 一致:", hashlib.sha256((p / "demo.tar.gz").read_bytes()).digest() == hashlib.sha256((p / "copy.tar.gz").read_bytes()).digest())
        with tarfile.open(p / "copy.tar.gz") as tar:
            print("归档成员:", tar.getnames())
            with tar.extractfile("backup.db") as stream:
                (p / "restored.db").write_bytes(stream.read())
        db = sqlite3.connect(p / "restored.db")
        try:
            print("quick_check:", db.execute("PRAGMA quick_check").fetchone()[0])
            print("恢复后的示例记录:", db.execute("SELECT count(*) FROM notes").fetchone()[0])
        finally:
            db.close()

def demo_tls():
    print("\n3. TLS 证书主机名检查")
    openssl = shutil.which("openssl")
    if not openssl:
        print("未安装 openssl：跳过 TLS 演练。")
        return
    with tempfile.TemporaryDirectory(prefix="vanyu-tls-lab-") as directory:
        p = Path(directory)
        cert, key = p / "cert.pem", p / "key.pem"
        subprocess.run([openssl, "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", str(key), "-out", str(cert),
                        "-days", "1", "-subj", "/CN=panel.example.net", "-addext", "subjectAltName=DNS:panel.example.net"],
                       capture_output=True, check=True, timeout=15)
        context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        context.load_cert_chain(cert, key)
        with socket.socket() as listener:
            listener.bind(("127.0.0.1", 0))
            listener.listen(2)
            listener.settimeout(10)
            port = listener.getsockname()[1]
            def serve():
                try:
                    for _ in range(2):
                        conn, _ = listener.accept()
                        try:
                            with context.wrap_socket(conn, server_side=True) as tls:
                                tls.settimeout(3)
                                tls.recv(1024)
                        except (ssl.SSLError, OSError):
                            conn.close()
                except OSError:
                    pass
            thread = threading.Thread(target=serve, daemon=True)
            thread.start()
            for name in ("panel.example.net", "wrong.example.net"):
                r = subprocess.run([openssl, "s_client", "-connect", f"127.0.0.1:{port}", "-servername", name,
                                    "-CAfile", str(cert), "-verify_hostname", name, "-verify_return_error", "-brief"],
                                   input="", capture_output=True, text=True, timeout=10)
                lines = [line.strip() for line in (r.stdout+r.stderr).splitlines()
                         if "Verification" in line or "hostname mismatch" in line]
                print(name, "退出状态:", r.returncode, "；".join(lines))
            thread.join(timeout=3)

def demo_addresses():
    print("\n4. IP 地址离线分类")
    for address in ("127.0.0.1", "192.168.1.10", "8.8.8.8", "::1", "2001:db8::1"):
        ip = ipaddress.ip_address(address)
        print(address, "IPv", ip.version, "global", ip.is_global, "loopback", ip.is_loopback)

if __name__ == "__main__":
    demo_http()
    demo_backup()
    try:
        demo_tls()
    except (subprocess.SubprocessError, OSError, ssl.SSLError) as err:
        print("当前环境不能完成 TLS 实验：", type(err).__name__)
    demo_addresses()
    print("\n实验结束。以上仅在本机，不代表实际公网线路速度。")
