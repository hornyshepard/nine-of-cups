# Efecte vizuale: ReactDrops și Paper Shaders

18 Nov 2026 · de la Dumitru, două linkuri: „vezi cum putem îmbunătăți vizualul în aplicație”.

- https://github.com/crisjavr/reactdrops (am citit commitul `aed0014`, 16 Nov 2026)
- https://github.com/paper-design/shaders (am citit commitul `e7003a2`, 10 Nov 2026; npm `0.0.82`)

Ce urmează e analiza mea (Claude), făcută pe codul celor două repo-uri și pe aplicație rulată în demo, la lățime de telefon.

---

## 1. Pe scurt

- **ReactDrops e deja în aplicație.** Fundalul (Fluid Glass Gradient) vine din `client/vendor/reactdrops.js`. Pachetul are 738 KB, cu React, gsap și 13 componente, dar folosim una singură.
- **Paper Shaders e mai potrivit pentru clientul nostru.** E JavaScript simplu, fără React și fără dependențe, sub licență Apache 2.0. Se oprește singur când nu e pe ecran sau când aplicația e în fundal. Cu `speed: 0` desenează un singur cadru și apoi stă.
- **Limita reală e numărul de contexte WebGL.** Fiecare efect e un `<canvas>` cu context propriu, iar telefoanele (mai ales Safari pe iOS) permit puține. Regula pe care o propun: **cel mult două efecte vii deodată**, adică fundalul plus un efect pentru momentul important. Orice efect static se desenează o dată, se salvează ca imagine, iar contextul se închide.
- **Paleta rămâne una:** roz `#E05A9B` pe plum (`#0C0610`, `#160A1C`, vin `#6A0F44`, `#3A1238`). Toate efectele de mai jos se reglează doar în aceste culori. Fără metal, curcubeu sau culori pe suită.

## 2. Ce are fiecare repo, filtrat pentru Nine of Cups

### Paper Shaders (30 de efecte; am păstrat ce se potrivește)

| Efect | Ce face | Unde l-am pune |
|---|---|---|
| `GodRays` | raze de lumină din centru, cu o strălucire în mijloc | în spatele cărții, în clipa în care se întoarce |
| `SmokeRing` | un inel de fum colorat | în jurul pachetului de pe Today; ecranul de așteptare a citirii |
| `PulsingBorder` | un contur luminos care pulsează | pe cartea care se citește acum, cât vine textul |
| `FlutedGlass` (filtru pe imagine) | sticlă striată peste o imagine | „vălul” de pe cartea întoarsă, care se limpezește la citire |
| `PaperTexture` (filtru pe imagine) | hârtie, fibră, pliuri | textura fețelor pictate, desenată o singură dată |
| `GrainGradient` / `MeshGradient` | degradeu cu granulație, animat | înlocuitor ușor pentru fundal (fără React) |
| `Metaballs`, `DotOrbit` | bile care se unesc; puncte pe orbită | celebrarea de rang nou |

Nu se potrivesc: `LiquidMetal` (metal cromat), `HalftoneCmyk`, `Dithering`, `Heatmap`, `Voronoi`, `Spiral`. Sunt prea tehnice sau prea reci pentru o aplicație de tarot în catifea.

### ReactDrops

| Componentă | În pachetul nostru? | Unde ar merge |
|---|---|---|
| Fluid Glass Gradient | da, e fundalul | rămâne sau e înlocuit (vezi 3.6) |
| Fan Gallery (evantai cu fizică de arc, cărți împărțite, întoarse, ridicate la atingere) | da | evantaiul de la tragere: îi luăm valorile de mișcare |
| Liquid Glass Orb (stări: idle, gândește, răspunde) | da (cere gsap, care e în pachet) | „cărțile citesc” cât se așteaptă primul text |
| Liquid Glass Logo / Glass Slab Logo (sigla devine sticlă) | Liquid Glass Logo da, Glass Slab nu | primul ecran din onboarding, lansarea aplicației |
| Depth Field (imagini care ies din adânc și orbitează în jurul unui titlu) | nu | celebrarea de rang nou, cu cărțile văzute pe orbită |
| Fluid Agent Orb, Chromatic Surface | nu; sunt în cod, dar nu sunt publicate în registry | de urmărit, încă nu le folosim |

