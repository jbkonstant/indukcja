/* Medycyna sądowa: ilustracje, lekcje, widżety, schematy, słownik, przypadki.
   Ilustracje są schematyczne – bez obrazów urazów i zwłok. */
window.SADOWA=(()=>{
Object.assign(ART.A,{
s_tag:()=>`<path d="M30 30h46l22 22v48a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" class="w"/><circle cx="40" cy="46" r="7" class="d"/><path d="M40 46q-18-22-6-36" class="oy"/><path d="M38 66h46M38 78h36M38 90h42" class="od" style="stroke-width:5"/>`,
s_clock:()=>`<circle cx="56" cy="62" r="40" class="w"/><circle cx="56" cy="62" r="32" class="l"/><path d="M56 62V40M56 62l16 10" class="od" style="stroke-width:6"/><circle cx="56" cy="62" r="5" class="d"/><rect x="90" y="18" width="12" height="58" rx="6" class="y"/><circle cx="96" cy="84" r="12" class="c"/><path d="M96 34v40" class="oc" style="stroke-width:5"/>`,
s_livor:()=>`<rect x="14" y="40" width="92" height="40" rx="20" class="w"/><path d="M18 64q42 14 84 0v4a20 20 0 0 1-20 12H38a20 20 0 0 1-20-12z" class="c"/><path d="M60 14v18M52 24l8 8 8-8" class="od" style="stroke-width:5"/><path d="M18 98h84" class="oy" style="stroke-width:6"/>`,
s_magnify:()=>`<circle cx="50" cy="50" r="30" class="w"/><circle cx="50" cy="50" r="22" class="l"/><path d="M72 72l30 30" class="oy" style="stroke-width:12"/><path d="M38 46q12-14 24 0" class="od" style="stroke-width:5"/><circle cx="50" cy="56" r="5" class="c"/>`,
s_bone:()=>`<path d="M34 28a12 12 0 1 0-6 20l46 46a12 12 0 1 0 20 6 12 12 0 1 0-6-20L42 34a12 12 0 0 0-8-6z" class="w"/><path d="M48 52l20 20" class="od" style="stroke-width:4"/><circle cx="96" cy="22" r="8" class="y"/>`,
s_bruise:()=>`<circle cx="60" cy="60" r="44" class="w"/><circle cx="52" cy="56" r="26" class="c" opacity=".85"/><circle cx="66" cy="66" r="18" class="d" opacity=".6"/><circle cx="76" cy="44" r="10" class="y"/>`,
s_blade:()=>`<path d="M20 98l58-58 12 12-58 58z" class="w"/><path d="M78 40l16-16a8 8 0 0 1 12 12L90 52z" class="y"/><path d="M28 104l52-52" class="od" style="stroke-width:3"/><path d="M14 30q16 2 22 18" class="oc" style="stroke-width:5"/>`,
s_skull:()=>`<path d="M60 14c-26 0-42 18-42 40 0 14 6 22 14 28v16a6 6 0 0 0 6 6h44a6 6 0 0 0 6-6V82c8-6 14-14 14-28 0-22-16-40-42-40z" class="w"/><circle cx="44" cy="56" r="10" class="d"/><circle cx="76" cy="56" r="10" class="d"/><path d="M60 66l-6 12h12z" class="d"/><path d="M48 92v12M60 92v12M72 92v12" class="od" style="stroke-width:4"/><path d="M66 18l-6 22 10 8" class="oc" style="stroke-width:4"/>`,
s_target:()=>`<circle cx="60" cy="60" r="44" class="w"/><circle cx="60" cy="60" r="32" class="l"/><circle cx="60" cy="60" r="20" class="y"/><circle cx="60" cy="60" r="8" class="c"/><path d="M8 60h22M90 60h22M60 8v22M60 90v22" class="od" style="stroke-width:4"/>`,
s_neck:()=>`<path d="M40 8h40v22q0 12 14 18v64H26V48q14-6 14-18z" class="l"/><path d="M36 56q24 10 48-6" class="oc" style="stroke-width:7"/><circle cx="60" cy="40" r="6" class="w"/><path d="M50 74h20M50 88h20" class="od" style="stroke-width:3"/>`,
s_wave:()=>`<path d="M60 10c-14 22-28 38-28 54a28 28 0 0 0 56 0c0-16-14-32-28-54z" class="l"/><path d="M48 66a12 12 0 0 0 12 12" class="o" style="stroke-width:5"/><path d="M8 104q13-10 26 0t26 0 26 0 26 0" class="od" style="stroke-width:5"/>`,
s_flame:()=>`<path d="M54 10c4 22-22 30-22 60a28 28 0 0 0 56 0c0-14-8-22-12-30-2 10-8 14-12 14 6-18 2-32-10-44z" class="c"/><path d="M60 66c-8 8-10 14-10 20a10 10 0 0 0 20 0c0-6-4-12-10-20z" class="y"/><path d="M96 20l-12 22h14l-12 22" class="od" style="stroke-width:5"/>`,
s_snow:()=>`<path d="M60 12v96M18 36l84 48M18 84l84-48" class="od" style="stroke-width:7"/><path d="M48 18l12 12 12-12M48 102l12-12 12 12" class="oy" style="stroke-width:5"/><circle cx="60" cy="60" r="12" class="l"/>`,
s_baby:()=>`<circle cx="60" cy="40" r="22" class="w"/><path d="M28 104c0-26 14-40 32-40s32 14 32 40z" class="l"/><circle cx="52" cy="40" r="3" class="d"/><circle cx="68" cy="40" r="3" class="d"/><path d="M54 50q6 5 12 0" class="od" style="stroke-width:3"/><path d="M60 18q6-8 12-2" class="oy" style="stroke-width:4"/>`,
s_shield:()=>`<path d="M60 10l40 14v30c0 28-18 46-40 56-22-10-40-28-40-56V24z" class="l"/><path d="M60 22l28 10v22c0 20-12 34-28 42z" class="w" opacity=".55"/><path d="M42 60l12 12 24-26" class="oy" style="stroke-width:7"/>`,
s_gavel:()=>`<rect x="30" y="20" width="44" height="22" rx="6" transform="rotate(35 52 31)" class="y"/><path d="M56 40l36 50" class="od" style="stroke-width:9"/><rect x="18" y="92" width="58" height="14" rx="5" class="w"/><path d="M14 106h68" class="oc" style="stroke-width:5"/>`,
s_dna:()=>`<path d="M40 10c0 30 40 30 40 50s-40 20-40 50" class="oc" style="stroke-width:7"/><path d="M80 10c0 30-40 30-40 50s40 20 40 50" class="oy" style="stroke-width:7"/><path d="M46 24h28M50 42h20M50 78h20M46 96h28" class="od" style="stroke-width:4"/>`,
s_kin:()=>`<circle cx="36" cy="30" r="12" class="l"/><circle cx="84" cy="30" r="12" class="c"/><circle cx="60" cy="84" r="14" class="y"/><path d="M36 42v18h48V42M60 60v10" class="od" style="stroke-width:5"/><path d="M14 104h92" class="oy" style="stroke-width:4"/>`,
s_glass:()=>`<path d="M30 14h60l-8 48a22 22 0 0 1-44 0z" class="w"/><path d="M33 34h54l-5 28a22 22 0 0 1-44 0z" class="y"/><path d="M60 84v20M40 106h40" class="od" style="stroke-width:7"/><circle cx="52" cy="48" r="3" class="w"/><circle cx="66" cy="40" r="2.5" class="w"/>`,
s_flask:()=>`<path d="M46 12h28v28l24 50a10 10 0 0 1-9 14H31a10 10 0 0 1-9-14l24-50z" class="w"/><path d="M34 74h52l10 18a6 6 0 0 1-5 8H29a6 6 0 0 1-5-8z" class="c"/><circle cx="52" cy="86" r="4" class="w"/><circle cx="68" cy="80" r="3" class="w"/><path d="M42 12h36" class="od" style="stroke-width:6"/>`,
s_breath:()=>`<rect x="34" y="20" width="44" height="80" rx="12" class="w"/><rect x="42" y="32" width="28" height="20" rx="4" class="d"/><text x="56" y="47" class="tx" font-size="11">0,5‰</text><circle cx="56" cy="76" r="9" class="y"/><path d="M78 30h18q10 0 10 10" class="oy" style="stroke-width:6"/>`
});
const SEC={'Śmierć i stwierdzenie zgonu':'s_tag','Wczesne znamiona śmierci i czas zgonu':'s_clock','Rozkład zwłok i artefakty pośmiertne':'s_magnify','Identyfikacja i sekcja zwłok':'s_bone','Otarcia, sińce i rany':'s_bruise','Zażyciowość obrażeń i ślady RKO':'s_magnify','Złamania i obrażenia narządów':'s_bone','Urazy głowy i mózgu':'s_skull','Obrażenia postrzałowe':'s_target','Uduszenie gwałtowne':'s_neck','Utonięcie i nurkowanie':'s_wave','Pożar, prąd i hipotermia':'s_flame','Noworodek i dzieciobójstwo':'s_baby','Przemoc wobec dzieci i obdukcja':'s_shield','Prawo karne a medycyna':'s_gavel','Genetyka sądowa':'s_dna','Ojcostwo i ślady biologiczne':'s_kin','Alkohol etylowy':'s_glass','Trucizny i narkotyki':'s_flask'};
Object.assign(ART.SEC,SEC);
const RULES=[[/plam\w* opadow|róże cmentarn|imbibicj/i,'s_livor'],[/stężeni\w* pośmiertn|oziębien|temperatur\w* (w odbytnicy|zwłok)|Henssge|czas zgonu|czas od zgonu/i,'s_clock'],[/hipoterm|Wiszniewsk|wychłodz|burrowing/i,'s_snow'],[/prąd|piorun|Lichtenberg|defibryl/i,'s_flame'],[/alkomat|wydychan/i,'s_breath'],[/alkohol|etanol|Widmark|‰|EtG|PEth/i,'s_glass'],[/metanol|glikol|tlenk\w* węgla|COHb|HbCO|fosforoorgan|pestycyd|heroin|kokain|amfetamin|THC|opioid|trucizn|zatrucie/i,'s_flask'],[/DNA|STR|chromosom|mtDNA|amelogenin|CODIS|haplotyp/i,'s_dna'],[/ojcostw/i,'s_kin'],[/postrzał|strzał|pocisk|GSR|Paltaufa|wlotow|wylotow|osmaleni|tatuaż/i,'s_target'],[/wisiel|powiesz|zadzierzgn|zadławien|bruzd|zagardl|Simona|Amussat|burking|asfiksj/i,'s_neck'],[/utonię|topiel|okrzem|skóra praczek|nurk|dekompres/i,'s_wave'],[/pożar|oparzen|ogni|bokserska|Curling/i,'s_flame'],[/noworod|dzieciobój|płod|pępowin|smółk|donoszen/i,'s_baby'],[/dzieck\w* maltretowan|potrząs|przemoc|obdukcj|Niebieskiej/i,'s_shield'],[/art\.|KK\b|KPK|uszczerb|prokurat/i,'s_gavel'],[/czaszk|mózg|krwiak|DAI|coup|wgłobien|Dureta/i,'s_skull'],[/rana|rany|cięt|kłut|nóż|noża/i,'s_blade'],[/siniec|sińc|otarci/i,'s_bruise'],[/złamani|kość|kości|żebr|miednic/i,'s_bone']];
const forCard=c=>{for(const [re,id] of RULES)if(re.test(c.q))return ART.svg(id);for(const [re,id] of RULES)if(re.test(c.q+' '+c.a))return ART.svg(id);return ART.svg(SEC[c.s]||'clipboard')};
const PATH=Object.keys(SEC);
const LESSONS=[
{
"s": "Śmierć i stwierdzenie zgonu",
"lead": "Śmierć to proces, a nie jedna chwila. Medyk sądowy musi umieć nazwać jego etapy, odróżnić zgon naturalny od gwałtownego i wiedzieć, kiedy i na jakiej podstawie wolno stwierdzić zgon.",
"key": [
"Agonia → śmierć kliniczna (odwracalna) → osobnicza (mózg) → biologiczna (cały organizm).",
"Śmierć gwałtowna = czynnik zewnętrzny → zawsze sekcja sądowo-lekarska.",
"Cechy śmierci gwałtownej: płynna krew, wybroczyny, obfite plamy opadowe, przekrwienie narządów.",
"Zgon stwierdzisz z: wczesnych znamion, obrażeń wykluczających przeżycie (ROLE) albo późnych znamion.",
"Szpital: 2 h odczekania przed przekazaniem zwłok; ZRM: asystolia > 20 min mimo RKO."
],
"c": [
[
"Etapy umierania",
"1. **Agonia** – stopniowe wygasanie funkcji. Ma trzy fazy: życie zredukowane (vita reducta), życie minimalne (vita minima – oddechu i tętna nie widać w zwykłym badaniu) i śmierć pozorną.\n2. **Śmierć kliniczna** – ustaje oddychanie i krążenie, chory jest nieprzytomny. Stan jest jeszcze odwracalny – to okno dla resuscytacji.\n3. **Śmierć osobnicza** – nieodwracalne ustanie czynności mózgu jako całości lub pnia mózgu. Od tej chwili nie ma obowiązku ratowania życia, a narządy można pobrać do przeszczepu.\n4. **Śmierć biologiczna** – obumiera cały organizm; rozpoczyna się autoliza i gnicie.\n\nCzas między śmiercią kliniczną a biologiczną to **okres interletalny**."
],
[
"Biochemia i reakcje suprawitalne",
"W umieraniu narasta kwasica, rosną mleczany, amoniak i hipoksantyna (rozpad puryn w niedotlenieniu).\n\nTkanki obumierają w różnym tempie, dlatego przez pewien czas odpowiadają na bodźce – to **reakcje interletalne (suprawitalne)**:\n\n| Reakcja | Na czym polega | Do kiedy\n| Objaw Zako | uderzenie w udo nad rzepką wywołuje falę skurczu mięśni | 1,5–2,5 h\n| Wałek idiomuskularny | zgrubienie mięśnia po uderzeniu w poprzek włókien | 2–3 h\n| Mięśnie mimiczne | skurcz po bodźcu elektrycznym | 5–8 h\n| Źrenica | reakcja na atropinę lub pilokarpinę w komorze przedniej | ok. 20 h\n\n> Te reakcje nie są odruchami – nie świadczą o życiu, tylko o tym, że od zgonu minęło niewiele czasu."
],
[
"Śmierć naturalna, gwałtowna i nagła",
"- **Naturalna** – skutek choroby lub starości.\n- **Gwałtowna** – skutek czynnika zewnętrznego (uraz, trucizna, ogień, prąd); okoliczności: zabójstwo, samobójstwo albo nieszczęśliwy wypadek. Zawsze wymaga sekcji sądowo-lekarskiej.\n- **Nagła** – zgon w ciągu sekund lub minut, bez agonii.\n\nW śmierci gwałtownej typowo stwierdza się:\n- **płynną krew** – stres i uraz uwalniają enzymy fibrynolityczne,\n- **wybroczyny** pod opłucną i nasierdziem (plamki Tardieu) i w spojówkach,\n- **wcześnie i intensywnie wykształcone plamy opadowe**,\n- **przekrwienie i obrzęk narządów**."
],
[
"Klasyfikacja zgonów nagłych",
"| Typ | Co widać w sekcji | Przykład\n| I | jednoznaczną, śmiertelną zmianę | pęknięty tętniak aorty, krwotok podpajęczynówkowy\n| II | wyraźną zmianę, która mogła zabić – trzeba ją potwierdzić | zaawansowana miażdżyca wieńcowa, marskość\n| III | zmianę drobną lub wątpliwą – przyczyna po wykluczeniu innych | wypadanie płatka mitralnego, mostek mięśniowy\n| IV | nic (sekcja ujemna) | kanałopatie (LQTS), migotanie komór, padaczka, zaburzenia elektrolitowe"
],
[
"Kiedy można stwierdzić zgon",
"Lekarz stwierdza zgon na podstawie **jednego z trzech** kryteriów:\n1. wczesne znamiona śmierci – plamy opadowe i stężenie pośmiertne,\n2. obrażenia wykluczające przeżycie (**ROLE**) – dekapitacja, rozczłonkowanie, zmiażdżenie, zwęglenie, ciężkie zniszczenie mózgowia,\n3. późne znamiona śmierci – rozkład lub zmiany utrwalające.\n\nZespół ratownictwa może stwierdzić zgon, gdy **asystolia trwa > 20 min mimo RKO**. W szpitalu po zgonie odczekuje się **2 godziny** przed przekazaniem zwłok, żeby pojawiły się pewne znamiona śmierci.\n\nŚmierć mózgu orzeka **jednomyślnie komisja dwóch specjalistów**: anestezjolog-intensywista (lub neonatolog) oraz neurolog (dziecięcy) albo neurochirurg."
]
],
"w": [
"s_stages"
]
},
{
"s": "Wczesne znamiona śmierci i czas zgonu",
"lead": "Wczesne znamiona śmierci pojawiają się w ciągu ok. 12 godzin i są głównym narzędziem do szacowania czasu zgonu na miejscu zdarzenia. Pewne są dwa: plamy opadowe i stężenie pośmiertne.",
"key": [
"Plamy opadowe: 1–2 h pojawiają się, 4–9 h pełne, do 6–8 h przemieszczają się całkowicie, po 15 h już nie.",
"Stężenie: 1–3 h twarz i dłonie, 6–8 h całe ciało, 8–10 h maksimum, ustępuje od 2. doby.",
"Oziębienie: ok. 0,5–1°C/h; czas ≈ 37 − T odbytnicy + 3; woda : powietrze : ziemia = 4 : 2 : 1.",
"Barwa plam: malinowa = CO, jasnoczerwona = HCN, czekoladowa = MetHb, zielonobrązowa = H₂S.",
"Rogówka mętnieje po 2–4 h przy otwartych powiekach."
],
"c": [
[
"Plamy opadowe",
"Po ustaniu krążenia krew spływa do naczyń najniżej położonych części ciała. Powstają sinofioletowe plamy – ale nie tam, gdzie ciało przylega do podłoża ani pod uciskającą odzieżą.\n\n| Czas od zgonu | Co się dzieje\n| 1–2 h | pierwsze plamy\n| 4–9 h | plamy w pełni wykształcone\n| do 6–8 h | po zmianie pozycji przemieszczają się całkowicie\n| 8–12 h | przemieszczają się częściowo\n| > 15 h | nie przemieszczają się (pod mocnym uciskiem mogą blednąć do ok. 36 h)\n| 24–48 h | imbibicja – barwnik przesyca tkanki\n\n> Plamy w dwóch niepasujących do siebie miejscach oznaczają, że zwłoki przeniesiono kilka godzin po zgonie."
],
[
"Co mówi barwa i nasilenie plam",
"| Barwa | Przyczyna\n| malinowa (karminowa) | tlenek węgla – karboksyhemoglobina\n| jasnoczerwona | cyjanowodór\n| czerwona, narządy sinowiśniowe | hipotermia\n| czekoladowobrunatna | methemoglobina (azotyny, chlorany, anilina)\n| zielonobrązowa | siarkowodór\n\n- **Skąpe plamy** – osoby wyniszczone, niedokrwiste, wykrwawione, po długiej agonii.\n- **Obfite plamy** – nagła śmierć osób w pełni sił, szczególnie w uduszeniu.\n- **Róże cmentarne** – odmiana plam za uszami przy długiej agonii i u noworodków."
],
[
"Stężenie pośmiertne",
"Po wyczerpaniu ATP mięśnie sztywnieją i lekko się skracają.\n\n| Czas | Etap\n| 1–3 h | mięśnie twarzy (najpierw żwacze) i dłoni\n| 6–8 h | pozostałe mięśnie; po przełamaniu stężenie wraca\n| 8–10 h | maksimum; po przełamaniu już nie wraca\n| od 2. doby (ok. 72 h) | ustępuje w kolejności powstawania\n\n**Szybciej** pojawia się po wysiłku, drgawkach, gorączce, w upale, przy małej masie mięśni. Ustępowanie zależy od enzymów lizosomalnych – w cieple jest szybsze. U niemowląt < 7. miesiąca stężenia nie ma.\n\n- **Stężenie kataleptyczne** – od razu, bez fazy zwiotczenia; utrwala pozycję sprzed zgonu.\n- **Stężenie cieplne** – denaturacja białek w ogniu; daje pozycję bokserską."
],
[
"Oziębienie zwłok",
"Ciało traci ciepło przez przewodzenie, konwekcję, promieniowanie i parowanie. Przez pierwsze ok. 2 h temperatura się nie zmienia (plateau), potem spada o ok. **0,5–1°C/h** przez 6–9 h.\n\n> Przybliżenie: **czas od zgonu (h) ≈ 37 − temperatura w odbytnicy + 3**. Dokładniej – nomogram Henssgego.\n\n- W wodzie zwłoki stygną 2 razy szybciej niż w powietrzu, w ziemi 2 razy wolniej (**4 : 2 : 1**).\n- Wolniej stygną: otyli, ubrani, ułożeni w pozycji skulonej.\n- Temperatura bywa wysoka po zgonie przy sepsie, drgawkach (tężec, strychnina), udarze cieplnym, krwotoku do pnia mózgu."
],
[
"Bladość i wysychanie",
"- **Bladość pośmiertna** – krew odpływa z wyżej położonych części ciała.\n- **Wysychanie** – najszybciej rogówka (mętnieje po 2–4 h przy otwartych oczach); na twardówce mogą powstać czarne pasma (tache noire).\n\nWysychanie pomaga, bo uwidacznia drobne przyżyciowe otarcia (stają się pergaminowate). Może też mylić: zaschnięte usta niemowlęcia po wymiotach imitują działanie substancji żrącej, a pasmo po kołnierzyku – zadzierzgnięcie."
]
],
"w": [
"s_tod",
"s_livorcol"
]
},
{
"s": "Rozkład zwłok i artefakty pośmiertne",
"lead": "Po wczesnych znamionach przychodzi rozkład – autoliza i gnicie – albo jedna z postaci utrwalenia zwłok. Ich znajomość chroni przed pomyleniem zmian pośmiertnych z obrażeniami.",
"key": [
"Autoliza = własne enzymy, gnicie = bakterie (pierwsza plama w prawym dole biodrowym, ok. 24 h).",
"Prawo Caspra: powietrze : woda : ziemia = 1 : 2 : 8.",
"Utrwalenie: woskowo-tłuszczowe (mokro, beztlenowo), mumifikacja (sucho, przewiewnie), torfowe (kwaśno).",
"Pseudokrwiak nadtwardówkowy w pożarze jest kruchy i gąbczasty – to nie EDH.",
"Zakrzep przylega do ściany (przyżyciowy), skrzep leży luźno (pośmiertny)."
],
"c": [
[
"Autoliza i gnicie",
"**Autoliza** to trawienie tkanek przez własne enzymy, bez bakterii – najszybciej w mózgu, wątrobie i nerkach.\n\n**Gnicie** to rozkład bakteryjny (m.in. Clostridium perfringens). Pierwsza zielona plama pojawia się w **prawym dole biodrowym po ok. 24 h** (sulfhemoglobina). Kolejne etapy:\n1. zmiana barwy,\n2. rozdęcie przez gazy gnilne,\n3. rozkład – pęcherze, złuszczanie naskórka,\n4. rozmiękanie narządów.\n\nGnicie przyspieszają ciepło (21–38°C), wilgoć, otyłość, sepsa i otwarte rany. Zwalniają je zimno, wykrwawienie, antybiotyki i niektóre trucizny. Ustaje < 0°C i > 48°C.\n\n> **Prawo Caspra**: ten sam stopień rozkładu osiąga się w tydzień na powietrzu, w 2 tygodnie w wodzie i w 8 tygodni w ziemi. Zeszkieletowanie w grobie – średnio po 3–4 latach."
],
[
"Postacie utrwalenia zwłok",
"| Postać | Warunki | Co się dzieje\n| Przeobrażenie tłuszczowo-woskowe | wilgoć, brak tlenu (woda, glina) | tłuszcze zmieniają się w mydła; częściej u otyłych\n| Strupieszczenie (mumifikacja) | sucho i przewiewnie (strych, piasek) | szybka utrata wody hamuje bakterie\n| Przeobrażenie torfowe | środowisko kwaśne, beztlenowe | kości się odwapniają, skóra garbuje"
],
[
"Artefakty ognia i krwi",
"- **Pęknięcia skóry od ognia** – płytkie, ze zwęgleniem w głębi, bez podbiegnięć; nie mylić z ranami ciętymi.\n- **Pseudokrwiak nadtwardówkowy** – „krwiak” z krwi wypoconej z kości czaszki w ogniu; jest kruchy i gąbczasty, a prawdziwy EDH to lity skrzep.\n- **Zakrzep vs skrzep** – zakrzep powstaje za życia, jest kruchy i przylega do ściany; skrzep jest pośmiertny, elastyczny, leży luźno.\n- **Kurze sadło** – żółte skrzepy przy przewlekłej chorobie.\n- **Płynna krew** – zgony nagłe i gwałtowne (utonięcie, prąd, uduszenie)."
],
[
"Uszkodzenia przez zwierzęta",
"- **Kot** w mieszkaniu – płytkie ubytki twarzy i palców.\n- **Mrówki** – liczne drobne, czarne, powierzchowne ubytki (kwas mrówkowy).\n- Zwierzęta wodne i owady – ubytki bez odczynu, o nieregularnych brzegach.\n\n> Wszystkie uszkodzenia pośmiertne łączy brak podbiegnięć krwawych i odczynu – to pozwala odróżnić je od obrażeń przyżyciowych."
]
],
"w": [
"s_decomp"
]
},
{
"s": "Identyfikacja i sekcja zwłok",
"lead": "Ustalenie tożsamości i sekcja to dwa podstawowe zadania medyka sądowego. Trzeba wiedzieć, które metody identyfikacji są pewne i kiedy stosuje się specjalne techniki sekcyjne.",
"key": [
"Pewne metody: DNA, uzębienie, linie papilarne, unikalne implanty.",
"Płeć z kośćca: miednica (ok. 95%) – kąt podłonowy < 90° u mężczyzn, > 90° u kobiet.",
"Sekcję sądową zleca prokurator lub sąd – rodzina nie może się sprzeciwić.",
"Próby wodne noworodka: Galena (płuca), Breslaua (żołądek i jelita).",
"Szyję w uduszeniu bada się na końcu (skrwawienie narządów)."
],
"c": [
[
"Metody identyfikacji",
"| Pewne | Poszlakowe\n| badanie DNA | rozpoznanie przez rodzinę\n| odontologia (uzębienie) | tatuaże, blizny, cechy szczególne\n| daktyloskopia | przedmioty osobiste i odzież\n| implanty z numerem seryjnym | superprojekcja zdjęcia na czaszkę\n\nZęby są wyjątkowo odporne (wytrzymują ok. 1000°C, wodę i rozkład). Ślady czerwieni wargowej bada **cheiloskopia**, rysy twarzy – **prozopologia**."
],
[
"Płeć i wiek z kośćca",
"Najlepiej określa płeć **miednica** (ok. 95%), sama czaszka – ok. 85–90%.\n\n| Cecha | Mężczyzna | Kobieta\n| Kąt podłonowy | ostry, < 90° | rozwarty, > 90°\n| Wcięcie kulszowe | wąskie | szerokie\n| Czaszka | masywna, wyraźne łuki brwiowe | gładka, delikatna\n\n> U dzieci płci z kośćca nie określisz – dymorfizm pojawia się w okresie dojrzewania."
],
[
"Sekcja sądowa a kliniczna",
"| | Sądowo-lekarska | Anatomopatologiczna\n| Zleca | prokurator lub sąd | szpital (dyrektor)\n| Podstawa | Kodeks postępowania karnego | przepisy o działalności leczniczej\n| Sprzeciw rodziny | bez znaczenia | możliwy\n| Kto wykonuje | biegły medyk sądowy, w obecności prokuratora | patomorfolog"
],
[
"Techniki specjalne",
"- **Próba na zator powietrzny** – przed wyjęciem narządów nakłuwa się prawą komorę pod wodą (urazy dużych żył, zabiegi na szyi i ginekologiczne, nurkowanie).\n- **Próba na odmę** – „kieszonka” ze skóry wypełniona wodą i nakłucie międzyżebrza.\n- **Zator tętnicy płucnej** – oglądany in situ, by go nie przemieścić.\n- **Skrwawienie narządów szyi** – w uduszeniu szyję preparuje się na końcu, po spłynięciu krwi.\n- **Technika lubelska** – warstwowe nacięcia mięśni grzbietu i kończyn w poszukiwaniu głębokich wylewów (pobicia, wypadki).\n- **Dostęp tylny do kręgosłupa** – podejrzenie urazu rdzenia."
],
[
"Sekcja noworodka",
"- **Próba płucna (Galena)** – płuca pływają = noworodek oddychał. Fałszywie dodatnia przy gniciu (próba Ebera wykrywa amoniak) i sztucznej wentylacji; fałszywie ujemna po zachłyśnięciu wodami płodowymi.\n- **Próba żołądkowo-jelitowa (Breslaua)** – powietrze w żołądku: przeżył 1–2 h; w jelicie cienkim: 6–12 h; w grubym: 12–24 h.\n- **Cięcie koszyczkowe** – otwarcie czaszki wzdłuż szwów, by zachować sierp i namiot.\n- **Jądro Béclarda** (dolna nasada kości udowej) ok. 5 mm – noworodek donoszony."
]
],
"w": []
},
{
"s": "Otarcia, sińce i rany",
"lead": "Opis obrażeń to język opinii sądowo-lekarskiej. Z otarcia, sińca czy rany można odczytać narzędzie, kierunek i siłę urazu, a z ich rozmieszczenia – czy ofiara się broniła.",
"key": [
"Uraz = zadziałanie energii; obrażenie = jego skutek.",
"Zrolowany naskórek pokazuje koniec otarcia (kierunek ruchu narzędzia).",
"Siniec żółty ma > 18 h (u dzieci > 24 h); dokładnie go nie wydatujesz.",
"Rana cięta: długość > głębokość; kłuta: głębokość ≫ długość; tłuczona: mostki tkankowe.",
"Obrażenia obronne – grzbiety rąk i przedramion; złamanie bokserskie – napastnik."
],
"c": [
[
"Uraz i obrażenie",
"- **Uraz** – zadziałanie szkodliwej energii; **obrażenie** – jego widoczny skutek.\n- **Uraz bezpośredni** – obrażenie w miejscu zadziałania; **pośredni** – energia przenosi się dalej (np. upadek na potylicę daje stłuczenie płatów czołowych).\n- **Czynny** – narzędzie w ruchu uderza w ciało; **bierny** – ciało w ruchu uderza o przeszkodę."
],
[
"Otarcia naskórka",
"Otarcie przyżyciowe jest wilgotne i pokrywa się strupem; pośmiertne – suche, brunatne i pergaminowate.\n\nNa końcu otarcia **zbiera się zrolowany naskórek** – wskazuje kierunek, w którym przesuwało się narzędzie. Otarcia sztancowe odwzorowują wzór narzędzia (bieżnik, zderzak).\n\n| Czas | Etap gojenia\n| 2–18 h | strup\n| 30–72 h | odnowa nabłonka\n| 5–12 dni | ziarninowanie\n| od 12. dnia | cofanie się nabłonka i ziarniny"
],
[
"Sińce",
"Wielkość sińca zależy nie tyle od siły, co od tkanki (luźna krwawi bardziej), wieku, otyłości i leków (przeciwkrzepliwe, SSRI).\n\n- **Siniec pasmowaty** – dwie równoległe smugi z jasnym środkiem: obłe narzędzie (pałka, rurka).\n- **Sińce po opuszkach palców** – silny chwyt (ramiona, szyja, wewnętrzna strona ud).\n- **Krwiaki okularowe** – złamanie przedniego dołu czaszki; **objaw Battle'a** – środkowego.\n\nBarwa zmienia się od czerwonej przez sinoniebieską i zieloną (biliwerdyna) do żółtej (bilirubina).\n\n> Żółty siniec ma najpewniej > 18 h (u dzieci > 24 h). Dokładnego wieku sińca nie da się ustalić."
],
[
"Rodzaje ran",
"| Rana | Narzędzie | Cechy\n| cięta | ostra krawędź | równe brzegi, ostre kąty, długość > głębokość, obfite krwawienie\n| kłuta | ostry szpic | mała rana, głęboki kanał, ryzyko uszkodzenia narządów\n| rąbana | ciężkie, ostre (siekiera) | równe brzegi z otarciem, często przecięta kość\n| tłuczona | tępe | nierówne, zasinione brzegi, mostki tkankowe w dnie\n| miażdżona | tępe, duża siła | rozległe zniszczenie tkanek\n| szarpana | tępe, stycznie z rwaniem | odwarstwione płaty skóry\n| kąsana | zęby | łukowate ślady, odwzorowanie uzębienia"
],
[
"Obrażenia obronne i napastnika",
"- **Obronne** – na grzbietach rąk i przedramion (osłanianie głowy); rany cięte na dłoniach to próba chwycenia ostrza.\n- **Ofensywne** – u napastnika: złamanie bokserskie (szyjka V kości śródręcza), otarcia knykci.\n- **Uraz szarpacza** – oderwanie ścięgna zginacza głębokiego palca, gdy ofiara wyrywa się z chwytu.\n- **Asekuracyjne** – upadek na wyciągniętą rękę (FOOSH): złamanie Collesa, łódeczkowatej."
]
],
"w": [
"s_wounds",
"s_bruise"
]
},
{
"s": "Zażyciowość obrażeń i ślady RKO",
"lead": "Najważniejsze pytanie przy każdym obrażeniu brzmi: czy powstało za życia? Od odpowiedzi zależy kwalifikacja całego zdarzenia. Trzeba też umieć rozpoznać obrażenia jatrogenne po resuscytacji.",
"key": [
"Dowody zażyciowości: odczyn i gojenie, podbiegnięcia, krwotok, zachłyśnięcie krwią, zatory.",
"Pierwsze minuty: serotonina (~10 min), histamina (20–30 min).",
"Po RKO: złamania żeber II–VII z przodu, ślady defibrylacji, uszkodzenia wątroby z małym krwawieniem.",
"Pośmiertne podbiegnięcia są skąpe nawet przy dużym urazie."
],
"c": [
[
"Dowody zażyciowości",
"- odczyn zapalny i gojenie,\n- podbiegnięcia krwawe w brzegach rany,\n- krwotok (zewnętrzny lub do jam ciała),\n- zachłyśnięcie krwią – „płuco lamparcie”,\n- zatory: powietrzny, tłuszczowy, szpikowy – materiał musiał dotrzeć do płuc z krwią,\n- połknięta krew lub sadza."
],
[
"Markery w ranie",
"| Czas od zranienia | Marker\n| ok. 10 min | serotonina\n| 20–30 min | histamina\n| < 30 min | fibronektyna, TNF-α, katepsyna D\n| ok. 1 h | ATP-aza\n| ok. 2 h | aminopeptydaza\n| ok. 4 h | kwaśna fosfataza\n| ok. 8 h | fosfataza alkaliczna"
],
[
"Obrażenia po resuscytacji",
"- **Złamania żeber II–VII** w odcinkach przednich, częściej po lewej, i mostka.\n- **Defibrylacja** – okrągłe ogniska elektrokoagulacji pod obojczykiem prawym i z boku klatki.\n- **Rękoczyn Heimlicha** – pęknięcia wątroby, śledziony, żołądka.\n- **Intubacja do przełyku** – rozdęcie lub pęknięcie żołądka.\n\n> Obrażenia narządów po RKO dają mało krwi, bo powstały przy braku krążenia."
],
[
"Następstwa urazów",
"- **Wczesne** – wstrząs, krwiak, odma, zachłyśnięcie, zatory.\n- **Podostre i późne** – zakażenie, sepsa, zespół zmiażdżenia (rabdomioliza → niewydolność nerek), zachłystowe zapalenie płuc (zespół Mendelsona), zatorowość płucna."
]
],
"w": []
},
{
"s": "Złamania i obrażenia narządów",
"lead": "Kształt złamania zdradza mechanizm urazu: kierunek siły, jej rodzaj i często pozycję ofiary. Podobnie typowe miejsca pęknięć narządów wynikają z fizyki hamowania.",
"key": [
"Klin Messerera: podstawa po stronie ucisku, wierzchołek po stronie rozciągania.",
"Złamanie spiralne = siła skrętna; wzdłużno-rozszczepienne = kompresja osiowa.",
"Jefferson – C1, skok do płytkiej wody; Chance – pas biodrowy; złamanie wisielca – C2.",
"Aorta pęka w cieśni (za lewą t. podobojczykową).",
"Klatka cepowata: ≥ 3 żebra złamane w ≥ 2 miejscach."
],
"c": [
[
"Złamania kości długich",
"Kość lepiej znosi ściskanie niż rozciąganie, dlatego pęka po stronie rozciąganej.\n\n| Złamanie | Mechanizm\n| zgięciowe z klinem Messerera | siła prostopadła do trzonu (np. zderzak)\n| spiralne | skręcenie\n| wzdłużno-rozszczepienne | ucisk wzdłuż osi kości (kolano o deskę rozdzielczą)\n\n> Podstawa klina Messerera leży po stronie, w którą uderzyła siła, a wierzchołek wskazuje kierunek jej działania."
],
[
"Kręgosłup",
"- **Whiplash** – najechanie od tyłu: przeprost, potem zgięcie szyi; uszkodzenie tkanek miękkich.\n- **Złamanie Jeffersona** – rozerwanie C1 przy ucisku osiowym (skok do płytkiej wody); kanał się poszerza, rdzeń zwykle cały.\n- **Złamanie zęba obrotnika** – najczęściej typ II, u podstawy; niestabilne.\n- **Złamanie wisielca** – C2; w powieszeniu tylko przy dużym spadku (egzekucja), w samobójczym prawie nigdy.\n- **Złamanie Chance'a** – poprzeczne złamanie kręgu L1–L2 przy zgięciu na pasie biodrowym."
],
[
"Klatka piersiowa i miednica",
"- Przy zgniataniu klatki żebra łamią się **z dala od miejsca ucisku** (w liniach pachowych), odłamy wyginają się na zewnątrz.\n- **Klatka cepowata** – ≥ 3 sąsiednie żebra złamane w ≥ 2 miejscach: ruchy paradoksalne.\n- **Miednica** – kompresja boczna (najczęstsza; uszkodzenie pęcherza i cewki), „otwarta księga” (rozejście spojenia, krwotok zaotrzewnowy), ścinanie pionowe (upadek z wysokości)."
],
[
"Narządy wewnętrzne",
"- **Aorta** pęka w cieśni, tuż za lewą tętnicą podobojczykową – rozerwanie od środka przy gwałtownym skoku ciśnienia i hamowaniu.\n- **Urazy inercyjne** – naderwania w miejscach umocowania narządów (wnęki płuc, więzadło sierpowate wątroby, krezka).\n- **Wątroba i śledziona** – pęknięcia z krwotokiem, czasem dwuczasowe (podtorebkowy krwiak pęka później)."
]
],
"w": [
"s_messerer"
]
},
{
"s": "Urazy głowy i mózgu",
"lead": "Urazy głowy to najczęstsza przyczyna zgonów pourazowych. Złamania czaszki mówią o narzędziu i kolejności ciosów, a typ krwiaka i ognisk stłuczenia – o mechanizmie: cios czy upadek.",
"key": [
"Puppe: późniejsze złamanie kończy się na wcześniejszym.",
"Linia kapeluszowa: powyżej – raczej cios, poniżej – raczej upadek.",
"Coup = pod miejscem uderzenia (cios); contre-coup = naprzeciwko (upadek).",
"EDH: t. oponowa środkowa, soczewka, nie przekracza szwów, okres przejaśnienia.",
"SDH: żyły mostowe, sierp, przekracza szwy; DAI – siły rotacyjne, śpiączka od razu."
],
"c": [
[
"Złamania sklepienia czaszki",
"| Złamanie | Typowe narzędzie\n| linijne | szerokie tępe narzędzie, upadek na płaskie podłoże\n| wieloodłamowe (promieniste) | duża siła na dużej powierzchni\n| wgłobione | mała powierzchnia, duża siła (obuch młotka)\n| tarasowate | tępa krawędź uderzająca skośnie\n| przedziurawiające | pocisk, ostre narzędzie\n\n> **Reguła Puppego** – szczelina późniejszego złamania kończy się na szczelinie wcześniejszego. Dzięki temu można ustalić kolejność ciosów.\n\n**Linia kapeluszowa** – obrażenia powyżej najszerszego obwodu głowy przemawiają raczej za ciosem, poniżej – za upadkiem."
],
[
"Złamania podstawy czaszki",
"- **Pierścieniowate** wokół otworu wielkiego – upadek z wysokości na nogi lub pośladki.\n- **Zawiasowe (poprzeczne)** – silny cios w bok głowy; przez doły środkowe.\n- Objawy: krwiaki okularowe, objaw Battle'a, wyciek płynu mózgowo-rdzeniowego z nosa lub ucha."
],
[
"Stłuczenia mózgu",
"- **Coup** – ognisko pod miejscem uderzenia: nieruchoma głowa uderzona narzędziem (cios).\n- **Contre-coup** – ognisko po przeciwnej stronie: głowa w ruchu uderza o przeszkodę (upadek). Typowo bieguny czołowe i skroniowe po upadku na potylicę.\n- **Stłuczenia ślizgowe** – drobne wylewy na górnej powierzchni półkul przy urazach rotacyjnych.\n- **Rozlane uszkodzenie aksonalne (DAI)** – siły ścinające przy przyspieszeniu kątowym; chory jest od razu głęboko nieprzytomny; w mikroskopie buławki retrakcyjne i β-APP."
],
[
"Krwiaki wewnątrzczaszkowe",
"| | Nadtwardówkowy (EDH) | Podtwardówkowy (SDH) | Podpajęczynówkowy (SAH)\n| Źródło | t. oponowa środkowa | żyły mostowe | tętniaki, uraz\n| Kształt | soczewka | sierp | w bruzdach i zbiornikach\n| Szwy czaszki | nie przekracza | przekracza | –\n| Przebieg | szybki, okres przejaśnienia | ostry, podostry lub przewlekły | „najgorszy ból głowy w życiu” (tętniak)"
],
[
"Wgłobienia",
"Rosnący krwiak lub obrzęk przesuwa mózg:\n- zakręt obręczy pod sierp,\n- hak hipokampa we wcięcie namiotu (ucisk n. III – szeroka źrenica),\n- migdałki móżdżku w otwór wielki (ucisk pnia, zatrzymanie oddechu).\n\n**Krwotoki Dureta** – płomykowate wylewy w śródmózgowiu i moście przy wgłobieniu podnamiotowym."
]
],
"w": [
"s_hematoma"
]
},
{
"s": "Obrażenia postrzałowe",
"lead": "Z rany postrzałowej można odczytać, z której strony padł strzał, z jakiej odległości i czy to raczej samobójstwo, czy zabójstwo. Kluczowe jest odróżnienie wlotu od wylotu i elementów stałych od zmiennych.",
"key": [
"Wlot: ubytek tkanki, rąbek otarcia i zabrudzenia (stałe); osmalenie i tatuaż (zmienne).",
"Przystawienie: obrażenie sztancowe, rana gwiazdkowata nad kością, objaw Paltaufa.",
"Do ok. 30 cm osmalenie + tatuaż; 30–100 cm tylko tatuaż; > 1 m żadne z nich.",
"Kość płaska: lejek rozszerza się w kierunku lotu pocisku.",
"Pocisku nie chwytaj metalem, kanału nie sonduj."
],
"c": [
[
"Rana wlotowa",
"Wlot jest zwykle okrągły lub owalny, z **ubytkiem tkanki**, nieco mniejszy od kalibru.\n\n**Elementy stałe** (zawsze):\n- rąbek otarcia – pocisk ociera naskórek,\n- rąbek zabrudzenia – smar i zanieczyszczenia z pocisku (może go zabraknąć przy strzale przez ubranie).\n\n**Elementy zmienne** (zależą od odległości):\n- strefa osmalenia – sadza,\n- tatuaż prochowy – niespalone ziarna prochu wbite w skórę.\n\n**Objaw Paltaufa** – malinowe zabarwienie tkanek wokół wlotu od tlenku węgla z gazów prochowych (strzał z przystawienia lub z bardzo bliska)."
],
[
"Rana wylotowa i typy ran",
"Wylot jest nieregularny, często szczelinowaty, **bez ubytku tkanki i bez rąbka zabrudzenia**; zwykle większy od wlotu.\n\n- **Przestrzałowa** – wlot, kanał, wylot.\n- **Ślepa** – pocisk zostaje w ciele.\n- **Styczna** – rynna w skórze bez osobnego wlotu i wylotu.\n\nW kości płaskiej otwór rozszerza się lejkowato w kierunku lotu pocisku – po stronie wewnętrznej przy wlocie, zewnętrznej przy wylocie."
],
[
"Odległość strzału",
"| Odległość | Co widać\n| przystawienie (0 cm) | obrażenie sztancowe od lufy, rana gwiazdkowata nad kością, objaw Paltaufa, sadza w głębi kanału\n| bezpośrednie pobliże (do ok. 30 cm) | osmalenie i tatuaż prochowy\n| pobliże względne (30–100 cm) | sam tatuaż prochowy\n| oddal (> 1 m) | tylko rana z rąbkami otarcia i zabrudzenia"
],
[
"Samobójstwo czy zabójstwo",
"Za samobójstwem przemawiają: jeden strzał z przystawienia w typowe miejsce (skroń, usta, okolica serca), odsłonięta skóra, brak obrażeń obronnych, broń w pobliżu (zaciśnięta w dłoni w ok. 20% przypadków).\n\nPozostałości powystrzałowe (**GSR**) na dłoniach i wsteczny rozprysk krwi (**backspatter**) pomagają wskazać strzelającego.\n\n> Zabezpieczenie dowodów: pocisku nie chwyta się metalową pęsetą (zniszczyłaby ślady gwintu lufy), a kanału rany nie sonduje się – tworzy fałszywe kanały."
]
],
"w": [
"s_gun"
]
},
{
"s": "Uduszenie gwałtowne",
"lead": "Uduszenie gwałtowne obejmuje ucisk na szyję, zamknięcie otworów oddechowych i unieruchomienie klatki piersiowej. Najważniejsze jest odróżnienie powieszenia od zadzierzgnięcia i rozpoznanie zażyciowości bruzdy.",
"key": [
"Powieszenie – ciężar ciała, prawie zawsze samobójstwo; zadzierzgnięcie – ręce sprawcy; zadławienie – tylko zabójstwo.",
"Utrata przytomności po 5–10 s ucisku naczyń szyi.",
"Bruzda wisielcza: skośna, przerwana pod węzłem, najgłębsza naprzeciw węzła.",
"Zażyciowość: wylewy w mięśniach szyi, objawy Simona, Amussata, Martina.",
"Zadławienie: ślady paznokci, złamania krtani i gnykowej, liczne wybroczyny."
],
"c": [
[
"Rodzaje zagardlenia",
"| | Powieszenie | Zadzierzgnięcie | Zadławienie\n| Co zaciska | ciężar ciała | ręce sprawcy przez pętlę | ręka, przedramię\n| Okoliczności | prawie zawsze samobójstwo | prawie zawsze zabójstwo | tylko zabójstwo\n| Główny mechanizm | ucisk tętnic szyjnych i kręgowych | ucisk żył i dróg oddechowych | ucisk żył i dróg oddechowych\n\nWspólne objawy zagardlenia: przekrwienie i sinica twarzy, wybroczyny w spojówkach i skórze twarzy, plamki Tardieu pod opłucną i nasierdziem."
],
[
"Przebieg w czasie",
"- 5–10 s – utrata przytomności,\n- ok. 1 min – drgawki,\n- 1–2,5 min – ustają ruchy oddechowe,\n- kilka minut – ustaje czynność serca."
],
[
"Bruzda: powieszenie a zadzierzgnięcie",
"| Cecha | Powieszenie | Zadzierzgnięcie\n| Przebieg | skośny, wznosi się ku węzłowi | poziomy\n| Ciągłość | przerwana pod węzłem (bruzda otwarta) | zwykle zamknięta\n| Głębokość | najgłębsza naprzeciw węzła | równa na całym obwodzie\n| Położenie | wysoko, nad krtanią | na wysokości krtani lub niżej\n| Obrażenia krtani | rzadziej | częściej\n\n**Bruzda rzekoma** powstaje bez pętli – od fałdu skóry lub kołnierzyka."
],
[
"Dowody zażyciowości powieszenia",
"- **wylewy w mięśniach szyi** (ok. 80%), zwłaszcza przy przyczepach MOS,\n- **objaw Simona** – wylewy na przednich powierzchniach krążków lędźwiowych,\n- **objaw Amussata** – poprzeczne pęknięcia błony wewnętrznej tętnic szyjnych,\n- **objaw Martina** – wybroczyny w przydance tętnic szyjnych,\n- złamania chrząstek krtani – tylko z podbiegnięciem krwawym.\n\nPlamy opadowe u wisielca układają się na nogach i dłoniach („rękawiczki i skarpetki”)."
],
[
"Zadławienie i inne postacie",
"- **Zadławienie** – otarcia półksiężycowate od paznokci, podbiegnięcia, mnogie złamania krtani i kości gnykowej, liczne wybroczyny, ślady walki.\n- **Zamknięcie otworów oddechowych** – ręką, poduszką; u dorosłych zostawia ślady na wargach i dziąsłach.\n- **Burking** – siadanie na klatce ofiary z zatykaniem ust i nosa.\n- **Asfiksja pozycyjna** – pozycja, z której ofiara nie może się uwolnić i w której nie może oddychać.\n- **Asfiksja restrykcyjna** – zgon osoby skrajnie pobudzonej (excited delirium) obezwładnionej twarzą do ziemi.\n- **Worek foliowy, CO₂ w silosach i kadziach** – sekcja bywa nieswoista, kluczowe są okoliczności."
]
],
"w": [
"s_furrow"
]
},
{
"s": "Utonięcie i nurkowanie",
"lead": "Utonięcie rozpoznaje się z sumy objawów – żaden pojedynczy nie jest absolutny. Trzeba też wiedzieć, jak zwłoki zachowują się w wodzie i czym różni się tonięcie w wodzie słodkiej i słonej.",
"key": [
"Fazy: niespodziewane wdechy → opór → oddechy wodą → drgawki → oddechy końcowe.",
"Grzybek piany, płuca „stojące”, plamki Paltaufa, objaw Wydlera.",
"Najbardziej swoiste: wylewy do kości skalistej i płyn w zatoce klinowej.",
"Okrzemki dowodzą utonięcia tylko w narządach krążenia dużego.",
"Skóra praczek mówi o czasie w wodzie, nie o utonięciu."
],
"c": [
[
"Fazy tonięcia",
"1. niespodziewane, odruchowe wdechy wody,\n2. świadomy opór – wstrzymanie oddechu,\n3. głębokie oddechy wodą,\n4. drgawki z niedotlenienia,\n5. oddechy końcowe i zgon – zwykle po 4–6 minutach (w zimnej wodzie później)."
],
[
"Objawy sekcyjne utonięcia",
"- **Grzybek piany** – biała, drobnopęcherzykowa piana z ust i nosa (nieswoisty),\n- **ostra rozedma wodna** („płuca stojące”) – wypełniają klatkę, mają odciski żeber i zostawiają dołek po palcu,\n- **plamki Paltaufa** – duże, rozmyte wybroczyny podopłucnowe,\n- **objaw Wydlera** – spieniona treść w żołądku,\n- **wylewy do kości skalistej** i **płyn w zatoce klinowej** – najbardziej swoiste,\n- **różnica barwy błony wewnętrznej aorty i pnia płucnego** – hemoliza z wchłoniętej wody.\n\n> **Okrzemki** (glony krzemowe) dowodzą utonięcia, gdy znajdzie się je w narządach krążenia dużego – szpiku kości udowej, nerkach, wątrobie. W samych płucach niczego nie dowodzą."
],
[
"Zwłoki w wodzie",
"Zwłoki układają się grzbietem do góry z opuszczoną głową – plamy opadowe są na twarzy, głowie i kończynach. Wypływają po kilku dniach (w ciepłej wodzie po 1–3 dniach), szybciej u otyłych.\n\n**Skóra praczek** – reguła trójek:\n| Czas w wodzie | Zmiana\n| ok. 3 h | pomarszczone opuszki\n| ok. 6 h | całe dłonie\n| ok. 3 doby | cała dłoń i stopa\n| ok. 6 dób | naskórek się oddziela\n| ok. 3 tygodni | naskórek schodzi jak rękawiczka"
],
[
"Woda słodka i słona",
"| | Słodka | Słona\n| Kierunek wody | z płuc do krwi | z krwi do płuc\n| Krew | hiperwolemia, hiponatremia, hemoliza | hipowolemia, hipernatremia\n| Mechanizm zgonu | hiperkaliemia → migotanie komór | masywny obrzęk płuc, niedotlenienie"
],
[
"Nurkowanie",
"- **Choroba dekompresyjna** – zbyt szybkie wynurzanie, azot uwalnia się pęcherzykami do tkanek i krwi.\n- **Barotrauma płuc** – wynurzanie ze wstrzymanym oddechem: odma, rozedma śródmiąższowa, zator powietrzny.\n- Podejrzenie zatoru powietrznego wymaga próby na zator **przed** wyjęciem narządów."
]
],
"w": [
"s_washer"
]
},
{
"s": "Pożar, prąd i hipotermia",
"lead": "Obrażenia termiczne i elektryczne mają cechy, które pozwalają ocenić, czy ofiara żyła w czasie zdarzenia. Hipotermia daje nieliczne, ale charakterystyczne objawy, które łatwo przeoczyć.",
"key": [
"Dowody, że ofiara żyła w pożarze: sadza w drogach oddechowych i żołądku, wysokie HbCO, „kurze łapki”.",
"Pozycja bokserska nie świadczy o walce – to skurcz cieplny mięśni.",
"Znamię prądowe – guzek odwzorowujący elektrodę; piorun – figury Lichtenberga.",
"Prąd zmienny zabija migotaniem komór; piorun – asystolią.",
"Hipotermia: jasnoczerwone plamy, plamki Wiszniewskiego, paradoksalne rozbieranie."
],
"c": [
[
"Oparzenia",
"| Stopień | Co uszkodzone | Wygląd\n| I | naskórek | rumień, ból\n| II A | naskórek i powierzchowna skóra właściwa | pęcherze, silny ból\n| II B | głęboka skóra właściwa | blade, mało bolesne, goi się z blizną\n| III | cała skóra | sucha, twarda, szarobrunatna martwica\n| IV | tkanki głębokie | zwęglenie\n\nPośmiertnie oparzenia nie dają odczynu zapalnego, a pęcherze zawierają powietrze lub mało białka."
],
[
"Ofiara pożaru – żyła czy nie?",
"**Dowody zażyciowości**:\n- sadza w krtani, tchawicy, oskrzelach, przełyku i żołądku,\n- HbCO ≥ 50% (bezsporny dowód),\n- **„kurze łapki”** – jasne pasma w kącikach oczu od zaciskania powiek,\n- obrzęki i pęcherze z odczynem.\n\n**Zmiany pośmiertne**, które nie dowodzą przemocy:\n- **pozycja bokserska** – skurcz cieplny silniejszych zginaczy,\n- pęknięcia skóry od ognia,\n- pseudokrwiak nadtwardówkowy,\n- złamania kości od żaru („perły kostne”).\n\nNa miejscu ofiary giną najczęściej od CO lub cyjanowodoru, w szpitalu – od zakażenia i zapalenia płuc. U oparzonych może powstać krwawiące owrzodzenie żołądka (Curlinga)."
],
[
"Porażenie prądem i piorunem",
"| | Prąd techniczny | Piorun\n| Ślad na skórze | znamię prądowe – szarobiały guzek w kształcie elektrody | figury Lichtenberga (drzewkowate, przemijające)\n| Mechanizm zgonu | migotanie komór (prąd zmienny) | asystolia, porażenie ośrodka oddechowego\n| Mikroskop | wydłużone jądra komórek ułożone jak „łany zboża” | oparzenia, nadtopienie metali\n\n> Znamię prądowe jest patognomoniczne, ale bywa niewielkie – trzeba go szukać na dłoniach i stopach."
],
[
"Hipotermia",
"Objawy sekcyjne są nieliczne:\n- jasnoczerwone plamy opadowe,\n- **plamki Wiszniewskiego** – krwotoczne nadżerki śluzówki żołądka,\n- wakuolizacja nabłonka tarczycy, mało glikogenu w wątrobie,\n- przebarwienia maziówki kolan, ostre zapalenie trzustki.\n\nZachowania typowe w hipotermii:\n- **paradoksalne rozbieranie się** – rozszerzenie naczyń skóry daje uczucie gorąca,\n- **terminal burrowing** – wciskanie się w ciasne miejsca (szafa, pod łóżko).\n\nNie należy tego mylić z napaścią seksualną ani z „ukryciem zwłok”."
]
],
"w": [
"s_burnvital"
]
},
{
"s": "Noworodek i dzieciobójstwo",
"lead": "W sprawach o dzieciobójstwo biegły odpowiada na serię pytań: czy płód był zdolny do życia, czy urodził się żywy, jak długo żył i co spowodowało zgon. Bada też matkę – czy i kiedy rodziła.",
"key": [
"Art. 149 KK: matka zabija dziecko w okresie porodu pod wpływem jego przebiegu.",
"Donoszenie: 46–54 cm, 2500–4500 g, paznokcie za opuszki, bruzdy na całych stopach.",
"Przedgłowie przekracza szwy; krwiak podokostnowy – nie.",
"Maceracja = śmierć przed porodem.",
"Smółka w 2–3 h, kikut pępowiny odpada po 5–9 dniach."
],
"c": [
[
"Pytania w sprawie o dzieciobójstwo",
"1. Czy płód był **zdolny do życia** poza łonem matki (dojrzałość)?\n2. Czy był **świeżo urodzony**?\n3. Czy urodził się **żywy** (próby wodne)?\n4. **Jak długo żył** po porodzie?\n5. Jaka była **przyczyna zgonu**?\n\nDzieciobójstwo **czynne** to działanie (uduszenie, urazy, utopienie), **bierne** – zaniechanie (wychłodzenie, brak pokarmu, wykrwawienie z pępowiny)."
],
[
"Dojrzałość noworodka",
"| Cecha | Noworodek donoszony\n| Długość | 46–54 cm\n| Masa | 2500–4500 g\n| Obwód głowy | 35–38 cm\n| Paznokcie | wystają poza opuszki\n| Małżowiny | sprężyste\n| Stopy | bruzdy na całej podeszwie\n| Narządy płciowe | jądra w mosznie; wargi większe zakrywają mniejsze\n| Meszek | tylko na plecach i barkach\n\nGranice: poronienie do 22. tygodnia, poród przedwczesny od 23. tygodnia."
],
[
"Świeże urodzenie i przeżycie",
"**Świeżo urodzony** – przedgłowie, świeża pępowina, maź płodowa, smółka, niepełne upowietrznienie jelit.\n\n> **Przedgłowie** to obrzęk tkanek miękkich, który przekracza szwy. **Krwiak podokostnowy** jest ograniczony do jednej kości.\n\n**Przeżycie** – dodatnie próby wodne, mleko w żołądku, cechy gojenia pępowiny. **Maceracja** oznacza, że płód zmarł przed porodem.\n\n| Zdarzenie | Czas po porodzie\n| oddanie smółki | zwykle do 24 h (u zdrowych donoszonych do 48 h)\n| mumifikacja kikuta | 2–3 doby\n| odpadnięcie kikuta | 5–9 dni\n| zamknięcie przewodu tętniczego | ok. 10. dnia\n| zamknięcie otworu owalnego | ok. 2. miesiąca"
],
[
"Poród uliczny",
"Bardzo szybki poród u wieloródki (płód wydalony w 1–2 skurczach) może tłumaczyć obrażenia dziecka:\n- brak przedgłowia,\n- jednostronne obrażenia głowy od upadku,\n- oderwanie pępowiny przy łożysku."
],
[
"Badanie matki",
"- Test ciążowy z moczu bywa dodatni do 2–3 tygodni po porodzie.\n- Macicy nie wyczuwa się przez powłoki po ok. 14 dniach.\n- Odchody połogowe utrzymują się do ok. 6. tygodnia.\n- Siara, rozstępy, pęknięcia krocza i szyjki."
]
],
"w": [
"s_birth"
]
},
{
"s": "Przemoc wobec dzieci i obdukcja",
"lead": "Lekarz często jako pierwszy widzi dziecko krzywdzone. Rozpoznanie opiera się na rozbieżności między obrażeniami a wywiadem. Obdukcja ofiar przemocy ma moc opinii biegłego, jeśli zleci ją organ ścigania.",
"key": [
"Zespół dziecka maltretowanego: obrażenia w różnym wieku, nietypowe miejsca, opóźnione zgłoszenie.",
"SBS: krwiak podtwardówkowy + wylewy do siatkówki + encefalopatia; często złamania żeber i przynasad. Sama triada nie wystarcza do rozpoznania.",
"Przypadkowy upadek: pojedyncze, linijne złamanie czaszki niekrzyżujące szwów.",
"Obrażenia krocza od upadku na ramę – zewnętrzne; penetracyjne – błona i spoidło tylne."
],
"c": [
[
"Zespół dziecka maltretowanego",
"Na przemoc wskazują:\n- **obrażenia w różnym stadium gojenia** – świeże i stare,\n- nietypowe miejsca – policzki, uszy, szyja, plecy, pośladki, wewnętrzne strony ud,\n- wzorzyste ślady (pasek, kabel, ugryzienie, oparzenia papierosem),\n- **niezgodność obrażeń z wywiadem**, zmieniające się wersje,\n- opóźnione zgłoszenie się po pomoc.\n\n> Złamanie czaszki po przypadkowym upadku jest zwykle pojedyncze, linijne i nie przekracza szwów. Mnogie, rozchodzące się złamania u niemowlęcia wymagają wyjaśnienia."
],
[
"Zespół dziecka potrząsanego (SBS)",
"Klasyczna triada:\n1. krwiak podtwardówkowy (lub krwotok podpajęczynówkowy),\n2. wylewy do siatkówki,\n3. obrzęk lub niedotlenienie mózgu.\n\nCzęsto towarzyszą: sińce po palcach na ramionach i klatce, złamania żeber z tyłu, złamania przynasad kości długich."
],
[
"Obrażenia krocza u dziecka",
"| Mechanizm | Obraz\n| upadek okrakiem (rama roweru, płot) | zgniecione tkanki zewnętrzne, zwykle jednostronne; błona dziewicza i spoidło tylne całe\n| uraz penetracyjny | uszkodzenie błony dziewiczej i spoidła tylnego przy całych wargach\n\nKażde podejrzenie wykorzystania wymaga badania przez doświadczonego lekarza, zabezpieczenia śladów i zawiadomienia organów ścigania."
],
[
"Obdukcja i zaświadczenia",
"- Ofiarę przemocy domowej bezpłatnie bada **lekarz dowolnej specjalności** (procedura Niebieskiej Karty).\n- Protokół obdukcji zleconej przez policję lub prokuraturę ma **moc opinii biegłego**.\n- Opinię można wydać także po wygojeniu obrażeń – na podstawie dokładnej dokumentacji leczenia.\n\n> W dokumentacji opisuj obrażenia dokładnie: rodzaj, wymiary, kształt, barwę, lokalizację względem stałych punktów ciała. Nie oceniaj winy – to zadanie sądu."
]
],
"w": []
},
{
"s": "Prawo karne a medycyna",
"lead": "Biegły nie orzeka o winie, ale jego opinia decyduje o kwalifikacji czynu. Musi znać artykuły kodeksu karnego dotyczące życia i zdrowia oraz umieć zakwalifikować uszczerbek na zdrowiu.",
"key": [
"Art. 148 zabójstwo, 149 dzieciobójstwo, 150 eutanatyczne, 155 nieumyślne spowodowanie śmierci.",
"Art. 156 ciężki uszczerbek, 157 § 1 średni (> 7 dni), 157 § 2 lekki (≤ 7 dni).",
"Art. 160 – samo narażenie jest karalne; lekarz ma obowiązek opieki (§ 2).",
"Art. 162 – nieudzielenie pomocy; 217 – naruszenie nietykalności.",
"Liczy się czas naruszenia czynności narządu, nie hospitalizacji."
],
"c": [
[
"Najważniejsze artykuły",
"| Artykuł | Czego dotyczy\n| 148 KK | zabójstwo\n| 149 KK | dzieciobójstwo\n| 150 KK | zabójstwo eutanatyczne\n| 155 KK | nieumyślne spowodowanie śmierci\n| 156 KK | ciężki uszczerbek na zdrowiu\n| 157 KK | średni i lekki uszczerbek\n| 160 KK | narażenie na niebezpieczeństwo utraty życia lub ciężkiego uszczerbku\n| 162 KK | nieudzielenie pomocy\n| 217 KK | naruszenie nietykalności cielesnej\n| 209 KPK | oględziny i otwarcie zwłok"
],
[
"Ciężki uszczerbek (art. 156)",
"- pozbawienie wzroku, słuchu, mowy, zdolności płodzenia,\n- inne ciężkie kalectwo,\n- ciężka choroba nieuleczalna lub długotrwała,\n- choroba realnie zagrażająca życiu,\n- trwała choroba psychiczna,\n- całkowita lub znaczna trwała niezdolność do pracy w zawodzie,\n- trwałe, istotne zeszpecenie lub zniekształcenie ciała,\n- okaleczenie żeńskich narządów płciowych.\n\n> Utrata jednego oka to „inne ciężkie kalectwo”, a nie pozbawienie wzroku. Pęknięcie śledziony z krwotokiem to choroba realnie zagrażająca życiu."
],
[
"Średni i lekki uszczerbek (art. 157)",
"Granicą jest **7 dni** naruszenia czynności narządu lub rozstroju zdrowia:\n\n| Kwalifikacja | Czas | Przykłady\n| średni (§ 1) | > 7 dni | złamanie kości, zwichnięcie stawu, wybicie zdrowego zęba\n| lekki (§ 2) | ≤ 7 dni | otarcia, sińce, powierzchowne rany\n\nNie liczy się czas pobytu w szpitalu ani zwolnienia lekarskiego, tylko rzeczywiste zaburzenie funkcji."
],
[
"Narażenie i nieudzielenie pomocy",
"- **Art. 160** – karalne jest samo narażenie, nawet jeśli nie powstała szkoda.\n- § 2 – surowiej odpowiada osoba, na której ciąży **obowiązek opieki** (np. lekarz).\n- § 3 – narażenie nieumyślne jest ścigane na wniosek pokrzywdzonego.\n- § 4 – nie podlega karze ten, kto dobrowolnie uchylił niebezpieczeństwo.\n- **Art. 162** – nieudzielenie pomocy człowiekowi w położeniu grożącym bezpośrednim niebezpieczeństwem utraty życia lub ciężkiego uszczerbku."
],
[
"Oględziny zwłok (art. 209 KPK)",
"Przy podejrzeniu przestępnego spowodowania śmierci przeprowadza się oględziny i otwarcie zwłok z udziałem biegłego lekarza, w obecności prokuratora albo sądu. W sprawach niecierpiących zwłoki oględziny może przeprowadzić policja.\n\nKolejność czynności lekarza na miejscu: opis ułożenia zwłok, oględziny odzieży, oględziny ciała, opis znamion śmierci."
]
],
"w": [
"s_harm"
]
},
{
"s": "Genetyka sądowa",
"lead": "Badanie DNA to najsilniejsze narzędzie identyfikacji. Trzeba wiedzieć, co bada się w genomie jądrowym, kiedy sięga się po chromosom Y lub mtDNA i jak wyraża się siłę dowodu.",
"key": [
"Bada się DNA niekodujące – głównie STR (1–6 pz, PCR + elektroforeza kapilarna).",
"Amelogenina: 1 prążek = kobieta, 2 = mężczyzna.",
"MP – szansa przypadkowej zgodności; LR = 1 / MP.",
"Y-STR – linia męska (gwałty, męscy krewni); mtDNA – linia żeńska (włos bez cebulki, materiał zdegradowany).",
"Cytochrom B – przynależność gatunkowa."
],
"c": [
[
"Profil DNA i STR",
"DNA kodujące (1–2% genomu) jest u wszystkich ludzi prawie takie samo, więc różnic szuka się w **DNA niekodującym**.\n\n**STR** (mikrosatelity) to motywy 1–6 par zasad powtarzane wiele razy. Ludzie różnią się liczbą powtórzeń w danym miejscu, więc mierzy się długość fragmentu – metodą **PCR i elektroforezy kapilarnej**.\n\n| Zalety STR | Ograniczenia STR\n| duży polimorfizm | nie odróżnia bliźniąt jednojajowych\n| dużo loci | chimeryzm (po przeszczepie szpiku krew ma DNA dawcy)\n| nie mówią nic o wyglądzie i chorobach | –\n\n**CODIS** to wspólny zestaw loci (od 2017 r. 20), który pozwala porównywać profile między laboratoriami. Zgodność w bazie zawsze potwierdza się nową próbką."
],
[
"Płeć i siła dowodu",
"- **Amelogenina** – gen na X i Y o różnej długości: jeden prążek = kobieta, dwa = mężczyzna.\n- **MP** (prawdopodobieństwo przypadkowej zgodności) – szansa, że losowa osoba ma ten sam profil; im mniejsze, tym silniejszy dowód.\n- **LR** (iloraz wiarygodności) = 1 / MP.\n- Loci muszą leżeć daleko od siebie (≥ 50 cM), żeby sprzężenie nie zawyżało wyniku."
],
[
"Chromosom Y i mtDNA",
"| | Y-STR | mtDNA\n| Dziedziczenie | z ojca na syna | od matki\n| Metoda | jak STR | sekwencjonowanie (pętla D: HV1, HV2)\n| Kiedy | gwałty (oddziela DNA ofiary), liczba sprawców, ojcostwo przez męskich krewnych | materiał zdegradowany, włos bez cebulki, stare szczątki\n| Wada | ten sam haplotyp u wszystkich mężczyzn w rodzie | ten sam u krewnych po matce; heteroplazmia\n\n> **Cytochrom B** (gen mtDNA) służy do ustalenia gatunku – czy krew należy do człowieka czy zwierzęcia. Wyniki mtDNA zapisuje się jako różnice względem sekwencji Andersona (rCRS)."
]
],
"w": [
"s_inherit"
]
},
{
"s": "Ojcostwo i ślady biologiczne",
"lead": "Badanie spornego ojcostwa łączy prawo rodzinne z genetyką. Druga część pracy laboratorium to prawidłowe zabezpieczenie i rozpoznanie śladów biologicznych – błąd na tym etapie przekreśla każdą analizę.",
"key": [
"Domniemanie: ojcem jest mąż matki (300 dni po ustaniu małżeństwa).",
"Wykluczenie: ≥ 4 niezgodne loci; 1–3 mogą być mutacjami.",
"Potwierdzenie: > 99,9999% (wzór Essen-Möllera).",
"Ślady: suszyć, pakować w papier, krew na EDTA – nigdy heparyna, nigdy folia.",
"Luminol nie niszczy DNA; PSA/semenogelina – nasienie; α-amylaza – ślina."
],
"c": [
[
"Podstawy prawne ojcostwa",
"Dziecko urodzone w małżeństwie lub do 300 dni po jego ustaniu uważa się za dziecko męża matki.\n\n| Kto zaprzecza | Termin\n| mąż matki | 1 rok od dowiedzenia się (granicę „do pełnoletności dziecka” TK uznał za niekonstytucyjną, SK 80/22)\n| matka | 1 rok od dowiedzenia się, że dziecko nie pochodzi od męża – najpóźniej do pełnoletności dziecka\n| dziecko | 1 rok od dowiedzenia się, liczony najwcześniej od 18. urodzin"
],
[
"Wykluczenie i potwierdzenie",
"**Wykluczenie** następuje, gdy dziecko ma allel, którego nie ma ani matka, ani pozwany, albo nie ma allelu, który musiałoby po nim odziedziczyć.\n- 1–3 niezgodne loci – możliwa mutacja, bada się dalej,\n- **≥ 4 niezgodne loci** – pewne wykluczenie.\n\n**Potwierdzenie** wymaga obliczeń: indeks ojcostwa (PI) dla każdego locus, łączny indeks (PIc) jako ich iloczyn i prawdopodobieństwo ze wzoru Essen-Möllera:\n\n> P = PIc / (PIc + 1) × 100%. Sąd uznaje ojcostwo przy **P > 99,9999%**.\n\nGrupy krwi mogą ojcostwo tylko wykluczyć. Złotym standardem jest analiza STR."
],
[
"Zabezpieczanie śladów",
"1. **Suchość** – wilgotne ślady najpierw suszy się w temperaturze pokojowej, z dala od słońca.\n2. **Papier** – koperty i torby papierowe; folia zatrzymuje wilgoć i ślad gnije.\n3. **Temperatura** – ślady suche +20°C; krew płynna, mokre wymazy i tkanki – mrożenie.\n\n| Ślad | Jak zabezpieczyć\n| krew płynna | probówka z EDTA, –20°C (nigdy heparyna – hamuje PCR)\n| plamy krwi, nasienia, śliny | wysuszyć, koperta papierowa\n| nasienie na tkaninie | między dwie tekturki, potem koperta\n| włosy | koperta lub probówka; uważać na cebulkę\n| treść spod paznokci | drewniana pałeczka, koperta"
],
[
"Rozpoznanie śladów",
"| Ślad | Test orientacyjny | Test potwierdzający\n| krew | luminol, fenoloftaleina, benzydyna | ludzka hemoglobina (immunochromatografia)\n| nasienie | fosfataza kwaśna, UV | PSA lub semenogelina\n| ślina | – | ludzka α-amylaza (Phadebas)\n\nPrzynależność gatunkową bada się immunochromatografią, precypitacją (dużo świeżego materiału), PCR (sekwencje Alu) lub analizą cytochromu B (materiał zdegradowany).\n\n- Krew menstruacyjna nie krzepnie i zawiera komórki endometrium.\n- Krew z płuc jest jasnoczerwona i spieniona.\n- Ok. 80% ludzi to „wydzielacze” – ich grupę krwi można ustalić np. z plamy nasienia."
]
],
"w": [
"s_paternity",
"s_trace"
]
},
{
"s": "Alkohol etylowy",
"lead": "Alkohol to najczęstsza substancja w opiniowaniu sądowym. Trzeba znać jego kinetykę, granice prawne, zasady pobierania krwi i dwa wzory: retrospektywny i Widmarka.",
"key": [
"Wchłanianie: 80% jelito cienkie; Cmax po 30–90 min; deficyt resorpcji 10–20%.",
"Eliminacja liniowa β60 = 0,1–0,2‰/h.",
"< 0,2‰ dopuszczalne; 0,2–0,5‰ wykroczenie; > 0,5‰ przestępstwo.",
"Wydech: 1 mg/l ≈ 2,1‰; probówka z NaF; odkażanie bez alkoholu.",
"Retrospektywnie: C = Cpobrania + β60 × t; Widmark: C = A / (p × r)."
],
"c": [
[
"Kinetyka alkoholu",
"**Wchłanianie** – jama ustna ok. 1%, żołądek ok. 20%, jelito cienkie ok. 80%. Szczyt stężenia po 30–90 min.\n\n| Szybciej się wchłania | Wolniej się wchłania\n| na czczo | pełny, tłusty posiłek\n| stężenie 15–20%, gazowany, ciepły | stężenie > 40% (skurcz odźwiernika)\n| szybkie picie | powolne picie\n| po resekcji żołądka | niska temperatura\n\n**Dystrybucja** – etanol rozpuszcza się w wodzie, nie w tłuszczu. Współczynnik Widmarka **r = 0,7 u mężczyzn i 0,6 u kobiet**.\n\n**Eliminacja** – 90–95% metabolizm w wątrobie (ADH, MEOS, katalaza): etanol → aldehyd octowy → kwas octowy → CO₂ i woda. Tempo jest stałe: **β60 ≈ 0,1–0,2‰/h**."
],
[
"Objawy a stężenie",
"| Stężenie | Typowe objawy\n| 0,2–0,5‰ | słabszy samokrytycyzm, mniej precyzyjne ruchy\n| 0,5–1‰ | gorsze widzenie i adaptacja do ciemności, dłuższy czas reakcji\n| 1–1,5‰ | euforia, kłótliwość, wyraźnie wolniejsza reakcja\n| 1,5–2,5‰ | zaburzenia równowagi, brak krytycyzmu\n| 2,5–3,5‰ | zamroczenie\n| > 3,5–4‰ | śpiączka, depresja oddechu, zgon\n\nDawka śmiertelna u dorosłego to 3–6 g/kg, u dzieci 1–2 g/kg."
],
[
"Granice prawne",
"| Stan | Krew | Wydychane powietrze | Skutek\n| dopuszczalny | < 0,2‰ | < 0,1 mg/l | –\n| po użyciu alkoholu | 0,2–0,5‰ | 0,1–0,25 mg/l | wykroczenie\n| nietrzeźwość | > 0,5‰ | > 0,25 mg/l | przestępstwo\n\n> Przelicznik: **1 mg/l w wydychanym powietrzu ≈ 2,1‰ we krwi** (prawo Henry'ego, podział 2100 : 1). Alkohol zalegający w ustach utrzymuje się ok. 15 minut – dlatego badanie powtarza się po przerwie."
],
[
"Pobranie krwi i badanie",
"- Skórę odkaża się **środkiem bez alkoholu** (woda utleniona, woda z mydłem).\n- Krew pobiera się ze świeżego wkłucia do certyfikowanego zestawu z **fluorkiem sodu**.\n- Zgoda nie jest potrzebna – na żądanie policji lekarz pobiera krew; przymus stosuje policja.\n- Złoty standard to **chromatografia gazowa**.\n- Surowica ma ok. 10–20% więcej alkoholu niż krew pełna (wynik dzieli się przez 1,2).\n\n| Faza | Relacja krew–mocz\n| wchłanianie | krew > mocz\n| szczyt | krew = mocz\n| eliminacja | mocz > krew\n\nMarkery spożycia: **EtG** w moczu (3–5 dni), **PEth** we krwi (2–4 tygodnie, picie przewlekłe)."
],
[
"Obliczenia",
"**Retrospektywne** – jakie stężenie miał sprawca w chwili zdarzenia:\n> C(zdarzenia) = C(pobrania) + β60 × t\n\nWarunki: od zdarzenia minęło ≤ 5 h, stężenie w próbce ≥ 0,4–0,5‰, sprawca nie pił po zdarzeniu.\n\n**Prospektywne (wzór Widmarka)** – czy deklarowana ilość alkoholu tłumaczy wynik:\n> C = A / (p × r), minus deficyt resorpcji 10–20%\n\nA – gramy etanolu (ml × 0,8), p – masa ciała w kg, r – 0,7 lub 0,6.\n\nPrzykład: 0,5 l piwa 5% = 25 ml etanolu = 20 g. U mężczyzny 80 kg: 20 / (80 × 0,7) ≈ 0,36‰, po odjęciu deficytu ok. 0,3‰."
],
[
"Alkohol w zwłokach",
"- Krew pobiera się z **żyły udowej**, nie z serca (dyfuzja z żołądka, gnicie).\n- **Ciało szkliste** najlepiej oddaje stężenie z chwili zgonu.\n- **Alkohol endogenny** z gnicia sięga 0,5–1‰; rozpoznaje się go po innych alkoholach fermentacyjnych (metanol, propanol, butanole)."
]
],
"w": [
"s_widmark",
"s_retro",
"s_bac"
]
},
{
"s": "Trucizny i narkotyki",
"lead": "Toksykologia sądowa odpowiada na pytanie, czy substancja spowodowała zgon. Samo jej wykrycie nie wystarczy – potrzebne są stężenie, obraz sekcyjny i okoliczności.",
"key": [
"Triada: okoliczności + sekcja + analiza ilościowa.",
"Metanol: kwas mrówkowy → kwasica i ślepota; martwica skorupy.",
"Glikol: kwas szczawiowy → kryształy w kanalikach, niewydolność nerek.",
"CO: 200–250 × silniej wiąże Hb; probówka „pod korek”; malinowe plamy.",
"Fosforoorganiczne: blokada AChE – szpilkowate źrenice, ślinotok, bradykardia, fascykulacje."
],
"c": [
[
"Podział zatruć i materiał do badań",
"Zatrucia mogą być przypadkowe, samobójcze (najczęstsze), zbrodnicze, zawodowe lub związane z nałogiem; ostre, podostre lub przewlekłe.\n\n| Materiał | Uwagi\n| krew obwodowa (ż. udowa) | z NaF; nie z serca – redystrybucja pośmiertna\n| mocz | dłuższe okno wykrywania, przesiew\n| ciało szkliste | alkohol w zwłokach rozkładających się\n| treść żołądka | resztki tabletek i roślin\n| wątroba, mózg | metabolizm, substancje lipofilne\n| włosy | narażenie przewlekłe (1 cm ≈ 1 miesiąc)\n\n> Wykrycie substancji to nie to samo co zatrucie śmiertelne. U osób uzależnionych stężenie „śmiertelne” bywa tylko toksyczne, a kilka substancji razem może zabić w dawkach, z których żadna osobno nie jest śmiertelna."
],
[
"Metanol i glikol etylenowy",
"| | Metanol | Glikol etylenowy\n| Źródło | podrabiany alkohol, płyny do spryskiwaczy | płyny do chłodnic, hamulcowe\n| Toksyczny metabolit | kwas mrówkowy | kwas glikolowy i szczawiowy\n| Utajenie | 12–24 h | 0,5–12 h\n| Typowe skutki | kwasica, ślepota („śnieżyca” przed oczami), oddech Kussmaula | kwasica, hipokalcemia, drgawki, ostra niewydolność nerek\n| Sekcja | martwica skorupy obustronnie | kryształy szczawianu wapnia w kanalikach, naczyniach, mózgu\n\nOba metabolizuje ADH, dlatego odtrutką jest etanol lub fomepizol."
],
[
"Tlenek węgla",
"Źródła: wadliwe piecyki, pożary, spaliny w zamkniętym garażu.\n\nCO wiąże hemoglobinę **200–250 razy silniej niż tlen**, przesuwa krzywą dysocjacji w lewo i blokuje oksydazę cytochromową.\n\n| COHb | Objawy\n| 15–30% | ból głowy, nudności, „jak przeziębienie”\n| 30–40% | splątanie, osłabienie, zapaść\n| 40–50% | utrata przytomności, drgawki – najwięcej zgonów\n| > 50% | porażenie ośrodka oddechowego\n\nW sekcji: malinowe plamy opadowe i malinowa krew. Krew pobiera się z serca do probówki **wypełnionej po korek** – powietrze w probówce zaniża wynik. Najczulsza próba strątowa to próba Wachholza-Sieradzkiego (≥ 5%)."
],
[
"Pestycydy",
"- **Fosforoorganiczne** (paration, dichlorfos; gazy bojowe: sarin, VX) – nieodwracalna blokada acetylocholinoesterazy:\n  - muskarynowe: szpilkowate źrenice, ślinotok, łzawienie, poty, skurcz oskrzeli, biegunka, bradykardia,\n  - nikotynowe: drżenia pęczkowe, potem porażenie mięśni oddechowych,\n  - ośrodkowe: drgawki, śpiączka.\n- **Węglowodory chlorowane** (DDT) – kumulują się w tłuszczu, dają drgawki.\n- **Kumaryny** – zaburzenia krzepnięcia (antagonizm witaminy K).\n- **Parakwat** – włóknienie płuc.\n- **Fosforek cynku** – zapach czosnku."
],
[
"Narkotyki",
"| Grupa | Ważne fakty\n| opioidy | szpilkowate źrenice i zaparcia nie podlegają tolerancji; w płucach ziarniniaki z talkiem\n| kokaina | zaburzenia rytmu, zawał, udar\n| amfetamina, katynony | hipertermia, paranoja, zawał u młodych\n| kannabinoidy | THC ≥ 1 ng/ml – użycie w ostatnich godzinach\n| rozpuszczalniki | leukoencefalopatia, otępienie\n\n| Substancja | Krew | Mocz\n| amfetamina | do 24 h | 2–3 dni\n| THC | 1–2 dni | 3–5 dni (u palaczy przewlekłych do 30 dni)\n| kokaina | 24–48 h | 2–3 dni\n| opiaty | do ok. 12 h | 2–4 dni"
]
],
"w": [
"s_tox",
"s_cohb"
]
}
];

/* ---------- liczby do zapamiętania ---------- */
const NUMX={
'Śmierć i stwierdzenie zgonu':[['> 20 min','asystolia mimo RKO','ZRM może stwierdzić zgon'],['2 h','odczekanie w szpitalu','przed przekazaniem zwłok'],['1,5–2,5 h','objaw Zako','reakcja suprawitalna'],['ok. 20 h','reakcja źrenicy na leki','podane do komory przedniej']],
'Wczesne znamiona śmierci i czas zgonu':[['1–2 h','pierwsze plamy opadowe',''],['6–8 h','plamy przemieszczają się całkowicie',''],['8–10 h','maksimum stężenia','po przełamaniu nie wraca'],['0,5–1°C/h','spadek temperatury','w odbytnicy, po fazie plateau']],
'Rozkład zwłok i artefakty pośmiertne':[['24 h','pierwsza plama gnilna','prawy dół biodrowy'],['1 : 2 : 8','prawo Caspra','powietrze : woda : ziemia'],['3–4 lata','zeszkieletowanie w grobie',''],['< 0 / > 48°C','gnicie ustaje','']],
'Identyfikacja i sekcja zwłok':[['ok. 95%','trafność płci z miednicy','czaszka: 85–90%'],['90°','kąt podłonowy','< 90° ♂, > 90° ♀'],['ok. 5 mm','jądro Béclarda','noworodek donoszony'],['1000°C','odporność zębów','']],
'Otarcia, sińce i rany':[['2–18 h','strup na otarciu',''],['> 18 h','żółty siniec','u dzieci > 24 h'],['12. dzień','regresja ziarniny w otarciu','']],
'Zażyciowość obrażeń i ślady RKO':[['ok. 10 min','serotonina w ranie',''],['20–30 min','histamina w ranie',''],['II–VII','żebra łamane w RKO','odcinki przednie']],
'Złamania i obrażenia narządów':[['≥ 3 żebra','klatka cepowata','każde złamane w ≥ 2 miejscach'],['L1–L2','złamanie Chance’a',''],['C1 / C2','Jefferson / wisielec','']],
'Urazy głowy i mózgu':[['t. oponowa środkowa','źródło EDH','złamanie łuski skroniowej'],['żyły mostowe','źródło SDH','']],
'Obrażenia postrzałowe':[['do ok. 30 cm','osmalenie + tatuaż',''],['30–100 cm','sam tatuaż prochowy',''],['> 1 m','brak sadzy i prochu',''],['ok. 20%','broń w dłoni samobójcy','']],
'Uduszenie gwałtowne':[['5–10 s','utrata przytomności','przy ucisku naczyń szyi'],['1–2,5 min','ustają oddechy',''],['ok. 80%','wylewy w mięśniach szyi','u wisielców']],
'Utonięcie i nurkowanie':[['4–6 min','czas tonięcia','w zimnej wodzie dłużej'],['3 h / 3 dni / 3 tyg.','skóra praczek','opuszki / dłonie / „rękawiczka”']],
'Pożar, prąd i hipotermia':[['≥ 50%','HbCO','dowód, że żył w pożarze']],
'Noworodek i dzieciobójstwo':[['46–54 cm','długość donoszonego',''],['2500–4500 g','masa donoszonego',''],['22 tyg.','granica poronienia',''],['5–9 dni','odpada kikut pępowiny','']],
'Prawo karne a medycyna':[['7 dni','granica uszczerbku','> 7 średni, ≤ 7 lekki'],['3 mies.–5 lat','art. 160 § 2','osoba zobowiązana do opieki']],
'Genetyka sądowa':[['1–6 pz','motyw STR',''],['20 loci','CODIS','od 2017 r.'],['≥ 50 cM','odległość loci','brak sprzężenia']],
'Ojcostwo i ślady biologiczne':[['300 dni','domniemanie ojcostwa','po ustaniu małżeństwa'],['≥ 4 loci','wykluczenie ojcostwa',''],['> 99,9999%','potwierdzenie ojcostwa','']],
'Alkohol etylowy':[['0,2‰ / 0,5‰','granice prawne','wykroczenie / przestępstwo'],['0,1 / 0,25 mg/l','to samo w wydechu',''],['0,1–0,2‰/h','eliminacja β60',''],['0,7 / 0,6','współczynnik r','mężczyźni / kobiety']],
'Trucizny i narkotyki':[['200–250 ×','powinowactwo CO do Hb',''],['12–24 h','utajenie w zatruciu metanolem',''],['1 cm ≈ 1 mies.','włosy w toksykologii','']]};
const WINTRO={s_stages:'Przejdź przez kolejne etapy umierania.',s_tod:'Wpisz temperaturę i zaznacz, co widzisz na zwłokach – zobaczysz szacunkowy czas od zgonu.',s_livorcol:'Wybierz barwę plam opadowych – zobaczysz, co może oznaczać.',s_decomp:'Przesuń suwak czasu na powietrzu – zobaczysz, ile odpowiada temu w wodzie i w ziemi.',s_wounds:'Rozpoznaj rodzaj rany z opisu.',s_bruise:'Przesuwaj suwak i zobacz, jak zmienia się barwa sińca.',s_messerer:'Wybierz stronę uderzenia – zobaczysz, gdzie powstanie klin Messerera.',s_hematoma:'Porównaj trzy krwiaki wewnątrzczaszkowe.',s_gun:'Zmień odległość strzału – zobaczysz, które elementy rany wlotowej się pojawią.',s_furrow:'Porównaj bruzdę wisielczą z bruzdą po zadzierzgnięciu.',s_washer:'Przesuń suwak czasu w wodzie – zobaczysz zmiany skóry dłoni.',s_burnvital:'Zdecyduj, czy objaw dowodzi, że ofiara żyła w czasie pożaru.',s_birth:'Przypisz cechę do właściwego pytania biegłego.',s_harm:'Zakwalifikuj obrażenie według art. 156–157 KK.',s_inherit:'Porównaj trzy rodzaje badań DNA.',s_paternity:'Wpisz liczbę niezgodnych loci i łączny indeks ojcostwa.',s_trace:'Zdecyduj, jak zabezpieczyć ślad.',s_widmark:'Wpisz, co i ile wypito – policzysz maksymalne stężenie wzorem Widmarka.',s_retro:'Policz stężenie alkoholu w chwili zdarzenia.',s_bac:'Przesuń suwak stężenia – zobaczysz objawy i skutki prawne.',s_tox:'Rozpoznaj truciznę z opisu objawów.',s_cohb:'Przesuń suwak stężenia COHb – zobaczysz objawy zatrucia.'};

/* ---------- pomocnicze ---------- */
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const seg=(opts,cur)=>`<div class="seg" role="group">${opts.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${String(v)===String(cur)}">${t}</button>`).join('')}</div>`;
const dl=rows=>`<dl class="pdl">${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
const fx=(n,d=1)=>n.toFixed(d).replace('.',',');
function sorter(el,cats,items){let order=sh(items),i=0,ok=0,done=false;
 const r=()=>{if(i>=order.length){el.innerHTML=`<div class="srt"><p class="big">${ok} z ${order.length} trafnie</p><button class="sec" type="button">Jeszcze raz</button></div>`;el.querySelector('button').onclick=()=>{order=sh(items);i=0;ok=0;r()};return}
  const [t,k,w]=order[i];done=false;
  el.innerHTML=`<div class="srt"><div class="srth"><small>${i+1} z ${order.length}</small><small>trafnie: ${ok}</small></div><p class="srtq">${t}</p><div class="seg">${cats.map(([c,l])=>`<button type="button" data-c="${c}">${l}</button>`).join('')}</div><div class="srtf" aria-live="polite"></div></div>`;
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(done)return;done=true;const g=b.dataset.c===k;if(g)ok++;b.classList.add(g?'okb':'nob');if(!g)el.querySelector(`[data-c="${k}"]`).classList.add('okb');
   el.querySelector('.srtf').innerHTML=`<p><b class="${g?'okc':'badc'}">${g?'Dobrze.':'Nie tym razem.'}</b> ${w}</p><button class="pri" type="button">${i+1<order.length?'Dalej →':'Wynik →'}</button>`;const n=el.querySelector('.srtf button');n.onclick=()=>{i++;r()};n.focus()})};r()}
