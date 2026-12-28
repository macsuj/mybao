#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Local Wi-Fi Server for MyMoney Web App
รันด้วย: python3 start_local.py
แล้วเปิดบนคอม หรือเปิดบน iPhone (ใน Wi-Fi วงเดียวกัน) และกด "เพิ่มไปยังหน้าจอโฮม" ได้ทันที
"""

import http.server
import os
import socket
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8787
ROOT = os.path.dirname(os.path.abspath(__file__))


def get_lan_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        return s.getsockname()[0]
    except Exception:
        return "127.0.0.1"
    finally:
        s.close()


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    os.chdir(ROOT)
    lan_ip = get_lan_ip()
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("0.0.0.0", PORT), QuietHandler) as httpd:
        print("=" * 56)
        print("  MyMoney Web App Server กำลังทำงาน")
        print(f"  เปิดบนคอม   : http://localhost:{PORT}")
        print(f"  เปิดบน iPhone: http://{lan_ip}:{PORT}")
        print("  กด Ctrl+C เพื่อหยุดเซิร์ฟเวอร์")
        print("=" * 56)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nหยุดเซิร์ฟเวอร์แล้ว")