Licența ReactDrops ne permite să le includem în aplicație, dar nu să le redistribuim ca set de componente. Paper Shaders cere doar să păstrăm fișierele `LICENSE` și `NOTICE`.

## 3. Propuneri, în ordinea impactului

### 3.1 Clipa în care se întoarce cartea (cel mai mare câștig)
Acum cartea se întoarce cu o animație CSS pe fundalul obișnuit. Propun ca, timp de aproximativ 1,2 s, să apară în spatele ei un `GodRays` roz, cu strălucire în centru (`midIntensity`), care apoi se stinge. E un singur context, de scurtă durată, care se închide după aceea. E momentul pentru care oamenii deschid aplicația, așa că merită lumina.

### 3.2 Vălul de pe carte
Cartea apare întâi sub `FlutedGlass` (dungi verticale, `distortion` aproape de 1). Când începe să curgă textul cărții, `distortion` scade lin spre 0 și imaginea se limpezește. Așa citirea devine un gest vizual, nu doar text. Merge doar pe fețele pictate (`client/art/cards/`), deci după ce se termină lucrul la fețele cărților (vezi 4).

### 3.3 Așteptarea citirii
Până vine primul rând din stream, ecranul pare gol. Variante:
- `PulsingBorder` roz pe cartea care se citește, cu `pulse` lent și `smoke` mic. Se oprește când vine textul.
- sau Liquid Glass Orb (îl avem deja), în starea „gândește”, mic, sub cărți.

Recomand `PulsingBorder`: stă pe cartea însăși, iar un glob „AI” ar strica aerul de ritual.

### 3.4 Pachetul de pe Today și spatele cărților
Spatele cărții e acum o pată roz în CSS. Propun un `SmokeRing` sau un `GrainGradient` (forma `sphere`), desenat **o singură dată** cu `speed: 0`, salvat ca imagine (`canvas.toDataURL()`) și pus ca fundal pe toate spatele de cărți: în evantaiul de 9, la tăierea pachetului și pe Today. Spatele cărților capătă profunzime și granulație, iar pe ecran nu mai rulează niciun context WebGL. Pe Today, pachetul din centru ar putea avea în plus inelul viu, foarte lent.

### 3.5 Rangul nou
Acum un rang nou e doar un toast. Referința 4 din `docs/DESIGN-NOTES.md` (orbita) cere un moment întreg: titlul rangului în centru, iar cărțile văzute urcă din adânc și orbitează în jur. Depth Field din ReactDrops face exact asta, dar nu e în pachetul nostru, deci ar trebui adăugat. Varianta ușoară: `Metaballs` roz în spatele titlului, câteva secunde.

### 3.6 Fundalul: mai ușor
Fundalul arată bine, dar costă 738 KB de JavaScript pentru un singur efect. Asta contează la pornirea aplicației iOS. Două căi:
- **a.** refacem `vendor/reactdrops.js` doar cu ce folosim (Fluid Glass Gradient, plus Fan Gallery sau Liquid Glass Logo dacă le luăm). Tot vine cu React.
- **b.** trecem fundalul pe `MeshGradient` sau `GrainGradient` din Paper, cu aceleași culori. Asta înseamnă câțiva zeci de KB fără React, iar contextul WebGL al fundalului e același pe care îl folosesc și efectele din 3.1-3.3.

Recomand **b**, dacă la comparația una lângă alta fundalul arată la fel de bine. Dacă nu, **a**.

### 3.7 Evantaiul de la tragere
Fan Gallery are deja în pachet o mișcare cu arc: o carte atinsă se ridică și se îndreaptă, iar celelalte se dau la o parte. Nu propun să înlocuim evantaiul nostru (el face alegerea cărților), ci să-i luăm valorile de arc și efectul de „despărțire” la atingere.

