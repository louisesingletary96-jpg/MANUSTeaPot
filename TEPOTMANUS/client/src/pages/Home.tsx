/**
 * HTTP 418 "I'm a Teapot" Demo-Seite
 * Design: Retro Terminal / Hacker Aesthetic
 * - Phosphor-Grün (#00ff41) auf Schwarz (#050505)
 * - JetBrains Mono Monospace-Schrift
 * - CRT-Scanlines, Glitch-Effekte, Typewriter-Animation
 * - ASCII-Art Teekanne als zentrales Element
 * - Lehrreiche Erklärung nach der Demo
 */

import { useEffect, useState } from "react";

const ASCII_TEAPOT = `
        ;,'
     _o_  ;:;'
 ,-.'---\`.__ ;
((j\`=====',-'
 \`-\\     /
    \`-=-'     hjw
`;

const TERMINAL_LINES = [
  { text: "SYSTEM BOOT...", delay: 0, color: "text-green-400" },
  { text: "Initializing network stack... [OK]", delay: 300, color: "text-green-400" },
  { text: "Loading HTTP protocol handler... [OK]", delay: 600, color: "text-green-400" },
  { text: "Establishing connection to remote server...", delay: 900, color: "text-green-400" },
  { text: "Connection established: 93.184.216.34:80", delay: 1300, color: "text-green-400" },
  { text: "Sending HTTP GET request...", delay: 1600, color: "text-green-400" },
  { text: "Awaiting server response...", delay: 1900, color: "text-yellow-400" },
  { text: "", delay: 2200, color: "text-green-400" },
  { text: ">>> SERVER RESPONSE RECEIVED <<<", delay: 2500, color: "text-yellow-400" },
  { text: "HTTP/1.1 418 I'm a Teapot", delay: 2800, color: "text-red-500" },
  { text: "Content-Type: text/html; charset=utf-8", delay: 3000, color: "text-green-400" },
  { text: "X-Reason: I-refuse-to-brew-coffee", delay: 3200, color: "text-green-400" },
  { text: "", delay: 3400, color: "text-green-400" },
  { text: "ERROR: Request rejected by server.", delay: 3600, color: "text-red-500" },
  { text: "REASON: This server is a teapot, not a coffee maker.", delay: 3900, color: "text-red-500" },
];

