import http.server
import socketserver

PORT = 3000

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def address_string(self):
        # Prevent slow reverse DNS lookups on macOS / localhost
        return str(self.client_address[0])

    def log_message(self, format, *args):
        # Silent logging for maximum throughput
        pass

    def end_headers(self):
        # Disable caching so changes are reflected immediately
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

class ThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True

if __name__ == '__main__':
    with ThreadingServer(('0.0.0.0', PORT), CustomHandler) as httpd:
        print(f"Server started at http://localhost:{PORT} and http://127.0.0.1:{PORT}")
        httpd.serve_forever()
