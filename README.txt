L. Wagt OS (v4 met Google Sheet Synchronisatie voor meerdere apparaten)
=========================================================================

Inhoud van deze ZIP:
- index.html     : Web-OS met Google Sheet synchronisatie, pincode, op slot-knop en volledig scherm
- Code.gs        : Google Apps Script voor in je Google Spreadsheet
- manifest.json  : PWA configuratie met "display": "fullscreen"
- sw.js          : Service worker (v4)
- icon-192.png   : 192x192 PWA icoon
- icon-512.png   : 512x512 PWA icoon

Stappenplan om je Google Sheet te koppelen:
1. Maak een nieuwe Google Spreadsheet aan in Google Drive (bijv. "Wagt OS Instellingen").
2. Open in de spreadsheet: Extensies -> Apps Script.
3. Verwijder de standaardtekst en plak de volledige inhoud van Code.gs erin. Sla op.
4. Klik rechtsboven op Implementeren -> Nieuwe implementatie -> Type: Web-app.
   - Uitvoeren als: Ik
   - Wie heeft toegang: Iedereen
5. Klik op Implementeren, geef toestemming en kopieer de Web-app URL (.../exec).
6. Vervang index.html en sw.js op je host door de bestanden uit deze ZIP (je bestaande gegevens blijven staan!).
7. Open in je OS: ⚙️ Instellingen -> plak de Web-app URL -> klik op 💾 Opslaan.
8. Op je andere telefoons/tablets open je ook ⚙️ Instellingen -> plak dezelfde URL -> klik op "⬇️ Nu ophalen uit Google Sheet".