function stepper(el,steps){let i=0;const r=()=>{const [t,d]=steps[i];el.innerHTML=`<div class="stp"><div class="stpd">${steps.map((_,j)=>`<i class="${j<i?'d':j===i?'n':''}"></i>`).join('')}</div><small>Krok ${i+1} z ${steps.length}</small><h4>${t}</h4><div class="stpb">${d}</div><div class="row"><button class="sec" type="button" data-a="-1" ${i?'':'disabled'}>← Wstecz</button><button class="pri" type="button" data-a="1" ${i<steps.length-1?'':'disabled'}>Dalej →</button></div></div>`;el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(steps.length-1,i+ +b.dataset.a));r()})};r()}
function compare(el,opts,data,pic){const r=k=>{el.innerHTML=seg(opts,k)+`<div class="wg"><div class="g">${typeof pic==='function'?pic(k):ART.svg(pic,undefined,'wil')}</div><div><p class="big">${data[k][0]}</p>${dl(data[k][1])}</div></div>`;el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>r(b.dataset.v))};r(opts[0][0])}
/* suwak z opisem progów: rows = [[od, tytuł, tekst], …] */
function slider(el,{lab,min,max,step=1,val,unit='',fmt=v=>String(v).replace('.',','),rows,pic}){
 el.innerHTML=`<label class="sl"><span>${lab}: <b data-v></b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label><div class="wg"><div class="g" data-p></div><div data-o aria-live="polite"></div></div>`;
 const inp=el.querySelector('input'),r=()=>{const v=+inp.value;el.querySelector('[data-v]').textContent=fmt(v)+unit;let x=rows[0];for(const q of rows)if(v>=q[0])x=q;el.querySelector('[data-o]').innerHTML=`<p class="big">${x[1]}</p><p>${x[2]}</p>`;el.querySelector('[data-p]').innerHTML=pic(v,x)};inp.oninput=r;r()}
