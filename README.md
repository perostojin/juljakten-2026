# Juljakten 2026

En mobilanpassad julklappsjakt med sju gåtor. Spelet använder bara HTML, CSS och JavaScript; ingen serverkod eller API-nyckel behövs.

## Förbered jaktens QR-koder

Publicera webbplatsen på en HTTPS-adress. Använd samma basadress för alla QR-koder, med följande parametrar:

| Gåta | URL-suffix | Göm QR-koden |
| --- | --- | --- |
| 1 | `?step=1` | Ge startlänken till barnen |
| 2 | `?step=2` | I ett av kylskåpen |
| 3 | `?step=3` | I soffan |
| 4 | `?step=4` | I tvättstugan |
| 5 | `?step=5` | I badrummet |
| 6 | `?step=6` | Där jackorna hänger |
| 7 | `?step=7` | I musikrummet |

Spela och skanna alla QR-koder på samma mobil i samma vanliga webbläsare. Framstegen sparas med `localStorage` och tidigare gåtor behöver vara lösta för att nästa ska visas. Starta om spelet med knappen längst ned.

## Provspela

Öppna `index.html` via en lokal webbserver, exempelvis med VS Code Live Server, och testa länkarna ovan. Provspela också på mobilen efter publicering.

Använd en tillfällig kod i det egna kassaskåpet. Spelets lösningar ligger i klientkoden och är inte hemliga om någon läser ett publikt repo. Testa kassaskåpets nya kod med öppen dörr och byt tillbaka efter juljakten.
