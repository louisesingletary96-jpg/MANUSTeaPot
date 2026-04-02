# Design-Ideen für HTTP 418 "I'm a Teapot" Demo-Seite

## Kontext
Eine humorvolle, aber lehrreiche Fehlerseite für ein Schulreferat über Cyber-Angriffe. Wenn jemand auf den Phishing-Link klickt, soll er mit dem HTTP 418 Fehler konfrontiert werden – gleichzeitig soll die Seite erklären, dass es sich um eine Demo handelt.

---

<response>
<probability>0.07</probability>
<text>
<idea>
**Design Movement:** Retro Terminal / Hacker Aesthetic
**Core Principles:**
- Grüner Monospace-Text auf schwarzem Hintergrund (klassisches Terminal)
- Glitch-Effekte und CRT-Scanlines als Textur
- Alles wirkt wie ein echter System-Fehler, dann kommt die Auflösung

**Color Philosophy:** Schwarz (#0a0a0a) als Hintergrund, Phosphor-Grün (#00ff41) als Primärfarbe. Rot (#ff0040) für Warnungen. Erzeugt sofortige "Hacker"-Assoziation.

**Layout Paradigm:** Vollbild-Terminal-Fenster. Text erscheint Zeile für Zeile wie ein Tipp-Effekt. Kein Grid, kein Padding – rohes Terminal-Feeling.

**Signature Elements:**
- Blinkender Cursor nach jeder Zeile
- ASCII-Art Teekanne
- Fake-Ladebalken der auf 418% stoppt

**Interaction Philosophy:** Seite "tippt" sich selbst, dann erscheint die Erklärung mit einem Klick.

**Animation:** Typewriter-Effekt, CRT-Flicker, Glitch-Transition beim Übergang zur Erklärung.

**Typography System:** JetBrains Mono oder Courier New, nur eine Schriftgröße, alles Großbuchstaben für Fehler.
</idea>
</text>
</response>

<response>
<probability>0.08</probability>
<text>
<idea>
**Design Movement:** Brutalist Web + Pop Art
**Core Principles:**
- Harte Kontraste, keine Rundungen, keine Sanftheit
- Teekanne als übergroßes, dominantes Element
- Schockierende Farbkombinationen die Aufmerksamkeit erzwingen

**Color Philosophy:** Knallgelb (#FFE600) und Schwarz als Hauptkontrast, Rot (#FF2D00) als Akzent. Keine Graustufen. Erzeugt Energie und Überraschung.

**Layout Paradigm:** Asymmetrisch, diagonal. 418 als riesige Zahl die den halben Bildschirm einnimmt. Text läuft schräg.

**Signature Elements:**
- Dicke schwarze Borders (4-8px) um alles
- Teekanne als SVG mit Comic-Stil
- Gestapelte, versetzte Boxen

**Interaction Philosophy:** Hover-Effekte die Elemente "springen" lassen. Alles reagiert übertrieben.

**Animation:** Bounce-Animationen, Shake-Effekte, keine sanften Übergänge.

**Typography System:** Impact + Arial Black für Headlines, Courier für Body. Fett, fetter, am fettesten.
</idea>
</text>
</response>

<response>
<probability>0.06</probability>
<text>
<idea>
**Design Movement:** Skeuomorphic Teestube / Cozy Cottagecore
**Core Principles:**
- Warme, einladende Ästhetik die im krassen Kontrast zum Phishing-Kontext steht
- Handgezeichnete Elemente, Papier-Texturen
- Humor durch Kontrast: "Du wurdest gehackt... Tee gefällig?"

**Color Philosophy:** Cremeweiß (#FDF6E3), Terrakotta (#C4622D), Salbeigrün (#7C9A6E). Warm, organisch, beruhigend.

**Layout Paradigm:** Zentrierte Karte auf Holz-Textur-Hintergrund. Wie eine Speisekarte in einem Café.

**Signature Elements:**
- Handgezeichnete Teekanne als Illustration
- Dampfende Tasse als Animation
- Briefpapier-Optik für die Erklärung

**Interaction Philosophy:** Sanfte Hover-Effekte, alles fühlt sich warm und einladend an.

**Animation:** Dampf-Animation über der Tasse, sanftes Wackeln der Karte beim Laden.

**Typography System:** Playfair Display für Headlines, Lora für Body. Kursiv für Zitate.
</idea>
</text>
</response>

---

## Gewählter Ansatz: Retro Terminal / Hacker Aesthetic

Diese Ästhetik passt am besten zum Thema Cyber-Angriffe und erzeugt den maximalen Lerneffekt: Der Benutzer sieht zunächst etwas das wie ein echter Systemfehler aussieht, und versteht dann durch die Auflösung, wie Phishing-Seiten täuschen können.