const box=(inner,vb='0 0 240 160',lab='')=>`<svg viewBox="${vb}" class="tsvg" role="img" aria-label="${lab}">${inner}</svg>`;

const W={};
W.s_stages={t:'Od agonii do śmierci biologicznej',f(el){stepper(el,[
 ['Agonia','Wygasanie funkcji życiowych w trzech fazach: życie zredukowane, życie minimalne (oddechu i tętna nie widać w zwykłym badaniu) i śmierć pozorna. W śmierci nagłej agonii nie ma.'],
 ['Śmierć kliniczna','Ustaje oddech i krążenie, chory traci przytomność. To stan odwracalny – czas na resuscytację.'],
 ['Śmierć osobnicza','Mózg jako całość (lub pień mózgu) przestaje działać nieodwracalnie. Kończy się obowiązek ratowania życia; można pobrać narządy do przeszczepu.'],
 ['Okres interletalny','Między śmiercią kliniczną a biologiczną tkanki jeszcze reagują na bodźce (objaw Zako do 1,5–2,5 h, wałek idiomuskularny do 2–3 h, źrenica na leki do ok. 20 h).'],
 ['Śmierć biologiczna','Obumiera cały organizm. Pojawiają się pewne znamiona śmierci, a potem autoliza i gnicie.']])}};