export default function Home() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [showTeapot, setShowTeapot] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    // Show terminal lines one by one
    TERMINAL_LINES.forEach((line, index) => {
      setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, line.delay);
    });

    // Show teapot after lines
    setTimeout(() => setShowTeapot(true), 4300);

    // Animate loading bar
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 418) {
          clearInterval(interval);
          return 418;
        }
        return prev + 7;
      });
    }, 30);

    // Glitch effect
    setTimeout(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 400);
    }, 4600);

    // Show explanation panel
    setTimeout(() => setShowExplanation(true), 5200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono p-4 md:p-8 screen-on">
      {/* Header Bar */}
      <div className="border border-green-800 mb-6 p-2 flex items-center gap-3">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-600 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-green-600 inline-block" />
        </div>
        <span className="text-xs text-green-600 flex-1 text-center tracking-widest">
          TERMINAL v2.4.1 — HTTP CLIENT — [SECURE SHELL]
        </span>
        <span className="text-xs text-green-700">
          {new Date().toLocaleTimeString("de-DE")}
        </span>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Error Code */}
        <div className={`text-center mb-8 ${glitching ? "glitch" : ""}`}>
          <div className="error-code">418</div>
          <div className="text-xl md:text-2xl glow tracking-widest mt-2">
            I'M A TEAPOT
          </div>
        </div>

        {/* Loading Bar */}
        <div className="mb-6">
          <div className="text-xs text-green-600 mb-1">
            FEHLERCODE GELADEN: {Math.min(loadingProgress, 418)}/418
          </div>
          <div className="h-2 bg-green-950 border border-green-800 w-full">
            <div
              className="h-full bg-green-500 transition-all duration-100"
              style={{ width: `${Math.min((loadingProgress / 418) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Terminal Output */}
          <div className="border border-green-800 bg-black p-4">
            <div className="text-xs text-green-700 mb-3 border-b border-green-900 pb-2">
              ▶ SYSTEM LOG OUTPUT
            </div>
            <div className="space-y-1 text-sm">
              {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                <div
                  key={i}
                  className={`terminal-line ${line.color}`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  {line.text && <span className="text-green-700 mr-2">$</span>}
                  {line.text}
                </div>
              ))}
              {visibleLines < TERMINAL_LINES.length && (
                <div className="flex items-center">
                  <span className="text-green-700 mr-2">$</span>
                  <span className="cursor-blink" />
                </div>
              )}
            </div>

            {/* ASCII Teapot */}
            {showTeapot && (
              <div className="mt-4 border-t border-green-900 pt-4">
                <pre className="ascii-art text-xs leading-tight">{ASCII_TEAPOT}</pre>
                <div className="text-xs text-green-600 mt-2">
                  ^ Der Server ist eine Teekanne. Kaffee wird verweigert.
                </div>
              </div>
            )}
          </div>

          {/* Explanation Panel */}
          {showExplanation && (
            <div className="border border-yellow-700 bg-black p-4 terminal-line">
              <div className="text-xs text-yellow-600 mb-3 border-b border-yellow-900 pb-2 tracking-widest">
                ⚠ SICHERHEITSHINWEIS — DEMO-MODUS AKTIV
              </div>

              <div className="space-y-4 text-sm">
                <div className="border-l-2 border-red-600 pl-3">
                  <div className="glow-red font-bold mb-1">PHISHING-SIMULATION</div>
                  <div className="text-green-300 text-xs leading-relaxed">
                    Du hast soeben auf einen Link in einer simulierten Phishing-E-Mail geklickt.
                    In einem echten Angriff hätte diese Seite deine Zugangsdaten gestohlen.
                  </div>
                </div>

                <div className="border-l-2 border-green-600 pl-3">
                  <div className="text-green-400 font-bold mb-1 glow">WAS IST HTTP 418?</div>
                  <div className="text-green-300 text-xs leading-relaxed">
                    HTTP 418 "I'm a Teapot" ist ein echter HTTP-Statuscode aus dem
                    April-Scherz-RFC 2324 (1998). Er bedeutet: "Ich bin eine Teekanne
                    und weigere mich, Kaffee zu kochen." Dieser Code wird heute oft
                    für Humor und Demo-Zwecke verwendet.
                  </div>
                </div>

                <div className="border-l-2 border-yellow-600 pl-3">
                  <div className="glow-yellow font-bold mb-1">TYPISCHE PHISHING-MERKMALE</div>
                  <div className="text-green-300 text-xs leading-relaxed space-y-1">
                    <div>▸ Gefälschte Absenderadresse (Typosquatting)</div>
                    <div>▸ Künstliche Dringlichkeit ("24 Stunden")</div>
                    <div>▸ Drohungen (Kontosperrung)</div>
                    <div>▸ Unbekannte Links / verdächtige URLs</div>
                    <div>▸ Unpersönliche Anrede</div>
                  </div>
                </div>

                <div className="border-l-2 border-green-600 pl-3">
                  <div className="text-green-400 font-bold mb-1 glow">SO SCHÜTZT DU DICH</div>
                  <div className="text-green-300 text-xs leading-relaxed space-y-1">
                    <div>▸ Absenderadresse genau prüfen</div>
                    <div>▸ Niemals auf Links in E-Mails klicken</div>
                    <div>▸ Direkt die offizielle Website aufrufen</div>
                    <div>▸ Zwei-Faktor-Authentifizierung aktivieren</div>
                    <div>▸ Im Zweifel: Unternehmen direkt anrufen</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-green-900 text-xs text-green-700 text-center tracking-widest">
                ✓ DIESE SEITE IST EINE BILDUNGS-DEMO — KEINE ECHTE BEDROHUNG
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-green-800 tracking-widest">
          <div>RFC 2324 § 2.3.2 — HYPER TEXT COFFEE POT CONTROL PROTOCOL (HTCPCP/1.0)</div>
          <div className="mt-1">DEMO FÜR SCHULREFERAT: CYBER-ANGRIFFE UND PHISHING</div>
        </div>
      </div>
    </div>
  );
}
