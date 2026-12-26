/* Kurs EKG: ścieżka lekcji, quizy, świadectwo, landing, lista oczekujących, liczniki, zgłoszenia błędów.
   Cała treść napisana od zera dla Indukcji. Źródła: lista ZR na dole. */
window.KURS=(()=>{
const AKT='23.12.2026';
const ZR={
 aha:'Kligfield P. i wsp. Recommendations for the Standardization and Interpretation of the Electrocardiogram, cz. I–VI. AHA/ACCF/HRS, Circulation / J Am Coll Cardiol 2007–2009.',
 udmi:'Thygesen K. i wsp. Fourth Universal Definition of Myocardial Infarction (2018). Eur Heart J 2019;40:237–269.',
 acs:'Byrne R.A. i wsp. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J 2023;44:3720–3826 (wersja polska: Kardiologia Polska, PTK).',
 af:'Van Gelder I.C. i wsp. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J 2024;45:3314–3414 (wersja polska: Kardiologia Polska, PTK).',
 svt:'Brugada J. i wsp. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J 2020;41:655–720.',
 va:'Zeppenfeld K. i wsp. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J 2022;43:3997–4126.',
 pace:'Glikson M. i wsp. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J 2021;42:3427–3520.',
 erc:'European Resuscitation Council Guidelines 2025: Adult advanced life support (wersja polska: Polska Rada Resuscytacji).',
 szcz:'Gajewski P. (red.) Interna Szczeklika. Medycyna Praktyczna, Kraków – rozdziały o elektrokardiografii i zaburzeniach rytmu (wydanie aktualne).',
 klab:'Klabunde R.E. Cardiovascular Physiology Concepts – reguły EKG i model dipola (cvphysiology.com, dostęp 23.12.2026).',
 egm:'Przegląd morfologii elektrogramów jedno- i dwubiegunowych. Pacing and Clinical Electrophysiology (PMC6916598, dostęp 23.12.2026).',
 hamp:'Hampton J., Hampton J. The ECG Made Easy. Elsevier (wydanie aktualne).'
};
/* Lekcje: t tytuł, min czas, cel (co umiesz), b treść, lab [zakładka, patologia, opis], z źródła, q quiz.
   Pytanie: q treść, e zapis EKG (klucz modelu), l odprowadzenia, o odpowiedzi, a poprawna, w wyjaśnienie. */
const L=[
{t:'Skąd się bierze zapis i jak czytać papier',min:12,cel:['wyjaśnisz, co „widzi” elektroda','odczytasz czas i napięcie z kratki'],
 warm:{q:'Fala pobudzenia biegnie prosto w stronę dodatniej elektrody. Co narysuje aparat?',o:['Wychylenie w górę','Wychylenie w dół','Płaską linię'],a:0,w:'Elektroda rejestruje kierunek, w którym przesuwa się pobudzenie. Gdy ładunek dodatni zbliża się do jej dodatniego bieguna, kreska idzie w górę. Gdy się oddala – w dół. Na tej jednej zasadzie opiera się cały kurs.'},
 b:`<p>Każda komórka mięśnia sercowego w spoczynku ma ujemne wnętrze. Gdy dociera do niej pobudzenie, ładunki na chwilę się odwracają (<b>depolaryzacja</b>), a potem wracają do stanu wyjściowego (<b>repolaryzacja</b>). Pobudzenie wędruje z komórki do komórki, więc w każdej chwili część serca jest już pobudzona, a część jeszcze nie.</p>
<p>Granica między tymi częściami zachowuje się jak jedna duża bateria. Jej kierunek i siłę opisuje <b>wektor</b>. Elektroda na skórze nie widzi samych komórek – mierzy tylko, jak ten wektor ustawia się względem niej.</p>
<div class="kbox"><b>Zasada, którą stosujesz w każdym zapisie</b><ul><li>wektor zwrócony do dodatniego bieguna odprowadzenia → wychylenie w górę,</li><li>wektor zwrócony od niego → wychylenie w dół,</li><li>wektor prostopadły → zapis mały lub dwufazowy.</li></ul><p style="margin:8px 0 0">Ta zasada dotyczy <b>pobudzenia</b> (depolaryzacji). Przy <b>powrocie do spoczynku</b> (repolaryzacji) jest odwrotnie: fala repolaryzacji biegnąca do elektrody daje wychylenie w dół. Załamek T jest zwykle dodatni, bo komory „gasną” w odwrotnej kolejności niż się pobudzają – od nasierdzia do wsierdzia, czyli od elektrody.</p></div>
<h3>Papier EKG</h3>
<p>Standardowo papier przesuwa się z prędkością <b>25 mm/s</b>, a cecha napięcia wynosi <b>10 mm na 1 mV</b>. Z tego wynika cała arytmetyka:</p>
<table class="ktab"><tr><th></th><th>poziomo (czas)</th><th>pionowo (napięcie)</th></tr><tr><td>mała kratka, 1 mm</td><td>0,04 s</td><td>0,1 mV</td></tr><tr><td>duża kratka, 5 mm</td><td>0,20 s</td><td>0,5 mV</td></tr><tr><td>5 dużych kratek</td><td>1 s</td><td>–</td></tr></table>
<p class="kn">Zanim cokolwiek zmierzysz, sprawdź prostokąt kalibracji na początku zapisu i prędkość przesuwu. Zapis przy 50 mm/s albo przy cesze 5 mm/mV wygląda zupełnie inaczej, choć serce jest to samo.</p>`,
 lab:['serce','N','Zobacz, jak wektor (żółta strzałka) obraca się w trakcie jednego pobudzenia'],z:['aha','klab','egm','hamp','szcz'],
 q:[{q:'Przy przesuwie 25 mm/s jedna mała kratka odpowiada:',o:['0,04 s','0,02 s','0,10 s','0,20 s'],a:0,w:'25 mm na sekundę oznacza, że 1 mm to 1/25 s, czyli 0,04 s. Duża kratka (5 mm) to 0,20 s.'},
  {q:'Cecha wynosi 10 mm/mV. Załamek R ma 15 mm wysokości. Jaka jest jego amplituda?',o:['1,5 mV','0,15 mV','15 mV','3 mV'],a:0,w:'10 mm odpowiada 1 mV, więc 15 mm to 1,5 mV.'},
  {q:'Wektor pobudzenia ustawia się prostopadle do osi odprowadzenia. Jak wygląda zapis w tym odprowadzeniu?',o:['Mały lub dwufazowy','Bardzo wysoki dodatni','Głęboko ujemny','Zawsze płaska linia bez żadnych załamków'],a:0,w:'Rzut wektora na oś prostopadłą jest bliski zeru. Część pobudzenia zbliża się, część oddala, więc powstaje mały zapis albo dwie fazy o podobnej wielkości.'},
  {q:'W odprowadzeniu II zespoły QRS są wysokie i dodatnie. Co to mówi o głównym kierunku pobudzenia komór?',e:'N',l:['II','aVR','V1','V6'],o:['Biegnie w lewo i w dół, w stronę dodatniego bieguna II','Biegnie w prawo i w górę','Biegnie prosto do przodu','Nic, kształt QRS nie zależy od kierunku'],a:0,w:'Dodatni biegun odprowadzenia II leży na lewej nodze. Wysoki R w II oznacza, że główny wektor komór biegnie w lewo i w dół. W aVR (biegun na prawym ramieniu) ten sam wektor daje zespół ujemny – to dobra kontrola prawidłowego zapisu.'}]},
{t:'Załamki, odcinki i odstępy',min:14,warm:{q:'Impuls z przedsionków na chwilę zatrzymuje się w węźle AV. Jak to wygląda na zapisie?',o:['Płaski odcinek między P a QRS','Wysoki, szpiczasty załamek T','Szeroki zespół QRS'],a:0,w:'Postój w węźle AV nie wytwarza prądu, który elektroda zobaczy na skórze. Dlatego między załamkiem P a QRS linia jest płaska – to odcinek PR.'},cel:['nazwiesz każdy element zapisu','zmierzysz PR, QRS i QT i ocenisz, czy mieszczą się w normie'],
 b:`<p>Jedno pobudzenie serca daje stały ciąg elementów. Każdy odpowiada konkretnemu zdarzeniu elektrycznemu.</p>
<table class="ktab"><tr><th>element</th><th>co się dzieje</th><th>norma u dorosłego</th></tr>
<tr><td><b>P</b></td><td>pobudzenie przedsionków</td><td>do 0,12 s, do 2,5 mm</td></tr>
<tr><td><b>PR</b> (od początku P do początku QRS)</td><td>przejście przez przedsionki i węzeł AV</td><td>0,12–0,20 s</td></tr>
<tr><td><b>QRS</b></td><td>pobudzenie komór</td><td>poniżej 0,12 s (zwykle 0,06–0,10 s)</td></tr>
<tr><td><b>odcinek ST</b></td><td>komory w całości pobudzone</td><td>na linii izoelektrycznej</td></tr>
<tr><td><b>T</b></td><td>repolaryzacja komór</td><td>zwykle zgodny z kierunkiem QRS</td></tr>
<tr><td><b>QT</b> (od początku QRS do końca T)</td><td>cały cykl elektryczny komór</td><td>QTc do ok. 0,45 s u mężczyzn i 0,46 s u kobiet</td></tr></table>
<p>Punkt, w którym kończy się QRS i zaczyna ST, to <b>punkt J</b>. Od niego mierzy się uniesienie lub obniżenie ST.</p>
<h3>QT trzeba skorygować</h3>
<p>Im szybciej bije serce, tym krótszy QT. Dlatego porównuje się wartość skorygowaną. Najprostszy wzór (Bazetta): <b>QTc = QT / √RR</b>, gdzie RR jest w sekundach. Przy szybkim rytmie wzór ten zawyża wynik, więc wtedy lepiej użyć wzoru Fridericii lub Framingham.</p>
<p class="kn">Repolaryzacja przedsionków też istnieje, ale chowa się w zespole QRS. Mały załamek <b>U</b> po T bywa prawidłowy; wyraźny U podsuwa myśl o hipokaliemii.</p>`,
 lab:['serce','AVB1','Zobacz blok AV I stopnia: wydłużony PR przy prawidłowych załamkach'],z:['aha','szcz','hamp'],
 q:[{q:'Który element zapisu odpowiada repolaryzacji komór?',o:['Załamek T','Załamek P','Odstęp PR','Zespół QRS'],a:0,w:'Komory pobudzają się w czasie QRS, a wracają do spoczynku w czasie załamka T. P to pobudzenie przedsionków, PR to głównie opóźnienie w węźle AV.'},
  {q:'Zmierz PR w odprowadzeniu II. Co widzisz?',e:'AVB1',l:['II','V1'],ms:6000,o:['PR wyraźnie powyżej 0,20 s, stały – blok AV I stopnia','PR prawidłowy','PR krótszy niż 0,12 s','Brak załamków P'],a:0,w:'Od początku P do początku QRS mieści się tu ponad 1,5 dużej kratki, czyli więcej niż 0,20 s, i odstęp jest taki sam w każdym cyklu. Każde P przechodzi do komór – to blok AV I stopnia. Sam w sobie zwykle nie daje objawów.'},
  {q:'QRS trwa 0,14 s. Jak go opiszesz?',o:['Szeroki – pobudzenie komór idzie okrężną drogą (np. blok odnogi albo rytm komorowy)','Prawidłowy','Wąski','Nie da się ocenić bez załamka T'],a:0,w:'Granica normy to 0,12 s (3 małe kratki). Szeroki QRS oznacza, że komory nie pobudzają się szybko przez układ przewodzący: przyczyną bywa blok odnogi, pobudzenie z komory, droga dodatkowa, hiperkaliemia albo stymulator.'},
  {q:'QT wynosi 0,40 s, a RR 0,64 s (rytm ok. 94/min). Ile wynosi QTc według Bazetta?',o:['ok. 0,50 s','ok. 0,40 s','ok. 0,32 s','ok. 0,25 s'],a:0,w:'√0,64 = 0,8, więc QTc = 0,40 / 0,8 = 0,50 s. To wartość wydłużona – warto sprawdzić leki i elektrolity. Przy szybszym rytmie Bazett zawyża wynik, dlatego wtedy przelicza się też innym wzorem.'}]},
{t:'Dwanaście odprowadzeń i ściany serca',min:14,warm:{q:'Odprowadzenia II, III i aVF patrzą na serce od dołu. Którą ścianę opisują?',o:['Dolną','Przednią','Boczną'],a:0,w:'Biegun dodatni II, III i aVF leży na lewej nodze, czyli pod sercem. Te trzy odprowadzenia razem opisują ścianę dolną.'},cel:['rozmieścisz elektrody na klatce piersiowej','przypiszesz odprowadzenia do ścian serca i tętnic'],
 b:`<p>Cztery elektrody kończynowe i sześć przedsercowych dają razem 12 odprowadzeń, czyli 12 „punktów widzenia” na ten sam wektor.</p>
<ul><li><b>Płaszczyzna czołowa:</b> I, II, III (dwubiegunowe, trójkąt Einthovena) oraz aVR, aVL, aVF (wzmocnione, jednobiegunowe).</li><li><b>Płaszczyzna pozioma:</b> V1–V6. Biegunem odniesienia jest centralny punkt Wilsona, czyli średnia z elektrod kończynowych.</li></ul>
<h3>Gdzie przykleić elektrody przedsercowe</h3>
<p>V1 – 4. międzyżebrze przy prawym brzegu mostka; V2 – 4. międzyżebrze przy lewym brzegu; V4 – 5. międzyżebrze w linii środkowo-obojczykowej; V3 – w połowie między V2 a V4; V5 – linia pachowa przednia, V6 – linia pachowa środkowa, obie na wysokości V4.</p>
<h3>Które odprowadzenia patrzą na którą ścianę</h3>
<table class="ktab"><tr><th>ściana</th><th>odprowadzenia</th><th>najczęstsza tętnica</th></tr>
<tr><td>dolna</td><td>II, III, aVF</td><td>prawa tętnica wieńcowa (rzadziej gałąź okalająca)</td></tr>
<tr><td>przegroda i przednia</td><td>V1–V4</td><td>gałąź przednia zstępująca</td></tr>
<tr><td>boczna</td><td>I, aVL, V5–V6</td><td>gałąź okalająca lub diagonalna</td></tr>
<tr><td>tylna</td><td>lustrzanie V1–V3; bezpośrednio V7–V9</td><td>gałąź okalająca lub prawa tętnica</td></tr>
<tr><td>prawa komora</td><td>V3R–V4R</td><td>prawa tętnica wieńcowa</td></tr></table>
<p>W prawidłowym zapisie załamek R rośnie od V1 do V5, a S maleje. Miejsce, w którym R i S są podobne, to <b>strefa przejściowa</b> – zwykle V3–V4.</p>
<p class="kn">Częsty błąd: zamiana elektrod rąk. Wtedy P i QRS w odprowadzeniu I stają się ujemne, a aVR wygląda jak prawidłowe aVL. Zanim rozpoznasz coś rzadkiego, sprawdź elektrody.</p>`,
 lab:['przed','N','Przełączaj V1–V6 i patrz, jak zmienia się zespół QRS'],z:['aha','acs','hamp'],
 q:[{q:'Gdzie przykleja się elektrodę V1?',o:['4. międzyżebrze przy prawym brzegu mostka','4. międzyżebrze przy lewym brzegu mostka','5. międzyżebrze w linii środkowo-obojczykowej','Linia pachowa środkowa'],a:0,w:'V1 leży po prawej stronie mostka w 4. międzyżebrzu, V2 symetrycznie po lewej. Przyklejenie ich za wysoko to jeden z najczęstszych błędów i może udawać zmiany w przegrodzie.'},
  {q:'Uniesienie ST widać w II, III i aVF. Którą ścianę obejmuje niedokrwienie?',e:'STI',l:['I','II','III','aVL','aVF','V2'],o:['Dolną','Przednią','Boczną','Tylną'],a:0,w:'II, III i aVF patrzą na dolną ścianę serca. Uniesienie jest tu najwyższe w III, a w aVL widać lustrzane obniżenie ST – to typowe dla zamknięcia prawej tętnicy wieńcowej.'},
  {q:'Odprowadzenia V1–V4 patrzą głównie na:',o:['przegrodę i ścianę przednią','ścianę dolną','prawą komorę','ścianę tylną bezpośrednio'],a:0,w:'Elektrody V1–V4 leżą nad przegrodą i przednią ścianą lewej komory, zaopatrywaną głównie przez gałąź przednią zstępującą.'},
  {q:'W odprowadzeniu I załamki P i QRS są ujemne, a w V1–V6 wszystko wygląda prawidłowo. Co sprawdzasz najpierw?',o:['Czy nie zamieniono elektrod prawej i lewej ręki','Czy pacjent ma dekstrokardię – to pewne rozpoznanie','Czy to zawał ściany bocznej','Poziom potasu'],a:0,w:'Zamiana elektrod rąk odwraca odprowadzenie I, ale nie zmienia odprowadzeń przedsercowych. W dekstrokardii zmieniłyby się też V1–V6 (R malałoby w stronę V6).'}]},
{t:'Rytm i częstość',min:12,warm:{q:'Przy przesuwie 25 mm/s między kolejnymi QRS mieszczą się 3 duże kratki. Jaka to częstość?',o:['Ok. 100/min','Ok. 60/min','Ok. 150/min'],a:0,w:'Jedna duża kratka to 0,2 s. Częstość liczysz jako 300 podzielone przez liczbę dużych kratek: 300 : 3 = 100/min.'},cel:['rozpoznasz rytm zatokowy','policzysz częstość trzema sposobami'],
 b:`<p>Każdy zapis oceniaj w tej samej kolejności: <b>rytm → częstość → oś → PR → QRS → ST i T → QT</b>. Kolejność chroni przed przeoczeniem.</p>
<h3>Czy to rytm zatokowy?</h3>
<ul><li>przed każdym QRS jest załamek P, a po każdym P – QRS,</li><li>P jest dodatnie w I i II, ujemne w aVR,</li><li>odstęp PR jest stały.</li></ul>
<h3>Jak policzyć częstość</h3>
<ul><li><b>Rytm miarowy:</b> 300 podzielone przez liczbę dużych kratek między dwoma załamkami R (1 kratka – 300/min, 2 – 150, 3 – 100, 4 – 75, 5 – 60, 6 – 50).</li><li><b>Dokładniej:</b> 1500 podzielone przez liczbę małych kratek między R.</li><li><b>Rytm niemiarowy:</b> policz zespoły QRS na 10-sekundowym pasku i pomnóż przez 6.</li></ul>
<p>Rytm zatokowy poniżej 60/min to <b>bradykardia zatokowa</b>, powyżej 100/min – <b>tachykardia zatokowa</b>. Lekką zmienność rytmu z oddechem (przyspieszanie na wdechu) nazywa się niemiarowością oddechową i u młodych osób jest prawidłowa.</p>
<p class="kn">Tachykardia zatokowa to objaw, nie choroba. Szukaj przyczyny: ból, gorączka, odwodnienie, krwawienie, niedotlenienie, lęk, nadczynność tarczycy.</p>`,
 lab:['pat','TACH','Porównaj tachykardię i bradykardię zatokową w modelu'],z:['aha','szcz','hamp'],
 q:[{q:'Rytm jest miarowy, a między załamkami R mieszczą się 4 duże kratki. Jaka jest częstość?',o:['75/min','60/min','100/min','150/min'],a:0,w:'300 / 4 = 75 uderzeń na minutę.'},
  {q:'Rytm jest niemiarowy. Na 10-sekundowym pasku liczysz 13 zespołów QRS. Jaka jest średnia częstość?',o:['ok. 78/min','ok. 130/min','ok. 65/min','Nie da się jej policzyć'],a:0,w:'13 × 6 = 78/min. Przy niemiarowym rytmie metoda „300 przez kratki” daje przypadkowe wyniki, dlatego liczy się zespoły w dłuższym odcinku.'},
  {q:'Oceń rytm i częstość.',e:'TACH',l:['II','V1'],ms:6000,o:['Tachykardia zatokowa','Trzepotanie przedsionków','Częstoskurcz komorowy','Rytm zatokowy prawidłowy'],a:0,w:'Przed każdym wąskim QRS widać prawidłowy załamek P, PR jest stały, a odstępy RR mają około 2,4 dużej kratki – to ok. 125/min. Rytm jest zatokowy i szybki. Trzepotanie dałoby fale piłokształtne zamiast P, a częstoskurcz komorowy – szerokie QRS.'},
  {q:'Oceń rytm i częstość.',e:'BRAD',l:['II','V1'],ms:8000,o:['Bradykardia zatokowa','Blok AV III stopnia','Blok AV II stopnia typu Mobitz II','Rytm zatokowy prawidłowy'],a:0,w:'Każde P przewodzi się do komór ze stałym PR, a odstępy RR są dłuższe niż 5 dużych kratek – częstość ok. 46/min. To bradykardia zatokowa. W bloku AV II i III stopnia część załamków P nie miałaby po sobie QRS.'}]},
{t:'Oś elektryczna serca',min:10,warm:{q:'QRS jest dodatni w odprowadzeniu I i w aVF. Jaka jest oś?',o:['Prawidłowa','Odchylona w lewo','Odchylona w prawo'],a:0,w:'Dodatni QRS w I oznacza wektor skierowany w lewo, a dodatni w aVF – w dół. Lewo i w dół to zakres prawidłowej osi.'},cel:['wyznaczysz oś z odprowadzeń I, II i aVF','podasz najczęstsze przyczyny odchylenia osi'],
 b:`<p><b>Oś elektryczna</b> to kierunek średniego wektora pobudzenia komór w płaszczyźnie czołowej. Za prawidłową uznaje się zakres <b>od −30° do +90°</b> (część źródeł dopuszcza do +100°).</p>
<h3>Metoda dwóch kroków</h3>
<table class="ktab"><tr><th>I</th><th>aVF</th><th>oś</th></tr>
<tr><td>dodatni</td><td>dodatni</td><td>prawidłowa</td></tr>
<tr><td>dodatni</td><td>ujemny</td><td>sprawdź II: dodatni – nadal prawidłowa (0° do −30°); ujemny – odchylenie w lewo</td></tr>
<tr><td>ujemny</td><td>dodatni</td><td>odchylenie w prawo</td></tr>
<tr><td>ujemny</td><td>ujemny</td><td>oś skrajna („północny zachód”)</td></tr></table>
<p>Zespół „dodatni” oznacza tu, że część nad linią jest większa niż część pod linią.</p>
<h3>Skąd odchylenia</h3>
<ul><li><b>w lewo:</b> blok przedniej wiązki lewej odnogi, przerost lewej komory, przebyty zawał ściany dolnej, stymulacja z prawej komory,</li><li><b>w prawo:</b> przerost lub przeciążenie prawej komory (np. zatorowość płucna, choroby płuc), blok tylnej wiązki, przebyty zawał ściany bocznej; bywa prawidłowa u młodych, szczupłych osób,</li><li><b>skrajna:</b> rytm komorowy, ciężka hiperkaliemia, zamiana elektrod.</li></ul>`,
 lab:['os','N','Przesuwaj suwak osi i obserwuj odprowadzenia I, II i aVF'],z:['aha','szcz','hamp'],
 q:[{q:'QRS jest dodatni w I i w aVF. Jaka jest oś?',o:['Prawidłowa','Odchylona w lewo','Odchylona w prawo','Skrajna'],a:0,w:'Wektor leży między 0° (biegun I) a +90° (biegun aVF), czyli w środku zakresu prawidłowego.'},
  {q:'QRS dodatni w I, ujemny w aVF i ujemny w II. Jaka jest oś?',o:['Odchylona w lewo','Prawidłowa','Odchylona w prawo','Skrajna'],a:0,w:'Ujemny II oznacza, że wektor leży powyżej −30°. To odchylenie osi w lewo – najczęściej z bloku przedniej wiązki lewej odnogi.'},
  {q:'Oceń oś i najbardziej prawdopodobną przyczynę.',e:'RVH',l:['I','II','aVF','V1','V5'],o:['Odchylenie w prawo z przerostu prawej komory','Odchylenie w lewo z bloku przedniej wiązki','Oś prawidłowa, zapis prawidłowy','Oś skrajna z hiperkaliemii'],a:0,w:'W I przeważa część ujemna, w aVF dodatnia – oś jest odchylona w prawo. Do tego wysoki R w V1 i głębokie S w V5: masa prawej komory przeciąga wektor w prawo i do przodu. Tak wygląda przerost prawej komory.'},
  {q:'Który stan najczęściej daje odchylenie osi w lewo?',o:['Blok przedniej wiązki lewej odnogi','Zatorowość płucna','Młody wiek i szczupła budowa','Przerost prawej komory'],a:0,w:'Gdy przednia wiązka nie przewodzi, ściana przednio-górna lewej komory pobudza się na końcu i ciągnie wektor w górę i w lewo. Pozostałe odpowiedzi przesuwają oś raczej w prawo.'}]},
{t:'Bloki i zaburzenia przewodzenia',min:16,warm:{q:'PR wynosi 280 ms, ale po każdym załamku P jest QRS. Co to jest?',o:['Blok AV I stopnia','Blok AV III stopnia','Rytm zatokowy prawidłowy'],a:0,w:'PR powyżej 200 ms przy zachowanym przewodzeniu każdego P to blok AV I stopnia. Pobudzenie dociera do komór, tylko wolniej.'},cel:['odróżnisz bloki AV I, II i III stopnia','rozpoznasz blok lewej i prawej odnogi oraz WPW'],
 b:`<h3>Bloki przedsionkowo-komorowe</h3>
<table class="ktab"><tr><th>blok</th><th>co widać</th><th>znaczenie</th></tr>
<tr><td>I stopnia</td><td>PR powyżej 0,20 s, stały; każde P przechodzi</td><td>zwykle łagodny</td></tr>
<tr><td>II stopnia, Mobitz I (Wenckebach)</td><td>PR wydłuża się z każdym cyklem, aż jedno P nie przejdzie</td><td>zwykle w węźle AV, często łagodny</td></tr>
<tr><td>II stopnia, Mobitz II</td><td>PR stały, nagle P bez QRS</td><td>poniżej węzła, groźny – ryzyko bloku całkowitego</td></tr>
<tr><td>III stopnia (całkowity)</td><td>P i QRS niezależne od siebie, wolny rytm zastępczy</td><td>zagrożenie życia</td></tr></table>
<p>Wytyczne ESC dotyczące stymulacji zalecają stały stymulator przy bloku Mobitz II, bloku zaawansowanym i całkowitym, jeśli przyczyna nie jest odwracalna (np. leki, hiperkaliemia, ostry zawał ściany dolnej).</p>
<h3>Bloki odnóg pęczka Hisa</h3>
<ul><li><b>prawa odnoga:</b> QRS ≥ 0,12 s, w V1–V2 zespół rsR′, w I i V6 szerokie, „rozmyte” S,</li><li><b>lewa odnoga:</b> QRS ≥ 0,12 s, w V1 zespół QS lub rS, w I, aVL i V5–V6 szeroki, karbowany R bez załamka q; ST i T zwykle przeciwne do QRS.</li></ul>
<h3>Zespół preekscytacji (WPW)</h3>
<p>Dodatkowa droga omija węzeł AV, więc część komory pobudza się za wcześnie: <b>krótki PR</b> (poniżej 0,12 s), <b>fala delta</b> (łagodny początek QRS) i poszerzony QRS. Groźne jest połączenie WPW z migotaniem przedsionków.</p>`,
 lab:['pat','W','Zobacz, jak w bloku Wenckebacha PR wydłuża się, aż jedno P nie przejdzie'],z:['pace','svt','aha','szcz'],
 q:[{q:'Co widzisz w odprowadzeniu II?',e:'W',l:['II','V1'],ms:8000,o:['Blok AV II stopnia typu Wenckebach','Blok AV II stopnia typu Mobitz II','Blok AV III stopnia','Blok AV I stopnia'],a:0,w:'Odstęp PR rośnie w kolejnych cyklach, potem pojawia się załamek P bez QRS i cykl zaczyna się od nowa z krótszym PR. To typowy obraz Wenckebacha. W Mobitz II PR byłby stały.'},
  {q:'Co widzisz w odprowadzeniu II?',e:'M2',l:['II','V1'],ms:8000,o:['Blok AV II stopnia typu Mobitz II','Blok AV II stopnia typu Wenckebach','Bradykardia zatokowa','Pobudzenia przedwczesne komorowe'],a:0,w:'PR jest taki sam przed każdym przewiedzionym QRS, a co trzecie P nagle nie przechodzi. Ten blok leży poniżej węzła AV i może przejść w blok całkowity – to wskazanie do stymulatora, jeśli przyczyna nie jest odwracalna.'},
  {q:'Jak nazwiesz ten zapis?',e:'AVB3',l:['II','V1'],ms:8000,o:['Blok AV III stopnia','Blok AV II stopnia typu Mobitz II','Migotanie przedsionków z wolną akcją komór','Rytm zatokowy z blokiem prawej odnogi'],a:0,w:'Załamki P pojawiają się regularnie, zespoły QRS też, ale jedne nie mają związku z drugimi – odstęp PR za każdym razem jest inny. Komory pobudza wolny, szeroki rytm zastępczy. To całkowity blok AV.'},
  {q:'Spójrz na V1 i V6. Co rozpoznajesz?',e:'LBBB',l:['I','aVL','V1','V6'],o:['Blok lewej odnogi pęczka Hisa','Blok prawej odnogi pęczka Hisa','Przerost prawej komory','Zespół WPW'],a:0,w:'QRS jest szeroki. W V1 zespół jest głęboko ujemny, a w I, aVL i V6 widać szeroki R bez załamka q. Lewa komora pobudza się od prawej strony, okrężną drogą – to blok lewej odnogi. ST i T są przeciwne do QRS, co tu jest zjawiskiem wtórnym.'},
  {q:'Spójrz na V1 i V6. Co rozpoznajesz?',e:'RBBB',l:['I','V1','V2','V6'],o:['Blok prawej odnogi pęczka Hisa','Blok lewej odnogi pęczka Hisa','Zawał ściany przedniej','Hiperkaliemia'],a:0,w:'Szeroki QRS z dodatkowym załamkiem R′ w V1 („uszy królika”) i szerokim S w I i V6. Ostatnia część pobudzenia kieruje się w prawo i do przodu, bo prawa komora pobudza się z opóźnieniem.'},
  {q:'Co rozpoznajesz?',e:'WPW',l:['II','V1','V5'],o:['Preekscytację (WPW): krótki PR i fala delta','Blok AV I stopnia','Blok lewej odnogi','Rytm zatokowy prawidłowy'],a:0,w:'PR jest krótszy niż 3 małe kratki, a QRS zaczyna się łagodnym zboczem (fala delta), zanim przejdzie w szybką część. Część komory pobudza droga dodatkowa, z pominięciem węzła AV.'}]},
{t:'Arytmie: wąskie i szerokie',min:16,warm:{q:'Rytm jest całkowicie niemiarowy i nie widać załamków P. Co podejrzewasz?',o:['Migotanie przedsionków','Bradykardię zatokową','Blok AV I stopnia'],a:0,w:'Bezładna praca przedsionków nie tworzy załamków P, a węzeł AV przepuszcza pobudzenia nieregularnie – stąd zupełnie niemiarowe QRS.'},cel:['rozpoznasz migotanie i trzepotanie przedsionków','odróżnisz pobudzenia komorowe, częstoskurcz i migotanie komór'],
 b:`<p>Przy każdej szybkiej arytmii zadaj dwa pytania: <b>czy QRS jest wąski czy szeroki</b> i <b>czy rytm jest miarowy</b>. Te dwie odpowiedzi zawężają rozpoznanie do kilku możliwości.</p>
<table class="ktab"><tr><th></th><th>miarowy</th><th>niemiarowy</th></tr>
<tr><td><b>wąski QRS</b></td><td>tachykardia zatokowa, częstoskurcz nadkomorowy (np. AVNRT), trzepotanie przedsionków</td><td>migotanie przedsionków, trzepotanie ze zmiennym blokiem</td></tr>
<tr><td><b>szeroki QRS</b></td><td>częstoskurcz komorowy (najczęściej), częstoskurcz nadkomorowy z blokiem odnogi</td><td>migotanie przedsionków z blokiem odnogi lub z WPW, wielokształtny częstoskurcz komorowy</td></tr></table>
<ul><li><b>Migotanie przedsionków:</b> brak załamków P, nieregularne fale f, całkowicie niemiarowe odstępy RR. Wytyczne ESC 2024 podkreślają ocenę ryzyka udaru i leczenie przeciwkrzepliwe.</li><li><b>Trzepotanie przedsionków:</b> regularne fale „piłokształtne” ok. 300/min, najlepiej widoczne w II, III, aVF; przy przewodzeniu 2:1 komory biją ok. 150/min.</li><li><b>Pobudzenie przedwczesne komorowe:</b> szeroki, dziwny QRS bez P, T przeciwny do QRS, potem przerwa wyrównawcza.</li><li><b>Częstoskurcz komorowy:</b> szerokie, jednakowe QRS powyżej 100/min; przedsionki pracują niezależnie.</li><li><b>Migotanie komór:</b> chaotyczna fala bez QRS – zatrzymanie krążenia.</li></ul>
<p class="kn">Częstoskurcz z szerokim QRS traktuj jak komorowy, dopóki nie udowodnisz, że jest inaczej. Pacjent niestabilny (wstrząs, omdlenie, ból wieńcowy, obrzęk płuc) wymaga kardiowersji elektrycznej; migotanie komór i częstoskurcz komorowy bez tętna – natychmiastowej defibrylacji.</p>`,
 lab:['pat','AF','Zobacz migotanie przedsionków: brak jednego wektora przedsionków'],z:['af','svt','va','erc','szcz'],
 q:[{q:'Co rozpoznajesz?',e:'AF',l:['II','V1'],ms:8000,o:['Migotanie przedsionków','Trzepotanie przedsionków','Tachykardia zatokowa','Pobudzenia przedwczesne komorowe'],a:0,w:'Nie ma żadnego wyraźnego załamka P, linia między zespołami lekko faluje (fale f, najlepiej w V1), a odstępy RR są za każdym razem inne. Wąski QRS i całkowita niemiarowość to migotanie przedsionków.'},
  {q:'Co rozpoznajesz?',e:'AFL',l:['II','III','aVF','V1'],ms:6000,o:['Trzepotanie przedsionków z przewodzeniem 2:1','Migotanie przedsionków','Częstoskurcz komorowy','Rytm zatokowy z blokiem AV I stopnia'],a:0,w:'Zamiast P widać regularne, piłokształtne fale, najlepiej w II, III i aVF. Na jeden QRS przypadają dwie fale, a rytm komór jest miarowy, ok. 150/min. Częstość dokładnie 150/min przy wąskim QRS zawsze powinna nasunąć myśl o trzepotaniu.'},
  {q:'Co widzisz co czwarte pobudzenie?',e:'PVC',l:['II','V1','V5'],ms:8000,o:['Pobudzenie przedwczesne komorowe','Pobudzenie przedwczesne nadkomorowe z prawidłowym QRS','Blok AV II stopnia','Falę delta'],a:0,w:'Pobudzenie pojawia się przed czasem, nie ma przed sobą P, jest szerokie i ma T skierowane przeciwnie do QRS. Po nim następuje przerwa. Pobudzenie zaczyna się w mięśniu komory, a nie w układzie przewodzącym.'},
  {q:'Pacjent ma tętno. Co pokazuje zapis?',e:'VT',l:['II','V1','V5'],ms:6000,o:['Częstoskurcz komorowy','Częstoskurcz nadkomorowy z wąskim QRS','Migotanie komór','Trzepotanie przedsionków'],a:0,w:'Szybkie (ok. 170/min), szerokie i jednakowe zespoły QRS. Między nimi gdzieniegdzie przebija się niezależny załamek P – to rozkojarzenie przedsionkowo-komorowe, mocny argument za częstoskurczem komorowym.'},
  {q:'Pacjent jest nieprzytomny i nie oddycha. Co pokazuje monitor i co robisz?',e:'VF',l:['II','V1'],ms:6000,o:['Migotanie komór – natychmiastowa defibrylacja i resuscytacja','Asystolia – adrenalina, bez defibrylacji','Migotanie przedsionków – lek przeciwkrzepliwy','Artefakt – poprawić elektrody i obserwować'],a:0,w:'Nieregularna fala o zmiennej wysokości bez żadnych zespołów QRS to migotanie komór. Serce nie pompuje krwi. Zgodnie z wytycznymi resuscytacji liczy się czas: uciskanie klatki piersiowej i defibrylacja jak najszybciej.'}]},
{t:'Niedokrwienie, zawał, przerost i potas',min:18,warm:{q:'W II, III i aVF odcinek ST jest uniesiony, a w aVL obniżony. Którą ścianę obejmuje zawał?',o:['Dolną','Przednią','Boczną'],a:0,w:'Uniesienie ST w odprowadzeniach dolnych z lustrzanym obniżeniem w aVL to obraz zawału ściany dolnej.'},cel:['rozpoznasz zawał z uniesieniem ST i wskażesz ścianę','rozpoznasz przerost lewej komory i hiperkaliemię'],
 b:`<h3>Zawał z uniesieniem ST (STEMI)</h3>
<p>Według uniwersalnej definicji zawału (czwarta z 2018 r.; piąta z sierpnia 2026 r. zachowuje te progi) nowe uniesienie ST w punkcie J w <b>dwóch sąsiednich odprowadzeniach</b> wynosi:</p>
<ul><li>≥ 1 mm we wszystkich odprowadzeniach poza V2–V3,</li><li>w V2–V3: ≥ 2 mm u mężczyzn od 40. roku życia, ≥ 2,5 mm u mężczyzn młodszych, ≥ 1,5 mm u kobiet.</li></ul>
<p>Zwykle towarzyszy mu <b>obniżenie lustrzane</b> w odprowadzeniach przeciwnych. Najwcześniej mogą pojawić się wysokie, szerokie, „ostre” załamki T. Później tworzą się patologiczne załamki Q.</p>
<p>Wytyczne ESC 2023 dla ostrych zespołów wieńcowych każą traktować jak STEMI także obraz z blokiem odnogi lub rytmem ze stymulatora, jeśli objawy sugerują trwające niedokrwienie. Prawidłowe EKG <b>nie wyklucza</b> zawału – liczy się obraz kliniczny, seria zapisów i troponina.</p>
<h3>Przerost lewej komory</h3>
<p>Większa masa daje większy wektor w lewo i do tyłu. Klasyczne kryterium Sokolowa-Lyona: <b>S w V1 + R w V5 lub V6 ≥ 35 mm</b>. Często dochodzi obniżenie ST i odwrócenie T w V5–V6 („przeciążenie”). Kryteria napięciowe są mało czułe – prawidłowe EKG nie wyklucza przerostu.</p>
<h3>Potas</h3>
<ul><li><b>Hiperkaliemia:</b> najpierw wysokie, wąskie, „namiotowe” T, potem spłaszczenie P, wydłużenie PR, poszerzenie QRS, aż do zapisu sinusoidalnego i migotania komór.</li><li><b>Hipokaliemia:</b> spłaszczone T, wyraźne U, obniżenie ST, wydłużenie QU.</li></ul>
<p class="kn">EKG w hiperkaliemii nie rośnie równo ze stężeniem potasu. Zmiany w zapisie przy wysokim K⁺ to stan nagły niezależnie od samej liczby w wyniku.</p>`,
 lab:['pat','STA','Zobacz, jak prąd uszkodzenia unosi ST w V1–V4'],z:['udmi','acs','aha','szcz'],
 q:[{q:'Gdzie widzisz uniesienie ST i jakie to rozpoznanie?',e:'STA',l:['I','aVF','V1','V2','V3','V4'],o:['V1–V4 – zawał ściany przedniej','II, III, aVF – zawał ściany dolnej','Brak uniesienia, zapis prawidłowy','V5–V6 – przerost lewej komory'],a:0,w:'ST jest wyraźnie uniesione w V1–V4, a załamki T są wysokie. Ten obszar zaopatruje gałąź przednia zstępująca. U pacjenta z bólem w klatce piersiowej to wskazanie do pilnej koronarografii.'},
  {q:'U 55-letniego mężczyzny ST w V2 i V3 jest uniesione o 1,5 mm. Czy spełnia to kryterium STEMI?',o:['Nie – dla mężczyzny po 40. roku życia próg w V2–V3 to 2 mm','Tak – wystarczy 1 mm w dowolnym odprowadzeniu','Tak – próg w V2–V3 to 1 mm','Nie da się ocenić bez aVR'],a:0,w:'W V2–V3 obowiązują wyższe progi, bo niewielkie uniesienie bywa tu prawidłowe. U mężczyzn od 40 lat to 2 mm. Przy typowych objawach powtarza się zapis co kilkanaście minut i oznacza troponinę.'},
  {q:'Co rozpoznajesz?',e:'LVH',l:['I','aVL','V1','V2','V5','V6'],o:['Przerost lewej komory','Blok prawej odnogi','Zawał ściany bocznej','Oś odchylona w prawo'],a:0,w:'Głębokie S w V1–V2 i wysokie R w V5–V6 – suma przekracza 35 mm, więc spełnione jest kryterium Sokolowa-Lyona. Obniżenie ST i ujemne T w V5–V6 to typowe „przeciążenie” grubej ściany lewej komory.'},
  {q:'Pacjent z niewydolnością nerek. Co pokazuje zapis?',e:'K',l:['II','V2','V3','V4'],o:['Hiperkaliemię – wysokie, wąskie, namiotowe T','Hipokaliemię – fale U','Zawał ściany przedniej','Zapis prawidłowy'],a:0,w:'Załamki T są wysokie, wąskie i ostro zakończone, a załamki P ledwo widoczne. To obraz hiperkaliemii. Wymaga pilnego leczenia (wapń dożylnie dla ochrony serca, leczenie przesuwające potas do komórek, usunięcie nadmiaru potasu).'}]}
];
/* Rysunki kursu EKG (własne, SVG) */
const GRID=(w,h,id)=>`<defs><pattern id="s${id}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="#f6caca" stroke-width=".6"/></pattern><pattern id="b${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="url(#s${id})"/><path d="M40 0H0V40" fill="none" stroke="#ee9f9f" stroke-width="1.2"/></pattern></defs><rect width="${w}" height="${h}" fill="#fff"/><rect width="${w}" height="${h}" fill="url(#b${id})"/>`;
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o} font-family="system-ui,sans-serif" font-size="13" fill="#10201f">${s}</text>`;
const FIG={
papier:`<svg viewBox="0 0 480 200" role="img" aria-label="Papier EKG: mała kratka 1 mm to 0,04 s i 0,1 mV, duża kratka 5 mm to 0,2 s i 0,5 mV">${GRID(480,200,'p')}
<rect x="40" y="40" width="8" height="8" fill="#ffd21f" stroke="#10201f"/><path d="M40 30h8M52 40v8" stroke="#0b5258" stroke-width="2"/>${T(20,24,'mała: 0,04 s')}${T(56,50,'0,1 mV')}
<rect x="160" y="80" width="40" height="40" fill="#ffd21f55" stroke="#10201f" stroke-width="2"/><path d="M160 70h40M210 80v40" stroke="#0b5258" stroke-width="2"/>${T(146,64,'duża: 0,2 s')}${T(214,104,'0,5 mV')}
<path d="M240 160h200" stroke="#0b5258" stroke-width="3"/><path d="M240 150v20M440 150v20" stroke="#0b5258" stroke-width="2"/>${T(250,190,'5 dużych kratek = 1 sekunda',`font-weight="700"`)}</svg>`,
wektor:`<svg viewBox="0 0 420 170" role="img" aria-label="Fala do elektrody daje wychylenie w górę, od elektrody w dół, prostopadle – dwufazowe">
${[['do elektrody','M20 120h30l10-70 10 70h40',0],['od elektrody','M20 70h30l10 70 10-70h40',140],['prostopadle','M20 95h30l8-30 8 60 8-30h36',280]].map(([l,d,x])=>`<g transform="translate(${x} 0)"><rect x="4" y="4" width="132" height="162" rx="14" fill="#f3f8f7" stroke="#cfe3e0"/><circle cx="116" cy="28" r="11" fill="#e5484d"/>${T(110,33,'+','fill="#fff" font-weight="800"')}
<path d="${l==='do elektrody'?'M30 40 L96 30':l==='od elektrody'?'M96 30 L30 40':'M60 18 L60 58'}" stroke="#d99a00" stroke-width="5" marker-end="url(#ar${x})"/><defs><marker id="ar${x}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d99a00"/></marker></defs>
<path d="${d}" fill="none" stroke="#10201f" stroke-width="2.5" transform="translate(0 10)"/>${T(14,160,l,'font-weight="700"')}</g>`).join('')}</svg>`,
zalamki:`<svg viewBox="0 0 520 230" role="img" aria-label="Elementy zapisu EKG: załamek P, odstęp PR, zespół QRS, punkt J, odcinek ST, załamek T, odstęp QT – schemat, nie w skali">
<path d="M10 150h50 q20-34 40 0 h30 l8 14 l16-120 l16 140 l10-34 h40 q34-56 68 0 h60 q10-10 20 0h150" fill="none" stroke="#10201f" stroke-width="3"/>
<g font-weight="800">${T(72,104,'P','fill="#0b5258" font-size="18"')}${T(152,24,'R','fill="#0b5258" font-size="18"')}${T(130,188,'Q','fill="#0b5258"')}${T(176,190,'S','fill="#0b5258"')}${T(258,84,'T','fill="#0b5258" font-size="18"')}${T(336,134,'U','fill="#7a8a89"')}</g>
<circle cx="180" cy="150" r="5" fill="#e5484d"/>${T(186,142,'punkt J','fill="#e5484d"')}
<path d="M60 205h70" stroke="#d99a00" stroke-width="4"/>${T(70,222,'PR 0,12–0,20 s')}
<path d="M130 196h50" stroke="#e5484d" stroke-width="4"/>${T(184,212,'QRS &lt;0,12','font-size="11"')}
<path d="M180 175h40" stroke="#0b5258" stroke-width="4"/>${T(190,170,'ST','font-weight="700"')}
<path d="M130 12h158" stroke="#7a5cff" stroke-width="3"/><path d="M130 6v12M288 6v12" stroke="#7a5cff" stroke-width="2"/>${T(300,18,'QT (do końca T)','fill="#7a5cff" font-weight="700"')}${T(380,222,'schemat, nie w skali','fill="#7a8a89" font-size="11"')}</svg>`,
klatka:`<svg viewBox="0 0 360 300" role="img" aria-label="Rozmieszczenie elektrod przedsercowych V1–V6 na klatce piersiowej">
<path d="M70 20 q110-30 220 0 q40 120 10 270 h-240 q-30-150 10-270z" fill="#fde8df" stroke="#c98d79" stroke-width="2"/><path d="M180 30v140" stroke="#c98d79" stroke-width="10" stroke-linecap="round"/>
${[70,100,130,160,190].map((y,i)=>`<path d="M84 ${y+10} q96 ${-14+i*2} 192 0" fill="none" stroke="#e6b6a5" stroke-width="2"/>`).join('')}
<path d="M240 110 q40 30 30 90 q-60 30-110 0 q-10-60 80-90z" fill="#e5484d33" stroke="#e5484d" stroke-dasharray="4 3"/>
${[['V1',164,132,'#e5484d'],['V2',196,132,'#d99a00'],['V3',214,152,'#1f7a3a'],['V4',232,170,'#8a5a2b'],['V5',262,170,'#222'],['V6',290,170,'#7a5cff']].map(([n,x,y,c])=>`<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>${T(x-9,y+4,n,'fill="#fff" font-size="10" font-weight="800"')}`).join('')}
${T(16,236,'V1, V2 – 4. międzyżebrze przy mostku','font-size="12"')}${T(16,254,'V4 – 5. międzyżebrze, linia środkowo-obojczykowa','font-size="12"')}${T(16,272,'V3 pomiędzy; V5, V6 – linie pachowe','font-size="12"')}</svg>`,
sciany:`<svg viewBox="0 0 380 240" role="img" aria-label="Ściany serca i odprowadzenia: dolna II, III, aVF; przednia V1–V4; boczna I, aVL, V5, V6">
<path d="M190 30 q120 10 130 110 q-10 80-130 90 q-120-10-130-90 q10-100 130-110z" fill="#f8e1e1" stroke="#b44" stroke-width="2"/>
<path d="M120 90 q70-50 140 0" fill="none" stroke="#3b6fd8" stroke-width="16" stroke-linecap="round" opacity=".75"/>${T(140,74,'przednia · V1–V4','font-weight="700" fill="#2950a8"')}
<path d="M290 90 q30 50 0 110" fill="none" stroke="#1f7a3a" stroke-width="16" stroke-linecap="round" opacity=".75"/>${T(250,226,'boczna · I, aVL, V5–V6','font-weight="700" fill="#1f7a3a"')}
<path d="M110 190 q80 40 160 0" fill="none" stroke="#d99a00" stroke-width="16" stroke-linecap="round" opacity=".8"/>${T(108,170,'dolna · II, III, aVF','font-weight="700" fill="#9a6c00"')}
${T(14,22,'Tętnice: przednia → gałąź przednia zstępująca,','font-size="11.5"')}${T(14,38,'dolna → zwykle prawa wieńcowa, boczna → okalająca','font-size="11.5"')}</svg>`,
os:`<svg viewBox="0 0 320 300" role="img" aria-label="Koło osi serca: I 0°, aVL −30°, II 60°, aVF 90°, III 120°, aVR −150°; norma od −30° do +90°">
<g transform="translate(160 150)"><path d="M0 0 L${120*Math.cos(-Math.PI/6)} ${120*Math.sin(-Math.PI/6)} A120 120 0 0 1 0 120 Z" fill="#1f7a3a22" stroke="none"/>
<circle r="120" fill="none" stroke="#cfe3e0" stroke-width="2"/>
${[['I',0],['II',60],['III',120],['aVF',90],['aVL',-30],['aVR',-150]].map(([n,a])=>{const r=a*Math.PI/180,x=Math.cos(r),y=Math.sin(r);return `<path d="M${-x*120} ${-y*120}L${x*120} ${y*120}" stroke="#9fb3ae" stroke-width="1.5"/><circle cx="${x*120}" cy="${y*120}" r="5" fill="#0b5258"/>${T(x*140-12,y*140+5,n+' '+a+'°','font-weight="700" font-size="12"')}`}).join('')}
<path d="M0 0L${100*Math.cos(Math.PI/3.6)} ${100*Math.sin(Math.PI/3.6)}" stroke="#d99a00" stroke-width="6" marker-end="url(#oa)"/><defs><marker id="oa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d99a00"/></marker></defs></g>
${T(10,290,'zielone pole = oś prawidłowa (od −30° do +90°)','font-size="12" fill="#1f7a3a" font-weight="700"')}</svg>`,
schemat:`<svg viewBox="0 0 520 120" role="img" aria-label="Kolejność oceny zapisu: rytm, częstość, oś, PR, QRS, ST i T, QT">
${['🎵 rytm','⏱️ częstość','🧭 oś','↔️ PR','📏 QRS','📉 ST i T','⌛ QT'].map((s,i)=>`<g transform="translate(${6+i*73} 30)"><rect width="66" height="60" rx="12" fill="${i%2?'#e6f3f1':'#fff6d6'}" stroke="#0b5258"/><text x="33" y="26" text-anchor="middle" font-size="18">${s.split(' ')[0]}</text><text x="33" y="48" text-anchor="middle" font-family="system-ui" font-size="11.5" font-weight="700" fill="#10201f">${s.split(' ').slice(1).join(' ')}</text></g>${i<6?`<path d="M${74+i*73} 60h4" stroke="#0b5258" stroke-width="2"/>`:''}`).join('')}
${T(6,18,'Zawsze w tej samej kolejności:','font-weight="700"')}</svg>`,
tachy:`<svg viewBox="0 0 440 190" role="img" aria-label="Tabela tachyarytmii: wąski lub szeroki QRS, miarowy lub niemiarowy">
${[['','miarowy','niemiarowy'],['wąski QRS','zatokowa, AVNRT, trzepotanie','migotanie przedsionków'],['szeroki QRS','częstoskurcz komorowy','AF z blokiem odnogi lub WPW']].map((r,i)=>r.map((c,j)=>`<rect x="${j?120+(j-1)*160:0}" y="${i*60}" width="${j?158:118}" height="58" rx="10" fill="${i===0||j===0?'#0b5258':i===2?'#fde2e1':'#e6f3f1'}"/><foreignObject x="${(j?120+(j-1)*160:0)+6}" y="${i*60+4}" width="${(j?158:118)-12}" height="50"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 12.5px system-ui;color:${i===0||j===0?'#fff':'#10201f'};display:flex;align-items:center;height:50px;line-height:1.25">${c}</div></foreignObject>`).join('')).join('')}</svg>`
};

const S_=(k,c,l)=>({k,c,l});
const FL=[[FIG.papier,'Papier EKG: kratki to czas (poziomo) i napięcie (pionowo).','ANIM','Ta sama fala, trzy elektrody: kierunek fali względem plusa decyduje o kresce.',S_('N','Prawidłowy zapis – tak wygląda „nic złego”.',['II','aVR','V1','V6'])],
[FIG.zalamki,'Jedno pobudzenie serca na zapisie.',S_('N','Zapis prawidłowy: PR, QRS i QT w normie.',['II','V2']),S_('AVB1','Wydłużony PR – blok AV I stopnia.',['II'])],
[FIG.klatka,'Gdzie przykleić V1–V6.',FIG.sciany,'Który zestaw odprowadzeń patrzy na którą ścianę.',S_('STI','Uniesienie ST w II, III, aVF – ściana dolna.',['I','II','III','aVL','aVF'])],
[FIG.schemat,'Kolejność oceny każdego zapisu.',S_('N','Rytm zatokowy ok. 70/min.',['II']),S_('TACH','Tachykardia zatokowa – P przed każdym QRS, szybko.',['II']),S_('BRAD','Bradykardia zatokowa – P przed każdym QRS, wolno.',['II'])],
[FIG.os,'Koło osi: gdzie leży każde odprowadzenie kończynowe.',S_('N','Oś prawidłowa: QRS dodatni w I i aVF.',['I','II','aVF']),S_('RVH','Oś w prawo: I ujemny, aVF dodatni.',['I','II','aVF'])],
[S_('AVB1','I stopień: PR długi, ale stały.',['II']),S_('W','Wenckebach: PR rośnie, aż jedno P wypada.',['II']),S_('M2','Mobitz II: PR stały, nagle P bez QRS.',['II']),S_('AVB3','III stopień: P i QRS niezależne.',['II']),S_('LBBB','Blok lewej odnogi: szeroki QRS, V1 ujemny, V6 dodatni.',['V1','V6']),S_('RBBB','Blok prawej odnogi: rsR′ w V1.',['V1','V6']),S_('WPW','WPW: krótki PR i fala delta.',['II','V5'])],
[FIG.tachy,'Szybki rytm? Najpierw szerokość QRS i miarowość.',S_('AF','Migotanie przedsionków.',['II','V1']),S_('AFL','Trzepotanie przedsionków.',['II']),S_('PVC','Pobudzenie przedwczesne komorowe.',['II']),S_('VT','Częstoskurcz komorowy.',['II']),S_('VF','Migotanie komór.',['II'])],
[FIG.sciany,'Ściany serca i ich odprowadzenia.',S_('STA','Zawał ściany przedniej: ST w górę w V1–V4.',['V1','V2','V3','V4']),S_('STI','Zawał ściany dolnej.',['II','III','aVF','aVL']),S_('LVH','Przerost lewej komory.',['V1','V5']),S_('K','Hiperkaliemia: wysokie, wąskie T.',['II','V3'])]];
function figItems(i){const f=FL[i]||[],out=[];for(let k=0;k<f.length;k++){const x=f[k];if(x==='ANIM'){if(window.GRY)out.push(`<figure class="kfig kfigw">${GRY.animHTML()}<figcaption>${esc(f[k+1])}</figcaption></figure>`);k++}else if(typeof x==='string'&&x.startsWith('<svg')){out.push(`<figure class="kfig">${x}<figcaption>${esc(f[k+1])}</figcaption></figure>`);k++}else if(x&&x.k)out.push(`<figure class="kfig"><canvas data-ekg="${x.k}" data-l="${x.l.join(',')}" data-ms="4000" aria-label="${esc(x.c)}"></canvas><figcaption>${esc(x.c)}</figcaption></figure>`)}
 return out}
const PASS=0.75,PRICES=[999]; // cena w groszach (9,99 zł); liczniki i lista zapisują grosze, np. zapis_999
let ctx=null,cur=null,RZ=0;
const KP=window.claude?'':'kurs-ekg'; // na claude.ai nie ma osobnej strony kursu
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const price=()=>{let p=ls('ind-cena');if(!PRICES.includes(p)){p=PRICES[Math.random()*PRICES.length|0];ls('ind-cena',p)}return p};
const K=()=>{const s=ctx.st;s.kurs=s.kurs||{};s.kurs.l=s.kurs.l||{};return s.kurs};
const done=i=>{const r=K().l[i];return !!(r&&r.q>=PASS)};
const allDone=()=>L.every((_,i)=>done(i));

/* ---------- Firestore: liczniki, lista oczekujących, zgłoszenia (bez danych osobowych poza e-mailem z listy) ---------- */
const db=async()=>{try{const f=window.FBA&&await FBA.init();return f&&f.db}catch(e){return null}};
async function ev(k){const fl=ls('ind-ev')||{};if(fl[k])return;fl[k]=1;ls('ind-ev',fl);const d=await db();if(!d)return;
 const inc=firebase.firestore.FieldValue.increment(1);d.collection('stats').doc('ekg').set({[k]:inc,[k+'_'+price()]:inc},{merge:true}).catch(()=>{})}
async function join(email){const d=await db();if(!d)return 'Zapis działa na stronie Indukcji (w wersji roboczej na claude.ai jest wyłączony).';
 try{await d.collection('lista').doc(email).set({email,cena:price(),zgoda:true,at:firebase.firestore.FieldValue.serverTimestamp()});ev('zapis');return ''}
 catch(e){return e&&e.code==='permission-denied'?'Ten adres jest już na liście albo zapis jest chwilowo wyłączony.':'Nie udało się zapisać. Spróbuj ponownie za chwilę.'}}
async function report(o){const d=await db();if(!d)return 'Zgłoszenia działają na stronie Indukcji (w wersji roboczej na claude.ai są wyłączone).';
 const u=window.FBA&&FBA.user&&FBA.user();
 try{await d.collection('zgloszenia').add({gdzie:o.gdzie,id:String(o.id).slice(0,300),tekst:o.tekst.slice(0,2000),uid:u?u.uid:'',at:firebase.firestore.FieldValue.serverTimestamp()});return ''}
 catch(e){return 'Nie udało się wysłać zgłoszenia ('+((e&&e.code)||'błąd')+').'}}
function reportDlg(gdzie,id,label){const mb=$('mBody');
 mb.innerHTML=`<div class="mhead"><div><small>Zgłoś błąd</small><h2 id="mTitle">Co jest nie tak?</h2></div></div><p class="mlead">${esc(label||'')}</p>
 <label class="kfl">Opisz błąd (np. zły klucz, nieaktualna informacja, literówka). Nie wpisuj danych pacjentów.<textarea id="rTx" rows="5" maxlength="2000" required></textarea></label>
 <div class="row"><button class="pri" type="button" id="rGo">Wyślij zgłoszenie</button></div><p id="rMsg" class="note" role="status"></p>`;
 $('modal').classList.remove('hide');document.body.style.overflow='hidden';$('rTx').focus();
 $('rGo').onclick=async()=>{const t=$('rTx').value.trim();if(t.length<5){$('rMsg').textContent='Napisz kilka słów, co poprawić.';return}$('rGo').disabled=true;$('rMsg').textContent='Wysyłam…';
  const e=await report({gdzie,id,tekst:t});$('rGo').disabled=false;$('rMsg').textContent=e||'Dziękuję! Zgłoszenie trafiło do autora.';if(!e)$('rTx').value=''}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-report]');if(!b)return;e.preventDefault();e.stopPropagation();const [g,...r]=b.dataset.report.split('|');reportDlg(g,r.join('|'),b.dataset.rl||'')});

/* ---------- widoki ---------- */
const pill=i=>done(i)?'<span class="kok">zaliczona ✓</span>':K().l[i]?'<span class="kmid">w trakcie</span>':'';
function landing(){const p=price(),n=L.filter((_,i)=>done(i)).length,nx=L.findIndex((_,i)=>!done(i));
 return `<div class="khero"><div class="wrap"><small class="kchip">Kurs EKG · po polsku · z sercem 3D</small><h1>EKG, które rozumiesz, a nie zgadujesz.</h1>
 <p>Osiem krótkich lekcji od pierwszego załamka do zawału. Obracasz serce, przełączasz elektrody i widzisz, skąd bierze się każda kreska. Po każdej lekcji quiz na zapisach z modelu serca, a na koniec gra, którą trzeba przejść.</p>
 <div class="row"><a class="pri big" href="#kurs/${nx<0?'swiadectwo':nx+1}" id="kGo">${nx<0?'Twoje świadectwo':n?'Kontynuuj: lekcja '+(nx+1):'Zacznij lekcję 1 – za darmo'} →</a><a class="kghost" href="#ekg">Serce 3D</a><a class="kghost" href="#ekg/gra">Zagraj</a></div>
 ${n?`<div class="kprog"><span class="sjp"><i style="width:${n/L.length*100}%"></i></span><em>${n} z ${L.length} lekcji zaliczonych</em></div>`:''}</div></div>
 <div class="wrap kland">

 <section><h2>Twoja ścieżka</h2>${pathHTML()}</section>
 ${weakHTML()}
 <details class="kcand"><summary><span>🎯 Co umiesz po kursie</span><small>6 umiejętności · rozwiń</small></summary><ul class="kcan">${['ocenisz każdy zapis w stałej kolejności: rytm, częstość, oś, odstępy, ST i T','policzysz częstość i zmierzysz PR, QRS i QTc','wyznaczysz oś z trzech odprowadzeń','rozpoznasz bloki AV, bloki odnóg i WPW','odróżnisz migotanie i trzepotanie przedsionków, częstoskurcz i migotanie komór','wskażesz ścianę zawału i tętnicę, rozpoznasz przerost i hiperkaliemię'].map(x=>`<li>${x}</li>`).join('')}</ul></details>
 <section class="kprice"><div><small>Cena</small><b>${(p/100).toFixed(2).replace('.',',')} zł</b><span>jednorazowo, dostęp na rok</span></div>
  <div><p>Teraz trwa test: cały kurs jest otwarty za darmo. Pełna wersja dostanie rozszerzone przypadki z prawdziwymi zapisami, comiesięczne nowe EKG i powtórki przed LEK. Zapisz się, a dostaniesz ją jako pierwszy, w cenie dla pierwszych osób.</p>
  ${window.TRESCI&&TRESCI.lista===false?'<p class="note">Zapisy na listę oczekujących ruszą wkrótce. Do tego czasu cały kurs jest otwarty za darmo.</p>':`<form id="kJoin" class="kjoin" novalidate><label class="sr" for="kMail">E-mail</label><input id="kMail" type="email" autocomplete="email" placeholder="twoj@email.pl" required maxlength="190">
  <button class="pri" type="submit">Chcę dostęp</button>
  <label class="kcons"><input type="checkbox" id="kCons" required> Zgadzam się na jedną wiadomość e-mail, gdy kurs będzie dostępny. Zgodę mogę wycofać. <a href="#kurs/prywatnosc">Polityka prywatności</a></label>
  <p id="kJm" class="note" role="status"></p></form>`}</div></section>
 <section class="ktrust"><h2>Skąd ta wiedza</h2><p>Całą treść kursu napisaliśmy od zera na podstawie aktualnych wytycznych ESC (polskie wersje publikuje PTK w Kardiologii Polskiej) i podręczników. Przy każdej lekcji są źródła i data aktualizacji. Zapisy w quizach pochodzą z modelu serca Indukcji, a nie z cudzych materiałów.</p>
  <p><a href="#kurs/recenzja">Kto sprawdził treść →</a> · <a href="#kurs/regulamin">Regulamin</a> · <a href="#kurs/prywatnosc">Polityka prywatności</a></p></section></div>`}
function bindLanding(){const f=$('kJoin');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const m=$('kMail').value.trim().toLowerCase(),msg=$('kJm');
 if(!/^[^\s@\/]+@[^\s@\/]+\.[a-z]{2,}$/i.test(m)){msg.textContent='Wpisz poprawny adres e-mail.';return}
 if(!$('kCons').checked){msg.textContent='Zaznacz zgodę na wiadomość o dostępności kursu.';return}
 msg.textContent='Zapisuję…';const er=await join(m);msg.textContent=er||'Jesteś na liście. Napiszemy tylko raz – gdy pełny kurs będzie gotowy.';if(!er)f.querySelector('button').disabled=true}}

function qHTML(x,i,pfx){return `<div class="kq" id="${pfx}${i}"><p class="kqq"><b>${pfx==='kw'?'🤔 Zgadnij, zanim przeczytasz – pomyłka teraz pomaga zapamiętać':'Pytanie '+(i+1)}.</b> ${esc(x.q)}</p>${x.e?`<div class="kstrip"><canvas data-ekg="${x.e}" data-l="${(x.l||[]).join(',')}" data-ms="${x.ms||5000}" aria-label="Zapis EKG do oceny"></canvas><small>25 mm/s · 10 mm/mV</small></div>`:''}
 ${pfx==='kq'&&window.GRY?GRY.conf():''}<div class="kopts">${order(x).map(j=>`<button type="button" data-k="${j}">${esc(x.o[j])}</button>`).join('')}</div><div class="kexp" aria-live="polite"></div>
 ${pfx==='kq'?`<button type="button" class="lnk krep" data-report="kurs-ekg|L${cur+1}-P${i+1}" data-rl="${esc(x.q)}">Zgłoś błąd w pytaniu</button>`:''}</div>`}
const ORD={};function order(x){const k=x.q;if(!ORD[k]){const o=x.o.map((_,j)=>j);for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}ORD[k]=o}return ORD[k]}
/* ================= LEKCJA KROK PO KROKU (styl Duolingo) =================
   Jedna karta na raz, pasek postępu, natychmiastowa informacja zwrotna, wznowienie w miejscu przerwania.
   Monitorowanie: czas i błędy każdego kroku (st.kurs.m) + anonimowe zbiorcze liczniki błędów (stats/bledy). */
const open_=i=>i===0||done(i-1);
const M=()=>{const k=K();k.m=k.m||{};return k.m};
// jednorazowo: dawne punkty kursu × 0,2 i dopisanie ich do wspólnego XP
const mig=()=>{try{const k=K();if(k.xv!==2&&window.GAME&&GAME.credit){const n=Math.round((k.xp||0)*.2);if(!GAME.credit(n))return;k.xp=n;k.xv=2;ctx&&ctx.save()}}catch(e){}};
const XP=n=>{const k=K();k.xp=(k.xp||0)+n;if(window.GAME&&GAME.ev)try{GAME.ev('xp',{n})}catch(e){}};
async function blad(key,bad){const d=await db();if(!d)return;const inc=firebase.firestore.FieldValue.increment(1),o={[key+'_n']:inc};if(bad)o[key+'_e']=inc;d.collection('stats').doc('bledy').set(o,{merge:true}).catch(()=>{})}
function chunks(html){const t=document.createElement('div');t.innerHTML=html;const out=[];let cur=[];
 for(const el of [...t.children]){if((el.tagName==='H3'&&cur.length)||cur.length>=2){out.push(cur);cur=[]}cur.push(el.outerHTML)}if(cur.length)out.push(cur);return out.map(c=>c.join(''))}
function buildSteps(i){const l=L[i],st=[],warm=l.warm||l.q[l.q.length-1];
 st.push({t:'q',key:'pre',topic:'Zgadnij: '+warm.q,x:warm,pre:1});
 figItems(i).forEach((h,k)=>st.push({t:'info',key:'fig'+k,head:'👀 Zobacz',html:h}));
 chunks(l.b).forEach((h,k)=>st.push({t:'info',key:'txt'+k,head:'📖 Przeczytaj',html:`<article class="kbody dltxt">${h}</article>`}));
 st.push({t:'info',key:'lab',head:'🫀 Sprawdź w modelu 3D',html:`<a class="klab" href="#ekg/${window.EKG&&EKG.lab?EKG.lab(l.lab[0],l.lab[1]):''}"><span>▶</span><div><b>Otwórz serce 3D</b><small>${esc(l.lab[2])}</small></div></a><p class="note">Możesz też przejść dalej – serce zawsze znajdziesz w kursie.</p>`});
 if(window.GRY)GRY.items(i).forEach(g=>st.push({t:'gx',key:g.key,topic:g.topic,html:g.html}));
 l.q.forEach((x,j)=>st.push({t:'q',key:'q'+j,topic:x.q,x,j}));return st}
let P=null;
function play(i){const l=L[i],v=$('v-kurs'),steps=buildSteps(i),rec=K().l[i]||{};let k=rec.k||0;if(k>=steps.length)k=0;
 P={i,steps,k,ok:0,tot:0,combo:0,xp:0,t0:0};
 v.innerHTML=`<div class="dl"><div class="dltop"><a href="#kurs" class="dlx" aria-label="Zamknij lekcję i wróć do ścieżki">✕</a><div class="dlbar" role="progressbar" aria-label="Postęp lekcji" aria-valuemin="0" aria-valuemax="${steps.length}"><i></i></div><span class="dlxp" aria-live="polite">⚡ 0 XP</span></div>
 <div class="dlwrap"><small class="dlles">Lekcja ${i+1} · ${esc(l.t)}${k?' · wznowiono':''}</small><div class="dlcard" id="dlCard"></div></div>
 <div class="dlfoot" id="dlFoot"><div class="dlin"><div class="dlmsg" id="dlMsg" aria-live="polite"></div><button type="button" class="pri big" id="dlNext">Dalej</button></div></div></div>`;
 $('dlNext').onclick=next;show()}
function show(){const s=P.steps[P.k],c=$('dlCard'),f=$('dlFoot'),bar=document.querySelector('.dlbar');
 bar.firstElementChild.style.width=(P.k/P.steps.length*100)+'%';bar.setAttribute('aria-valuenow',P.k);f.className='dlfoot';$('dlMsg').innerHTML='';P.t0=Date.now();
 const kk=K();kk.l[P.i]=Object.assign(kk.l[P.i]||{},{k:P.k});ctx.save();
 if(s.t==='info'){c.innerHTML=`<h2 class="dlh">${s.head}</h2>${s.html}`;setNext(true,'Dalej')}
 else if(s.t==='gx'){c.innerHTML=s.html;GRY.bind(P.i,c);setNext(false,'Rozwiąż, żeby przejść dalej');addSkip();c.addEventListener('gdone',e=>finish(s,e.detail.ok),{once:true})}
 else{c.innerHTML=qHTML(s.x,s.j||0,s.pre?'kw':'kq');const el=c.firstElementChild;if(s.pre)el.querySelector('.kqq b').textContent='🤔 Zgadnij, zanim się nauczysz – pomyłka teraz pomaga zapamiętać.';
  if(!s.pre&&window.GRY){el.querySelector('.kopts').insertAdjacentHTML('beforebegin',GRY.conf());GRY.bindConf(el)}
  setNext(false,'Wybierz odpowiedź');
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(el.dataset.done)return;el.dataset.done=1;const ok=+b.dataset.k===s.x.a,cf=el.querySelector('.gconf'),sure=cf&&!cf.classList.contains('on');
   b.classList.add(ok?'ok':'no');el.querySelector(`[data-k="${s.x.a}"]`).classList.add('ok');
   if(!ok&&sure&&s.x.e){const k2=K();k2.pb=k2.pb||{};k2.pb[s.x.e]=(k2.pb[s.x.e]||0)+1}
   const pd=s.x.e&&window.EKG&&EKG.PD&&EKG.PD[s.x.e];
   $('dlMsg').innerHTML=`<b>${ok?['Świetnie!','Dobrze!','Tak jest!'][Math.random()*3|0]:'Poprawna odpowiedź: '+esc(s.x.o[s.x.a])}</b>${!ok&&sure?'<span class="dlwarn">Byłeś pewny – ten temat wróci w treningu.</span>':''}<p>${esc(s.x.w)}</p>${pd?`<p class="dlpd"><b>${esc(pd[1])}.</b> ${esc(pd[3])}</p>`:''}`;
   finish(s,ok)})}
 c.querySelectorAll('canvas[data-ekg]').forEach(cv=>requestAnimationFrame(()=>window.EKG&&EKG.drawStatic(cv,cv.dataset.ekg,cv.dataset.l?cv.dataset.l.split(','):undefined,+cv.dataset.ms)));
 if(window.GRY)c.querySelectorAll('[data-anim=wektor]').forEach(GRY.anim);
 scrollTo(0,0)}
function setNext(on,t){const b=$('dlNext');b.disabled=!on;b.textContent=t}
// spacja (i Enter) = „Dalej”, gdy przycisk jest aktywny
document.addEventListener('keydown',e=>{if(e.key!==' '&&e.key!=='Enter')return;const b=document.getElementById('dlNext');if(!b||b.disabled||!b.offsetParent)return;
 const t=e.target;if(/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable)return;if(e.key==='Enter'&&t!==b&&/BUTTON|A/.test(t.tagName))return;e.preventDefault();b.click()});
function addSkip(){$('dlMsg').innerHTML='<button type="button" class="lnk" id="dlSkip">Pomiń to ćwiczenie</button>';$('dlSkip').onclick=()=>finish(P.steps[P.k],false,true)}
function finish(s,ok,skip){if(P.done===P.k)return;P.done=P.k;const m=M(),key='L'+(P.i+1)+':'+s.key,r=m[key]||{n:0,e:0,t:0};r.n++;if(!ok)r.e++;r.t+=Math.min(600000,Date.now()-P.t0);r.last=Date.now();r.topic=(s.topic||'').slice(0,90);m[key]=r;
 if(!skip)blad('L'+(P.i+1)+'-'+s.key,!ok);
 if(s.t==='q'&&!s.pre){P.tot++;if(ok)P.ok++}try{const F=GAME.SFX;skip||(!ok&&s.t!=='gx'?F.bad():P.combo>=2&&P.combo%5==4?F.combo():F.ok())}catch{}if(ok&&!skip){P.combo++;const g=2+(P.combo>=3?1:0);P.xp+=g;XP(g)}else P.combo=0;
 document.querySelector('.dlxp').textContent=`⚡ ${P.xp} XP${P.combo>=3?' · 🔥 '+P.combo:''}`;
 const gx=s.t==='gx'&&!skip;// ukończone ćwiczenie zawsze na zielono – błędy i tak trafiają do powtórek
 $('dlFoot').className='dlfoot '+(skip?'':ok||gx?'good':'bad');if(skip)$('dlMsg').innerHTML='Pominięte – zapisałem to jako temat do powtórki.';else if(gx)$('dlMsg').innerHTML='<b>✓ Ćwiczenie ukończone</b>'+(ok?'':'<br><small>Pomyłki zapisałem do powtórki.</small>');
 ctx.save();ev('start');setNext(true,'Dalej')}
function next(){if(P.k<P.steps.length-1){P.k++;P.done=-1;show();return}end()}
function end(){const i=P.i,sc=P.tot?P.ok/P.tot:0,kk=K(),old=kk.l[i]||{};kk.l[i]={q:Math.max(sc,old.q||0),at:Date.now(),k:0};if(sc>=PASS){XP(15);P.xp+=15;try{GAME.SFX.win()}catch{}}ctx.save();
 if(i===0&&sc>=PASS)ev('czesc1');if(allDone())ev('koniec');
 const weak=Object.entries(M()).filter(([k,r])=>k.startsWith('L'+(i+1)+':')&&r.e).map(([k,r])=>r.topic).slice(0,4),l=L[i];
 $('dlFoot').className='dlfoot';document.querySelector('.dlbar i').style.width='100%';document.querySelector('.dlxp').textContent=`⚡ ${P.xp} XP`;
 $('dlCard').innerHTML=`<div class="dlend"><div class="dlbig">${sc>=PASS?'🎉':'💪'}</div><h2>${sc>=PASS?'Lekcja zaliczona!':'Prawie – jeszcze raz?'}</h2><p class="dlsc"><b>${Math.round(sc*100)}%</b> poprawnych w quizie (zaliczenie od ${PASS*100}%) · <b>+${P.xp} XP</b></p>
 ${weak.length?`<div class="dlweak"><b>Na to zwróć uwagę:</b><ul>${weak.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`:'<p>Bez błędów w ćwiczeniach – brawo.</p>'}
 <details class="modsrc"><summary>Źródła lekcji (${l.z.length}) · aktualizacja ${AKT}</summary><ol>${l.z.map(z=>`<li>${esc(ZR[z])}</li>`).join('')}</ol></details>
 <p class="kfoot"><button type="button" class="lnk" data-report="kurs-ekg|L${i+1}" data-rl="Lekcja ${i+1}: ${esc(l.t)}">Zgłoś błąd w lekcji</button></p></div>`;
 const b=$('dlNext');b.disabled=false;
 if(sc>=PASS){b.textContent=i<L.length-1?`Lekcja ${i+2} →`:'Odbierz świadectwo →';b.onclick=()=>location.hash=i<L.length-1?'#kurs/'+(i+2):'#kurs/swiadectwo'}
 else{b.textContent='Powtórz lekcję';b.onclick=()=>{L[i].q.forEach(x=>delete ORD[x.q]);play(i)}}}
/* ---------- ścieżka kursu ---------- */
const _bc={};const buildCount=i=>_bc[i]||(_bc[i]=buildSteps(i).length);
function pathHTML(){const B=window.GAME&&GAME.BEAT?GAME.BEAT:()=>'';let h='';const cur=L.findIndex((_,i)=>!done(i));
 const node=(i,lab,sub,href,cls,pct,ico,ticks)=>`<div class="gprow ${i%2?'r':'l'}"><div class="gplab ${cls}"><small>${sub}</small><b>${lab}</b>${ticks||''}</div>
  ${cls==='lock'?`<span class="mod gnode lock" style="--p:0" aria-label="${lab} – zablokowane"><span class="gdisc"><span class="glock">🔒</span></span></span>`:`<a class="mod gnode ${cls}" href="${href}" style="--p:${pct}" aria-label="${lab}"><span class="gdisc">${ico}</span></a>`}<div class="gpgap"></div></div>`;
 L.forEach((l,i)=>{const r=K().l[i]||{},o=open_(i),d=done(i),cls=d?'done':i===cur?'cur':o?'open':'lock',pct=d?100:Math.round(Math.min(1,(r.k||0)/buildCount(i))*100);
  if(i)h+=`<div class="gseg ${done(i-1)?'done':o?'open':'lock'}">${B(done(i-1)?'done':o?'open':'lock')}</div>`;
  h+=node(i,esc(l.t),`Lekcja ${i+1} · ${l.min} min${i===cur?' · <b class="gnow">tu jesteś</b>':''}`,'#kurs/'+(i+1),cls,pct,d?'<svg class="gchk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':`<span class="dlnum">${i+1}</span>`,r.q?`<span class="gticks"><i class="on">quiz ${Math.round(r.q*100)}%</i></span>`:'')});
 h+=`<div class="gseg open">${B('open')}</div>`+node(8,'Trening mieszany','10 losowych zapisów · wracaj co kilka dni','#kurs/trening','open',0,'<span class="dlnum">🔀</span>');
 h+=`<div class="gseg open">${B('open')}</div>`+node(9,'Test z odczytu EKG',(K().et?`najlepszy wynik ${K().et.best}% · `:'')+'12 zapisów: rozpoznaj i uzasadnij','#kurs/test','open',K().et?K().et.best:0,'<span class="dlnum">🩺</span>');
 h+=`<div class="gseg ${allDone()?'done':'lock'}">${B(allDone()?'done':'lock')}</div>`+node(10,'Świadectwo',allDone()?'gotowe do odebrania':'po zaliczeniu 8 lekcji','#kurs/swiadectwo',allDone()?'cur':'lock',allDone()?100:0,'<span class="dlnum">🎓</span>');
 return `<div class="gpath dlpath" data-seed="kurs-ekg">${h}</div>`}
function weakHTML(){const m=K().m||{},w=Object.entries(m).filter(([,r])=>r.e).sort((a,b)=>b[1].e/b[1].n-a[1].e/a[1].n||b[1].e-a[1].e).slice(0,5),pb=Object.keys(K().pb||{});
 if(!w.length&&!pb.length)return '';const PD=window.EKG&&EKG.PD||{};
 return `<section class="dlwk"><h2>🎯 Twoje słabe punkty</h2><p class="note">Na podstawie Twoich odpowiedzi w lekcjach.</p><ul>${w.map(([k,r])=>{const n=+k.slice(1,k.indexOf(':'));return `<li><a href="#kurs/${n}"><span>${esc(r.topic||'ćwiczenie')}</span><small>lekcja ${n} · błędy ${r.e} z ${r.n}</small></a></li>`}).join('')}
 ${pb.slice(0,4).map(k=>PD[k]?`<li><a href="#kurs/trening"><span>Zapis: ${esc(PD[k][1])}</span><small>pewna pomyłka – w treningu wraca częściej</small></a></li>`:'').join('')}</ul><a class="pri" href="#kurs/trening">Trening słabych punktów →</a></section>`}
function cert(){const ok=allDone(),nm=ls('ind-cert-name')||'',d=(K().cert||{}).d;
 if(!ok)return `<div class="wrap klesson"><a class="kback" href="#kurs">← Kurs EKG</a><h1>Świadectwo ukończenia</h1><p>Świadectwo odblokujesz po zaliczeniu wszystkich ${L.length} quizów (min. ${PASS*100}% w każdym).</p><ol class="kprogl">${L.map((l,i)=>`<li><a href="#kurs/${i+1}"><b>${i+1}. ${esc(l.t)}</b>${pill(i)}</a></li>`).join('')}</ol></div>`;
 return `<div class="wrap klesson"><a class="kback" href="#kurs">← Kurs EKG</a><div class="kcform"><label class="kfl">Imię i nazwisko na świadectwie (zostaje tylko na tym urządzeniu)<input id="cNm" maxlength="80" value="${esc(nm)}"></label><button class="pri" type="button" id="cPr">Drukuj lub zapisz jako PDF</button></div>
 <div class="kcert"><small>Indukcja · Kurs EKG</small><h1>Świadectwo ukończenia</h1><p>Potwierdzamy, że</p><b id="cOut">${esc(nm)||'…'}</b><p>ukończył(a) kurs „EKG, które rozumiesz” – ${L.length} lekcji od podstaw do patologii, z zaliczonymi quizami (każdy min. ${PASS*100}%).</p>
 <ul>${L.map((l,i)=>`<li>${esc(l.t)} – ${Math.round(K().l[i].q*100)}%</li>`).join('')}</ul><p class="kcd">Data: ${new Date(d||Date.now()).toLocaleDateString('pl-PL')} · Świadectwo ukończenia kursu edukacyjnego, nie jest dokumentem uprawniającym do wykonywania czynności zawodowych.</p></div></div>`}
function bindCert(){const n=$('cNm');if(!n)return;const kk=K();if(!kk.cert){kk.cert={d:Date.now()};ctx.save()}
 n.oninput=()=>{ls('ind-cert-name',n.value);$('cOut').textContent=n.value||'…'};$('cPr').onclick=()=>print()}
const recenzja=()=>`<div class="wrap klesson"><a class="kback" href="#kurs">← Kurs EKG</a><h1>Kto sprawdził treść</h1>
 <p>Indukcję tworzy student kierunku lekarskiego. Treści medyczne wymagają sprawdzenia przez lekarza, zanim uznamy je za zweryfikowane. Poniżej uczciwy stan na dziś.</p>
 <table class="ktab"><tr><th>materiał</th><th>recenzent</th><th>status</th><th>aktualizacja</th></tr>
 <tr><td>Kurs EKG (8 lekcji, ${L.reduce((a,l)=>a+l.q.length,0)} pytań)</td><td><i>[imię i nazwisko, specjalizacja – do uzupełnienia]</i></td><td>czeka na recenzję</td><td>${AKT}</td></tr>
 <tr><td>Anestezjologia i intensywna terapia</td><td><i>[imię i nazwisko, specjalizacja – do uzupełnienia]</i></td><td>czeka na recenzję</td><td>${AKT}</td></tr>
 <tr><td>Psychiatria</td><td><i>[imię i nazwisko, specjalizacja – do uzupełnienia]</i></td><td>czeka na recenzję</td><td>${AKT}</td></tr><tr><td>Onkologia</td><td><i>[imię i nazwisko, specjalizacja – do uzupełnienia]</i></td><td>czeka na recenzję</td><td>${AKT}</td></tr>${window.SADOWA?`<tr><td>Medycyna sądowa</td><td><i>[imię i nazwisko, specjalizacja – do uzupełnienia]</i></td><td>czeka na recenzję</td><td>${AKT}</td></tr>`:''}</table>
 <h2>Jak pracujemy</h2><ul><li>każda lekcja ma listę źródeł i datę ostatniej zmiany,</li><li>każde pytanie i fiszkę można zgłosić przyciskiem „Zgłoś błąd” – zgłoszenia czyta autor,</li><li>po recenzji w tej tabeli pojawi się nazwisko lekarza i data sprawdzenia.</li></ul>
 <p class="kn">Kurs służy do nauki. Nie zastępuje decyzji klinicznych ani aktualnych wytycznych.</p></div>`;
const DRAFT='<p class="kdraft">SZKIC DO SPRAWDZENIA PRZEZ PRAWNIKA – dokument nie obowiązuje, dopóki nie zostanie zatwierdzony.</p>';
const prywatnosc=()=>`<div class="wrap klesson kdoc"><a class="kback" href="#kurs">← Kurs EKG</a><h1>Polityka prywatności</h1>${DRAFT}
 <h3>1. Administrator</h3><p>Administratorem danych jest <i>[imię i nazwisko lub firma, adres, e-mail kontaktowy – do uzupełnienia]</i>.</p>
 <h3>2. Jakie dane zbieramy i po co</h3><ul><li><b>Konto (dobrowolne):</b> adres e-mail i identyfikator konta Google lub e-mail z hasłem – aby zapisywać postęp nauki i synchronizować go między urządzeniami (art. 6 ust. 1 lit. b RODO).</li><li><b>Lista oczekujących:</b> adres e-mail i wyświetlona cena testowa – aby raz poinformować o dostępności kursu (zgoda, art. 6 ust. 1 lit. a RODO).</li><li><b>Zgłoszenia błędów:</b> treść zgłoszenia i, jeśli jesteś zalogowany, identyfikator konta – aby poprawiać materiały (prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO).</li><li><b>Statystyki strony:</b> anonimowe, zbiorcze liczniki dzienne – liczba wejść i odsłon, odwiedzane widoki, przedmioty i lekcje, rozwiązane fiszki i testy, rodzaj urządzenia (telefon, tablet, komputer), godzina wejścia i domena strony, z której nastąpiło przejście. Nie zbieramy identyfikatorów, adresów IP ani plików cookie i nic nie zapisujemy na Twoim urządzeniu, więc liczników nie da się powiązać z żadną osobą. Podstawa: prawnie uzasadniony interes – rozwój serwisu (art. 6 ust. 1 lit. f RODO). Dostęp do statystyk ma wyłącznie administrator.</li></ul>
 <h3>3. Gdzie są dane</h3><p>Dane przechowuje Google Firebase (Google Ireland Ltd.). Postęp nauki zapisuje się też w pamięci przeglądarki na Twoim urządzeniu. Imię na świadectwie zostaje wyłącznie na Twoim urządzeniu.</p>
 <h3>4. Jak długo</h3><p>Dane konta – do usunięcia konta. Lista oczekujących – do wysłania informacji o dostępności, najdłużej 12 miesięcy. Zgłoszenia – do rozpatrzenia, najdłużej 24 miesiące.</p>
 <h3>5. Twoje prawa</h3><p>Możesz żądać dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia, wnieść sprzeciw i wycofać zgodę w dowolnym momencie. Masz prawo skargi do Prezesa UODO.</p>
 <h3>6. Kontakt</h3><p><i>[adres e-mail – do uzupełnienia]</i></p></div>`;
const regulamin=()=>`<div class="wrap klesson kdoc"><a class="kback" href="#kurs">← Kurs EKG</a><h1>Regulamin</h1>${DRAFT}
 <h3>1. Usługodawca</h3><p><i>[imię i nazwisko lub firma, adres, NIP jeśli dotyczy, e-mail – do uzupełnienia]</i>.</p>
 <h3>2. Czym jest Indukcja</h3><p>Indukcja to serwis edukacyjny dla studentów kierunku lekarskiego. Materiały służą wyłącznie do nauki i nie stanowią porady medycznej ani podstawy decyzji klinicznych.</p>
 <h3>3. Konto</h3><p>Korzystanie bez konta jest możliwe. Konto pozwala zapisywać postęp. Możesz je usunąć w każdej chwili, pisząc na adres kontaktowy.</p>
 <h3>4. Okres testowy i płatności</h3><p>W okresie testowym serwis nie pobiera opłat. Cena widoczna przy kursie EKG jest ceną testową i nie stanowi oferty w rozumieniu Kodeksu cywilnego. Zapis na listę oczekujących nie zobowiązuje do zakupu.</p>
 <h3>5. Prawa do treści</h3><p>Treści kursu EKG są chronione prawem autorskim. Możesz z nich korzystać do własnej nauki; kopiowanie i rozpowszechnianie wymaga zgody.</p>
 <h3>6. Zgłoszenia i reklamacje</h3><p>Błędy w treściach zgłaszasz przyciskiem „Zgłoś błąd”. Reklamacje – na adres kontaktowy; odpowiadamy w ciągu 14 dni.</p>
 <h3>7. Postanowienia końcowe</h3><p>Do umowy stosuje się prawo polskie. Konsument może skorzystać z pozasądowych sposobów rozpatrywania sporów.</p></div>`;
function draw(h){const v=$('v-kurs');if(!v||!ctx)return;mig();const sub=(h||'').split('/')[1]||'';const n=+sub;
 if(n>=1&&n<=L.length){if(!open_(n-1)){location.replace('#kurs');return}cur=n-1;play(cur)}
 else if(sub==='swiadectwo'){v.innerHTML=cert();bindCert()}
 else if(sub==='test'&&window.GRY){const go=()=>GRY.egzamin(K(),ctx.save,go);go()}
 else if(sub==='trening'&&window.GRY){const go=()=>{v.innerHTML=GRY.trening(K(),ctx.save);GRY.bindTrening(K(),ctx.save,go)};go()}
 else if(sub==='recenzja')v.innerHTML=recenzja();
 else if(sub==='prywatnosc')v.innerHTML=prywatnosc();
 else if(sub==='regulamin')v.innerHTML=regulamin();
 else{v.innerHTML=landing();bindLanding()}
 ev('wejscie');if(n>=1&&window.EKG&&EKG.prefetch)EKG.prefetch()}
function heroHTML(){const n=L.filter((_,i)=>done(i)).length,nx=L.findIndex((_,i)=>!done(i));
 return `<div class="khome"><div><small class="kchip">Kurs EKG z sercem 3D</small><h2>EKG, które rozumiesz, a nie zgadujesz.</h2><p>8 lekcji od papieru i kratek do zawału. Do tego realistyczne serce 3D, 19 patologii (plus rytm prawidłowy) i gra z dziewięcioma poziomami.</p>
 ${n?`<div class="kprog"><span class="sjp"><i style="width:${n/L.length*100}%"></i></span><em>${n} z ${L.length} lekcji</em></div>`:''}
 <div class="row"><a class="pri big" href="${KP}#kurs/${nx<0?'swiadectwo':nx+1}">${nx<0?'Twoje świadectwo':n?'Kontynuuj lekcję '+(nx+1):'Zacznij lekcję 1'} →</a><a class="kghost" href="${KP||'#kurs'}">Cały kurs</a></div></div>
 <svg viewBox="0 0 300 120" aria-hidden="true" class="kwave"><path d="M0 70h60l8-8 8 8h14l6 8 10-58 10 74 8-24h30l14-14 14 14h100" fill="none" stroke="#ffd21f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg></div>`}
return {xp:n=>{XP(n);ctx&&ctx.save()},init:c=>{ctx=c;setTimeout(mig,0);setTimeout(mig,3000)},draw,heroHTML,ev,L,ZR,AKT,_t:()=>({n:L.length,q:L.reduce((a,l)=>a+l.q.length,0)})};
})();