W.s_tod={t:'Szacunkowy czas od zgonu',f(el){const s={env:'a',liv:'p',rig:'f'};
 el.innerHTML=`<div class="form2"><label>Temperatura w odbytnicy (°C)<input type="number" step="0.1" value="31" data-t inputmode="decimal"></label></div><div class="pq"><b>Zwłoki leżały</b>${seg([['a','w powietrzu'],['w','w wodzie'],['z','w ziemi']],s.env)}</div><div class="pq"><b>Plamy opadowe</b>${seg([['n','brak'],['s','pojedyncze'],['p','pełne, przemieszczalne'],['c','częściowo przemieszczalne'],['f','nieprzemieszczalne']],s.liv)}</div><div class="pq"><b>Stężenie pośmiertne</b>${seg([['n','brak'],['t','twarz i dłonie'],['f','całe ciało'],['u','ustępuje']],s.rig)}</div><div data-o aria-live="polite"></div>`;
 const L={n:[0,1],s:[1,4],p:[4,8],c:[8,12],f:[12,72]},R={n:[0,2],t:[1,4],f:[6,48],u:[36,96]};
 const r=()=>{const T=+String(el.querySelector('[data-t]').value).replace(',','.');const k={a:1,w:2,z:.5}[s.env];let th=null;
  if(T>0&&T<=37.5){th=Math.max(0,(37-T)/k+3*(k===1?1:1))}
  const [a,b]=[Math.max(L[s.liv][0],R[s.rig][0]),Math.min(L[s.liv][1],R[s.rig][1])];
  const sp=a<=b?`${a}–${b} h`:'objawy nie pasują do siebie – sprawdź opis';
  el.querySelector('[data-o]').innerHTML=`<div class="wg"><div class="g">${ART.svg('s_clock',undefined,'wil')}</div><div><p class="big">${th===null?'Wpisz temperaturę':'Z temperatury: ok. '+fx(th,0)+' h'}</p><p>Z plam opadowych i stężenia: <b>${sp}</b>.</p><p class="note">Wzór 37 − T + 3 dotyczy powietrza; w wodzie ciało stygnie ok. 2 razy szybciej, w ziemi ok. 2 razy wolniej. To tylko orientacja – w praktyce stosuje się nomogram Henssgego i ocenia wszystkie znamiona razem.</p></div></div>`};
 el.querySelector('[data-t]').oninput=r;el.querySelectorAll('.pq').forEach((q,i)=>q.querySelectorAll('button').forEach(b=>b.onclick=()=>{s[['env','liv','rig'][i]]=b.dataset.v;q.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));r()}));r()}};
