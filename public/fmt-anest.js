/* Uporządkowane teksty lekcji – mechanizm wspólny dla wszystkich przedmiotów + anestezjologia */
window.LFMT_APPLY=function(lessons,map){if(!lessons||!map)return;for(const L of lessons){const m=map[L.s];if(!m)continue;for(const c of L.c){if(m[c[0]]!=null)c[1]=m[c[0]]}if(m.__lead)L.lead=m.__lead;if(m.__key)L.key=m.__key}};
window.LFMT_APPLY(window.LESSONS,{
'Znieczulenie ogólne':{
'Ocena dróg oddechowych':`Przed każdym znieczuleniem przewidujemy, czy intubacja będzie trudna:

- **Skala Mallampatiego** – co widać w gardle przy wysuniętym języku; klasy III–IV = ryzyko
- **Test Patila** – odległość tarczowo-bródkowa; < 6 cm = ryzyko
- **Test Caldera** – czy pacjent wysunie żuchwę przed górne siekacze
- **Skala Wilsona** – 5 cech po 0–2 pkt; > 2 pkt = ryzyko
- **LEMON** – szybka ocena: wygląd, reguła 3-3-2, Mallampati, niedrożność, ruchomość szyi`,
'Klasyfikacja ASA':`Ocenia ogólny stan zdrowia pacjenta (nie wielkość operacji):

| Klasa | Pacjent |
| I | zdrowy |
| II | łagodna choroba ogólnoustrojowa |
| III | ciężka choroba z ograniczeniami |
| IV | choroba stale zagrażająca życiu |
| V | umierający, nie przeżyje bez operacji |
| VI | śmierć mózgu – dawca narządów |

> **E** po klasie (np. ASA III E) = zabieg w trybie nagłym.`,
'Premedykacja':`Leki podawane przed znieczuleniem.

**Cele:**
- zniesienie lęku
- sedacja z zachowaniem odruchów obronnych
- niepamięć okołozabiegowa

**Najważniejsza grupa:** benzodiazepiny – zwykle midazolam.`,
'Głodzenie':`| Co | Ile godzin przed znieczuleniem |
| Posiłki stałe | 6 h |
| Płyny klarowne (woda, herbata bez mleka) | 2 h |
| Mleko matki (dzieci) | 4 h |
| Mleko modyfikowane (dzieci) | 6 h |`,
'Monitorowanie':`Standard w czasie znieczulenia:

- **EKG**
- **NIBP** – mankiet o szerokości ok. 40% obwodu ramienia
- **Pulsoksymetria** (SpO₂)
- **Kapnografia** – EtCO₂ 35–45 mmHg
- **TOF** – stopień zwiotczenia
- **Temperatura**
- **BIS** – głębokość snu; cel 40–60`,
'Etapy znieczulenia':`1. **Indukcja**
  - preoksygenacja
  - opioid → anestetyk → środek zwiotczający
  - intubacja
2. **Podtrzymanie** – anestetyk wziewny lub wlew dożylny, opioid, zwiotczenie
3. **Wybudzenie**
  - odwrócenie blokady nerwowo-mięśniowej
  - ekstubacja
  - sala budzeń – wypis przy skali Aldreta ≥ 9 pkt`,
'Hipertermia złośliwa':`- **Przyczyna:** mutacja genu **RYR1** (receptor rianodynowy)
- **Wyzwalacze:** anestetyki wziewne i sukcynylocholina
- **Pierwszy objaw:** rosnące EtCO₂ mimo zwiększania wentylacji; potem tachykardia, sztywność mięśni, gorączka
- **Leczenie:** odstaw wyzwalacz, podaj **dantrolen 2,5 mg/kg** i.v. (powtarzaj), chłodzenie`,
'Pełny żołądek':`Chorego z ryzykiem aspiracji znieczulamy metodą **szybkiej indukcji (RSI)**:

1. dobra preoksygenacja
2. anestetyk + szybko działający środek zwiotczający: sukcynylocholina lub **rokuronium 1,2 mg/kg**
3. szybka intubacja, bez zbędnej zwłoki

> Przy ryzyku desaturacji dopuszcza się delikatną wentylację maską. Ucisk Sellicka nie ma udowodnionej skuteczności.`},
'Anestezjologia w położnictwie':{
'Krążenie':`| Parametr | Zmiana w ciąży |
| Rzut serca | ↑ o ok. 50% |
| Opór naczyniowy (SVR) | ↓ o ok. 20% |
| Hemoglobina | ↓ o ok. 15% – fizjologiczna anemia z rozcieńczenia |`,
'Oddychanie':`- **FRC ↓ o 30%** (mniejszy zapas tlenu) + **zużycie tlenu ↑** → bardzo szybka desaturacja w bezdechu
- Fizjologiczna hiperwentylacja – docelowe **PaCO₂ 27–32 mmHg**`,
'Zespół aortalno-kawalny':`- **Mechanizm:** macica uciska żyłę główną dolną (i aortę) → mniejszy powrót żylny → ↓ rzutu serca i ciśnienia
- **Postępowanie:** ułóż pacjentkę na **lewym boku** (lub podłóż klin pod prawy pośladek, przesuń macicę w lewo)`,
'Drogi oddechowe':`Śluzówki są obrzęknięte i przekrwione:

- używaj **mniejszych rurek – 6,0–7,0**
- **unikaj intubacji przez nos** (krwawienie)
- intubacja u ciężarnej jest częściej trudna – przygotuj plan B`,
'Łożysko':`| Przechodzą | Nie przechodzą |
| leki lipofilne i o małej cząsteczce (opioidy, anestetyki, LZP) | środki zwiotczające |
| | glikopirolat |
| | insulina, heparyny |`,
'Pułapka jonowa':`- Płód ma niższe pH niż matka (zwłaszcza w kwasicy).
- **LZP i opioidy** przechodzą do płodu, tam ulegają **jonizacji** i nie mogą wrócić → kumulują się u płodu.`,
'Ból porodowy':`| Okres porodu | Skąd ból | Segmenty |
| I | skurcze macicy, rozwieranie szyjki | **Th10–L1** |
| II | rozciąganie pochwy i krocza | dodatkowo **S2–S4** (nerw sromowy) |`},
'Leki w znieczuleniu ogólnym':{
'Propofol':`- Hipnotyk „najbliższy ideałowi”, **bez działania przeciwbólowego**
- **Działania niepożądane:**
  - hipotensja
  - bezdech
  - **PRIS** (zespół poinfuzyjny) przy długich, dużych wlewach`,
'Etomidat':`- **Stabilny hemodynamicznie** → wybór we wstrząsie i u chorych kardiologicznych
- **Wada:** hamuje **11-β-hydroksylazę** → spadek kortyzolu`,
'Ketamina':`- Antagonista receptora **NMDA**
- **Jedyny anestetyk dożylny o działaniu przeciwbólowym**
- **↑** ciśnienia, tętna i ciśnienia śródczaszkowego
- **Rozszerza oskrzela** – dobra w astmie`,
'Tiopental':`- **Najsilniejsza neuroprotekcja** spośród anestetyków
- Uwalnia histaminę → **przeciwwskazany w astmie**`,
'MAC':`**MAC** – stężenie, przy którym 50% pacjentów nie reaguje ruchem na nacięcie skóry. **Im niższy MAC, tym silniejszy anestetyk.**

| Anestetyk | MAC |
| Halotan | 0,75% |
| Izofluran | 1,15% |
| Sewofluran | 2% |
| Desfluran | 6% |
| Podtlenek azotu | 105% |`,
'Sukcynylocholina':`- **Jedyny depolaryzujący** środek zwiotczający
- Warunki do intubacji już po **30–60 s**
- **Ryzyko:**
  - hiperkaliemia
  - hipertermia złośliwa
  - bradykardia`,
'Niedepolaryzujące':`- **Rokuronium** – w RSI w dawce 1,2 mg/kg
- **Cis-/atrakurium** – rozpadają się w osoczu (**eliminacja Hofmanna**) → bezpieczne w niewydolności nerek i wątroby`,
'Odwracanie blokady':`| Lek | Kiedy | Uwagi |
| Neostygmina (+ atropina) | gdy **TOF ≥ 2** odpowiedzi | inhibitor cholinesterazy; atropina znosi bradykardię |
| Sugammadeks | także przy **głębokim** bloku | wiąże tylko rokuronium i wekuronium |`},
'Znieczulenie przewodowe':{
'Blokada różnicowa':`Włókna wyłączają się w kolejności:

1. **współczulne (B)**
2. **ból i temperatura (C, Aδ)**
3. **ruchowe (A)**

> Powrót funkcji – w odwrotnej kolejności.`,
'Estry vs amidy':`| | Estry | Amidy |
| Przykłady | prokaina, tetrakaina | lidokaina, bupiwakaina |
| Metabolizm | pseudocholinesteraza osocza | wątroba |
| Alergie | częste (metabolit PABA) | rzadkie |`,
'Toksyczność (LAST)':`**Objawy narastają kolejno:**
- metaliczny smak, drętwienie języka i ust
- drgawki
- arytmie, zatrzymanie krążenia

**Leczenie:** **20% emulsja tłuszczowa – 1,5 ml/kg** w bolusie, potem wlew.`,
'Podpajęczynówkowe':`- **Miejsce:** poniżej L2, optymalnie **L3–L4**
- **Objętość:** 2–4 ml
- **Początek:** 2–5 min
- **Potwierdzenie:** wypływ płynu mózgowo-rdzeniowego
- **Zasięg** zależy od **baryczności** leku i **pozycji** pacjenta`,
'Zewnątrzoponowe':`- **Igła Tuohy**, technika **utraty oporu**
- **Objętość:** 15–20 ml
- **Początek:** 15–20 min
- **Zasięg** zależy od **objętości** leku`,
'Powikłania':`| Powikłanie | Uwagi |
| Hipotensja i bradykardia | najwcześniejsze (blokada współczulna) |
| Zatrzymanie moczu | najczęstsze |
| Popunkcyjny ból głowy | leczenie: łata z krwi własnej |`,
'Blokada Biera':`Dożylne znieczulenie kończyny pod opaską uciskową.

- Opaska założona **min. 20 min**
- Lek: **prylokaina lub lidokaina**
- **Nigdy bupiwakaina** – kardiotoksyczna po zwolnieniu opaski`},
'Wkłucie centralne':{
'Wskazania':`- pomiar **OCŻ**
- długotrwałe wlewy, **aminy katecholowe**
- masywny krwotok
- hemodializa
- stymulacja serca
- żywienie pozajelitowe`,
'Położenie końcówki':`Tuż **przed ujściem żyły głównej górnej do prawego przedsionka**.`,
'Powikłania':`| Dostęp | Typowe powikłanie |
| Żyła szyjna wewnętrzna | nakłucie tętnicy szyjnej |
| Żyła podobojczykowa | odma opłucnowa (2–16%) |
| Każdy | zakażenie, zakrzepica, zator powietrzny |`},
'Ocena parametrów oddechowych':{
'Zawartość tlenu':`**CaO₂ = 1,34 × Hb × SaO₂ + 0,003 × PaO₂ ≈ 20 ml/dl**

- Prawie cały tlen niesie **hemoglobina** – liczą się Hb i saturacja.
- Tlen rozpuszczony (0,003 × PaO₂) ma znaczenie marginalne.`,
'Ekstrakcja':`**Ekstrakcja tlenu = SaO₂ − SvO₂, norma 20–30%**

| Wynik | Znaczenie |
| > 30% | za mała dostawa tlenu (DO₂) |
| < 20% | tkanki nie wykorzystują tlenu – hipoksja cytopatyczna (sepsa) |`,
'V/Q':`| Stosunek | Co się dzieje | Przykład |
| V/Q > 1 | przestrzeń martwa – wentylacja bez perfuzji | zatorowość płucna |
| V/Q < 1 | przeciek – perfuzja bez wentylacji | obrzęk płuc, ARDS, niedodma |`,
'A-aPO₂':`Różnica pęcherzykowo-tętnicza ciśnienia tlenu.

- **Norma ok. 10 mmHg**
- Rośnie w chorobach płuc i z wiekiem`,
'PaO₂/FiO₂':`- **Norma ok. 430**
- **< 300 = ARDS** (kryterium)`,
'Krzywa dysocjacji':`| Przesunięcie | Efekt | Przyczyny |
| W prawo | Hb łatwiej oddaje O₂ | kwasica, hiperkapnia, gorączka |
| W lewo | Hb mocniej trzyma O₂ | zasadowica, hipokapnia, HbF |`,
'Pulsoksymetria':`- **SpO₂ 90% ≈ PaO₂ 60 mmHg**
- **Fałszują pomiar:** karboksyhemoglobina (HbCO) i methemoglobina (MetHb)`},
'Ostra niewydolność oddechowa':{
'Typy':`| Typ | Mechanizm |
| I – hipoksemiczna | przeciek |
| II – hiperkapniczna | hipowentylacja |
| III – okołooperacyjna | niedodma |
| IV – we wstrząsie | hipoperfuzja mięśni oddechowych |`,
'Najczęstsza przyczyna na OIT':`**Zapalenie płuc.**`,
'Tlenoterapia':`- **Wskazanie:** SaO₂ < 90% lub PaO₂ < 60 mmHg
- **Zasada:** najniższe FiO₂, które utrzyma SaO₂ ≥ 90%`,
'Wentylacja mechaniczna':`Wskazania:

- **pH < 7,3** przy hipowentylacji
- hipoksemia oporna na tlenoterapię
- zmęczenie mięśni oddechowych`,
'Powikłania':`- **VILI** – uszkodzenie płuc przez respirator: volu-, baro-, atelekto-, biotrauma
- **VAP** – zapalenie płuc po > 48 h wentylacji
- toksyczność tlenu
- ↓ rzutu serca (dodatnie ciśnienie w klatce)`},
'ARDS':{
'Kryteria':`- początek **do 1 tygodnia** od czynnika wywołującego
- znany czynnik ryzyka
- **obustronne nacieki** w RTG/TK
- **PaO₂/FiO₂ ≤ 300**
- obrzęk niewyjaśniony niewydolnością lewej komory`,
'Podział berliński':`| Stopień | PaO₂/FiO₂ |
| Łagodny | 200–300 |
| Umiarkowany | 100–200 |
| Ciężki | < 100 |`,
'Leczenie':`- **Wentylacja protekcyjna:** Vt 6 ml/kg należnej masy ciała, ciśnienie plateau ≤ 30 cmH₂O
- **Wyższy PEEP**
- **Pozycja na brzuchu** > 12 h/dobę
- **ECMO** w najcięższych przypadkach
- ograniczanie płynów`,
'Kardiogenny czy ARDS?':`| | Obrzęk kardiogenny | ARDS |
| PCWP | > 18 mmHg | prawidłowe |
| BNP | wysoki | niski |
| Płyn w pęcherzykach | ubogobiałkowy | bogatobiałkowy wysięk |`},
'Resuscytacja krążeniowo-oddechowa':{
'BLS':`| Parametr | Wartość |
| Uciśnięcia : oddechy | 30 : 2 |
| Głębokość | 5–6 cm |
| Tempo | 100–120/min |
| Przerwy | ≤ 10 s |`,
'Rytmy':`| Do defibrylacji | Nie do defibrylacji |
| migotanie komór (VF) | aktywność elektryczna bez tętna (PEA) |
| częstoskurcz komorowy bez tętna (pVT) | asystolia |`,
'Leki':`- **Adrenalina 1 mg co 3–5 min**
  - w VF/pVT – po 3. defibrylacji
  - w PEA/asystolii – od razu
- **Amiodaron** – 300 mg po 3. defibrylacji, potem 150 mg po 5.`,
'4H i 4T':`Odwracalne przyczyny zatrzymania krążenia:

| 4H | 4T |
| Hipoksja | odma prężna (Tension pneumothorax) |
| Hipowolemia | Tamponada serca |
| Hipo-/hiperkaliemia (zaburzenia metaboliczne) | Toksyny |
| Hipotermia | zakrzepica (Thrombosis) wieńcowa lub płucna |`,
'Po ROSC':`| Parametr | Cel |
| SpO₂ | 94–98% |
| PaCO₂ | 35–45 mmHg |
| Glikemia | 140–180 mg/dl |
| Temperatura | kontrola 32–36°C przez 24 h, unikać gorączki |`},
'Wstrząs':{
'4 typy':`| Typ | Porównanie | Przykład |
| Hipowolemiczny | brak „paliwa” | krwotok, odwodnienie |
| Kardiogenny | awaria pompy | zawał |
| Dystrybucyjny | awaria „rur” | sepsa, anafilaksja |
| Obturacyjny | blokada przepływu | zator płucny, tamponada, odma prężna |`,
'Triada':`- hipotensja
- tachykardia
- skąpomocz

**Wskaźnik wstrząsowy Allgöwera = HR / SBP; > 1 = wstrząs**`,
'Leczenie VIP':`- **V**entilation – tlen, w razie potrzeby wentylacja
- **I**nfusion – płyny
- **P**ressors – wazopresory

**Cel: MAP ≥ 65 mmHg.**`,
'Hipotensja permisywna':`- W krwotoku urazowym utrzymuj **SBP 80–90 mmHg** do chirurgicznego zatamowania krwawienia.
- **Nie stosuj w urazie mózgu** – mózg potrzebuje wyższego ciśnienia.`,
'Najlepsze wskaźniki':`- **Mleczany** i **niedobór zasad (BE)**
- Cel: normalizacja mleczanów w ciągu 24 h`,
'Anafilaksja':`- **Adrenalina 0,5 mg i.m.** w przednio-boczną część uda
- Powtarzaj co **5 min** w razie braku poprawy
- Obserwacja **8–24 h** (reakcja dwufazowa)`},
'Sepsa':{
'Definicja':`**Sepsa = zakażenie + wzrost SOFA o ≥ 2 pkt** (zagrażająca życiu dysfunkcja narządów).`,
'Wstrząs septyczny':`Oba warunki mimo nawodnienia:

- potrzeba **wazopresorów**, by utrzymać MAP ≥ 65 mmHg
- **mleczany > 2 mmol/l**`,
'qSOFA':`Szybki przesiewowy alarm (≥ 2 z 3):

- **GCS < 15**
- **SBP ≤ 100 mmHg**
- **oddechy ≥ 22/min**

> To sygnał ostrzegawczy, nie rozpoznanie sepsy.`,
'Pakiet 1 h':`W ciągu pierwszej godziny:

1. **mleczany**
2. **posiewy krwi** (przed antybiotykiem)
3. **antybiotyk** o szerokim spektrum
4. **krystaloidy 30 ml/kg** przy hipotensji lub mleczanach ≥ 4
5. **noradrenalina**, jeśli MAP < 65 mmHg mimo płynów`,
'Leczenie':`- Wazopresory po kolei: **noradrenalina → wazopresyna → adrenalina**
- **Hydrokortyzon 200 mg/dobę**, gdy potrzeba dużych dawek amin`},
'Płynoterapia':{
'Model Guytona':`**Powrót żylny = (Pms − CVP) / Rv**

- Pms – średnie ciśnienie wypełnienia układu
- CVP – ośrodkowe ciśnienie żylne
- Rv – opór powrotu żylnego

> Wysokie CVP utrudnia powrót krwi do serca.`,
'Krystaloidy':`- Tylko **ok. 25%** objętości zostaje w naczyniach
- **0,9% NaCl nie jest fizjologiczny** – nadmiar chloru → kwasica hiperchloremiczna
- Lepiej: płyny zbilansowane (np. Ringer z mleczanami)`,
'Koloidy':`- **Albumina** – jedyny koloid zalecany w sepsie
- **HES (skrobia)** – uszkadza nerki, unikać`,
'ROSE':`Cztery fazy płynoterapii:

1. **R**esuscytacja – szybkie bolusy
2. **O**ptymalizacja – podawanie według odpowiedzi
3. **S**tabilizacja – podtrzymanie
4. **E**liminacja – usuwanie nadmiaru płynów`,
'Odpowiedź na płyny':`Sprawdź, czy pacjent zareaguje na płyny:

- **Fluid challenge** – 100–250 ml w kilka minut
- **PLR** – bierne uniesienie nóg (autotransfuzja)

**Wzrost rzutu serca > 10% = pacjent odpowiada na płyny.**`},
'Leczenie preparatami krwi':{
'Progi Hb':`| Pacjenci | Przetaczaj KKCz przy Hb |
| Większość | < 7 g/dl |
| Kardiologiczni, ortopedyczni | < 8 g/dl |
| Z chorobami płuc | < 9 g/dl |`,
'Masywna transfuzja':`**Definicja:** ≥ 10 j. KKCz w 24 h lub ≥ 4 j. w 1 h.

**Proporcja:** FFP : KKP : KKCz = **1 : 1 : 1** (jak krew pełna).`,
'MTP':`Protokół masywnego przetoczenia – oprócz preparatów krwi:

- **kwas traneksamowy** (do 3 h od urazu)
- **fibrynogen**
- **wapń**
- **ogrzewanie** pacjenta i płynów`,
'Powikłania':`| Powikłanie | Uwagi |
| Ostra hemoliza | najczęściej błąd w grupie ABO |
| FNHTR | niehemolityczna reakcja gorączkowa |
| TRALI | ostre uszkodzenie płuc – główna przyczyna zgonów potransfuzyjnych |`},
'Zaburzenia równowagi kwasowo-zasadowej':{
'Normy':`| Parametr | Norma |
| pH | 7,35–7,45 |
| PaCO₂ | 35–45 mmHg |
| HCO₃⁻ | 22–26 mmol/l |
| BE | ± 2 |`,
'Luka anionowa':`**AG = Na⁺ − (Cl⁻ + HCO₃⁻), norma 3–11**

Zwiększona luka – kwasica z „nieznanym” anionem:
- ketony
- mleczany
- mocznica
- metanol, glikol etylenowy
- salicylany`,
'Luka osmolalna':`**> 10 mOsm/kg** sugeruje zatrucie alkoholami (metanol) lub glikolem.`,
'Kwasica ketonowa':`Leczenie „VIP”:

- **płyny**
- **insulina**
- **potas**

> Nie zaczynaj insuliny, gdy K⁺ < 3,3 mmol/l – najpierw uzupełnij potas.`,
'Zasadowica':`| Typ | Przyczyny | Leczenie |
| Chlorowrażliwa | wymioty, diuretyki | NaCl + KCl |
| Chlorooporna | hiperaldosteronizm (zespół Conna) | leczenie przyczyny |`},
'Zaburzenia elektrolitowe':{
'Hiperkaliemia':`**K⁺ > 5,5 mmol/l**

- **EKG:** spiczaste T → szerokie QRS
- **Leczenie:**
  - **wapń** – chroni serce (nie obniża K⁺)
  - **insulina + glukoza** – przesuwają K⁺ do komórek`,
'Hipokaliemia':`**K⁺ < 3,5 mmol/l**

- **EKG:** fala U, spłaszczone T
- Oporna na leczenie → **sprawdź magnez**`,
'Hiponatremia':`- **Ciężka:** Na⁺ < 125 mmol/l
- **Objawowa:** 150 ml 3% NaCl w 20 min
- **Tempo korekty:** max **8–10 mmol/l na 24 h** (ryzyko osmotycznej demielinizacji)`,
'Hipernatremia':`- Najczęściej **hipowolemiczna** (utrata wody)
- Przewlekłą obniżaj **max 0,5 mmol/l/h**`,
'Wapń i magnez':`| Zaburzenie | Objawy |
| Hipokalcemia | tężyczka, wydłużony QT |
| Hipomagnezemia | oporna hipokaliemia, torsade de pointes |`},
'Protokół śmierci mózgu':{
'Warunki wstępne':`- śpiączka i wentylacja mechaniczna
- znana, **nieodwracalna** przyczyna uszkodzenia mózgu
- temperatura > 35°C
- SBP > 90 mmHg
- wykluczone działanie leków i zaburzenia metaboliczne`,
'Obserwacja':`| Uszkodzenie | Czas obserwacji |
| Pierwotne | 6 h |
| Wtórne | 12 h |`,
'Komisja':`- **Anestezjolog** + **neurolog lub neurochirurg**
- **2 serie** badań klinicznych`,
'Próba bezdechu':`- Wykonywana **jako ostatnia**
- Brak oddechu przy **PaCO₂ > 60 mmHg** lub wzroście o ≥ 20 mmHg = wynik dodatni`,
'Dawca':`**Reguła 100:**

| Parametr | Cel |
| SBP | > 100 mmHg |
| Diureza | > 100 ml/h |
| PaO₂ | > 100 mmHg |
| Hb | > 100 g/l |`},
'Podsumowanie i skale':{
'GCS':`| Składowa | Punkty |
| Otwieranie oczu | 1–4 |
| Odpowiedź słowna | 1–5 |
| Odpowiedź ruchowa | 1–6 |

> **GCS ≤ 8 = intubacja** (chory nie chroni dróg oddechowych).`,
'SOFA vs MODS':`| | SOFA | MODS |
| Krążenie oceniane przez | MAP i dawki amin | PAR = HR × CVP / MAP |`,
'APACHE II':`- Liczony z **pierwszych 24 h** na OIT
- **Nie zawiera:** glukozy, mocznika, diurezy, płytek, bilirubiny`,
'Opioidy':`| Cecha | Opioid |
| Najsilniejszy | sufentanyl |
| Najszybciej działa | alfentanyl |
| Najkrótsze działanie | remifentanyl |`,
'Odruch Eulera-Liljestranda':`**Hipoksyczny skurcz naczyń płucnych** – krew omija niewentylowane obszary, co zmniejsza przeciek.`}
});
