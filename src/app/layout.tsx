import type { Metadata, Viewport } from "next";
import { Navbar } from "@/packages/ui/navbar";
import { PwaRegister } from "@/components/pwa-register";
import { InstallAppPrompt } from "@/components/install-app-prompt";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#F7F7F4",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "LUUM AI — Communication that works for everyone",
  description:
    "LUUM AI helps teams stay connected, understand natural speech across accents and languages, and keep decisions from getting lost after a meeting.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "LUUM AI",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased motion-safe:scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Immediate unregister of any legacy or stuck service worker
                try {
                  if ('serviceWorker' in navigator) {
                    navigator.serviceWorker.getRegistrations().then(function(regs) {
                      for (var i = 0; i < regs.length; i++) {
                        regs[i].unregister();
                      }
                    });
                  }
                  if ('caches' in window) {
                    caches.keys().then(function(keys) {
                      for (var j = 0; j < keys.length; j++) {
                        caches.delete(keys[j]);
                      }
                    });
                  }
                } catch(e) {}

                function reloadOnce() {
                  var last = sessionStorage.getItem('chunk_reload_ts');
                  var now = Date.now();
                  if (!last || now - Number(last) > 10000) {
                    sessionStorage.setItem('chunk_reload_ts', String(now));
                    window.location.reload();
                  }
                }
                window.addEventListener('error', function(e) {
                  var msg = (e && e.message) || '';
                  if (msg.indexOf('ChunkLoadError') !== -1 || msg.indexOf('Failed to load chunk') !== -1 || msg.indexOf('Failed to fetch') !== -1) {
                    reloadOnce();
                  }
                });
                window.addEventListener('unhandledrejection', function(e) {
                  var msg = (e && e.reason && (e.reason.message || e.reason.stack || String(e.reason))) || '';
                  if (msg.indexOf('ChunkLoadError') !== -1 || msg.indexOf('Failed to load chunk') !== -1 || msg.indexOf('Failed to fetch') !== -1) {
                    reloadOnce();
                  }
                });
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-[#CDE8D7] transition-colors duration-200">
        <ThemeProvider>
          <PwaRegister />
          <InstallAppPrompt />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