W.s_livorcol={t:'Barwa plam opadowych',f(el){const D={n:['#6b4a8a','Sinofioletowa','Typowa barwa plam opadowych – odtlenowana hemoglobina.'],co:['#d2335f','Malinowa (karminowa)','Zatrucie tlenkiem węgla – karboksyhemoglobina. Narządy i krew też są malinowe.'],cn:['#ef5a4f','Jasnoczerwona','Zatrucie cyjanowodorem – tkanki nie zużywają tlenu, krew żylna pozostaje utlenowana.'],h:['#e0505a','Czerwona przy sinowiśniowych narządach','Hipotermia – zimno ułatwia utlenowanie hemoglobiny przez skórę. Także zwłoki przechowywane w chłodni.'],m:['#7a4a2a','Czekoladowobrunatna','Methemoglobinemia – azotyny, azotany, chlorany, anilina.'],s:['#5d6b3a','Zielonobrązowa','Siarkowodór – sulfhemoglobina (np. szamba, kanały).']};
 const r=k=>{const [c,n,t]=D[k];el.innerHTML=seg(Object.keys(D).map(x=>[x,D[x][1].split(' ')[0]]),k)+`<div class="wg"><div class="g">${box(`<rect x="20" y="40" width="200" height="80" rx="40" fill="#fff"/><path d="M26 92q94 30 188 0v8a40 40 0 0 1-38 20H64a40 40 0 0 1-38-20z" fill="${c}"/><ellipse cx="78" cy="112" rx="18" ry="5" fill="#fff"/><ellipse cx="168" cy="112" rx="14" ry="4" fill="#fff"/><text x="120" y="30" class="tlb" text-anchor="middle">miejsca uciśnięte pozostają blade</text>`,'0 0 240 150','Schemat plam opadowych')}</div><div><p class="big">${n}</p><p>${t}</p></div></div>`;el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>r(b.dataset.v))};r('n')}};
W.s_decomp={t:'Prawo Caspra',f(el){slider(el,{lab:'Czas na powietrzu',min:1,max:12,val:2,unit:' tyg.',rows:[[1,'',''] ],pic:v=>box(`${[['powietrze',v,'#f6c445'],['woda',v*2,'#7fd1c7'],['ziemia',v*8,'#c98b5e']].map(([n,w,c],i)=>`<text x="10" y="${34+i*44}" class="tlb">${n}</text><rect x="70" y="${20+i*44}" width="${Math.min(160,w*1.6)}" height="20" rx="6" fill="${c}"/><text x="${76+Math.min(160,w*1.6)}" y="${35+i*44}" class="tlb">${w} tyg.</text>`).join('')}`,'0 0 260 150','Porównanie czasu rozkładu')});
 const o=el.querySelector('[data-o]'),inp=el.querySelector('input'),u=()=>{const v=+inp.value;o.innerHTML=`<p class="big">${v} tyg. w powietrzu = ${v*2} tyg. w wodzie = ${v*8} tyg. w ziemi</p><p>Ten sam stopień rozkładu (1 : 2 : 8). Zimno, wykrwawienie i antybiotyki zwalniają gnicie; ciepło, wilgoć, otyłość i sepsa – przyspieszają.</p>`};inp.addEventListener('input',u);u()}};
W.s_wounds={t:'Jaka to rana?',f(el){sorter(el,[['c','cięta'],['k','kłuta'],['t','tłuczona'],['r','rąbana'],['s','szarpana']],[
 ['Rana ma równe, gładkie brzegi i ostre kąty; jest dłuższa niż głęboka i obficie krwawi.','c','Ostra krawędź przecina tkanki gładko – bez mostków i otarć.'],
 ['Mała szczelinowata rana na brzuchu, ale kanał sięga wątroby.','k','W ranie kłutej głębokość wyraźnie przewyższa długość na skórze – groźne są uszkodzenia narządów.'],
 ['Brzegi rany są nierówne i zasinione, w dnie widać mostki tkankowe i wgniecione włosy.','t','Mostki tkankowe (naczynia i nerwy, które się nie przerwały) to cecha rany tłuczonej od narzędzia tępego.'],
 ['Rana głowy o równych brzegach z wąskim otarciem, kość pod nią jest przecięta.','r','Ciężkie narzędzie o ostrej krawędzi (siekiera) – cechy rany ciętej i tłuczonej naraz.'],
 ['Skóra uda jest oderwana płatem, z kieszenią pod spodem.','s','Narzędzie tępe działające stycznie i z rwaniem odwarstwia skórę.'],
 ['Rana na wewnętrznej stronie dłoni, równe brzegi – ofiara chwyciła ostrze.','c','To rana cięta – a zarazem obrażenie obronne.']])}};
W.s_bruise={t:'Jak zmienia się siniec',f(el){const C=['#c0392b','#5b3a8c','#3f5a9a','#4f8a5b','#d8b640'];slider(el,{lab:'Etap',min:0,max:4,val:0,fmt:v=>['świeży','kilka godzin','1–2 dni','kilka dni','późny'][v],rows:[[0,'Czerwony','Świeże wynaczynienie z utlenowaną krwią.'],[1,'Siny, ciemnoczerwony','Hemoglobina się odtlenowuje.'],[2,'Niebieskobrązowy','Rozpad krwinek.'],[3,'Zielony','Biliwerdyna – produkt rozpadu hemu.'],[4,'Żółty','Bilirubina. Siniec ma najpewniej > 18 h (u dzieci > 24 h). Dokładnego wieku nie da się podać – barwa zmienia się od brzegów i zależy od miejsca, głębokości i wieku chorego.']],pic:v=>box(`<circle cx="120" cy="75" r="56" fill="${C[Math.max(0,v-1)]}" opacity=".55"/><circle cx="120" cy="75" r="40" fill="${C[v]}"/>`,'0 0 240 150','Barwa sińca')})}};
W.s_messerer={t:'Klin Messerera',f(el){const r=k=>{const L=k==='l';el.innerHTML=seg([['l','uderzenie z lewej'],['p','uderzenie z prawej']],k)+`<div class="wg"><div class="g">${box(`<rect x="20" y="62" width="200" height="36" rx="18" fill="#fff"/><path d="${L?'M110 62l20 0 -10 36z':'M110 98l20 0 -10 -36z'}" fill="var(--c)"/><path d="M120 ${L?62:98}L110 ${L?98:62}M120 ${L?62:98}L130 ${L?98:62}" stroke="var(--d)" stroke-width="2"/><path d="${L?'M120 18v34':'M120 142v-34'}" stroke="var(--y)" stroke-width="6" marker-end="url(#ar)"/><defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--y)"/></marker></defs><text x="10" y="150" class="tlb">schemat: kość widziana z boku, strzałka = siła</text>`,'0 0 240 160','Klin Messerera')}</div><div><p class="big">Podstawa klina po stronie uderzenia</p><p>Kość się wygina: po stronie uderzenia jest ściskana, po przeciwnej – rozciągana i tam zaczyna pękać. Szczelina rozwidla się ku stronie uderzenia, odcinając trójkątny klin, którego <b>podstawa leży po stronie działania siły</b>, a wierzchołek wskazuje kierunek urazu.</p><p class="note">U pieszego potrąconego przez samochód klin na goleni wskazuje, z której strony nadjechał pojazd, a wysokość złamania – wysokość zderzaka.</p></div></div>`;el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>r(b.dataset.v))};r('l')}};
W.s_hematoma={t:'EDH, SDH czy SAH?',f(el){const P={e:'<path d="M70 40q30-12 50 0q-10 22-50 0z" fill="var(--c)"/>',s:'<path d="M60 40q60-34 120 0l-6 6q-54-28-108 0z" fill="var(--c)"/>',a:'<path d="M80 74q20 10 40 0M120 74q20 10 40 0M100 96q20 8 40 0" stroke="var(--c)" stroke-width="5" fill="none"/>'};
 compare(el,[['e','nadtwardówkowy'],['s','podtwardówkowy'],['a','podpajęczynówkowy']],{e:['Krwiak nadtwardówkowy (EDH)',[['Źródło','tętnica oponowa środkowa'],['Przyczyna','złamanie łuski kości skroniowej'],['Kształt','soczewka, ostro odgraniczony'],['Szwy','nie przekracza'],['Przebieg','szybki, często okres przejaśnienia']]],s:['Krwiak podtwardówkowy (SDH)',[['Źródło','żyły mostowe'],['Przyczyna','uraz z przyspieszeniem (upadek, potrząsanie)'],['Kształt','sierp wzdłuż półkuli'],['Szwy','przekracza; nie przekracza sierpa mózgu'],['Przebieg','ostry, podostry lub przewlekły (starsi, alkohol)']]],a:['Krwotok podpajęczynówkowy (SAH)',[['Źródło','urazowy lub pęknięty tętniak koła Willisa'],['Obraz','krew w bruzdach i zbiornikach'],['Objaw','nagły, „najgorszy w życiu” ból głowy'],['W sekcji','szukaj tętniaka u podstawy mózgu'],['Uwaga','najczęstszą przyczyną ogółem jest uraz']]]},k=>box(`<ellipse cx="120" cy="80" rx="80" ry="64" fill="#fff"/><ellipse cx="120" cy="84" rx="70" ry="54" fill="#e9f3f1"/><path d="M120 30v108" stroke="#bcd" stroke-width="2"/>${P[k]}`,'0 0 240 160','Schemat krwiaka'))}};
W.s_gun={t:'Odległość strzału a rana wlotowa',f(el){slider(el,{lab:'Odległość od wylotu lufy',min:0,max:150,step:5,val:0,unit:' cm',rows:[[0,'Strzał z przystawienia','Obrażenie sztancowe od wylotu lufy, nad kością rana gwiazdkowata (gazy rozrywają skórę), objaw Paltaufa (malinowe tkanki od CO), sadza i proch w głębi kanału.'],[5,'Bezpośrednie pobliże','Wokół wlotu strefa osmalenia (sadza) i tatuaż prochowy. Im bliżej, tym mniejsze i gęstsze pole.'],[35,'Pobliże względne','Sadza już nie dolatuje – zostaje sam tatuaż prochowy, coraz rzadszy.'],[105,'Strzał z oddali','Widać tylko działanie pocisku: otwór z ubytkiem tkanki, rąbek otarcia i rąbek zabrudzenia. Odległości nie da się już dokładniej określić.']],pic:v=>{const s=v>0&&v<=30,t=v>0&&v<=100,R=t?18+v*.5:0;let d='';if(t){for(let i=0;i<46;i++){const a=i*2.4,q=(i%7+3)/10*R;d+=`<circle cx="${120+Math.cos(a)*q}" cy="${75+Math.sin(a)*q}" r="1.6" fill="#333"/>`}}
  return box(`<rect width="240" height="150" fill="#f4d9c6"/>${s?`<circle cx="120" cy="75" r="${12+v*.6}" fill="#555" opacity=".35"/>`:''}${d}${v===0?`<circle cx="120" cy="75" r="26" fill="none" stroke="#8a5a44" stroke-width="3"/><path d="M120 75l-12-14M120 75l14-10M120 75l2 18" stroke="#6b3b2b" stroke-width="3"/><circle cx="120" cy="75" r="20" fill="#e7708f" opacity=".35"/>`:''}<circle cx="120" cy="75" r="8" fill="#c9a089"/><circle cx="120" cy="75" r="5" fill="#3b2420"/>`,'0 0 240 150','Schemat rany wlotowej')}})}};
W.s_furrow={t:'Bruzda: powieszenie a zadzierzgnięcie',f(el){compare(el,[['p','powieszenie'],['z','zadzierzgnięcie']],{p:['Powieszenie',[['Przebieg','skośny, wznosi się ku węzłowi'],['Ciągłość','przerwana pod węzłem (bruzda otwarta)'],['Głębokość','największa naprzeciw węzła'],['Położenie','wysoko, nad krtanią'],['Okoliczności','prawie zawsze samobójstwo']]],z:['Zadzierzgnięcie',[['Przebieg','poziomy'],['Ciągłość','zamknięta, okrężna'],['Głębokość','równa'],['Położenie','na wysokości krtani lub niżej'],['Okoliczności','prawie zawsze zabójstwo; obok często ślady walki']]]},k=>box(`<path d="M90 10h60v40q0 14 22 22v78H68V72q22-8 22-22z" fill="#fff"/><circle cx="120" cy="70" r="7" fill="#dfe"/>${k==='p'?'<path d="M72 92Q120 66 150 40" stroke="var(--c)" stroke-width="7" fill="none"/><path d="M168 76Q160 54 150 40" stroke="var(--c)" stroke-width="3" fill="none" stroke-dasharray="4 5"/>':'<path d="M70 96Q120 108 170 96" stroke="var(--c)" stroke-width="6" fill="none"/>'}<text x="8" y="150" class="tlb">schemat szyi z boku</text>`,'0 0 240 160','Schemat bruzdy'))}};
W.s_washer={t:'Skóra praczek',f(el){slider(el,{lab:'Czas w wodzie',min:0,max:5,val:0,fmt:v=>['< 3 h','ok. 3 h','ok. 6 h','ok. 3 doby','ok. 6 dób','ok. 3 tygodni'][v],rows:[[0,'Bez zmian','Skóra dłoni jeszcze się nie zmieniła.'],[1,'Opuszki palców','Biaława, pomarszczona skóra na opuszkach.'],[2,'Całe dłonie','Pomarszczenie obejmuje dłoniową powierzchnię palców i dłoni.'],[3,'Cała dłoń i stopa','Wyraźna „skóra praczek” na całych dłoniach i podeszwach.'],[4,'Naskórek się oddziela','Naskórek zaczyna odchodzić płatami.'],[5,'„Rękawiczka”','Naskórek schodzi z dłoni w całości – można z niego zdjąć odciski palców.']],pic:v=>box(`<path d="M90 140V70q0-10 8-10t8 10V40q0-10 8-10t8 10v-8q0-10 8-10t8 10v8q0-10 8-10t8 10v40l10-10q8-8 14 0l-20 40v30z" fill="${v>=5?'#f4f4f4':v>=3?'#efe6dc':'#f4d9c6'}" stroke="${v>=4?'#999':'none'}" stroke-dasharray="4 3"/>${v>=1?'<path d="M96 66h4M112 36h4M128 28h4M144 36h4" stroke="#aaa" stroke-width="3"/>':''}${v>=2?'<path d="M98 100q20 6 40 0M98 112q20 6 40 0" stroke="#bbb" stroke-width="2" fill="none"/>':''}`,'0 0 240 150','Dłoń w wodzie')})}};
W.s_burnvital={t:'Czy ofiara żyła w czasie pożaru?',f(el){sorter(el,[['z','tak – dowód zażyciowości'],['n','nie dowodzi']],[
 ['Sadza w tchawicy i oskrzelach','z','Ofiara wdychała dym – oddychała w ogniu.'],['HbCO 60% we krwi z serca','z','Tak wysokie stężenie wymaga oddychania w pożarze.'],['Jasne pasma skóry w kącikach oczu („kurze łapki”)','z','Ofiara mrużyła oczy przed dymem i żarem.'],['Pozycja bokserska','n','To skurcz cieplny mięśni – powstaje także u zwłok.'],['Pęknięcia skóry na udach','n','Skóra pęka od żaru również po śmierci.'],['„Krwiak” nadtwardówkowy, kruchy i gąbczasty','n','To pseudokrwiak z krwi wypoconej z kości w ogniu.'],['Sadza w żołądku','z','Połknięta sadza – ofiara żyła i połykała.']])}};
W.s_birth={t:'Pytania biegłego przy zwłokach noworodka',f(el){sorter(el,[['d','dojrzałość'],['s','świeże urodzenie'],['z','przeżycie po porodzie'],['m','zgon przed porodem']],[
 ['Paznokcie wystają poza opuszki, bruzdy na całych podeszwach','d','Cechy donoszenia.'],['Przedgłowie i maź płodowa na skórze','s','Świadczą o niedawnym porodzie.'],['Płuca pływają w wodzie, brak cech gnicia','z','Dodatnia próba Galena – noworodek oddychał.'],['Mleko w żołądku','z','Dziecko było karmione, więc żyło po porodzie.'],['Maceracja skóry','m','Autoliza wewnątrzmaciczna – płód zmarł przed porodem.'],['Masa 3400 g, długość 52 cm','d','Wymiary noworodka donoszonego.'],['Świeża, wilgotna pępowina','s','Pępowina mumifikuje się w ciągu 2–3 dni.'],['Powietrze w jelicie grubym','z','Próba Breslaua: przeżył kilkanaście godzin.']])}};
W.s_harm={t:'Ciężki, średni czy lekki uszczerbek?',f(el){sorter(el,[['c','ciężki (art. 156)'],['s','średni (157 § 1)'],['l','lekki (157 § 2)']],[
 ['Złamanie kości przedramienia','s','Złamanie zaburza czynność narządu na dłużej niż 7 dni.'],['Siniec i otarcie policzka','l','Obrażenia goją się w ciągu 7 dni.'],['Utrata wzroku w obu oczach','c','Pozbawienie wzroku.'],['Utrata jednego oka','c','„Inne ciężkie kalectwo” – nie pozbawienie wzroku.'],['Pęknięcie śledziony z krwotokiem wewnętrznym','c','Choroba realnie zagrażająca życiu.'],['Wybicie zdrowego siekacza','s','Utrata zęba – ponad 7 dni.'],['Utrata jednego palca','s','Zwykle zniekształcenie ciała bez ciężkiego kalectwa – ale kciuk to ciężkie kalectwo.'],['Utrata kciuka','c','Kciuk decyduje o chwycie – inne ciężkie kalectwo.'],['Powierzchowna rana cięta wygojona w 5 dni','l','Rozstrój zdrowia ≤ 7 dni.']])}};
W.s_inherit={t:'Jakie badanie DNA wybrać?',f(el){compare(el,[['a','STR autosomalne'],['y','Y-STR'],['m','mtDNA']],{a:['STR autosomalne',[['Od kogo','od obojga rodziców'],['Siła','największa – profil unikalny (poza bliźniętami)'],['Metoda','PCR + elektroforeza kapilarna'],['Kiedy','identyfikacja, ojcostwo, ślady z miejsca zdarzenia']]],y:['Y-STR',[['Od kogo','z ojca na syna'],['Siła','ten sam haplotyp u mężczyzn w rodzie'],['Metoda','PCR + elektroforeza'],['Kiedy','ślady po gwałcie (odcina DNA ofiary), liczba sprawców, ojcostwo przez stryja lub dziadka']]],m:['mtDNA',[['Od kogo','od matki'],['Siła','ten sam u krewnych w linii żeńskiej'],['Metoda','sekwencjonowanie pętli D (HV1, HV2)'],['Kiedy','włos bez cebulki, kości, materiał zdegradowany, badania historyczne']]]},k=>box(`<rect x="40" y="18" width="40" height="34" rx="6" fill="${k==='a'||k==='y'?'var(--y)':'#fff'}"/><circle cx="170" cy="35" r="18" fill="${k==='a'||k==='m'?'var(--c)':'#fff'}"/><path d="M60 52v26h110V53M115 78v18" stroke="#fff" stroke-width="3" fill="none"/><rect x="95" y="96" width="40" height="34" rx="6" fill="${k!=='m'||1?'var(--y)':'#fff'}" opacity="${k==='m'?.4:1}"/><circle cx="115" cy="113" r="${k==='m'?16:0}" fill="var(--c)"/><text x="60" y="152" class="tlb" text-anchor="middle">ojciec</text><text x="170" y="152" class="tlb" text-anchor="middle">matka</text><text x="115" y="146" class="tlb" text-anchor="middle">syn</text>`,'0 0 240 160','Schemat dziedziczenia'))}};
W.s_paternity={t:'Wykluczyć czy potwierdzić ojcostwo?',f(el){el.innerHTML=`<div class="form2"><label>Liczba niezgodnych loci<input type="number" min="0" max="20" value="0" data-n inputmode="numeric"></label><label>Łączny indeks ojcostwa (PIc)<input type="number" min="0" value="5000000" data-p inputmode="numeric"></label></div><div data-o aria-live="polite"></div>`;
 const r=()=>{const n=+el.querySelector('[data-n]').value,p=+el.querySelector('[data-p]').value;let t,x;
  if(n>=4){t='Ojcostwo wykluczone';x='Cztery lub więcej niezgodnych loci daje pewne wykluczenie.'}
  else{const P=p>0?p/(p+1)*100:0;const ok=P>99.9999;t=n?`Możliwe mutacje (${n}) – ${ok?'ojcostwo praktycznie pewne':'trzeba rozszerzyć badanie'}`:(ok?'Ojcostwo praktycznie pewne':'Wynik niewystarczający');x=`P = PIc / (PIc + 1) = <b>${P.toFixed(6).replace('.',',')}%</b>. Sąd uznaje ojcostwo przy P > 99,9999%.${n?' Przy 1–3 niezgodnych loci zakłada się mutację de novo i bada kolejne układy.':''}`}
  el.querySelector('[data-o]').innerHTML=`<div class="wg"><div class="g">${ART.svg('s_kin',undefined,'wil')}</div><div><p class="big">${t}</p><p>${x}</p></div></div>`};el.querySelectorAll('input').forEach(i=>i.oninput=r);r()}};
W.s_trace={t:'Jak zabezpieczyć ślad?',f(el){sorter(el,[['p','wysuszyć → papier'],['e','probówka EDTA, mrożenie'],['b','błąd – tak nie wolno']],[
 ['Mokra od krwi koszula ofiary','p','Najpierw suszenie w temperaturze pokojowej, potem papierowa torba.'],['Krew płynna od podejrzanego do badań DNA','e','EDTA hamuje degradację DNA; przechowuje się w –20°C.'],['Krew pobrana na heparynę do PCR','b','Heparyna hamuje polimerazę – reakcja PCR się nie uda.'],['Wilgotny wymaz zapakowany w woreczek foliowy','b','Folia zatrzymuje wilgoć – rozwijają się bakterie i DNA się rozkłada.'],['Zaschnięta plama nasienia na prześcieradle','p','Plamę układa się między tekturkami, w papierowej kopercie.'],['Suszenie plamy krwi na słońcu','b','Promieniowanie UV uszkadza DNA – suszy się w cieniu.'],['Treść spod paznokci ofiary','p','Pobiera się drewnianą pałeczką do papierowej koperty.']])}};
W.s_widmark={t:'Wzór Widmarka',f(el){el.innerHTML=`<div class="form2"><label>Piwo 0,5 l (5%)<input type="number" min="0" value="2" data-a="20"></label><label>Wino 150 ml (12%)<input type="number" min="0" value="0" data-a="14.4"></label><label>Wódka 50 ml (40%)<input type="number" min="0" value="0" data-a="16"></label><label>Masa ciała (kg)<input type="number" min="20" value="80" data-m></label></div><div class="pq"><b>Płeć</b>${seg([['0.7','mężczyzna (r = 0,7)'],['0.6','kobieta (r = 0,6)']],'0.7')}</div><div data-o aria-live="polite"></div>`;let r_=.7;
 const r=()=>{let A=0;el.querySelectorAll('[data-a]').forEach(i=>A+=(+i.value||0)*+i.dataset.a);const p=+el.querySelector('[data-m]').value||1,C=A/(p*r_);
  el.querySelector('[data-o]').innerHTML=`<div class="wg"><div class="g">${ART.svg('s_glass',undefined,'wil')}</div><div><p class="big">ok. ${fx(C*.8,2)}–${fx(C*.9,2)}‰</p><p>Czysty etanol: <b>${fx(A,1)} g</b>. Teoretycznie C = A / (p × r) = ${fx(C,2)}‰, po odjęciu deficytu resorpcji 10–20%.</p><p class="note">To maksymalne stężenie przy jednorazowym wypiciu na czczo, bez eliminacji w czasie picia. Wzór służy do sprawdzenia, czy zeznania o ilości alkoholu są wiarygodne.</p></div></div>`};
 el.querySelectorAll('input').forEach(i=>i.oninput=r);el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{r_=+b.dataset.v;el.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));r()});r()}};