## 4. Cum le punem fără să stricăm ce merge

- **Un singur fișier nou** `client/vendor/paper-shaders.js`, construit o dată cu esbuild, doar cu shaderele alese, plus `LICENSE` și `NOTICE`. Clientul rămâne fără pas de build.
- **Mișcare redusă:** niciun efect viu. Rămân doar imaginile statice (3.4) și CSS-ul de acum.
- **Fără WebGL:** aceeași cale ca fundalul de azi. Totul cade pe CSS.
- **Bugetul:** fundalul plus un singur efect de moment. Efectul se închide (`dispose()`) când se termină momentul.
- **Fața cărților** (`face()`, `.tcard`, `client/art/cards/`) e lucrată acum în altă sesiune. 3.2 și filtrul `PaperTexture` vin după ce lucrul acela e gata.

## 5. Pagina de probă (18 Nov 2026)
Gata: [`client/lab.html`](../../client/lab.html), cu serverul pornit la http://localhost:8880/lab.html. `app.js` nu o încarcă.

- Are 3.1, 3.2, 3.3 (ambele variante), 3.4, 3.5 și cele trei fundaluri din 3.6, în paleta noastră și pe fețele pictate din `client/art/cards/`.
- Paper Shaders e în [`client/vendor/paper-shaders.js`](../../client/vendor/paper-shaders.js): 80 KB, doar 7 shadere, versiunea fixată la 0.0.82. Licența și NOTICE sunt lângă el.
- Colțul din dreapta jos arată câte efecte WebGL rulează în pagină. După fiecare moment (raze, văl, contur, bile), efectul se închide, iar numărul scade la loc.

Ce am aflat din probă:
- **Spatele cărților desenate o dată** costă 30-90 ms (compilare și desen). După aceea nu mai rulează nimic. E cea mai ieftină îmbunătățire.
- **Vălul** merge bine: imaginea se limpezește lin. La final, shaderul e înlocuit cu o imagine simplă.
- **Conturul** trebuie așezat din dimensiunile reale ale cărții (marginile se calculează în cod). Altfel apare decalat.
- **Globul ReactDrops:** la oprire, rădăcina React trebuie închisă prin handle-ul primit de la `RD.mount(...).unmount()`. Dacă doar golim elementul, la a doua pornire nu mai apare nimic.
- **Într-o filă ascunsă**, browserul nu desenează deloc. Efectele pornesc doar când pagina e vizibilă, ceea ce în aplicație e chiar ce vrem.
- Pagina rulează trei fundaluri deodată, ca să le poți compara. E mai mult decât ar rula vreodată aplicația.

## 6. În aplicație (18 Nov 2026)
Dumitru: „toate”. Ce a intrat, în `client/fx.js` (legat în `app.js`):

| Propunere | Ales | Unde |
|---|---|---|
| 3.6 fundal | MeshGradient (Paper); ReactDrops nu se mai încarcă | tot timpul |
| 3.4 spatele cărților | fumul (inelul ca o cupă), desenat o dată | toate cărțile cu fața în jos |
| 3.1 raze | GodRays | la tragere, cât se întorc cărțile |
| 3.3 așteptare | conturul (PulsingBorder), nu globul: stă pe carte și nu cere ReactDrops | prima carte, până vine primul text |
| 3.2 văl | FlutedGlass | prima carte, dacă e pictată; se limpezește cu TITLE, GIST și CARD_1 |
| 3.5 rang nou | Metaballs, pe tot ecranul, 4,5 s sau la atingere | la `rank_up` |

Încă neintrate: 3.7 (mișcarea cu arc din Fan Gallery) și efectele pe întrebările de după citire (follow-ups).

**De știut:** `npm run ios:sync` copiază tot `client/`, deci și `lab.html` și `paper-shaders.js` ajung în aplicația iOS. Până se decide ce intră în aplicație, ori le scoatem la sincronizare, ori le ștergem după alegere.