W.s_retro={t:'Obliczenie retrospektywne',f(el){el.innerHTML=`<div class="form2"><label>Stężenie w próbce (‰)<input type="number" step="0.01" value="0.8" data-c inputmode="decimal"></label><label>Czas od zdarzenia do pobrania (h)<input type="number" step="0.5" value="3" data-t inputmode="decimal"></label><label>β60 (‰/h)<input type="number" step="0.01" value="0.15" data-b inputmode="decimal"></label></div><label class="chk"><input type="checkbox" data-d> sprawca pił po zdarzeniu</label><div data-o aria-live="polite"></div>`;
 const g=s=>+String(el.querySelector(s).value).replace(',','.');const r=()=>{const c=g('[data-c]'),t=g('[data-t]'),b=g('[data-b]'),d=el.querySelector('[data-d]').checked;const w=[];if(t>5)w.push('od zdarzenia minęło więcej niż 5 h');if(c<.4)w.push('stężenie w próbce jest niższe niż 0,4–0,5‰');if(d)w.push('sprawca pił po zdarzeniu – nie jest w samej fazie eliminacji');
  const C=c+b*t;el.querySelector('[data-o]').innerHTML=`<div class="wg"><div class="g">${ART.svg('s_clock',undefined,'wil')}</div><div><p class="big">${w.length?'Obliczenie niewiarygodne':'ok. '+fx(C,2)+'‰ w chwili zdarzenia'}</p><p>C(zdarzenia) = C(pobrania) + β60 × t = ${fx(c,2)} + ${fx(b,2)} × ${fx(t,1)} = <b>${fx(C,2)}‰</b>.</p>${w.length?`<p class="badc">Nie spełniono warunków: ${w.join('; ')}.</p>`:'<p class="note">W opinii podaje się zwykle zakres dla β60 0,1–0,2‰/h.</p>'}</div></div>`};el.querySelectorAll('input').forEach(i=>i.oninput=r);r()}};
W.s_bac={t:'Stężenie alkoholu: objawy i prawo',f(el){slider(el,{lab:'Stężenie we krwi',min:0,max:4.5,step:.1,val:.3,unit:'‰',fmt:v=>fx(v,1),rows:[[0,'Trzeźwość (< 0,2‰)','Brak skutków prawnych. W wydychanym powietrzu < 0,1 mg/l.'],[.2,'Stan po użyciu alkoholu (0,2–0,5‰)','Wykroczenie. Słabszy samokrytycyzm, mniej precyzyjne ruchy. W powietrzu 0,1–0,25 mg/l.'],[.6,'Stan nietrzeźwości (> 0,5‰)','Przestępstwo (prowadzenie pojazdu). Gorsze widzenie, dłuższy czas reakcji. W powietrzu > 0,25 mg/l.'],[1,'Wyraźne upojenie (1–1,5‰)','Euforia, kłótliwość, wyraźnie wolniejsza reakcja – wypadki drogowe.'],[1.5,'Silne upojenie (1,5–2,5‰)','Brak krytycyzmu, zaburzenia równowagi i koordynacji.'],[2.5,'Zamroczenie (2,5–3,5‰)','Bardzo silne zaburzenia równowagi, kontakt ograniczony.'],[3.5,'Ciężkie zatrucie (> 3,5–4‰)','Śpiączka, rozszerzone źrenice, hipotermia, depresja oddechu – zagrożenie życia.']],pic:v=>box(`<rect x="20" y="64" width="200" height="22" rx="11" fill="#ffffff33"/><rect x="20" y="64" width="${Math.min(200,v/4.5*200)}" height="22" rx="11" fill="${v<.2?'#7fd1c7':v<=.5?'var(--y)':'var(--c)'}"/><path d="M${20+.2/4.5*200} 56v38M${20+.5/4.5*200} 56v38" stroke="#fff" stroke-width="2"/><text x="${20+.2/4.5*200}" y="50" class="tlb" text-anchor="middle">0,2</text><text x="${20+.5/4.5*200}" y="50" class="tlb" text-anchor="middle">0,5</text><text x="120" y="118" class="tlb" text-anchor="middle">≈ ${fx(v/2.1,2)} mg/l w wydychanym powietrzu</text>`,'0 0 240 140','Skala stężenia alkoholu')})}};
W.s_tox={t:'Rozpoznaj truciznę',f(el){sorter(el,[['m','metanol'],['g','glikol etylenowy'],['c','tlenek węgla'],['f','fosforoorganiczne'],['o','opioidy']],[
 ['Dobę po „bimbrze” chory widzi „śnieżycę” przed oczami, ma kwasicę i oddech Kussmaula.','m','Kwas mrówkowy uszkadza nerw wzrokowy.'],['Po wypiciu płynu do chłodnicy: drgawki, hipokalcemia, a po dobie skąpomocz.','g','Kwas szczawiowy wiąże wapń i zatyka kanaliki kryształami.'],['Rodzina z bólem głowy i nudnościami zimą, w łazience piecyk gazowy; u zmarłego malinowe plamy opadowe.','c','Typowy obraz zatrucia CO.'],['Rolnik: szpilkowate źrenice, ślinotok, poty, biegunka, bradykardia, drżenia pęczkowe.','f','Zespół cholinergiczny z blokady acetylocholinoesterazy.'],['Nieprzytomny młody mężczyzna, szpilkowate źrenice, 4 oddechy na minutę, ślady wkłuć.','o','Triada opioidowa: śpiączka, szpilkowate źrenice, depresja oddechu.'],['W sekcji obustronna martwica skorup.','m','Typowa zmiana w mózgu po metanolu.'],['W kanalikach nerkowych kryształy szczawianu wapnia.','g','Patognomoniczne dla glikolu etylenowego.']])}};
W.s_cohb={t:'COHb i objawy zatrucia',f(el){slider(el,{lab:'Stężenie COHb',min:0,max:80,val:10,unit:'%',rows:[[0,'Wartości tła (do ok. 5%, u palaczy do 10%)','Bez objawów.'],[15,'15–30%','Ból i zawroty głowy, nudności, kołatanie serca – łatwo pomylić z przeziębieniem lub zatruciem pokarmowym.'],[30,'30–40%','Splątanie, osłabienie mięśni, spadek ciśnienia, zapaść.'],[40,'40–50%','Utrata przytomności, drgawki, zaburzenia rytmu – najwięcej zgonów.'],[50,'> 50%','Porażenie ośrodka oddechowego, uszkodzenie serca, zgon. Takie stężenie u ofiary pożaru dowodzi, że oddychała w ogniu.']],pic:v=>box(`<circle cx="120" cy="75" r="56" fill="#fff"/>${Array.from({length:20},(_,i)=>`<circle cx="${120+Math.cos(i/20*6.283)*40}" cy="${75+Math.sin(i/20*6.283)*40}" r="7" fill="${i<Math.round(v/5)?'#d2335f':'#8c1c2a'}"/>`).join('')}<text x="120" y="80" class="tlb" text-anchor="middle" style="fill:#333;font-size:14px">${v}% Hb z CO</text>`,'0 0 240 150','Udział karboksyhemoglobiny')})}};
Object.assign(WIDGETS,W);

/* ---------- schematy (tabele) ---------- */
const T=(h,rows)=>`<table class="ptab"><thead><tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const FX={
s_tlinetab:{t:'Wczesne znamiona śmierci – oś czasu',c:'Orientacyjne czasy; zależą od temperatury otoczenia, budowy ciała i przyczyny zgonu.',h:T(['Czas od zgonu','Plamy opadowe','Stężenie','Temperatura'],[['1–2 h','pierwsze plamy','żwacze, twarz','plateau'],['3–4 h','zlewają się','dłonie, szyja','spada 0,5–1°C/h'],['6–8 h','przemieszczają się całkowicie','całe ciało, wraca po przełamaniu','≈ 29–31°C'],['8–12 h','częściowo przemieszczalne','maksimum, nie wraca','≈ 27–29°C'],['> 15 h','nieprzemieszczalne','utrzymuje się','zbliża się do otoczenia'],['2–3 doby','imbibicja','ustępuje','–']])},
s_woundtab:{t:'Rany – narzędzie i cechy',c:'Najważniejsze różnice w opisie ran.',h:T(['Rana','Brzegi','Kąty','Dno i ściany'],[['cięta','równe, gładkie','ostre','gładkie, bez mostków'],['kłuta','równe, mała rana','ostre (jeden lub dwa)','głęboki kanał'],['rąbana','równe z otarciem','ostre lub stępione','przecięta kość'],['tłuczona','nierówne, zasinione, otarte','zaokrąglone','mostki tkankowe'],['szarpana','nierówne, płaty skóry','nieregularne','kieszenie']])},
s_hangtab:{t:'Powieszenie, zadzierzgnięcie, zadławienie',c:'Porównanie trzech postaci ucisku na szyję.',h:T(['','Powieszenie','Zadzierzgnięcie','Zadławienie'],[['Siła','ciężar ciała','ręce sprawcy przez pętlę','ręka, przedramię'],['Bruzda','skośna, otwarta','pozioma, zamknięta','brak; ślady paznokci'],['Krtań i gnykowa','złamania rzadkie','częstsze','częste, mnogie'],['Wybroczyny','mniej','liczne','bardzo liczne'],['Okoliczności','samobójstwo','zabójstwo','zabójstwo']])},
s_alcotab:{t:'Alkohol – granice i przeliczniki',c:'Granice z ustawy o wychowaniu w trzeźwości; przelicznik krew–wydech 2100 : 1.',h:T(['Stan','Krew','Wydychane powietrze','Kwalifikacja'],[['dopuszczalny','< 0,2‰','< 0,1 mg/l','–'],['po użyciu alkoholu','0,2–0,5‰','0,1–0,25 mg/l','wykroczenie'],['nietrzeźwość','> 0,5‰','> 0,25 mg/l','przestępstwo']])},
s_toxmat:{t:'Materiał do badań toksykologicznych',c:'Co i skąd pobrać w czasie sekcji.',h:T(['Materiał','Ilość','Po co'],[['krew z żyły udowej (NaF)','ok. 30 ml','alkohol, leki – stężenie'],['krew z serca „pod korek”','ok. 5 ml','COHb'],['mocz','ok. 50 ml','przesiew, dłuższe okno'],['ciało szkliste','2–3 ml z obu oczu','alkohol w zwłokach gnijących'],['treść żołądka','całość','resztki tabletek'],['wątroba, mózg','ok. 50 g','metabolity, substancje lipofilne'],['włosy','pęczek z potylicy','narażenie przewlekłe']])}
};
for(const [k,v] of Object.entries(FX))FIGS.F[k]=Object.assign({src:'Opracowano na podstawie notatek'},v);
const LFIGS={'Wczesne znamiona śmierci i czas zgonu':['s_tlinetab'],'Otarcia, sińce i rany':['s_woundtab'],'Uduszenie gwałtowne':['s_hangtab'],'Alkohol etylowy':['s_alcotab'],'Trucizny i narkotyki':['s_toxmat']};

/* ---------- skróty ---------- */
const GL=[['ROLE','obrażenia wykluczające przeżycie','resuscitation obviously futile / lethal injuries – dekapitacja, zwęglenie, rozczłonkowanie'],['RKO','resuscytacja krążeniowo-oddechowa',''],['ZRM','zespół ratownictwa medycznego',''],['KK','Kodeks karny',''],['KPK','Kodeks postępowania karnego',''],['KC','Kodeks cywilny',''],['KRO','Kodeks rodzinny i opiekuńczy','m.in. domniemanie i zaprzeczenie ojcostwa'],['NN','osoba o nieustalonej tożsamości','nomen nescio'],['EDH','krwiak nadtwardówkowy','epidural hematoma'],['SDH','krwiak podtwardówkowy','subdural hematoma'],['SAH','krwotok podpajęczynówkowy','subarachnoid haemorrhage'],['DAI','rozlane uszkodzenie aksonalne','diffuse axonal injury'],['β-APP','białko prekursorowe amyloidu β','marker uszkodzenia aksonów'],['FOOSH','upadek na wyciągniętą rękę','fall on outstretched hand'],['SBS','zespół dziecka potrząsanego','shaken baby syndrome'],['AHT','urazowe uszkodzenie głowy z przemocy','abusive head trauma'],['GSR','pozostałości powystrzałowe','gunshot residue'],['MOS','mięsień mostkowo-obojczykowo-sutkowy',''],['HbCO','karboksyhemoglobina','to samo co COHb'],['COHb','karboksyhemoglobina','hemoglobina związana z tlenkiem węgla'],['MetHb','methemoglobina',''],['SHb','sulfhemoglobina',''],['HCN','cyjanowodór',''],['H₂S','siarkowodór',''],['CO','tlenek węgla',''],['CO₂','dwutlenek węgla',''],['STR','krótkie powtórzenia tandemowe','short tandem repeats – mikrosatelity'],['Y-STR','krótkie powtórzenia tandemowe chromosomu Y',''],['VNTR','powtórzenia tandemowe o zmiennej liczbie','variable number of tandem repeats'],['mtDNA','DNA mitochondrialne',''],['nDNA','DNA jądrowe',''],['PCR','łańcuchowa reakcja polimerazy','polymerase chain reaction'],['CODIS','zestaw markerów STR do porównań między laboratoriami','Combined DNA Index System'],['AMEL','amelogenina','gen do oznaczania płci'],['MP','prawdopodobieństwo przypadkowej zgodności','match probability'],['LR','iloraz wiarygodności','likelihood ratio = 1 / MP'],['PI','indeks ojcostwa','paternity index'],['PIc','łączny indeks ojcostwa','iloczyn PI wszystkich loci'],['cM','centymorgan','jednostka odległości genetycznej'],['rCRS','sekwencja Andersona','revised Cambridge Reference Sequence'],['HV1','obszar hiperzmienny 1 pętli D',''],['HV2','obszar hiperzmienny 2 pętli D',''],['EDTA','kwas wersenowy','antykoagulant w probówce fioletowej'],['FTA','karty do przechowywania DNA na sucho',''],['PSA','antygen swoisty dla prostaty','marker nasienia'],['HbF','hemoglobina płodowa',''],['ADH','dehydrogenaza alkoholowa',''],['ALDH','dehydrogenaza aldehydowa',''],['MEOS','mikrosomalny układ utleniania etanolu',''],['NaF','fluorek sodu','konserwant w probówce na alkohol'],['GC','chromatografia gazowa','złoty standard oznaczania alkoholu'],['IR','spektrometria w podczerwieni','alkomaty stacjonarne'],['EtG','glukuronid etylu','marker spożycia w moczu (3–5 dni)'],['PEth','fosfatydyloetanol','marker przewlekłego picia we krwi (2–4 tyg.)'],['Cmax','maksymalne stężenie',''],['AChE','acetylocholinoesteraza',''],['THC','tetrahydrokannabinol',''],['LSD','dietyloamid kwasu lizergowego',''],['MDMA','3,4-metylenodioksymetamfetamina','ecstasy'],['4-MMC','mefedron','syntetyczny katynon'],['OUN','ośrodkowy układ nerwowy',''],['DIC','rozsiane wykrzepianie wewnątrznaczyniowe',''],['LQTS','zespół wydłużonego QT','long QT syndrome'],['hbd','tydzień ciąży (hebdomas)',''],['POZ','podstawowa opieka zdrowotna',''],['ZMS','Zakład Medycyny Sądowej','']];

/* ---------- pojęcia ---------- */
const TR=[
['sd_klin','Śmierć kliniczna','śmier\\w* kliniczn\\w*','Ustanie oddychania i krążenia z utratą świadomości. Jest jeszcze odwracalna – to czas na skuteczną resuscytację.'],
['sd_osob','Śmierć osobnicza','śmier\\w* osobnicz\\w*','Nieodwracalne ustanie czynności mózgu jako całości lub pnia mózgu. Od tej chwili nie ma obowiązku ratowania życia, a narządy można pobrać do przeszczepu.'],
['sd_biol','Śmierć biologiczna','śmier\\w* biologiczn\\w*','Obumarcie całego organizmu – zaczynają się autoliza i gnicie.'],
['sd_agon','Agonia','agoni\\w*','Stopniowe wygasanie funkcji życiowych przed śmiercią: życie zredukowane, życie minimalne i śmierć pozorna. W śmierci nagłej jej nie ma.'],
['sd_inter','Okres interletalny','okres\\w* interletaln\\w*|międzyśmiertn\\w*','Czas między śmiercią kliniczną a biologiczną, w którym tkanki obumierają w różnym tempie i jeszcze reagują na bodźce.'],
['sd_supra','Reakcje suprawitalne','reakcj\\w* (suprawitaln|interletaln)\\w*','Miejscowe odpowiedzi tkanek na bodźce po śmierci (objaw Zako, wałek idiomuskularny, reakcja źrenicy na leki). Pomagają ocenić, że od zgonu minęło niewiele godzin.'],
['sd_zako','Objaw Zako','objaw\\w* Zako|Zako','Uderzenie w przednią powierzchnię uda nad rzepką wywołuje falę skurczu mięśni ku pachwinie. Występuje do ok. 1,5–2,5 h po zgonie.'],
['sd_walek','Wałek idiomuskularny','wałek\\w* (idiomuskularn|miotoniczn)\\w*|wałka idiomuskularnego','Zgrubienie mięśnia po uderzeniu twardym przedmiotem w poprzek włókien – do 2–3 h po zgonie.'],
['sd_gwalt','Śmierć gwałtowna','śmier\\w* gwałtown\\w*','Zgon wywołany czynnikiem zewnętrznym (uraz, trucizna, prąd, ogień) w okolicznościach zabójstwa, samobójstwa lub wypadku. Zawsze wymaga sekcji sądowo-lekarskiej.'],
['sd_nagla','Śmierć nagła','śmier\\w* nagł\\w*|zgon\\w* nagł\\w*','Zgon w ciągu sekund lub minut, niepoprzedzony agonią. Klasyfikuje się go w czterech typach – od jednoznacznej zmiany w sekcji (I) do sekcji ujemnej (IV).'],
['sd_tardieu','Plamki Tardieu','plamk\\w* Tardieu|Tardieu','Drobne wybroczyny pod opłucną, nasierdziem i w spojówkach – częste w uduszeniu i innych zgonach gwałtownych, ale nieswoiste.'],
['sd_livor','Plamy opadowe','plam\\w* opadow\\w*','Sinofioletowe zabarwienie najniżej położonych części ciała od krwi spływającej po ustaniu krążenia. Pojawiają się po 1–2 h, całkowicie przemieszczają się do 6–8 h, po ok. 15 h już nie. Ich barwa może wskazywać na zatrucie.'],
['sd_imbib','Imbibicja','imbibicj\\w*','Przesiąkanie tkanek barwnikiem krwi z rozpadłych krwinek – utrwalenie plam opadowych po 24–48 h.'],
['sd_rose','Róże cmentarne','róż\\w* cmentarn\\w*','Odmiana plam opadowych (zastój żylny) przy długiej agonii i u noworodków, głównie za uszami.'],
['sd_rigor','Stężenie pośmiertne','stężeni\\w* pośmiertn\\w*','Usztywnienie mięśni po wyczerpaniu ATP: twarz i dłonie po 1–3 h, całe ciało po 6–8 h, maksimum po 8–10 h, ustępuje od 2. doby. U niemowląt < 7. miesiąca nie występuje.'],
['sd_katal','Stężenie kataleptyczne','stężeni\\w* kataleptyczn\\w*','Natychmiastowe stężenie bez fazy zwiotczenia, utrwalające pozycję ciała z chwili zgonu. Opisywane głównie teoretycznie.'],
['sd_boks','Pozycja bokserska','pozycj\\w* (bokserska|bokserskiej|gladiatorsk\\w*)','Zgięcie kończyn u zwłok spalonych przez skurcz cieplny silniejszych zginaczy. Nie świadczy o walce ani o zażyciowości.'],
['sd_frigor','Oziębienie zwłok','oziębieni\\w*|stygnię\\w* zwłok','Spadek temperatury ciała po zgonie: po ok. 2 h plateau, potem 0,5–1°C/h. Orientacyjnie czas od zgonu ≈ 37 − T w odbytnicy + 3. W wodzie szybciej, w ziemi wolniej (4 : 2 : 1).'],
['sd_henssge','Nomogram Henssgego','Henssge\\w*','Wykres pozwalający oszacować czas zgonu z temperatury w odbytnicy, temperatury otoczenia i masy ciała, z poprawką na odzież i warunki.'],
['sd_tache','Tache noire','tache noire','Czarne poziome pasma na twardówce przy niedomkniętych powiekach – pośmiertne wysychanie.'],
['sd_autol','Autoliza','autoliz\\w*','Rozkład tkanek przez własne enzymy, bez udziału bakterii. Najszybciej przebiega w mózgu, wątrobie i nerkach.'],
['sd_gnic','Gnicie','gnici\\w*|gniln\\w*','Rozkład zwłok przez bakterie. Pierwsza zielona plama w prawym dole biodrowym po ok. 24 h, dalej rozdęcie, pęcherze i rozmiękanie narządów.'],
['sd_casper','Prawo Caspra','praw\\w* Caspra|Caspra','Ten sam stopień rozkładu powstaje w czasie w proporcji powietrze : woda : ziemia = 1 : 2 : 8.'],
['sd_eber','Próba Ebera','prób\\w* Ebera|Ebera','Wykrywa amoniak powstający przy gniciu. Pozwala ocenić, czy dodatnia próba wodna płuc noworodka nie wynika z gazów gnilnych.'],
['sd_tlusz','Przeobrażenie tłuszczowo-woskowe','tłuszczowo-woskow\\w*|przeobrażeni\\w* tłuszczow\\w*','Zmiana tłuszczów zwłok w mydła wapniowe w środowisku wilgotnym i beztlenowym (woda, mokra glina).'],
['sd_mumia','Strupieszczenie','strupieszczeni\\w*|mumifikacj\\w*','Mumifikacja – wysuszenie zwłok w środowisku suchym i przewiewnym, które hamuje rozwój bakterii.'],
['sd_torf','Przeobrażenie torfowe','torfow\\w*','Utrwalenie zwłok w kwaśnym, beztlenowym torfowisku: kości odwapniają się, skóra garbuje się.'],
['sd_pseudo','Pseudokrwiak nadtwardówkowy','pseudokrwiak\\w*|krwiak\\w* rzekom\\w*|pseudohematoma','Pośmiertny „krwiak” powstający w ogniu z krwi wypoconej z kości czaszki. Jest kruchy i gąbczasty, w odróżnieniu od litego skrzepu prawdziwego EDH.'],
['sd_zakrz','Zakrzep a skrzep','zakrzep\\w*|skrzep\\w*','Zakrzep powstaje za życia, jest kruchy i przylega do ściany naczynia. Skrzep tworzy się po śmierci, jest elastyczny i leży luźno.'],
['sd_cheilo','Cheiloskopia','cheiloskopi\\w*','Badanie śladów czerwieni wargowej w celach identyfikacyjnych.'],
['sd_prozop','Prozopologia','prozopologi\\w*','Badanie cech twarzy w celu ustalenia tożsamości.'],
['sd_dakt','Daktyloskopia','daktyloskopi\\w*','Identyfikacja na podstawie linii papilarnych – jedna z pewnych metod ustalania tożsamości.'],
['sd_superp','Superprojekcja','superprojekcj\\w*','Nałożenie zdjęcia przyżyciowego na obraz czaszki – metoda poszlakowa identyfikacji.'],
['sd_galen','Próba wodna płucna (Galena)','prób\\w* (wodn\\w* )?(płucn\\w*|Galena)|Galena','Płuca noworodka wrzucone do wody pływają, jeśli oddychał. Fałszywie dodatnia przy gniciu i sztucznej wentylacji, fałszywie ujemna po zachłyśnięciu.'],
['sd_breslau','Próba Breslaua','Breslau\\w*','Próba żołądkowo-jelitowa: powietrze w żołądku – noworodek przeżył 1–2 h, w jelicie cienkim 6–12 h, w grubym 12–24 h.'],
['sd_beclard','Jądro Béclarda','Béclard\\w*|Beclard\\w*','Jądro kostnienia w dolnej nasadzie kości udowej; ok. 5 mm świadczy o donoszeniu noworodka.'],
['sd_lub','Technika lubelska','technik\\w* lubelsk\\w*','Warstwowe nacinanie mięśni grzbietu, pośladków i kończyn w poszukiwaniu głębokich wylewów krwawych (pobicia, potrącenia).'],
['sd_uraz','Uraz a obrażenie','obrażeni\\w* ciała','Uraz to zadziałanie szkodliwej energii, obrażenie – jego widoczny skutek w tkankach (otarcie, siniec, rana, złamanie).'],
['sd_sztanc','Obrażenie sztancowe','sztancow\\w*','Obrażenie odwzorowujące kształt narzędzia lub wzór powierzchni (bieżnik, zderzak, wylot lufy). Pozwala zidentyfikować narzędzie.'],
['sd_tram','Siniec pasmowaty','siń\\w* pasmowat\\w*|tram-line','Dwie równoległe smugi zasinienia z jasnym pasem pośrodku – uderzenie obłym, podłużnym narzędziem (pałka, rurka).'],
['sd_battle','Objaw Battle’a','Battle\\w*','Siniec za uchem nad wyrostkiem sutkowatym, pojawiający się po 1–2 dniach – znak złamania podstawy czaszki w dole środkowym.'],
['sd_okul','Krwiaki okularowe','krwiak\\w* okularow\\w*|oczy szopa','Sińce wokół oczu przy złamaniu podstawy czaszki w dole przednim.'],
['sd_most','Mostki tkankowe','mostk\\w* tkankow\\w*','Nieprzerwane pasma tkanek (naczynia, nerwy) w dnie rany – cecha ran od narzędzi tępych (tłuczonych), nieobecna w ranach ciętych.'],
['sd_obron','Obrażenia obronne','obrażeni\\w* obronn\\w*','Obrażenia na grzbietowych powierzchniach rąk i przedramion od osłaniania głowy lub na dłoniach od chwytania ostrza. Świadczą o walce.'],
['sd_bokser','Złamanie bokserskie','złamani\\w* bokserski\\w*','Złamanie szyjki V kości śródręcza od uderzenia pięścią – obrażenie napastnika.'],
['sd_zazyc','Zażyciowość obrażeń','zażyciow\\w*|przyżyciow\\w*','Cechy dowodzące, że obrażenie powstało za życia: odczyn i gojenie, podbiegnięcia krwawe, krwotok, zachłyśnięcie krwią, zatory.'],
['sd_lampart','Płuco lamparcie','płuc\\w* lamparci\\w*','Rozsiane ogniska zachłyśnięcia krwią w płucach – dowód, że ofiara oddychała po urazie.'],
['sd_mess','Klin Messerera','klin\\w* Messerera|Messerer\\w*','Trójkątny odłam przy złamaniu zgięciowym kości długiej. Podstawa leży po stronie uderzenia, wierzchołek wskazuje kierunek siły.'],
['sd_jeff','Złamanie Jeffersona','Jefferson\\w*','Rozsadzające złamanie kręgu C1 od ucisku osiowego, np. przy skoku do płytkiej wody.'],
['sd_chance','Złamanie Chance’a','Chance\\w*','Poprzeczne złamanie trzonu i łuku kręgu (zwykle L1–L2) przy gwałtownym zgięciu na pasie biodrowym.'],
['sd_cep','Klatka cepowata','klatk\\w* cepowat\\w*','Złamanie co najmniej trzech sąsiednich żeber w dwóch miejscach; fragment ściany klatki porusza się paradoksalnie.'],
['sd_inerc','Urazy inercyjne','inercyjn\\w*|bezwładnościow\\w*','Naderwania narządów w miejscach ich umocowania przy gwałtownym hamowaniu (wnęki płuc, cieśń aorty, więzadło sierpowate).'],
['sd_puppe','Reguła Puppego','Pupp\\w*','Szczelina późniejszego złamania czaszki kończy się na szczelinie wcześniejszego – pozwala ustalić kolejność ciosów.'],
['sd_kapel','Linia kapeluszowa','lini\\w* kapeluszow\\w*','Linia największego obwodu głowy. Obrażenia powyżej niej przemawiają raczej za ciosem, poniżej – za upadkiem.'],
['sd_coup','Coup i contre-coup','contre-coup|coup','Coup – ognisko stłuczenia mózgu pod miejscem uderzenia (głowa nieruchoma, cios). Contre-coup – po stronie przeciwnej (głowa w ruchu, upadek).'],
['sd_dai','Rozlane uszkodzenie aksonalne','rozlan\\w* uszkodzeni\\w* aksonaln\\w*|\\bDAI\\b','Zerwanie aksonów przez siły ścinające przy przyspieszeniu kątowym głowy. Daje natychmiastową, głęboką śpiączkę; w mikroskopie buławki retrakcyjne.'],
['sd_duret','Krwotoki Dureta','Duret\\w*','Płomykowate wylewy w śródmózgowiu i moście przy wgłobieniu podnamiotowym – stan przedagonalny.'],
['sd_paltauf','Objaw Paltaufa','objaw\\w* Paltaufa','Malinowe zabarwienie tkanek wokół rany wlotowej od tlenku węgla z gazów prochowych – strzał z przystawienia lub bezpośredniego pobliża.'],
['sd_tatuaz','Tatuaż prochowy','tatuaż\\w* prochow\\w*','Niespalone ziarna prochu wbite w skórę wokół wlotu. Występuje przy strzale z odległości do ok. 1 m.'],
['sd_osmal','Strefa osmalenia','osmaleni\\w*','Osad sadzy wokół rany wlotowej – strzał z odległości do ok. 30 cm.'],
['sd_rabek','Rąbek otarcia i zabrudzenia','rąb\\w* (otarcia|zabrudzenia)','Stałe elementy rany wlotowej: pierścień otartego naskórka i osad smaru z pocisku na brzegach.'],
['sd_gsr','Pozostałości powystrzałowe (GSR)','pozostałości powystrzałow\\w*|\\bGSR\\b','Cząstki metali ze spłonki i pocisku osiadające na dłoniach i odzieży strzelającego.'],
['sd_backsp','Backspatter','backspatter','Wsteczny rozprysk krwi i tkanek z rany wlotowej na broń i strzelającego – typowy dla strzału z bliska.'],
['sd_zagard','Zagardlenie','zagardleni\\w*','Duszenie przez ucisk na szyję: powieszenie, zadzierzgnięcie i zadławienie.'],
['sd_powiesz','Powieszenie','powieszeni\\w*|wisiel\\w*','Zaciśnięcie pętli na szyi ciężarem własnego ciała. Prawie zawsze samobójstwo; zgon przez ucisk tętnic szyjnych i kręgowych.'],
['sd_zadz','Zadzierzgnięcie','zadzierzgnię\\w*','Zaciśnięcie pętli na szyi siłą rąk sprawcy. Bruzda jest pozioma i zamknięta; prawie zawsze zabójstwo.'],
['sd_zadl','Zadławienie','zadławieni\\w*','Ucisk szyi ręką, przedramieniem lub stopą – wyłącznie zabójstwo. Ślady paznokci, złamania krtani i kości gnykowej.'],
['sd_simon','Objaw Simona','objaw\\w* Simona|Simona','Wylewy krwawe na przednich powierzchniach krążków międzykręgowych odcinka lędźwiowego – zażyciowy objaw swobodnego wiszenia.'],
['sd_amussat','Objaw Amussata','Amussat\\w*','Poprzeczne pęknięcia błony wewnętrznej tętnic szyjnych wspólnych u wisielców.'],
['sd_martin','Objaw Martina','objaw\\w* Martina','Wybroczyny w przydance tętnic szyjnych wspólnych w powieszeniu.'],
['sd_burk','Burking','burking\\w*','Uduszenie przez siadanie na klatce piersiowej ofiary z jednoczesnym zatykaniem ust i nosa.'],
['sd_poz','Asfiksja pozycyjna','asfiksj\\w* pozycyjn\\w*','Uduszenie w pozycji, która uniemożliwia oddychanie i z której ofiara nie może się uwolnić.'],
['sd_utop','Utonięcie a utopienie','utonię\\w*|utopieni\\w*','Utonięcie – zgon z zachłyśnięcia wodą. Utopienie – zabójstwo przez utonięcie.'],
['sd_grzyb','Grzybek piany','grzyb\\w* pian\\w*','Biała drobnopęcherzykowa piana z ust i nosa topielca (woda, surfaktant, białko). Objaw nieswoisty.'],
['sd_paltsp','Plamki Paltaufa','plamk\\w* Paltaufa','Duże, rozmyte wybroczyny pod opłucną płuc u topielców.'],
['sd_wydler','Objaw Wydlera','Wydler\\w*','Spieniona treść w żołądku topielca – połykanie wody z powietrzem w czasie tonięcia.'],
['sd_okrz','Okrzemki','okrzem\\w*','Glony krzemowe z wody. Dowodzą utonięcia, gdy znajdzie się je w narządach krążenia dużego (szpik, nerki, wątroba) – nie w samych płucach.'],
['sd_prac','Skóra praczek','skór\\w* praczek','Pomarszczenie skóry dłoni i stóp w wodzie (opuszki po ok. 3 h, „rękawiczka” po ok. 3 tygodniach). Świadczy o czasie w wodzie, nie o utonięciu.'],
['sd_kurze','Kurze łapki','kurz\\w* łap\\w*','Jasne pasma skóry w kącikach oczu u ofiar pożaru – mrużyły oczy, więc żyły w czasie pożaru.'],
['sd_curl','Owrzodzenie Curlinga','Curling\\w*','Ostre owrzodzenie stresowe żołądka lub dwunastnicy u oparzonych.'],
['sd_znam','Znamię prądowe','znami\\w* prądow\\w*','Szarobiały, twardy guzek w miejscu wejścia prądu, odwzorowujący kształt przewodnika. Patognomoniczny dla porażenia prądem.'],
['sd_licht','Figury Lichtenberga','Lichtenberg\\w*','Drzewkowate, czerwonawe wykwity na skórze po uderzeniu pioruna; szybko znikają.'],
['sd_wisz','Plamki Wiszniewskiego','Wiszniewsk\\w*','Krwotoczne nadżerki śluzówki żołądka w hipotermii.'],
['sd_rozb','Paradoksalne rozbieranie się','paradoksaln\\w* rozbierani\\w*','Zdejmowanie odzieży w głębokiej hipotermii przez fałszywe uczucie gorąca. Może być mylnie wzięte za ślad napaści.'],
['sd_burr','Terminal burrowing','burrowing','Odruchowe wciskanie się wychłodzonej osoby w ciasne, ciemne miejsca tuż przed śmiercią.'],
['sd_dzieci','Dzieciobójstwo','dzieciobójstw\\w*','Zabicie dziecka przez matkę w okresie porodu pod wpływem jego przebiegu (art. 149 KK). Może być czynne lub bierne.'],
['sd_przedg','Przedgłowie','przedgłowi\\w*','Obrzęk tkanek miękkich główki powstający w czasie porodu; przekracza szwy czaszkowe i świadczy o świeżym urodzeniu.'],
['sd_cefal','Krwiak podokostnowy','krwiak\\w* podokostnow\\w*','Wylew krwi pod okostną kości czaszki noworodka; w przeciwieństwie do przedgłowia nie przekracza szwów.'],
['sd_macer','Maceracja','maceracj\\w*','Autoliza płodu w macicy – jednoznaczny dowód, że płód zmarł przed porodem.'],
['sd_maltr','Zespół dziecka maltretowanego','dzieck\\w* maltretowan\\w*','Powtarzająca się przemoc lub zaniedbanie: obrażenia w różnym wieku, w nietypowych miejscach, niezgodne z wywiadem.'],
['sd_sbs','Zespół dziecka potrząsanego','dzieck\\w* potrząsan\\w*|\\bSBS\\b','Krwiak podtwardówkowy, wylewy do siatkówki i uszkodzenie mózgu po gwałtownym potrząsaniu niemowlęciem.'],
['sd_ciezki','Ciężki uszczerbek na zdrowiu','ciężk\\w* uszczerb\\w*','Art. 156 KK: utrata wzroku, słuchu, mowy, zdolności płodzenia, inne ciężkie kalectwo, choroba zagrażająca życiu lub długotrwała, trwała choroba psychiczna, niezdolność do pracy w zawodzie, trwałe zeszpecenie.'],
['sd_sredni','Średni i lekki uszczerbek','średni\\w* uszczerb\\w*|lekk\\w* uszczerb\\w*','Art. 157 KK: naruszenie czynności narządu lub rozstrój zdrowia trwający > 7 dni (średni) lub ≤ 7 dni (lekki).'],
['sd_naraz','Narażenie na niebezpieczeństwo','naraż\\w* na (bezpośrednie )?niebezpieczeństw\\w*','Art. 160 KK: karalne jest samo narażenie człowieka na bezpośrednie niebezpieczeństwo utraty życia lub ciężkiego uszczerbku. Surowiej odpowiada osoba zobowiązana do opieki.'],
['sd_str','STR','\\bSTR\\w*','Krótkie powtórzenia tandemowe (1–6 pz). Ludzie różnią się liczbą powtórzeń; bada się je PCR i elektroforezą kapilarną. Podstawa identyfikacji i badań ojcostwa.'],
['sd_amel','Amelogenina','amelogenin\\w*','Gen na chromosomach X i Y o różnej długości. Jeden prążek = kobieta, dwa = mężczyzna.'],
['sd_chim','Chimeryzm','chimeryzm\\w*','Obecność dwóch profili DNA w jednym organizmie, np. po przeszczepie szpiku (krew ma DNA dawcy).'],
['sd_hetero','Heteroplazmia','heteroplazmi\\w*','Obecność więcej niż jednego wariantu mtDNA w komórce lub tkance – najczęściej we włosach.'],
['sd_cytb','Cytochrom B','cytochrom\\w* B','Gen mtDNA stały w obrębie gatunku, a różny między gatunkami – służy do ustalenia, czy ślad pochodzi od człowieka czy zwierzęcia.'],
['sd_mp','Prawdopodobieństwo przypadkowej zgodności','prawdopodobieństw\\w* przypadkow\\w* zgodności','Szansa, że losowa niespokrewniona osoba ma ten sam profil DNA. Im mniejsze, tym silniejszy dowód; LR = 1 / MP.'],
['sd_essen','Wzór Essen-Möllera','Essen-M\\w*','Wzór na prawdopodobieństwo ojcostwa: P = PIc / (PIc + 1) × 100% przy prawdopodobieństwie a priori 0,5. Ojcostwo uznaje się przy P > 99,9999%.'],
['sd_domn','Domniemanie ojcostwa','domniemani\\w* ojcostwa|zasad\\w* 300 dni','Za ojca dziecka urodzonego w małżeństwie lub do 300 dni po jego ustaniu uważa się męża matki.'],
['sd_luminol','Luminol','luminol\\w*','Odczynnik, który świeci w kontakcie z krwią i nie niszczy DNA – służy do szukania śladów krwi.'],
['sd_wydz','Status wydzielacza','wydzielacz\\w*','Ok. 80% ludzi wydziela antygeny grupy krwi do płynów ustrojowych, więc grupę można ustalić np. ze śliny lub nasienia.'],
['sd_widmark','Wzór Widmarka','Widmark\\w*','C = A / (p × r): maksymalne stężenie alkoholu (‰) z ilości wypitego etanolu w gramach (A), masy ciała (p) i współczynnika r (0,7 u mężczyzn, 0,6 u kobiet), pomniejszone o deficyt resorpcji.'],
['sd_beta','Współczynnik eliminacji β60','β60|współczynnik\\w* eliminacji','Godzinowe tempo spadku stężenia alkoholu – średnio 0,1–0,2‰/h. Służy do obliczeń retrospektywnych.'],
['sd_defic','Deficyt resorpcji','deficyt\\w* (resorpcji|alkoholow\\w*)','Różnica między stężeniem wyliczonym a rzeczywistym – średnio 10–20%, przy pełnym żołądku więcej.'],
['sd_endog','Alkohol endogenny','alkohol\\w* endogenn\\w*','Etanol powstający pośmiertnie z fermentacji w zwłokach (do ok. 0,5–1‰). Wskazują na niego inne alkohole fermentacyjne, np. n-propanol.'],
['sd_nietrz','Stan nietrzeźwości','stan\\w* nietrzeźwości','Stężenie alkoholu > 0,5‰ we krwi lub > 0,25 mg/l w wydychanym powietrzu – przestępstwo. Stan po użyciu alkoholu to 0,2–0,5‰ (wykroczenie).'],
['sd_etg','EtG i PEth','\\bEtG\\b|\\bPEth\\b','Markery spożycia alkoholu: glukuronid etylu w moczu (3–5 dni) i fosfatydyloetanol we krwi (2–4 tygodnie, picie przewlekłe).'],
['sd_cohb','Karboksyhemoglobina','karboksyhemoglobin\\w*|\\bCOHb\\b|\\bHbCO\\b','Hemoglobina związana z tlenkiem węgla (CO wiąże się 200–250 razy silniej niż tlen). Barwi krew i plamy opadowe na malinowo; ≥ 50% oznacza zatrucie śmiertelne.'],
['sd_wach','Próba Wachholza-Sieradzkiego','Wachholz\\w*','Najczulsza próba strątowa na karboksyhemoglobinę (od ok. 5% COHb).'],
['sd_szcz','Szczawian wapnia','szczawian\\w* wapnia','Kryształy powstające z kwasu szczawiowego w zatruciu glikolem etylenowym; zatykają kanaliki nerkowe.'],
['sd_chol','Zespół cholinergiczny','zesp\\w* cholinergiczn\\w*','Objawy nadmiaru acetylocholiny po zablokowaniu AChE (fosforoorganiczne): szpilkowate źrenice, ślinotok, poty, skurcz oskrzeli, bradykardia, fascykulacje, porażenie mięśni.']
];

/* ---------- przypadki ---------- */
const N='Notatki: Medycyna sądowa';
const CS=[
{id:'s_tod',mod:'Wczesne znamiona śmierci i czas zgonu',ic:'s_clock',title:'Kiedy zmarł sąsiad z parteru?',
 intro:'Rano policja wzywa cię do mieszkania 70-letniego mężczyzny, który od wczoraj nie odbierał telefonu. Leży na plecach na podłodze, ubrany w piżamę. W pokoju jest ok. 20°C.',
 steps:[
 {t:'Na plecach, pośladkach i tylnej stronie ud widać sinofioletowe plamy; w miejscach przylegania łopatek i pośladków do podłogi skóra jest blada. Po ucisku palcem plamy bledną tylko częściowo.',v:{'Miejsce':'mieszkanie','Otoczenie':'20°C'},q:'Co mówią plamy opadowe?',
  o:[['Od zgonu minęło ok. 8–12 godzin, zwłoki leżą w pierwotnej pozycji',1,'Plamy częściowo przemieszczalne i bladnące pod uciskiem to zwykle 8–12 h. Ich ułożenie zgadza się z pozycją na plecach, a blade miejsca przylegania potwierdzają ucisk podłoża.'],['Zgon nastąpił w ciągu ostatniej godziny',0,'Plamy pojawiają się dopiero po 1–2 h, a w pełni rozwinięte są po kilku godzinach.'],['Zwłoki na pewno przeniesiono',0,'Przeniesienie zdradzają plamy w dwóch niepasujących do siebie miejscach. Tu jest jedno, zgodne z pozycją ciała.'],['Plamy wskazują na zatrucie tlenkiem węgla',0,'W zatruciu CO plamy mają barwę malinową, nie sinofioletową.']]},
 {t:'Stężenie pośmiertne jest wyraźne we wszystkich stawach; po przełamaniu w łokciu już nie wraca. Temperatura w odbytnicy wynosi 29°C.',v:{'T odbytnicy':'29°C','Otoczenie':'20°C'},q:'Jak oszacujesz czas zgonu?',
  o:[['Na ok. 10–12 h – wszystkie znamiona są zgodne',1,'Stężenie, które po przełamaniu nie wraca, to co najmniej 8–10 h. Z temperatury: 37 − 29 + 3 = 11 h. Wszystkie trzy znamiona wskazują ten sam przedział. Dokładniej liczy się nomogramem Henssgego.'],['Na 3–4 h, bo stężenie jest dopiero w rozwoju',0,'W 3–4 h stężenie obejmuje głównie twarz i dłonie, a po przełamaniu wraca.'],['Na ponad 3 doby',0,'Po 3 dobach stężenie ustępuje, a temperatura zwłok wyrównuje się z otoczeniem.'],['Czasu nie da się oszacować bez sekcji',0,'Wczesne znamiona śmierci służą właśnie do orientacyjnego ustalenia czasu zgonu na miejscu.']]},
 {t:'Na stole leżą leki nasercowe. Brak obrażeń i śladów walki, mieszkanie zamknięte od środka.',v:{'Obrażenia':'brak','Drzwi':'zamknięte od środka'},q:'Co dalej ze zwłokami?',
  o:[['O sekcji decyduje prokurator – przy niewyjaśnionym zgonie zwykle ją zleca',1,'Lekarz stwierdza zgon i opisuje znamiona, a decyzję o sekcji sądowo-lekarskiej podejmuje prokurator. Niejasna przyczyna zgonu w domu to częsty powód jej zlecenia.'],['Rodzina może się sprzeciwić sekcji sądowej',0,'Sprzeciw rodziny dotyczy tylko sekcji klinicznej w szpitalu.'],['Lekarz sam zleca sekcję w zakładzie medycyny sądowej',0,'Sekcję sądowo-lekarską zleca prokurator lub sąd.'],['Wpisuje się zgon naturalny bez dalszych czynności',0,'Bez dokumentacji leczenia i przy nagłym zgonie przyczyna pozostaje niewyjaśniona.']]}],
 sum:'Czas zgonu szacuje się z kilku znamion naraz: plamy opadowe (8–12 h – częściowo przemieszczalne), stężenie (po 8–10 h nie wraca po przełamaniu) i temperatura (37 − T + 3). O sekcji decyduje prokurator.',
 src:[[N+' – Nauka o śmierci',''],['Henssge C., Madea B. – Estimation of the time since death (Forensic Sci Int 2007)','https://pubmed.ncbi.nlm.nih.gov/17196351/']]},
{id:'s_hang',mod:'Uduszenie gwałtowne',ic:'s_neck',title:'Pętla na szyi: samobójstwo czy zabójstwo?',
 intro:'W piwnicy domu jednorodzinnego znaleziono zwłoki 35-letniego mężczyzny. Rodzina odcięła go od rury i ułożyła na podłodze. Zgłosili, że „sam to zrobił”.',
 steps:[
 {t:'Na szyi bruzda po sznurze. Biegnie skośnie ku górze i tyłowi, za prawym uchem zanika w skórze owłosionej. Najgłębsza jest z przodu po lewej.',v:{'Pętla':'sznur','Pozycja':'zdjęty z rury'},q:'Jak ocenisz tę bruzdę?',
  o:[['Typowa bruzda wisielcza – węzeł był za prawym uchem',1,'Skośny przebieg ku węzłowi, przerwa pod węzłem (bruzda otwarta) i największa głębokość naprzeciw węzła to cechy powieszenia.'],['Bruzda po zadzierzgnięciu',0,'W zadzierzgnięciu bruzda jest pozioma, zamknięta i równej głębokości.'],['Ślady po zadławieniu ręką',0,'Zadławienie nie daje bruzdy, tylko otarcia od paznokci i podbiegnięcia.'],['Bruzda rzekoma od kołnierzyka',0,'Bruzda rzekoma nie wznosi się skośnie i nie ma przerwy pod węzłem.']]},
 {t:'W czasie sekcji stwierdzasz wylewy krwawe w mięśniach szyi przy przyczepach obu mięśni MOS do obojczyka oraz wylewy na przednich powierzchniach krążków międzykręgowych w odcinku lędźwiowym.',v:{'Mięśnie szyi':'wylewy','Kręgosłup L':'wylewy'},q:'O czym to świadczy?',
  o:[['Mężczyzna żył w chwili zawieszenia – to objawy zażyciowości',1,'Wylewy w mięśniach szyi i objaw Simona (wylewy na krążkach lędźwiowych przy swobodnym wiszeniu) świadczą, że krążenie trwało w czasie wiszenia.'],['Powieszono już martwe ciało',0,'Pośmiertne zawieszenie nie daje wylewów krwawych.'],['Świadczą o pobiciu przed śmiercią',0,'Ten układ wylewów jest typowy dla powieszenia, nie dla pobicia.'],['Są artefaktem sekcyjnym',0,'Artefaktom zapobiega skrwawienie narządów szyi – szyję bada się na końcu.']]},
 {t:'Na przedramionach brak ran i sińców, pod paznokciami brak tkanek. Na szyi nie ma śladów paznokci. Obok leży przewrócony stołek.',v:{'Obrażenia obronne':'brak','Stołek':'przewrócony'},q:'Jaki wniosek jest najbardziej uzasadniony?',
  o:[['Obraz odpowiada samobójczemu powieszeniu',1,'Bruzda wisielcza, objawy zażyciowości, brak obrażeń obronnych i śladów walki przemawiają za samobójstwem. Ostateczną kwalifikację ustala prokurator, uwzględniając też toksykologię i okoliczności.'],['To typowe zadzierzgnięcie',0,'Bruzda i brak śladów walki temu przeczą.'],['Rodzina na pewno sfingowała powieszenie',0,'Nic w badaniu na to nie wskazuje; zdjęcie wisielca przez bliskich jest częste.'],['Bez złamania kręgosłupa nie można rozpoznać powieszenia',0,'W samobójczym powieszeniu kręgosłup prawie nigdy się nie łamie – zgon wynika z niedotlenienia mózgu.']]}],
 sum:'Bruzda wisielcza wznosi się ku węzłowi i jest pod nim przerwana. Zażyciowość potwierdzają wylewy w mięśniach szyi oraz objawy Simona, Amussata i Martina. Ocenę uzupełnia brak obrażeń obronnych.',
 src:[[N+' – Uduszenie',''],['Saukko P., Knight B. – Knight’s Forensic Pathology, rozdz. o uduszeniu','']]},
{id:'s_gun',mod:'Obrażenia postrzałowe',ic:'s_target',title:'Strzał w skroń',
 intro:'W samochodzie na leśnym parkingu znaleziono zwłoki 48-letniego mężczyzny z raną głowy. Pistolet leży na podłodze pod jego prawą ręką.',
 steps:[
 {t:'W prawej okolicy skroniowej rana gwiazdkowata z odciskiem wylotu lufy na skórze; tkanki wokół są malinowe. Po lewej stronie głowy rana nieregularna, bez ubytku tkanki.',v:{'Rana 1':'prawa skroń','Rana 2':'lewa skroń'},q:'Która rana jest wlotowa i z jakiej odległości strzelano?',
  o:[['Prawa – wlot, strzał z przystawienia',1,'Odcisk lufy (obrażenie sztancowe), rana gwiazdkowata nad kością i objaw Paltaufa to cechy strzału z przystawienia. Lewa rana bez ubytku tkanki to wylot.'],['Lewa – wlot, strzał z oddali',0,'Wylot jest nieregularny i nie ma ubytku tkanki ani rąbka zabrudzenia.'],['Prawa – wlot, strzał z ok. 2 m',0,'Z oddali nie powstaje odcisk lufy ani objaw Paltaufa.'],['Nie da się tego ustalić bez sekcji',0,'Cechy rany wlotowej z przystawienia są dobrze widoczne już w oględzinach.']]},
 {t:'Przy sekcji widzisz otwór w kości skroniowej prawej. Od strony jamy czaszki brzegi otworu są ścięte lejkowato.',v:{'Kość':'lejek od wewnątrz'},q:'Co potwierdza ten obraz?',
  o:[['Kierunek strzału z prawej do lewej',1,'Otwór w kości płaskiej rozszerza się w kierunku lotu pocisku – przy wlocie od strony wewnętrznej, przy wylocie od zewnętrznej.'],['Kierunek z lewej do prawej',0,'Wtedy lejek przy prawej kości byłby od strony zewnętrznej.'],['Że były dwa strzały',0,'Jeden kanał z wlotem i wylotem wskazuje na jeden strzał.'],['Złamanie od upadku',0,'Otwór z lejkiem to typowy obraz postrzału kości płaskiej.']]},
 {t:'Technik chce wyjąć fragment pocisku z mózgu pęsetą chirurgiczną i sprawdzić kanał rany metalową sondą.',v:{'Dowody':'pocisk w tkankach'},q:'Co mu odpowiesz?',
  o:[['Nie – pocisk wyjmuję palcami lub narzędziem z gumową końcówką, a kanał preparuję warstwami',1,'Metal rysuje płaszcz pocisku i niszczy ślady gwintu lufy potrzebne do identyfikacji broni. Sonda tworzy fałszywe kanały.'],['Tak, tak jest najszybciej',0,'Szybkość nie może niszczyć dowodów.'],['Pocisku nie trzeba zabezpieczać, wystarczy broń',0,'Pocisk wiąże obrażenie z konkretną bronią – trzeba go zabezpieczyć.'],['Pocisk wkłada się do woreczka z formaliną',0,'Pocisk zabezpiecza się na sucho, w opisanym opakowaniu.']]}],
 sum:'Wlot z przystawienia: odcisk lufy, rana gwiazdkowata nad kością, objaw Paltaufa. Lejek w kości płaskiej otwiera się w kierunku lotu pocisku. Pocisku nie chwyta się metalem, a kanału nie sonduje.',
 src:[[N+' – Balistyka','']]},
{id:'s_fire',mod:'Pożar, prąd i hipotermia',ic:'s_flame',title:'Ciało w spalonym mieszkaniu',
 intro:'Po ugaszeniu pożaru mieszkania strażacy znaleźli zwłoki kobiety. Są częściowo zwęglone, ułożone w pozycji z ugiętymi kończynami.',
 steps:[
 {t:'Kończyny są zgięte jak u boksera. Na udach widać szczelinowate pęknięcia skóry.',v:{'Pozycja':'bokserska','Skóra':'pęknięcia'},q:'Czy te zmiany świadczą o przemocy?',
  o:[['Nie – to zmiany cieplne, które powstają także po śmierci',1,'Pozycja bokserska wynika ze skurczu cieplnego mięśni, a pęknięcia skóry od żaru są płytkie i bez podbiegnięć.'],['Tak – pozycja świadczy o walce przed śmiercią',0,'To częsty błąd: pozycja bokserska nie ma związku z obroną.'],['Tak – pęknięcia to rany cięte',0,'Rany cięte miałyby podbiegnięcia krwawe i równe, głębokie brzegi.'],['Tak – świadczą o uduszeniu',0,'Uduszenie nie daje takich zmian.']]},
 {t:'W tchawicy i oskrzelach jest sadza, w żołądku też. HbCO we krwi wynosi 64%. W kącikach oczu jasne pasma skóry.',v:{'HbCO':'64%','Sadza':'tchawica, żołądek'},q:'Co z tego wynika?',
  o:[['Kobieta żyła w czasie pożaru i zmarła z zatrucia CO',1,'Sadza w drogach oddechowych i żołądku, HbCO > 50% i „kurze łapki” dowodzą, że oddychała w ogniu. Tlenek węgla to najczęstsza przyczyna zgonu na miejscu pożaru.'],['Zmarła przed pożarem',0,'Zwłoki nie wdychają sadzy i nie wiążą CO w takim stężeniu.'],['Zmarła z oparzeń w szpitalu',0,'Zgon nastąpił na miejscu; w szpitalu przyczyną są zwykle zakażenia.'],['Sadza dostała się do tchawicy po śmierci',0,'Sadza w głębokich oskrzelach i w żołądku wymaga oddychania i połykania.']]},
 {t:'Pod kością czaszki leży kruchy, gąbczasty, brunatny „krwiak” nadtwardówkowy. Kości czaszki są nadpalone od zewnątrz.',v:{'Czaszka':'nadpalona','Krwiak':'kruchy, gąbczasty'},q:'Jak go zinterpretujesz?',
  o:[['To pseudokrwiak z działania ognia, nie dowód urazu',1,'Krew wypocona z kości w żarze tworzy kruchy, gąbczasty „krwiak”. Prawdziwy EDH to lity skrzep, zwykle ze złamaniem łuski skroniowej.'],['To krwiak po ciosie w głowę',0,'Brak złamania, a wygląd jest typowy dla pseudokrwiaka.'],['To krwiak podtwardówkowy',0,'Leży nad oponą twardą i ma cechy artefaktu cieplnego.'],['To ropień',0,'Ropień nie powstaje w ogniu i ma inną budowę.']]}],
 sum:'O tym, że ofiara żyła w pożarze, świadczą sadza w drogach oddechowych i żołądku, HbCO ≥ 50% i „kurze łapki”. Pozycja bokserska, pęknięcia skóry i pseudokrwiak to zmiany pośmiertne od ognia.',
 src:[[N+' – Obrażenia termiczne','']]},
{id:'s_alco',mod:'Alkohol etylowy',ic:'s_glass',title:'Kierowca, który uciekł z miejsca wypadku',
 intro:'O 22:00 kierowca potrącił rowerzystę i odjechał. Zatrzymano go o 1:00 w domu. Twierdzi, że po powrocie nic nie pił. Odmawia badania alkomatem.',
 steps:[
 {t:'Policja przywozi zatrzymanego na SOR i żąda pobrania krwi. Mężczyzna mówi, że się nie zgadza.',v:{'Godzina':'1:00','Alkomat':'odmowa'},q:'Co robisz?',
  o:[['Pobieram krew – zgoda nie jest wymagana; skórę odkażam środkiem bez alkoholu i używam zestawu z NaF',1,'Przy odmowie badania wydechu krew pobiera się na żądanie policji bez zgody. Środek przymusu stosuje policja, nie lekarz. Odkażanie alkoholem zawyżyłoby wynik.'],['Odmawiam, bo brak zgody pacjenta',0,'Lekarz ma obowiązek pobrać krew na żądanie uprawnionego organu.'],['Pobieram krew do probówki na morfologię',0,'Krew bez certyfikowanego zestawu z fluorkiem sodu nie ma wartości sądowej.'],['Odkażam skórę spirytusem',0,'Alkohol w środku dezynfekcyjnym może sztucznie zawyżyć wynik.']]},
 {t:'Krew pobrano o 1:00. Wynik (chromatografia gazowa): 0,9‰.',v:{'Stężenie':'0,9‰','Czas':'3 h po zdarzeniu'},q:'Jakie stężenie miał najpewniej w chwili wypadku?',
  o:[['Ok. 1,2–1,5‰',1,'Obliczenie retrospektywne: 0,9 + β60 × t = 0,9 + 0,1–0,2 × 3. Warunki są spełnione: ≤ 5 h, stężenie ≥ 0,4–0,5‰, sprawca twierdzi, że nie pił po zdarzeniu.'],['Ok. 0,3‰',0,'Stężenie w chwili zdarzenia nie może być niższe niż później w fazie eliminacji.'],['Dokładnie 0,9‰',0,'Przez 3 godziny alkohol był eliminowany – trzeba to doliczyć.'],['Ponad 3‰',0,'Takie stężenie wymagałoby eliminacji ok. 0,7‰/h – nierealnej.']]},
 {t:'Obrońca twierdzi, że zatrzymany pił dopiero w domu, po wypadku – wódkę, ok. 200 ml.',v:{'Masa ciała':'85 kg','Wódka':'200 ml 40%'},q:'Jak to zweryfikujesz?',
  o:[['Wzorem Widmarka i badaniem kilku próbek krwi lub moczu',1,'200 ml 40% = 80 ml etanolu = 64 g. Widmark: 64 / (85 × 0,7) ≈ 1,08‰, po odjęciu deficytu ok. 0,9‰. Taka wersja jest więc możliwa i dlatego przy „piciu po zdarzeniu” obliczenie retrospektywne traci wiarygodność. Rozstrzyga porównanie krwi i moczu oraz dwie próbki krwi w odstępie (faza wchłaniania czy eliminacji).'],['Wersja obrońcy jest bez znaczenia',0,'Picie po zdarzeniu podważa podstawowy warunek obliczenia retrospektywnego.'],['Wystarczy zapach z ust',0,'To dowód subiektywny, pomocniczy.'],['Badaniem włosów',0,'Włosy nie oddają jednorazowego spożycia sprzed kilku godzin.']]}],
 sum:'Krew na alkohol pobiera się na żądanie policji bez zgody, do zestawu z NaF, po odkażeniu bez alkoholu. Wzór retrospektywny (C + β60 × t) wymaga ≤ 5 h, stężenia ≥ 0,4–0,5‰ i braku picia po zdarzeniu; wzór Widmarka sprawdza wiarygodność wersji o piciu.',
 src:[[N+' – Toksykologia: alkohol etylowy',''],['Ustawa o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi, art. 46','https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19820350230']]}
];
return {PATH,LESSONS,NUMX,WINTRO,GLOSS:GL,TERMS:TR,CASES:CS,FIGS:LFIGS,SEC,forCard};
})();
