/* Neurologia: lekcje, liczby, słownik, przypadki.
   Treść napisana od zera dla Indukcji na podstawie wytycznych (ESO, ILAE, ECTRIMS/McDonald 2024, EAN, IHS) i podręczników.
   Zakres dobrany do zagadnień na zaliczenie, bez przepisywania cudzych notatek. */
window.NEURO=(()=>{
Object.assign(ART.A,{
neu_eye:()=>`<path d="M8 60c20-30 84-30 104 0-20 30-84 30-104 0z" class="w"/><circle cx="60" cy="60" r="20" class="c"/><circle cx="60" cy="60" r="9" class="d"/><circle cx="54" cy="54" r="4" class="w"/>`,
neu_spine:()=>`${[14,32,50,68,86].map(y=>`<rect x="44" y="${y}" width="32" height="14" rx="5" class="w"/>`).join('')}<path d="M60 10v100" class="oy" style="stroke-width:4"/><path d="M76 64h22M76 82h18" class="oc" style="stroke-width:4"/>`,
neu_muscle:()=>`<path d="M20 70c10-30 30-44 50-40s30 20 32 34c2 16-14 26-34 24S30 96 20 70z" class="c"/><path d="M34 62c14-8 34-10 52 0" class="ow" style="stroke-width:3"/><path d="M30 76c18-4 40-2 56 4" class="ow" style="stroke-width:3"/>`,
neu_bolt:()=>`<path d="M30 54c0-24 14-40 32-40s30 16 30 34c0 14-6 22-6 30H40c0-8-10-12-10-24z" class="l"/><path d="M64 26L48 60h14l-8 30 22-38H62z" class="y"/>`,
neu_neuron:()=>`<circle cx="44" cy="44" r="16" class="c"/><path d="M44 28V10M30 36L16 26M58 34l14-12M56 56l40 40" class="ow" style="stroke-width:5"/><path d="M70 70l10 10M82 82l10 10" class="oy" style="stroke-width:9"/><circle cx="44" cy="44" r="6" class="d"/>`,
neu_reflex:()=>`<path d="M54 10v50l-14 46h14l12-44 12 44h14L78 60V10z" class="w"/><path d="M14 30l24 10" class="oy" style="stroke-width:7"/><rect x="4" y="22" width="18" height="12" rx="4" class="d"/><circle cx="66" cy="62" r="6" class="c"/>`
});
const SEC={'Nerwy czaszkowe i mowa':'neu_eye','Badanie ruchowe i odruchy':'neu_reflex','Zespoły neurologiczne i lokalizacja':'brain','Chory nieprzytomny':'monitor','Udar niedokrwienny i TIA':'brain','Krwotoki śródczaszkowe i zakrzepica zatok':'vessels','Choroby demielinizacyjne':'neu_neuron','Bóle i zawroty głowy':'head','Guzy OUN':'brain','Zaburzenia ruchowe i choroba Parkinsona':'neu_neuron','Choroby nerwów obwodowych':'nerve','Kręgosłup i rdzeń kręgowy':'neu_spine','Choroby nerwowo-mięśniowe':'neu_muscle','Otępienia i choroby neurozwyrodnieniowe':'head','Padaczka':'neu_bolt'};
Object.assign(ART.SEC,SEC);
const RULES=[[/napad|padacz|drgawk|EEG|walproin|lamotrygin|lewetyracetam/i,'neu_bolt'],[/udar|tromboli|trombektom|NIHSS|TIA|tętnic\w* środkow/i,'brain'],[/SAH|krwotok|tętniak|zatok\w* żyln/i,'vessels'],[/źrenic|wzrok|oczopląs|nerw\w* (III|IV|VI)|pole widzenia|tarcza nerwu/i,'neu_eye'],[/odruch|Babiński|klonus|siła mięśni|piramidow/i,'neu_reflex'],[/miasteni|Lambert|dystrofi|miotoni|miopat|SMA\b/i,'neu_muscle'],[/rdzeń|rdzeni|korzen|rwa|kręgosłup|ogona końskiego|stożka/i,'neu_spine'],[/Guillain|polineuropat|nerw\w* (łokciow|pośrodkow|promieniow|strzałkow)|CIDP|neuropat/i,'nerve'],[/ból\w* głowy|migren|klaster|zawrot/i,'head'],[/Parkinson|drżeni|dystoni|pląsawic|Huntington|Wilson/i,'neu_neuron']];
const forCard=c=>{for(const [re,id] of RULES)if(re.test(c.q))return ART.svg(id);for(const [re,id] of RULES)if(re.test(c.q+' '+c.a))return ART.svg(id);return ART.svg(SEC[c.s]||'brain')};
const PATH=Object.keys(SEC);
const Z={
 pod:'Kozubski W., Liberski P.P. (red.) Neurologia. Podręcznik dla studentów medycyny, PZWL; Prusiński A. Neurologia praktyczna',
 int:'Interna Szczeklika 2025/2026 – rozdziały neurologiczne',
 eso:'European Stroke Organisation: guidelines on intravenous thrombolysis (2021) i expedited recommendation on tenecteplase (2023), guidelines on mechanical thrombectomy (2019, aktualizacje)',
 aha:'AHA/ASA 2019 Guidelines for the Early Management of Acute Ischemic Stroke; AHA/ASA 2022 Guideline for Spontaneous Intracerebral Hemorrhage; AHA/ASA 2023 aSAH',
 mcd:'Montalban X. i wsp. Diagnosis of multiple sclerosis: 2024 revisions of the McDonald criteria. Lancet Neurol 2025;24:850–865',
 ihs:'International Classification of Headache Disorders, 3rd edition (ICHD-3), IHS 2018',
 ilae:'ILAE: operational classification of seizure types (2017) i updated classification (2025); definicja padaczki (2014)',
 se:'Neurocritical Care Society Guideline on status epilepticus; Glauser T. i wsp. AES guideline 2016',
 who:'WHO Classification of Tumours of the CNS, 5th edition (2021)',
 mg:'International consensus guidance for management of myasthenia gravis (2016, aktualizacja 2020)',
 gbs:'EAN/PNS guideline on diagnosis and treatment of Guillain–Barré syndrome (2023)',
 mds:'MDS Clinical Diagnostic Criteria for Parkinson’s disease (2015)'
};
const src=k=>'**Źródła:** '+k.map(x=>Z[x]).join(' · ');

const LESSONS=[
{s:'Nerwy czaszkowe i mowa',lead:'Każdy nerw czaszkowy ma swój test przy łóżku chorego. Kto zna przebieg nerwów i drogę wzrokową, ten z kilku objawów wskaże miejsce uszkodzenia.',
 key:['niedowidzenie połowicze dwuskroniowe = skrzyżowanie wzrokowe (np. gruczolak przysadki)','porażenie nerwu III z poszerzoną źrenicą = ucisk (tętniak, wgłobienie); ze źrenicą oszczędzoną – zwykle niedokrwienie (cukrzyca)','ośrodkowe porażenie VII oszczędza czoło; obwodowe obejmuje całą połowę twarzy','Broca – mowa niepłynna, rozumienie zachowane; Wernicke – mowa płynna, rozumienie zaburzone','próba Webera i Rinnego odróżniają głuchotę przewodzeniową od odbiorczej'],
 c:[['Nerwy czaszkowe – szybki przegląd',`| Nerw | Czynność | Jak zbadać
| I węchowy | węch | rozpoznawanie zapachów każdym nozdrzem osobno
| II wzrokowy | ostrość, pole widzenia, odruch źreniczny | tablice, pole widzenia metodą konfrontacyjną, dno oka
| III okoruchowy | większość mięśni gałki, dźwigacz powieki, zwężenie źrenicy | ruchy gałek, powieka, źrenice
| IV bloczkowy | mięsień skośny górny (patrzenie w dół przy przywiedzeniu) | dwojenie przy schodzeniu ze schodów
| V trójdzielny | czucie twarzy, mięśnie żucia | czucie V1–V3, odruch rogówkowy, żuchwowy
| VI odwodzący | mięsień prosty boczny | odwodzenie gałki
| VII twarzowy | mięśnie mimiczne, smak 2/3 przednich języka | marszczenie czoła, zamykanie oczu, uśmiech
| VIII przedsionkowo-ślimakowy | słuch, równowaga | szept, Weber, Rinne, oczopląs
| IX i X | podniebienie, gardło, krtań | podnoszenie podniebienia, odruch gardłowy, połykanie, głos
| XI dodatkowy | mostkowo-obojczykowo-sutkowy, czworoboczny | obrót głowy, unoszenie barków
| XII podjęzykowy | mięśnie języka | język zbacza **w stronę** uszkodzenia`],
 ['Droga wzrokowa i pole widzenia',`- **nerw wzrokowy** – ślepota jednego oka,
- **skrzyżowanie** – niedowidzenie połowicze **dwuskroniowe** (gruczolak przysadki, czaszkogardlak),
- **pasmo wzrokowe, ciało kolankowate, promienistość, kora** – niedowidzenie połowicze **jednoimienne** po stronie przeciwnej,
- pętla Meyera w płacie skroniowym – kwadrantowe górne; płat ciemieniowy – kwadrantowe dolne,
- kora potyliczna – jednoimienne z **oszczędzeniem plamki**.

Tarcza nerwu wzrokowego obrzęknięta (tarcza zastoinowa) świadczy o podwyższonym ciśnieniu śródczaszkowym.`],
 ['Ruchy gałek i źrenice',`- **III** – gałka ustawiona „w dół i na zewnątrz”, opadnięta powieka, szeroka źrenica. Źrenica szeroka i sztywna wskazuje na **ucisk** (tętniak tętnicy łączącej tylnej, wgłobienie), bo włókna przywspółczulne biegną na powierzchni nerwu. Porażenie ze źrenicą oszczędzoną to zwykle mikroangiopatia (cukrzyca).
- **IV** – dwojenie przy patrzeniu w dół, chory przechyla głowę w stronę zdrową.
- **VI** – brak odwodzenia, dwojenie w poziomie; nieswoisty objaw wzrostu ciśnienia śródczaszkowego.
- **Porażenie międzyjądrowe (pęczek podłużny przyśrodkowy)** – brak przywodzenia oka po stronie uszkodzenia i oczopląs oka odwodzącego; u młodych typowe dla SM.
- **Zespół Parinauda** – porażenie patrzenia w górę (guz szyszynki, wodogłowie).

Źrenice: **Horner** – zwężona źrenica, opadnięta powieka, zapadnięcie gałki (przerwanie drogi współczulnej). **Argyll Robertson** – brak reakcji na światło przy zachowanej zbieżności (kiła). **Adie** – szeroka źrenica, powolna reakcja. **Marcus Gunn** – względny defekt dośrodkowy: przy przenoszeniu światła na chore oko źrenice się poszerzają.`],
 ['Nerw twarzowy',`| | Porażenie ośrodkowe | Porażenie obwodowe
| uszkodzenie | droga korowo-jądrowa (np. udar) | jądro lub nerw (np. porażenie Bella)
| twarz | dolna połowa po stronie **przeciwnej** | cała połowa po stronie **tej samej**
| czoło | marszczy się (obustronne unerwienie korowe) | nie marszczy się
| zamykanie oka | zachowane | niedomykanie, objaw Bella (gałka ucieka w górę)

Porażenie Bella leczy się prednizonem w ciągu 72 h; trzeba chronić rogówkę. Obustronne porażenie obwodowe nasuwa myśl o Guillainie–Barrém, boreliozie lub sarkoidozie.`],
 ['Słuch i równowaga',`- **Próba Webera** – stroik na środku czoła: przy głuchocie przewodzeniowej dźwięk lateralizuje do ucha **chorego**, przy odbiorczej – do **zdrowego**.
- **Próba Rinnego** – porównanie przewodnictwa powietrznego i kostnego: prawidłowo i w głuchocie odbiorczej powietrzne jest dłuższe (Rinne dodatni), w przewodzeniowej – kostne dłuższe (ujemny).
- **Próba Dixa-Hallpike’a** – oczopląs i zawrót po ułożeniu głowy w zwisie: łagodne położeniowe zawroty głowy.
- **Próba Unterbergera** – marsz w miejscu z zamkniętymi oczami: obrót w stronę uszkodzonego błędnika.`],
 ['Zaburzenia mowy',`- **Afazja Broki** (ruchowa) – tylna część zakrętu czołowego dolnego półkuli dominującej: mowa niepłynna, „telegraficzna”, rozumienie względnie zachowane, chory jest świadomy deficytu.
- **Afazja Wernickego** (czuciowa) – tylna część zakrętu skroniowego górnego: mowa płynna, pełna parafazji i neologizmów, rozumienie zaburzone, brak krytycyzmu.
- **Afazja przewodzenia** (pęczek łukowaty) – zaburzone powtarzanie.
- **Afazja globalna** – rozległe uszkodzenie w zakresie tętnicy środkowej mózgu.
- **Dyzartria** – zaburzenie artykulacji przy zachowanym języku (móżdżek, pień, porażenie opuszkowe, choroba Parkinsona).
- **Apraksja mowy** – zaburzone planowanie ruchów artykulacyjnych mimo zachowanej siły.

`+src(['pod','int'])]],
 w:[]},
{s:'Badanie ruchowe i odruchy',lead:'Siła, napięcie, odruchy i objawy patologiczne – cztery liczby, które mówią, czy uszkodzony jest górny czy dolny neuron ruchowy.',
 key:['górny neuron: spastyczność, wygórowane odruchy, Babiński, klonusy; dolny: wiotkość, zniesione odruchy, zaniki, fascykulacje','dwugłowy C5–C6, ramienno-promieniowy C5–C6, trójgłowy C6–C7 (C7), kolanowy L3–L4, skokowy S1','skala siły MRC 0–5','drżenie spoczynkowe – Parkinson; zamiarowe – móżdżek; posturalne – drżenie samoistne','fascykulacje + zaniki + objawy piramidowe = podejrzenie SLA'],
 c:[['Siła i napięcie',`**Skala MRC:** 0 – brak skurczu, 1 – ślad skurczu, 2 – ruch po wyeliminowaniu grawitacji, 3 – ruch przeciw grawitacji, 4 – ruch przeciw oporowi (osłabiony), 5 – siła prawidłowa. Próby przeciwciężarowe (Mingazziniego, Barrégo) ujawniają subtelny niedowład.

**Napięcie:** spastyczność (opór narasta z szybkością ruchu, „scyzorykowe”) – droga piramidowa; sztywność (stały opór, „rura ołowiana”, z drżeniem – „koło zębate”) – układ pozapiramidowy; obniżone – dolny neuron, móżdżek, wstrząs rdzeniowy.`],
 ['Odruchy i ich poziomy',`| Odruch | Poziom
| z mięśnia dwugłowego | C5–C6
| ramienno-promieniowy | C5–C6
| z mięśnia trójgłowego | C6–C7 (głównie C7)
| brzuszne górne / środkowe / dolne | Th7–8 / Th9–10 / Th11–12
| kolanowy | L3–L4
| skokowy | S1
| podeszwowy | L5–S1

**Objawy patologiczne** świadczą o uszkodzeniu drogi piramidowej: **Babiński** (grzbietowe zgięcie palucha po drażnieniu podeszwy), Rossolimo, Oppenheim, Chaddock, Hoffmann (kończyna górna), klonusy. U niemowląt do ok. 1.–2. roku życia Babiński bywa fizjologiczny. Odruchy z pnia „deliberacyjne” (chwytny, ssania, ryjkowy) wskazują na uszkodzenie płatów czołowych.`],
 ['Górny czy dolny neuron',`| Cecha | Górny neuron (piramidowy) | Dolny neuron (obwodowy)
| napięcie | wzmożone, spastyczne | obniżone, wiotkie
| odruchy głębokie | wygórowane, klonusy | osłabione lub zniesione
| objawy patologiczne | obecne (Babiński) | brak
| zaniki | późne, z nieużywania | wczesne, wyraźne
| fascykulacje | brak | mogą być
| zasięg | grupy mięśni, np. połowa ciała | mięśnie zaopatrywane przez korzeń lub nerw
| przykłady | udar, SM, uraz rdzenia | uszkodzenie nerwu, korzenia, rogu przedniego, GBS, SMA

W ostrym uszkodzeniu (udar, uraz rdzenia) przez pierwsze dni bywa wiotkość i arefleksja („wstrząs”), a dopiero potem spastyczność.`],
 ['Zborność',`Próby **palec–nos** i **pięta–kolano**, szybkie ruchy naprzemienne (dysdiadochokineza), próba Romberga.

- **Romberg dodatni** (chory chwieje się dopiero po zamknięciu oczu) – zaburzenie czucia głębokiego (tabes, niedobór B12, polineuropatia).
- W uszkodzeniu **móżdżku** chory chwieje się także przy otwartych oczach; dyzmetria i drżenie zamiarowe po stronie uszkodzenia półkuli móżdżku.`],
 ['Ruchy mimowolne',`- **Drżenie spoczynkowe** (4–6 Hz, „kręcenie pigułek”) – choroba Parkinsona.
- **Drżenie posturalne i kinetyczne** – drżenie samoistne (rodzinne, łagodzi je alkohol), nadczynność tarczycy, leki, drżenie fizjologiczne wzmożone.
- **Drżenie zamiarowe** – narasta przy zbliżaniu do celu: móżdżek (SM, alkohol, udar).
- **Pląsawica** – szybkie, nieregularne, przypadkowe ruchy (Huntington, pląsawica Sydenhama po zakażeniu paciorkowcem).
- **Atetoza** – powolne, wijące ruchy dystalne (mózgowe porażenie dziecięce).
- **Balizm** – gwałtowne, rzutowe ruchy proksymalne; hemibalizm – uszkodzenie jądra niskowzgórzowego po przeciwnej stronie.
- **Dystonia** – długotrwałe skurcze dające nieprawidłowe ułożenia (kręcz szyi, kurcz powiek, kurcz pisarski).
- **Mioklonie** – nagłe, krótkie szarpnięcia (fizjologiczne przy zasypianiu, padaczka miokloniczna, encefalopatie metaboliczne).
- **Fascykulacje** – drganie pęczków mięśniowych widoczne pod skórą: uszkodzenie dolnego neuronu (SLA), ale bywają łagodne.
- **Akatyzja** – przymus ruchu, niepokój ruchowy (neuroleptyki).

`+src(['pod','int'])]],
 w:[]},
{s:'Zespoły neurologiczne i lokalizacja',lead:'Neurolog najpierw pyta „gdzie?”, a dopiero potem „co?”. Zespoły objawów prowadzą do konkretnego piętra układu nerwowego.',
 key:['naprzemienne objawy (nerw czaszkowy po jednej stronie, niedowład po drugiej) = pień mózgu','Wallenberg: zawroty, chrypka, dysfagia, Horner i czucie twarzy po stronie uszkodzenia, czucie bólu tułowia po przeciwnej','Brown-Séquard: niedowład i czucie głębokie po tej samej stronie, ból i temperatura po przeciwnej','porażenie opuszkowe – dolny neuron (zaniki języka); rzekomoopuszkowe – górny (płacz i śmiech przymusowy)','ogon koński: asymetryczny ból korzeniowy, wiotki niedowład, późne zaburzenia zwieraczy; stożek: wcześnie zwieracze, znieczulenie siodłowe'],
 c:[['Gdzie jest niedowład',`- **kora** – niedowład jednej kończyny lub twarzy i ręki, często z afazją lub napadami,
- **torebka wewnętrzna** – niedowład połowiczy proporcjonalny (twarz, ręka, noga), bez afazji,
- **pień mózgu** – zespoły naprzemienne: nerw czaszkowy po stronie uszkodzenia, niedowład kończyn po przeciwnej,
- **rdzeń szyjny** – czterokończynowy, **piersiowy** – dwukończynowy dolny z poziomem czucia,
- **nerw obwodowy** – w zakresie jednego nerwu; **polineuropatia** – dystalnie, symetrycznie („skarpetki i rękawiczki”).

Spojrzenie: w uszkodzeniu **półkuli** gałki zwracają się **w stronę ogniska** (od porażonych kończyn), w uszkodzeniu **mostu** – w stronę porażonych kończyn. Napad padaczkowy „spycha” gałki w stronę przeciwną do ogniska.`],
 ['Zespoły czuciowe',`- **Nerw obwodowy** – ubytek w zakresie nerwu.
- **Korzeń** – ubytek w dermatomie, ból promieniujący.
- **Polineuropatia** – rękawiczki i skarpetki.
- **Przerwanie poprzeczne rdzenia** – zniesienie wszystkich rodzajów czucia poniżej poziomu uszkodzenia.
- **Zespół jamisty** (istota szara wokół kanału) – rozszczepienie czucia: zniesione czucie bólu i temperatury przy zachowanym dotyku, w układzie „peleryny”.
- **Sznury tylne** – czucie głębokie i wibracji, ataksja z Rombergiem (niedobór B12, kiła).
- **Wzgórze** – połowicze zaburzenia czucia po przeciwnej stronie, ból wzgórzowy.`],
 ['Zespoły pnia mózgu',`**Zespół Wallenberga** (boczna część rdzenia przedłużonego, zwykle tętnica kręgowa lub PICA):
- po stronie uszkodzenia – zawroty i oczopląs, chrypka i zaburzenia połykania (jądro dwuznaczne), zespół Hornera, zaburzenia czucia bólu i temperatury na twarzy, ataksja,
- po stronie przeciwnej – zaburzenia czucia bólu i temperatury na tułowiu i kończynach,
- bez niedowładu.

Inne: **Webera** (śródmózgowie – porażenie III i przeciwstronny niedowład), **Millarda-Gublera** (most – VI i VII oraz przeciwstronny niedowład), **zespół zamknięcia** (brzuszna część mostu – czterokończynowe porażenie, zachowane świadomość i ruchy pionowe gałek).`],
 ['Zespoły rdzeniowe',`- **Brown-Séquarda** (połowicze uszkodzenie): po stronie uszkodzenia niedowład piramidowy i utrata czucia głębokiego, po przeciwnej – utrata czucia bólu i temperatury.
- **Przednie tętnicy rdzeniowej** – niedowład i utrata bólu/temperatury poniżej poziomu, zachowane czucie głębokie.
- **Poprzeczne przerwanie** – porażenie, poziom czucia, zaburzenia zwieraczy.
- **Stożek rdzeniowy** (S3–S5) – wcześnie zaburzenia zwieraczy i potencji, symetryczne znieczulenie siodłowe, mało bólu, bez niedowładu nóg.
- **Ogon koński** (korzenie L2–S5) – silny, asymetryczny ból korzeniowy, wiotki niedowład, zniesione odruchy, zaburzenia zwieraczy później. Ostry zespół ogona końskiego to wskazanie do pilnej operacji.
- **Zespół Froina** – płyn mózgowo-rdzeniowy żółtawy, bardzo bogaty w białko przy prawidłowej liczbie komórek, poniżej bloku przepływu (guz, przepuklina).`],
 ['Opuszkowe, rzekomoopuszkowe, móżdżkowe',`| | Porażenie opuszkowe | Rzekomoopuszkowe
| uszkodzenie | jądra nerwów IX–XII (dolny neuron) | obustronnie drogi korowo-jądrowe (górny neuron)
| język | zanik, fascykulacje | spastyczny, bez zaników
| odruch żuchwowy, gardłowy | osłabione | wygórowane
| emocje | bez zmian | śmiech i płacz przymusowy
| przyczyny | SLA, zespół Guillaina–Barrégo, guzy pnia | wielokrotne udary lakunarne, SM, SLA

**Móżdżek:** robak – ataksja tułowia i chodu (alkohol); półkula – ataksja, dyzmetria i drżenie zamiarowe kończyn po **tej samej** stronie, oczopląs, mowa skandowana.

`+src(['pod','int'])]],
 w:[]},
{s:'Chory nieprzytomny',lead:'Zaburzenia świadomości to stan nagły. Najpierw ABC i glikemia, potem szybka ocena neurologiczna: Glasgow, źrenice, objawy ogniskowe, objawy oponowe.',
 key:['GCS: oczy 1–4, słowna 1–5, ruchowa 1–6; ≤ 8 – zabezpieczenie dróg oddechowych','sprawdź glikemię u każdego nieprzytomnego','szeroka, sztywna źrenica jednostronnie = wgłobienie lub ucisk na nerw III','triada Cushinga: nadciśnienie, bradykardia, zaburzenia oddechu – zagrażające wgłobienie','śmierć mózgu – nieodwracalny brak czynności całego mózgu, rozpoznawana wg ściśle określonej procedury'],
 c:[['Skala Glasgow',`| Oczy | Słowna | Ruchowa
| 4 spontanicznie | 5 zorientowany | 6 spełnia polecenia
| 3 na głos | 4 splątany | 5 lokalizuje ból
| 2 na ból | 3 nieadekwatne słowa | 4 cofa kończynę
| 1 brak | 2 niezrozumiałe dźwięki | 3 zgięcie patologiczne (odkorowanie)
| | 1 brak | 2 wyprost patologiczny (odmóżdżenie)
| | | 1 brak

Suma 3–15. **GCS ≤ 8** – śpiączka, wskazanie do zabezpieczenia dróg oddechowych. Wyprost patologiczny ma gorsze rokowanie niż zgięcie (uszkodzenie niżej, w pniu).`],
 ['Przyczyny śpiączki',`**Pierwotnie mózgowe** – z objawami ogniskowymi: udar, krwotok, guz, uraz, zapalenie mózgu, stan padaczkowy.

**Metaboliczne i toksyczne** – zwykle bez objawów ogniskowych, z zachowanymi reakcjami źrenic: hipo- i hiperglikemia, mocznica, encefalopatia wątrobowa, zaburzenia sodu, hipoksja, hiperkapnia, zatrucia (opioidy – szpilkowate źrenice; alkohol, benzodiazepiny), sepsa, niedoczynność tarczycy, encefalopatia Wernickego (tiamina przed glukozą u alkoholika).

Stany, które łatwo pomylić ze śpiączką: zespół zamknięcia (świadomość zachowana!), katatonia, stan psychogenny.`],
 ['Badanie nieprzytomnego',`- **Źrenice:** szerokie i sztywne obustronnie – ciężkie uszkodzenie pnia, atropina, hipoksja; jednostronnie szeroka – wgłobienie lub ucisk nerwu III; szpilkowate – most lub opioidy; Horner – pień lub tętnica szyjna.
- **Odruchy pniowe:** rogówkowy, oczno-mózgowy („oczy lalki”), oczno-przedsionkowy (woda do ucha), kaszlowy.
- **Oddech:** Cheyne’a-Stokesa (obustronne półkule, międzymózgowie), hiperwentylacja ośrodkowa (śródmózgowie), oddech apneustyczny i ataktyczny (most, rdzeń przedłużony).
- **Objawy oponowe:** sztywność karku, Kerniga, Brudzińskiego – zapalenie opon, krwotok podpajęczynówkowy.
- **Objawy ogniskowe:** asymetria napięcia, odruchów, Babiński, zwrot gałek.`],
 ['Ciśnienie śródczaszkowe i wgłobienie',`Objawy wzrostu ciśnienia: ból głowy nasilający się rano i przy kaszlu, wymioty, tarcza zastoinowa, porażenie VI, zaburzenia świadomości.

**Wgłobienie podnamiotowe (hakowe)** – szeroka źrenica po stronie ogniska, potem niedowład, zaburzenia świadomości. **Wgłobienie migdałków** do otworu wielkiego – zaburzenia oddechu i krążenia, nagły zgon. **Triada Cushinga:** nadciśnienie, bradykardia, nieregularny oddech.

Postępowanie: uniesienie głowy o 30°, normowentylacja (krótkotrwale hiperwentylacja jako pomost), osmoterapia (mannitol, hipertoniczny NaCl), leczenie przyczyny (np. odbarczenie). Przy guzie – deksametazon; w udarze glikokortykosteroidy nie pomagają.

**Nakłucie lędźwiowe** jest przeciwwskazane przy objawach wgłobienia i masie w mózgu – najpierw TK.`],
 ['Śmierć mózgu',`Śmierć mózgu to nieodwracalne ustanie czynności całego mózgu, w tym pnia. W Polsce stwierdza się ją według obwieszczenia ministra zdrowia: znana przyczyna, wykluczenie przyczyn odwracalnych (leki, hipotermia, zaburzenia metaboliczne), dwukrotne badanie braku odruchów pniowych i **próba bezdechu**, a w określonych sytuacjach badanie instrumentalne przepływu mózgowego. Decyzję podejmuje komisja lekarzy.

Stan wegetatywny (zespół czuwania bez odpowiedzi) to coś innego: pień działa, chory otwiera oczy i oddycha sam, ale nie ma świadomości.

`+src(['pod','int'])]],
 w:[]},
{s:'Udar niedokrwienny i TIA',lead:'Czas to mózg: w udarze z zamknięciem dużej tętnicy w każdej minucie ginie ok. 2 mln neuronów. Leczenie przyczynowe ma okno czasowe – liczy się każda minuta.',
 key:['tromboliza dożylna do 4,5 h od zachorowania (alteplaza 0,9 mg/kg lub tenekteplaza 0,25 mg/kg)','trombektomia przy zamknięciu dużej tętnicy – do 6 h, a po kwalifikacji w badaniach obrazowych do 24 h','przed trombolizą: TK (wykluczenie krwotoku), glikemia; RR < 185/110 mmHg','TIA – ryzyko udaru w ciągu 90 dni ocenia skala ABCD²','prewencja wtórna: przeciwpłytkowo (w AF – antykoagulant), statyna, kontrola ciśnienia, ocena tętnic szyjnych'],
 c:[['Definicja i przyczyny',`**Udar** – nagłe ogniskowe (rzadziej uogólnione) zaburzenie czynności mózgu trwające ponad 24 h lub prowadzące do śmierci, o przyczynie naczyniowej. **TIA** – przemijający deficyt bez zawału w badaniach obrazowych.

Ok. 80–85% udarów to niedokrwienne. Klasyfikacja **TOAST**:
- miażdżyca dużych tętnic (np. zwężenie tętnicy szyjnej wewnętrznej),
- zatorowość sercowopochodna (głównie migotanie przedsionków),
- choroba małych naczyń (udary lakunarne – nadciśnienie, cukrzyca),
- inna ustalona przyczyna (rozwarstwienie tętnicy, trombofilie, zapalenie naczyń),
- przyczyna nieustalona.

Czynniki ryzyka: nadciśnienie (najważniejszy), migotanie przedsionków, cukrzyca, palenie, dyslipidemia, otyłość, mała aktywność, alkohol, wiek.`],
 ['Objawy według tętnic',`| Tętnica | Objawy
| środkowa mózgu | niedowład i zaburzenia czucia po przeciwnej stronie (twarz i ręka > noga), afazja (półkula dominująca) lub zaniedbywanie połowicze (niedominująca), niedowidzenie, zwrot gałek w stronę ogniska
| przednia mózgu | niedowład nogi po przeciwnej stronie, zaburzenia zachowania, nietrzymanie moczu
| tylna mózgu | niedowidzenie połowicze jednoimienne, zaburzenia czucia (wzgórze), zaburzenia pamięci
| szyjna wewnętrzna | objawy jak w środkowej + przemijająca ślepota jednooczna (amaurosis fugax)
| kręgowo-podstawna | zawroty, dwojenie, dyzartria, ataksja, zespoły naprzemienne, czterokończynowy niedowład, zaburzenia świadomości

Udary lakunarne dają zespoły „czyste”: czysto ruchowy, czysto czuciowy, niedowład ataktyczny, dyzartria z niezgrabną ręką – bez afazji i zaburzeń pola widzenia. Do oceny ciężkości służy **skala NIHSS** (0–42 pkt).`],
 ['Postępowanie w ostrej fazie',`1. Ustalić **dokładny czas zachorowania** (ostatni moment, gdy chory był zdrowy).
2. Glikemia, ciśnienie, saturacja; w szpitalu morfologia z płytkami, INR, aPTT – ale tromboliza nie czeka na wyniki, jeśli nic nie wskazuje na zaburzenia krzepnięcia.
3. **TK głowy** (wyklucza krwotok) i **angio-TK** (zamknięcie dużej tętnicy). W przypadkach o nieznanym czasie – TK perfuzyjna lub MR (niedopasowanie DWI/FLAIR).
4. Leczenie reperfuzyjne – patrz niżej.
5. Oddział udarowy: kontrola ciśnienia (bez trombolizy obniża się je dopiero powyżej 220/120 mmHg), glikemii (unikać hipo- i hiperglikemii), temperatury, saturacji, ocena połykania przed karmieniem, profilaktyka zakrzepicy, wczesna rehabilitacja.`],
 ['Tromboliza i trombektomia',`**Tromboliza dożylna** do **4,5 h** od początku objawów: alteplaza 0,9 mg/kg (maks. 90 mg; 10% w bolusie, reszta we wlewie przez 60 min) albo **tenekteplaza 0,25 mg/kg** w jednym bolusie (ESO 2023). Ciśnienie przed leczeniem < 185/110 mmHg, a w ciągu 24 h po nim < 180/105. Przez 24 h bez leków przeciwkrzepliwych.

Najważniejsze przeciwwskazania: krwotok w TK, aktywne krwawienie, niedawny poważny uraz głowy lub operacja, skaza krwotoczna, leczenie przeciwkrzepliwe z czynnym działaniem, glikemia < 50 mg/dl (objawy mogą wynikać z hipoglikemii), rozległy zawał w TK.

**Trombektomia mechaniczna** przy zamknięciu dużej tętnicy krążenia przedniego (szyjna wewnętrzna, środkowa mózgu M1) – do **6 h**, a u chorych wybranych w TK perfuzyjnej lub MR – do **24 h** (badania DAWN i DEFUSE 3). U kwalifikujących się chorych trombolizę daje się przed trombektomią, nie opóźniając jej.`],
 ['TIA i prewencja wtórna',`**TIA** to stan nagły – największe ryzyko udaru jest w pierwszych dniach. Skala **ABCD²**: wiek ≥ 60 lat (1), ciśnienie ≥ 140/90 (1), objawy kliniczne – niedowład (2) lub zaburzenia mowy bez niedowładu (1), czas trwania ≥ 60 min (2) lub 10–59 min (1), cukrzyca (1).

Prewencja wtórna:
- **przeciwpłytkowo** – kwas acetylosalicylowy lub klopidogrel; po lekkim udarze lub TIA wysokiego ryzyka przez 21 dni podwójne leczenie (ASA + klopidogrel),
- **migotanie przedsionków** – doustny antykoagulant (preferowane leki bezpośrednie),
- **statyna**, kontrola ciśnienia i cukrzycy, rzucenie palenia,
- **zwężenie tętnicy szyjnej wewnętrznej 70–99%** objawowe – endarterektomia (lub stent), najlepiej w ciągu 2 tygodni.

Skala Rankina (0–6) ocenia niesprawność po udarze: 0 – brak objawów, 6 – zgon.

`+src(['eso','aha','int'])]],
 w:[]},
{s:'Krwotoki śródczaszkowe i zakrzepica zatok',lead:'Najgorszy ból głowy w życiu, który zaczął się jak uderzenie pioruna – to podejrzenie krwotoku podpajęczynówkowego, dopóki nie wykluczysz go TK i ewentualnie nakłuciem.',
 key:['SAH: nagły „piorunujący” ból głowy, objawy oponowe; najczęściej pęknięty tętniak','TK w pierwszych godzinach wykrywa prawie każdy SAH; gdy prawidłowa – nakłucie lędźwiowe (ksantochromia)','po SAH nimodypina doustnie; zabezpieczenie tętniaka (embolizacja lub klips) jak najszybciej','krwotok śródmózgowy nadciśnieniowy: jądra podstawy, wzgórze, most, móżdżek; amyloidowy – płatowy u starszych','zakrzepica zatok żylnych: ból głowy, napady, objawy ogniskowe, często u młodych kobiet; leczenie heparyną nawet przy krwotoku'],
 c:[['Krwotok śródmózgowy',`Ok. 10–15% udarów. Przyczyny:
- **nadciśnienie** – krwotoki w głębokich strukturach: skorupa i jądra podstawy, wzgórze, most, móżdżek,
- **angiopatia amyloidowa** – krwotoki płatowe u osób starszych, nawracające,
- leki przeciwkrzepliwe, malformacje naczyniowe, guzy, narkotyki (kokaina).

Objawy narastają w minutach do godzin, często z bólem głowy, wymiotami i zaburzeniami świadomości. Rozpoznanie – TK.

Leczenie: szybkie obniżenie ciśnienia skurczowego (zwykle do ok. 140 mmHg), **odwrócenie działania leków przeciwkrzepliwych** (koncentrat czynników zespołu protrombiny i witamina K przy antagonistach witaminy K, idarucyzumab przy dabigatranie, andeksanet lub koncentrat przy inhibitorach Xa), leczenie operacyjne przy krwiaku móżdżku z uciskiem lub wodogłowiem.`],
 ['Krwotok podpajęczynówkowy',`W ok. 85% przyczyną jest **pęknięty tętniak** (koło Willisa: tętnica łącząca przednia, łącząca tylna, środkowa mózgu). Objawy: nagły, **piorunujący** ból głowy („najgorszy w życiu”), wymioty, sztywność karku, utrata przytomności, napady, porażenie nerwu III (tętniak tętnicy łączącej tylnej).

Rozpoznanie: **TK bez kontrastu** – w pierwszych 6 h wykrywa prawie wszystkie krwotoki. Prawidłowa TK przy silnym podejrzeniu – **nakłucie lędźwiowe** (krew, ksantochromia po kilku godzinach). Źródło – angio-TK lub angiografia.

Skala **Hunta-Hessa** (I–V): od bólu głowy bez deficytów do głębokiej śpiączki.`],
 ['Powikłania i leczenie SAH',`- **ponowne krwawienie** – największe ryzyko w pierwszej dobie; dlatego tętniak zabezpiecza się jak najszybciej (embolizacja wewnątrznaczyniowa lub klipsowanie),
- **skurcz naczyń** i opóźnione niedokrwienie – szczyt w 4.–14. dniu; profilaktyka: **nimodypina** doustnie przez 21 dni, utrzymanie normowolemii,
- **wodogłowie** – drenaż komorowy,
- **hiponatremia** (zespół utraty soli lub SIADH), napady padaczkowe.`],
 ['Zakrzepica zatok żylnych mózgu',`Częściej u młodych kobiet: ciąża i połóg, antykoncepcja estrogenowa, trombofilie, zakażenia ucha i zatok, nowotwory, odwodnienie.

Objawy: **ból głowy** (często narastający przez dni), objawy wzrostu ciśnienia (tarcza zastoinowa), **napady padaczkowe**, objawy ogniskowe, zaburzenia świadomości; zawały żylne bywają krwotoczne.

Rozpoznanie: **angio-MR żylne lub angio-TK żylne**; D-dimery mogą być prawidłowe.

Leczenie: **heparyna** (drobnocząsteczkowa) – także przy zawale krwotocznym, potem doustny antykoagulant przez 3–12 miesięcy.

`+src(['aha','int','pod'])]],
 w:[]},
{s:'Choroby demielinizacyjne',lead:'Stwardnienie rozsiane to choroba młodych dorosłych, która rozsiewa ogniska w czasie i przestrzeni. Rozpoznanie opiera się na kryteriach McDonalda, a leczenie zmienia jej przebieg.',
 key:['SM: rozsianie w przestrzeni i w czasie; kryteria McDonalda 2024 dodają nerw wzrokowy jako piątą lokalizację','prążki oligoklonalne (lub wskaźnik wolnych łańcuchów kappa) w płynie mogą zastąpić rozsianie w czasie','rzut SM: metyloprednizolon 500–1000 mg i.v. przez 3–5 dni; przy braku poprawy plazmafereza','NMOSD: przeciwciała anty-AQP4, ciężkie zapalenie nerwów wzrokowych i długie zapalenie rdzenia (≥ 3 segmenty)','mielinoliza osmotyczna – zbyt szybka korekta hiponatremii'],
 c:[['Stwardnienie rozsiane – obraz',`Najczęściej zaczyna się między 20. a 40. rokiem życia, dwa–trzy razy częściej u kobiet. Czynniki ryzyka: niedobór witaminy D, zakażenie wirusem Epsteina–Barr, palenie, otyłość w młodości, predyspozycja genetyczna (HLA-DRB1*15:01).

Typowe objawy:
- **pozagałkowe zapalenie nerwu wzrokowego** – ból przy ruchach gałki, pogorszenie ostrości, zaburzone widzenie barw,
- zaburzenia czucia, niedowład piramidowy, ataksja,
- **porażenie międzyjądrowe**, dwojenie,
- objaw **Lhermitte’a** (prąd wzdłuż kręgosłupa przy zgięciu szyi), objaw **Uhthoffa** (nasilenie objawów w cieple),
- zaburzenia zwieraczy, zmęczenie, zaburzenia poznawcze.

Pierwszy epizod to **zespół klinicznie izolowany (CIS)**.`],
 ['Rozpoznanie – kryteria McDonalda',`Rozpoznanie wymaga **rozsiania w przestrzeni i w czasie** oraz wykluczenia innych przyczyn.

**Rozsianie w przestrzeni** – ogniska w typowych miejscach: okołokomorowo, korowo lub przykorowo, podnamiotowo, w rdzeniu, a według kryteriów **2024** także w **nerwie wzrokowym** (piąta lokalizacja).

**Rozsianie w czasie** – nowe ognisko w kolejnym MR albo jednoczesna obecność ognisk wzmacniających się i niewzmacniających się po kontraście. Może je zastąpić obecność **prążków oligoklonalnych** w płynie mózgowo-rdzeniowym (w 2024 r. równoważny jest wskaźnik wolnych łańcuchów lekkich kappa).

Kryteria 2024 obejmują też objaw żyły centralnej i ogniska z obwódką paramagnetyczną jako znaczniki zwiększające pewność rozpoznania. Postacie choroby: rzutowo-remisyjna (najczęstsza na początku), wtórnie postępująca, pierwotnie postępująca. Niesprawność ocenia skala **EDSS** (0–10).`],
 ['Leczenie SM',`**Rzut:** metyloprednizolon 500–1000 mg dożylnie przez 3–5 dni (lub doustnie w podobnej dawce). Przy braku poprawy – plazmafereza.

**Leczenie modyfikujące przebieg** (im wcześniej, tym lepiej):
- umiarkowana skuteczność: interferony beta, octan glatirameru, teriflunomid, fumaran dimetylu,
- wysoka skuteczność: natalizumab (ryzyko PML przy przeciwciałach anty-JCV), okrelizumab i ofatumumab (anty-CD20), modulatory receptora S1P (fingolimod, ozanimod), kladrybina, alemtuzumab.
- w postaci pierwotnie postępującej – okrelizumab.

**Objawowo:** spastyczność (baklofen, tyzanidyna), pęcherz (antycholinergiki, cewnikowanie), zmęczenie, ból neuropatyczny, rehabilitacja.`],
 ['NMOSD i MOGAD',`**Choroba z kręgu zapalenia nerwów wzrokowych i rdzenia (NMOSD, dawniej choroba Devica)** – przeciwciała przeciwko **akwaporynie-4**. Ciężkie, często obustronne zapalenie nerwów wzrokowych, **długie poprzeczne zapalenie rdzenia (≥ 3 segmenty)**, zespół pola najdalszego (uporczywa czkawka, wymioty). Rzuty leczy się sterydami i plazmaferezą; przewlekle – rytuksymab, ekulizumab, inebilizumab, satralizumab. Leki stosowane w SM (np. interferon, natalizumab) mogą pogorszyć przebieg.

**MOGAD** – przeciwciała anty-MOG; zapalenie nerwów wzrokowych, ADEM u dzieci, zapalenie rdzenia; częściej jednofazowa.`],
 ['Inne choroby istoty białej',`- **ADEM** (ostre rozsiane zapalenie mózgu i rdzenia) – zwykle u dzieci po zakażeniu lub szczepieniu, jednofazowe, z encefalopatią.
- **Osmotyczna demielinizacja (mielinoliza środkowa mostu)** – po zbyt szybkiej korekcie przewlekłej hiponatremii (zalecane maks. ok. 8–10 mmol/l na dobę): niedowład czterokończynowy, porażenie rzekomoopuszkowe, zespół zamknięcia. Ryzyko: alkoholizm, niedożywienie.
- **Zwyrodnienie sznurów tylnych i bocznych (niedobór B12)** – zaburzenia czucia głębokiego, ataksja, objawy piramidowe przy zniesionych odruchach skokowych, niedokrwistość megaloblastyczna.
- **Zapalenie mózgu z przeciwciałami anty-NMDAR** – młode kobiety, często potworniak jajnika: objawy psychotyczne, napady, dyskinezy ust, zaburzenia autonomiczne. Leczenie: immunoterapia i usunięcie guza.

`+src(['mcd','pod','int'])]],
 w:[]},
{s:'Bóle i zawroty głowy',lead:'Większość bólów głowy to migrena lub ból napięciowy. Sztuka polega na tym, by nie przeoczyć tych kilku procent, które oznaczają krwotok, zapalenie opon albo guz.',
 key:['migrena: jednostronny, pulsujący, 4–72 h, nudności, światłowstręt; tryptany w napadzie','ból klasterowy: oczodół, 15–180 min, łzawienie, wyciek z nosa, mężczyźni; w napadzie tlen 100% i sumatryptan s.c.','objawy alarmowe: piorunujący początek, gorączka i objawy oponowe, objawy ogniskowe, nowy ból po 50. roku życia, nasilanie przy kaszlu','neuralgia trójdzielna: sekundowe, rażące bóle w zakresie V; karbamazepina','łagodne położeniowe zawroty głowy: krótkie, przy zmianie pozycji; Dix-Hallpike i manewr Epleya'],
 c:[['Migrena',`Ból zwykle **jednostronny, pulsujący**, umiarkowany lub silny, nasilany wysiłkiem, trwający **4–72 h**, z **nudnościami** lub wymiotami albo z **nadwrażliwością na światło i dźwięk** (ICHD-3). Częściej u kobiet. U ok. 1/3 chorych **aura** – zwykle wzrokowa (mroczki migocące, zygzaki), narastająca przez kilka minut i trwająca do godziny.

Czynniki wyzwalające: stres i jego ustąpienie, niewyspanie, głód, alkohol, miesiączka, zapachy.

**Napad:** paracetamol lub NLPZ, przy silnych bólach **tryptany** (sumatryptan, ryzatryptan) – przeciwwskazane w chorobie wieńcowej i niekontrolowanym nadciśnieniu. Nowsze: gepanty (antagoniści receptora CGRP), lasmiditan. Leki przeciwwymiotne (metoklopramid). Ograniczać leki przeciwbólowe do < 10–15 dni w miesiącu (ryzyko bólu z nadużywania leków).

**Profilaktyka** (≥ 4 dni z bólem w miesiącu lub ciężkie napady): β-blokery (propranolol, metoprolol), topiramat, amitryptylina, flunaryzyna, kandesartan, przeciwciała anty-CGRP, w migrenie przewlekłej – toksyna botulinowa.`],
 ['Ból napięciowy i klasterowy',`**Napięciowy** – obustronny, uciskający („obręcz”), łagodny lub umiarkowany, bez nudności, nie nasila się przy wysiłku. Napad – NLPZ; profilaktyka – amitryptylina.

**Klasterowy** – częściej u mężczyzn, bardzo silny, **jednostronny, oczodołowy lub skroniowy**, 15–180 min, do kilku razy na dobę, często w nocy o stałej porze, w seriach trwających tygodnie. Po stronie bólu **łzawienie, przekrwienie spojówki, wyciek z nosa, opadnięcie powieki**, niepokój ruchowy (chory chodzi). Wyzwala alkohol.
- napad: **tlen 100% przez maskę** (12–15 l/min), **sumatryptan podskórnie** lub donosowo,
- profilaktyka: **werapamil**, krótko glikokortykosteroidy, lit.`],
 ['Bóle wtórne i objawy alarmowe',`Objawy, które nakazują szukać przyczyny wtórnej (pilne badania obrazowe):
- nagły, piorunujący początek – krwotok podpajęczynówkowy,
- gorączka, sztywność karku, wysypka – zapalenie opon,
- objawy ogniskowe, napady, zaburzenia świadomości, tarcza zastoinowa,
- nowy ból po 50. roku życia – także **olbrzymiokomórkowe zapalenie tętnic** (ból skroni, chromanie żuchwy, OB, ryzyko ślepoty – pilnie glikokortykosteroidy),
- ból nasilający się przy kaszlu, wysiłku, w pozycji leżącej, rano – wzrost ciśnienia śródczaszkowego,
- zmiana charakteru dotychczasowych bólów, nowotwór lub immunosupresja w wywiadzie, ciąża i połóg.

Inne wtórne: samoistne nadciśnienie śródczaszkowe (otyłe młode kobiety, tarcza zastoinowa), ból po nakłuciu lędźwiowym (nasila się w pozycji stojącej), jaskra z zamkniętym kątem, zapalenie zatok.`],
 ['Neuralgia trójdzielna',`Bardzo krótkie (sekundy), **rażące jak prąd** napady bólu w zakresie gałęzi nerwu V (najczęściej V2–V3), wyzwalane dotykiem, jedzeniem, myciem zębów (strefy spustowe). Najczęściej ucisk korzenia przez pętlę naczyniową; u młodych trzeba wykluczyć SM.

Leczenie: **karbamazepina** (lub okskarbazepina); przy oporności – odbarczenie mikronaczyniowe (operacja Jannetty), zabiegi na zwoju Gassera.`],
 ['Zawroty głowy',`**Układowe** (wirowanie otoczenia) – uszkodzenie układu przedsionkowego. **Nieukładowe** (niepewność, zamroczenie) – np. hipotonia ortostatyczna, zaburzenia rytmu, leki, lęk.

| Choroba | Cechy | Leczenie
| łagodne położeniowe zawroty | sekundy, przy zmianie pozycji głowy; Dix-Hallpike dodatni | manewr repozycyjny (Epleya)
| zapalenie nerwu przedsionkowego | ostre, ciągłe przez dni, oczopląs, wymioty, słuch zachowany | objawowo, krótko steroidy, rehabilitacja
| choroba Ménière’a | napady minut–godzin, szum, uczucie pełności ucha, niedosłuch | dieta ubogosodowa, betahistyna, diuretyki
| udar móżdżku lub pnia | nagłe, z objawami neurologicznymi, ataksja tułowia | pilna diagnostyka udarowa

Obwodowe uszkodzenie daje oczopląs jednokierunkowy, poziomo-skrętny, hamowany fiksacją wzroku. Oczopląs zmieniający kierunek, pionowy, ciężka ataksja, dwojenie lub prawidłowy test impulsu głowy przy ostrym zawrocie nasuwają podejrzenie **przyczyny ośrodkowej**.

`+src(['ihs','pod','int'])]],
 w:[]},
{s:'Guzy OUN',lead:'U dorosłych najczęściej spotkasz przerzuty, oponiaki i glejaki. U dzieci guzy leżą zwykle w tylnym dole czaszki.',
 key:['najczęstsze guzy mózgu u dorosłych to przerzuty (płuco, pierś, czerniak, nerka, jelito)','najczęstszy złośliwy pierwotny – glejak wielopostaciowy (WHO 4, IDH dziki typ)','u dzieci: gwiaździak włosowatokomórkowy i rdzeniak zarodkowy (tylna jama czaszki)','oponiak – łagodny, kobiety, przyczep do opony, często zwapniały','osłoniak nerwu VIII: jednostronny niedosłuch odbiorczy i szum; obustronne – NF2'],
 c:[['Epidemiologia i podział',`U dorosłych najczęstsze są **przerzuty** (rak płuca, piersi, czerniak, nerka, jelito grube) – często mnogie, na granicy istoty szarej i białej. Wśród pierwotnych dominują **oponiaki** i **glejaki**.

U dzieci guzy OUN to najczęstsze guzy lite; przeważa lokalizacja **podnamiotowa** (gwiaździak włosowatokomórkowy móżdżku, rdzeniak zarodkowy, wyściółczak IV komory, glejak pnia).

Klasyfikacja WHO (2021, wyd. 5) łączy histologię z cechami molekularnymi (IDH, kodelecja 1p/19q, metylacja MGMT, H3 K27M).`],
 ['Objawy',`- **wzrost ciśnienia śródczaszkowego** – ból głowy (rano, przy kaszlu), wymioty, tarcza zastoinowa, zaburzenia świadomości,
- **napady padaczkowe** – często pierwszy objaw guzów wolno rosnących (glejaki niższego stopnia, oponiaki),
- **objawy ogniskowe** zależne od lokalizacji – niedowład, afazja, zaburzenia widzenia,
- zmiany osobowości i zachowania (płaty czołowe),
- zaburzenia hormonalne (przysadka).

Rozpoznanie: **MR z kontrastem** (TK, gdy MR niedostępny), ostatecznie badanie histopatologiczne i molekularne.`],
 ['Najważniejsze guzy',`| Guz | Cechy
| glejak wielopostaciowy (WHO 4) | najczęstszy złośliwy pierwotny guz u dorosłych; w MR obrączkowate wzmocnienie, martwica, obrzęk; przeżycie ok. 15 miesięcy
| gwiaździaki i skąpodrzewiaki (IDH-mutant) | młodsi dorośli, napady; skąpodrzewiaki – kodelecja 1p/19q, zwapnienia, lepsze rokowanie
| oponiak | zwykle łagodny, kobiety, szeroka podstawa na oponie, objaw „ogona oponowego”, zwapnienia
| osłoniak przedsionkowy (nerwiak VIII) | kąt mostowo-móżdżkowy: jednostronny niedosłuch odbiorczy, szum, zawroty; obustronne – nerwiakowłókniakowatość typu 2
| rdzeniak zarodkowy | dzieci, robak móżdżku, rozsiew drogą płynu
| gruczolak przysadki | zaburzenia hormonalne (prolaktyna, GH, ACTH), niedowidzenie dwuskroniowe
| pierwotny chłoniak OUN | immunosupresja (HIV), okołokomorowo; nie podawać sterydów przed biopsją, jeśli to możliwe
| czaszkogardlak | dzieci, okolica siodła, zwapnienia, niedowidzenie, moczówka`],
 ['Leczenie',`- **glejak wielopostaciowy**: maksymalna bezpieczna resekcja, potem radioterapia z temozolomidem (schemat Stuppa); metylacja promotora MGMT przewiduje lepszą odpowiedź,
- glejaki niższego stopnia z mutacją IDH: operacja, obserwacja lub radio-chemioterapia; nowość – inhibitor IDH (worasydenib),
- oponiaki: obserwacja małych bezobjawowych, operacja, radiochirurgia,
- przerzuty: operacja pojedynczych, radiochirurgia, radioterapia całego mózgu, leczenie systemowe,
- obrzęk naczyniopochodny: **deksametazon**; napady – leki przeciwpadaczkowe (nie profilaktycznie u chorych bez napadów).

`+src(['who','pod','int'])]],
 w:[]},
{s:'Zaburzenia ruchowe i choroba Parkinsona',lead:'Choroba Parkinsona to spowolnienie ruchowe z drżeniem spoczynkowym lub sztywnością, dobrze reagujące na lewodopę. Gdy reakcji brak albo objawy są nietypowe – myśl o parkinsonizmie atypowym lub polekowym.',
 key:['parkinsonizm = spowolnienie ruchowe + drżenie spoczynkowe lub sztywność','choroba Parkinsona: asymetryczny początek, dobra odpowiedź na lewodopę, objawy pozaruchowe (węch, zaburzenia snu REM, zaparcia)','powikłania lewodopy: fluktuacje („on–off”) i dyskinezy','drżenie samoistne: posturalne i kinetyczne, rodzinne, łagodzi je alkohol; propranolol, prymidon','choroba Wilsona: młody wiek, objawy wątrobowe i neuropsychiatryczne, pierścień Kaysera–Fleischera, niska ceruloplazmina'],
 c:[['Choroba Parkinsona – obraz',`Zwyrodnienie neuronów dopaminergicznych istoty czarnej z ciałami Lewy’ego (α-synukleina). Kryteria MDS: **spowolnienie ruchowe** (bradykinezja) plus **drżenie spoczynkowe** lub **sztywność**.

- drżenie spoczynkowe 4–6 Hz, „kręcenie pigułek”, asymetryczne,
- sztywność typu „koła zębatego”,
- hipomimia, ściszona mowa, mikrografia,
- chód drobnymi krokami, zgięta sylwetka, zamrożenia, później zaburzenia odruchów postawnych i upadki.

**Objawy pozaruchowe**, często na lata przed ruchowymi: osłabienie węchu, zaburzenia zachowania w fazie snu REM, zaparcia, depresja, później hipotonia ortostatyczna, otępienie, omamy.

Rozpoznanie jest kliniczne; w wątpliwych przypadkach DaTscan (odróżnia od drżenia samoistnego).`],
 ['Leczenie',`- **lewodopa z inhibitorem dekarboksylazy** (karbidopa, benserazyd) – najskuteczniejsza,
- **agoniści dopaminy** (pramipeksol, ropinirol, rotygotyna) – u młodszych na początek; działania niepożądane: senność, obrzęki, **zaburzenia kontroli impulsów** (hazard, kompulsje),
- **inhibitory MAO-B** (rasagilina, selegilina, safinamid), **inhibitory COMT** (entakapon, opikapon) – wydłużają działanie lewodopy,
- **amantadyna** – na dyskinezy,
- zaawansowane: głęboka stymulacja mózgu (jądro niskowzgórzowe), pompy z lewodopą dojelitowo lub podskórnie, apomorfina.

Po latach leczenia pojawiają się **fluktuacje** (wyczerpywanie się dawki, „on–off”) i **dyskinezy**. Nie należy nagle odstawiać lewodopy – ryzyko zespołu przypominającego złośliwy zespół neuroleptyczny.`],
 ['Parkinsonizm atypowy i wtórny',`Cechy alarmowe: symetryczny początek, wczesne upadki, szybki postęp, słaba odpowiedź na lewodopę.
- **zanik wieloukładowy (MSA)** – ciężkie zaburzenia autonomiczne (hipotonia ortostatyczna, nietrzymanie moczu), objawy móżdżkowe,
- **postępujące porażenie nadjądrowe (PSP)** – porażenie pionowego spojrzenia (szczególnie w dół), wczesne upadki do tyłu, sztywność osiowa,
- **zwyrodnienie korowo-podstawne** – asymetria, apraksja, zjawisko obcej kończyny,
- **otępienie z ciałami Lewy’ego** – otępienie przed lub w ciągu roku od parkinsonizmu, omamy wzrokowe, fluktuacje.

**Wtórny:** polekowy (neuroleptyki, metoklopramid – objawy symetryczne), naczyniopochodny (głównie nogi), wodogłowie normotensyjne, toksyczny (mangan, CO).`],
 ['Drżenie, dystonia, pląsawica',`- **Drżenie samoistne** – najczęstsze zaburzenie ruchowe; posturalne i kinetyczne, rąk, głowy, głosu, często rodzinne, łagodzi je alkohol. Leczenie: **propranolol**, **prymidon**; w ciężkich – stymulacja wzgórza, ultradźwięki skupione.
- **Dystonie** – ogniskowe (kręcz szyi, kurcz powiek, kurcz pisarski) leczy się **toksyną botulinową**. U dziecka z dystonią spróbuj lewodopy (dystonia reagująca na lewodopę).
- **Choroba Huntingtona** – dziedziczenie autosomalne dominujące, powtórzenia CAG w genie huntingtyny (antycypacja), pląsawica, zaburzenia psychiczne i otępienie, zanik jądra ogoniastego. Pląsawicę łagodzi tetrabenazyna.
- **Pląsawica Sydenhama** – dzieci po zakażeniu paciorkowcem, kryterium gorączki reumatycznej.`],
 ['Choroba Wilsona',`Dziedziczenie autosomalne recesywne (gen ATP7B) – miedź gromadzi się w wątrobie, mózgu i rogówce. Objawy zwykle przed 40. rokiem życia: choroba wątroby, drżenie (tzw. trzepoczące, „skrzydła ptaka”), dystonia, dyzartria, parkinsonizm, zaburzenia psychiczne. **Pierścień Kaysera–Fleischera** w rogówce.

Badania: **niska ceruloplazmina**, zwiększone wydalanie miedzi z moczem. Leczenie: chelatory (penicylamina, trientyna), sole cynku, dieta uboga w miedź; w ciężkiej niewydolności wątroby – przeszczep.

`+src(['mds','pod','int'])]],
 w:[]},
{s:'Choroby nerwów obwodowych',lead:'Uszkodzenie nerwu obwodowego daje objawy w jego zakresie. Gdy niedowład wstępuje od stóp w ciągu dni i znikają odruchy – myśl o zespole Guillaina–Barrégo.',
 key:['nerw promieniowy – opadanie ręki (np. „porażenie sobotniej nocy”)','nerw łokciowy – ręka szponiasta, ubytek czucia palca V i połowy IV','nerw pośrodkowy – zespół cieśni nadgarstka, ręka małpia lub błogosławiąca','nerw strzałkowy wspólny – opadanie stopy, chód koguci; ucisk przy główce kości strzałkowej','GBS: wstępujący wiotki niedowład, arefleksja, rozszczepienie białkowo-komórkowe; IVIG lub plazmafereza, nie sterydy'],
 c:[['Rodzaje uszkodzeń',`- **mononeuropatia** – jeden nerw (ucisk, uraz),
- **mononeuropatia mnoga** – kilka nerwów asymetrycznie (zapalenie naczyń, cukrzyca),
- **polineuropatia** – symetryczna, dystalna, zaczyna się od stóp (cukrzyca, alkohol, niedobór B12, mocznica, leki – np. winkrystyna, chemioterapia platyną, toksyny),
- **pleksopatia** – splot barkowy lub lędźwiowo-krzyżowy (uraz, guz, napromienianie, amiotrofia nerwobólowa).

Uszkodzenie może dotyczyć **aksonu** (spadek amplitudy w badaniu przewodnictwa) albo **mieliny** (spowolnienie przewodzenia, bloki). Najczęstszą przyczyną polineuropatii jest **cukrzyca**.`],
 ['Najważniejsze mononeuropatie',`| Nerw | Typowe miejsce ucisku | Objawy
| pośrodkowy | kanał nadgarstka | parestezje kciuka, II, III palca, nocne, zanik kłębu; Tinel, Phalen; w uszkodzeniu wysokim „ręka błogosławiąca”
| łokciowy | rowek nerwu łokciowego | ręka szponiasta, zanik mięśni międzykostnych, ubytek czucia palca V i połowy IV, objaw Fromenta
| promieniowy | bruzda nerwu promieniowego (ramię) | opadanie ręki (brak prostowania nadgarstka i palców)
| strzałkowy wspólny | główka kości strzałkowej (zakładanie nogi na nogę) | opadanie stopy, chód koguci, ubytek czucia grzbietu stopy
| piszczelowy | kanał stępu | brak zginania podeszwowego, chód na palcach niemożliwy
| udowy | – | osłabione prostowanie kolana, zniesiony odruch kolanowy

Porażenie nerwu twarzowego opisane jest w module o nerwach czaszkowych.`],
 ['Zespół Guillaina–Barrégo',`Ostra, zapalna poliradikuloneuropatia, często 1–4 tygodnie po zakażeniu (*Campylobacter jejuni*, CMV, EBV, wirus Zika).

Obraz: **wstępujący, symetryczny, wiotki niedowład**, **arefleksja**, bóle korzeniowe, niewielkie zaburzenia czucia, obustronne porażenie nerwów twarzowych, zaburzenia autonomiczne (arytmie, wahania ciśnienia). Szczyt objawów do **4 tygodni**.

Odmiany: postać demielinizacyjna (AIDP, najczęstsza w Europie), aksonalne (AMAN, AMSAN), **zespół Millera Fishera** (oftalmoplegia, ataksja, arefleksja; przeciwciała anty-GQ1b).

Rozpoznanie: **rozszczepienie białkowo-komórkowe** w płynie (dużo białka, mało komórek – może pojawić się dopiero po tygodniu), badanie przewodnictwa.

Leczenie: **immunoglobuliny dożylne** (0,4 g/kg przez 5 dni) albo **plazmafereza**. **Glikokortykosteroidy nie pomagają.** Monitorowanie oddechu (pojemność życiowa < 20 ml/kg – intubacja), profilaktyka zakrzepicy, monitorowanie rytmu.`],
 ['CIDP i inne',`**Przewlekła zapalna polineuropatia demielinizacyjna (CIDP)** – objawy narastają ponad **8 tygodni**, przebieg postępujący lub nawrotowy, proksymalny i dystalny niedowład, arefleksja. W odróżnieniu od GBS **reaguje na glikokortykosteroidy**; także IVIG i plazmafereza.

Inne: neuropatia cukrzycowa (czuciowa dystalna, autonomiczna, amiotrofia cukrzycowa), alkoholowa, z niedoboru B12, neuropatia w boreliozie (porażenie nerwu VII, zapalenie korzeni), dziedziczne (choroba Charcota–Mariego–Tootha – stopy wydrążone, „bociankowate” łydki), zespół Melkerssona–Rosenthala (nawracające porażenie VII, obrzęk warg, język pobrużdżony).

`+src(['gbs','pod','int'])]],
 w:[]},
{s:'Kręgosłup i rdzeń kręgowy',lead:'Ból krzyża ma prawie każdy. Neurolog szuka tych, u których ból promieniuje w dermatom, pojawia się niedowład albo zaburzenia zwieraczy.',
 key:['rwa kulszowa (L5–S1): ból od pośladka po tylnej stronie uda do stopy, objaw Lasègue’a','rwa udowa (L2–L4): przednia powierzchnia uda, objaw Mackiewicza, osłabiony odruch kolanowy','korzeń L5: osłabione prostowanie palucha, opadanie stopy; S1: zniesiony odruch skokowy, osłabione zginanie podeszwowe','objawy alarmowe: zaburzenia zwieraczy, znieczulenie siodłowe, narastający niedowład, gorączka, nowotwór – pilna MR','ucisk rdzenia przez przerzuty: deksametazon i pilna radioterapia lub operacja'],
 c:[['Pojęcia',`- **radikulopatia** – uszkodzenie korzenia (ból promieniujący w dermatom, ubytek czucia, osłabienie mięśni i odruchu),
- **mielopatia** – uszkodzenie rdzenia (objawy piramidowe, poziom czucia, zwieracze),
- **spondyloza** – zmiany zwyrodnieniowe trzonów i stawów,
- **przepuklina krążka** – przemieszczenie jądra miażdżystego przez pęknięty pierścień; **sekwestracja** – oderwany fragment w kanale,
- **kręgozmyk** – przesunięcie kręgu względem sąsiedniego.

Większość ostrych bólów krzyża mija w ciągu kilku tygodni; zaleca się utrzymanie aktywności, NLPZ, fizjoterapię, a nie leżenie w łóżku.`],
 ['Zespoły korzeniowe',`| Korzeń | Ból i czucie | Niedowład | Odruch
| C6 | kciuk | zginanie łokcia, prostowanie nadgarstka | ramienno-promieniowy, dwugłowy
| C7 | palec III | prostowanie łokcia | trójgłowy
| L4 | przyśrodkowa podudzia | prostowanie kolana | kolanowy
| L5 | grzbiet stopy, paluch | prostowanie palucha i stopy (chód na piętach) | –
| S1 | boczna krawędź stopy, pięta | zginanie podeszwowe (chód na palcach) | skokowy

**Rwa kulszowa** (L5–S1) – objaw **Lasègue’a** (ból przy unoszeniu wyprostowanej nogi do ok. 60°). **Rwa udowa** (L2–L4) – objaw **Mackiewicza** (ból przy zginaniu kolana w leżeniu na brzuchu), osłabiony odruch kolanowy. **Rwa barkowa** (C5–C8) – objaw Bikelesa.`],
 ['Kiedy pilnie',`**Objawy alarmowe** – pilny MR i konsultacja:
- zaburzenia oddawania moczu lub stolca, **znieczulenie siodłowe** – zespół ogona końskiego,
- narastający lub ciężki niedowład,
- gorączka, immunosupresja, narkotyki dożylne – ropień nadtwardówkowy, zapalenie krążka,
- nowotwór w wywiadzie, utrata masy ciała, ból nocny – przerzuty,
- uraz, osteoporoza – złamanie.

**Stenoza kanału lędźwiowego** – chromanie neurogenne: ból i drętwienie nóg przy chodzeniu, ustępujące po pochyleniu do przodu lub usiądnięciu (w odróżnieniu od chromania naczyniowego tętno na stopach jest zachowane).`],
 ['Choroby rdzenia',`- **Ucisk rdzenia przez przerzuty** – ból pleców, potem niedowład i zaburzenia zwieraczy: **deksametazon** od razu, pilna MR całego kręgosłupa, radioterapia lub operacja.
- **Mielopatia szyjna spondylotyczna** – niezgrabność rąk, spastyczny chód, objaw Lhermitte’a; leczenie operacyjne.
- **Poprzeczne zapalenie rdzenia** – SM, NMOSD (długie), zakażenia.
- **Zawał rdzenia** (tętnica rdzeniowa przednia) – nagły niedowład, utrata bólu i temperatury, zachowane czucie głębokie (np. po operacji aorty).
- **Jamistość rdzenia** – rozszczepienie czucia w układzie peleryny, często z malformacją Chiariego.
- **Uraz rdzenia** – wstrząs rdzeniowy (wiotkość, arefleksja) przechodzi w spastyczność; dysrefleksja autonomiczna przy uszkodzeniu powyżej Th6.

`+src(['pod','int'])]],
 w:[]},
{s:'Choroby nerwowo-mięśniowe',lead:'Męczliwość, która narasta w ciągu dnia i dotyczy powiek – to miastenia. Osłabienie bliższych mięśni, które poprawia się przy wysiłku i przychodzi z suchością w ustach – to raczej zespół Lamberta–Eatona.',
 key:['miastenia: przeciwciała anty-AChR (rzadziej anty-MuSK), męczliwość, opadanie powiek, dwojenie; grasiczak','leczenie miastenii: pirydostygmina, sterydy, leki immunosupresyjne, tymektomia; przełom – IVIG lub plazmafereza','LEMS: przeciwciała przeciw kanałom wapniowym, poprawa siły przy wysiłku, zniesione odruchy, objawy autonomiczne; rak drobnokomórkowy płuca','dystrofia Duchenne’a: chłopcy, objaw Gowersa, przerost rzekomy łydek, bardzo wysoka CK','leki pogarszające miastenię: aminoglikozydy, fluorochinolony, makrolidy, β-blokery, magnez'],
 c:[['Miastenia',`Choroba autoimmunologiczna złącza nerwowo-mięśniowego. U ok. 85% chorych przeciwciała przeciw **receptorom acetylocholiny** (anty-AChR), rzadziej przeciw **MuSK** lub LRP4. Dwa szczyty zachorowań: młode kobiety i starsi mężczyźni. U ok. 10–15% **grasiczak**.

Objawy: **męczliwość mięśni** narastająca przy wysiłku i wieczorem – opadanie powiek (często asymetryczne), dwojenie, potem mięśnie opuszkowe (dyzartria, dysfagia), proksymalne kończyn, oddechowe. Odruchy i czucie prawidłowe.

Rozpoznanie: przeciwciała, **badanie dekrementu** w stymulacji powtarzanej, elektromiografia pojedynczego włókna, test z lodem (poprawa opadania powieki), TK śródpiersia (grasica).`],
 ['Leczenie miastenii i przełom',`- **inhibitory acetylocholinoesterazy** – pirydostygmina (objawowo),
- **glikokortykosteroidy** (prednizon, zaczynać od małych dawek – możliwe przejściowe pogorszenie) i leki oszczędzające sterydy: azatiopryna, mykofenolan, metotreksat,
- nowe: rytuksymab (zwłaszcza anty-MuSK), inhibitory dopełniacza (ekulizumab, rawulizumab), blokery FcRn (efgartigimod),
- **tymektomia** – przy grasiczaku zawsze; w uogólnionej miastenii z anty-AChR u osób do ok. 65 lat.

**Przełom miasteniczny** – niewydolność oddechowa lub ciężka dysfagia; wyzwalają go zakażenia, operacje, leki. Leczenie: OIT, wentylacja, **plazmafereza lub IVIG**.

Leki zaostrzające miastenię: aminoglikozydy, fluorochinolony, makrolidy, β-blokery, magnez, leki zwiotczające, chinina, inhibitory punktów kontrolnych.`],
 ['Zespół Lamberta–Eatona',`Przeciwciała przeciw **presynaptycznym kanałom wapniowym** (VGCC) – mniej acetylocholiny się uwalnia. W ok. połowie przypadków zespół paranowotworowy, najczęściej **rak drobnokomórkowy płuca**.

| | Miastenia | Lambert–Eaton
| miejsce | receptor postsynaptyczny | kanał wapniowy presynaptyczny
| osłabienie | oczne i opuszkowe na początku | proksymalne nóg na początku
| po wysiłku | pogorszenie | **przejściowa poprawa**
| odruchy | prawidłowe | osłabione, poprawiają się po wysiłku
| autonomiczne | brak | suchość w ustach, zaparcia, impotencja
| badanie elektryczne | dekrement | **inkrement** po wysiłku lub szybkiej stymulacji

Leczenie: leczenie nowotworu, **amifampridyna** (3,4-diaminopirydyna), immunosupresja.`],
 ['Dystrofie i miotonie',`- **Dystrofia Duchenne’a** – recesywna sprzężona z X, brak **dystrofiny**: chłopcy, początek ok. 3.–5. roku życia, chód kaczkowaty, **objaw Gowersa** (wspinanie się po sobie przy wstawaniu), **przerost rzekomy łydek**, bardzo wysoka kinaza kreatynowa, utrata chodu ok. 10.–12. roku życia, kardiomiopatia, niewydolność oddechowa. Glikokortykosteroidy spowalniają postęp.
- **Dystrofia Beckera** – nieprawidłowa, ale obecna dystrofina: później i łagodniej.
- **Dystrofia twarzowo-łopatkowo-ramieniowa** – asymetryczne osłabienie twarzy, odstające łopatki.
- **Dystrofia miotoniczna typu 1** (DM1, powtórzenia CTG) – **miotonia** (opóźnione rozluźnienie po uścisku), zanik mięśni twarzy i dystalnych, zaćma, zaburzenia przewodzenia w sercu, łysienie czołowe, cukrzyca, antycypacja.
- **Rdzeniowy zanik mięśni (SMA)** – zwyrodnienie neuronów rogów przednich (gen SMN1); dziś leczony nusinersenem, risdiplamem, terapią genową.`],
 ['Miopatie zapalne i inne',`- **Zapalenie skórno-mięśniowe** – symetryczne osłabienie proksymalne, zmiany skórne (heliotropowy rumień powiek, grudki Gottrona), zwiększone ryzyko nowotworu.
- **Zapalenie wielomięśniowe**, **martwicza miopatia immunologiczna** (np. po statynach, przeciwciała anty-HMGCR), **wtrętowe zapalenie mięśni** (starsi, zginacze palców i mięsień czworogłowy, oporne na leczenie).
- Badania: CK, EMG (wzorzec miogenny), MR mięśni, biopsja, przeciwciała.
- **Miopatie toksyczne i metaboliczne**: statyny, alkohol, glikokortykosteroidy, niedoczynność tarczycy.

`+src(['mg','pod','int'])]],
 w:[]},
{s:'Otępienia i choroby neurozwyrodnieniowe',lead:'Otępienie to utrata zdolności poznawczych na tyle duża, że zaburza codzienne życie. Najczęściej to choroba Alzheimera, ale zawsze trzeba szukać przyczyn odwracalnych.',
 key:['najczęstsza przyczyna otępienia – choroba Alzheimera; druga – otępienie naczyniowe','przyczyny odwracalne: niedoczynność tarczycy, niedobór B12, depresja, wodogłowie normotensyjne, leki, krwiak podtwardówkowy','leczenie AD: inhibitory acetylocholinoesterazy (donepezil, rywastygmina, galantamina), memantyna w stadium umiarkowanym i ciężkim','wodogłowie normotensyjne: chód magnetyczny, nietrzymanie moczu, otępienie','SLA: objawy górnego i dolnego neuronu, bez zaburzeń czucia; ryluzol'],
 c:[['Łagodne zaburzenia poznawcze i otępienie',`**Łagodne zaburzenia poznawcze (MCI)** – obiektywny spadek funkcji poznawczych bez istotnego wpływu na samodzielność; u części chorych przechodzi w otępienie.

**Otępienie** – zaburzenia pamięci i innych funkcji (język, funkcje wzrokowo-przestrzenne, wykonawcze, zachowanie), które utrudniają codzienne funkcjonowanie. Przesiewowo: MMSE, MoCA, test zegara.

U każdego chorego wyklucza się **przyczyny odwracalne**: TSH, witamina B12 i kwas foliowy, elektrolity, glikemia, czynność nerek i wątroby, w wybranych – kiła, HIV; badanie obrazowe (krwiak podtwardówkowy, guz, wodogłowie); depresja („otępienie rzekome”), leki (antycholinergiczne, benzodiazepiny).`],
 ['Choroba Alzheimera',`Złogi **β-amyloidu** (blaszki) i **białka tau** (splątki neurofibrylarne), zanik zaczynający się w **hipokampie**. Czynniki ryzyka: wiek, allel **APOE ε4**, zespół Downa, czynniki naczyniowe; postacie rodzinne (APP, PSEN1, PSEN2) zaczynają się wcześnie.

Typowo zaczyna się od zaburzeń **pamięci świeżej**, potem dochodzą zaburzenia językowe (trudność w znajdowaniu słów), wzrokowo-przestrzenne (gubienie się), wykonawcze, zmiany zachowania; w stadium ciężkim – utrata samodzielności.

Diagnostyka: badanie neuropsychologiczne, MR (zanik hipokampów), w wątpliwych – biomarkery w płynie (niski Aβ42, wysoki tau) lub PET amyloidowy, coraz częściej biomarkery krwi.

Leczenie: **inhibitory acetylocholinoesterazy** (donepezil, rywastygmina, galantamina) w stadium łagodnym i umiarkowanym, **memantyna** w umiarkowanym i ciężkim; przeciwciała anty-amyloidowe (lekanemab, donanemab) w bardzo wczesnej chorobie – z ryzykiem obrzęku i mikrokrwawień (ARIA). Leczenie zaburzeń zachowania, opieka nad rodziną.`],
 ['Inne otępienia',`| Otępienie | Cechy
| naczyniowe | skokowe pogorszenie, objawy ogniskowe, zaburzenia wykonawcze i spowolnienie, liczne ogniska w MR; kontrola czynników ryzyka
| z ciałami Lewy’ego | fluktuacje uwagi, **omamy wzrokowe**, parkinsonizm, zaburzenia snu REM; **nadwrażliwość na neuroleptyki**
| czołowo-skroniowe | młodsi (często < 65 lat), zmiany osobowości i zachowania (odhamowanie, apatia) albo afazja pierwotna postępująca; pamięć długo zachowana
| choroba Creutzfeldta–Jakoba | bardzo szybki postęp (miesiące), mioklonie, ataksja; białko 14-3-3 i RT-QuIC w płynie, zmiany w MR (DWI), okresowe zespoły w EEG
| wodogłowie normotensyjne | triada Hakima: **zaburzenia chodu** (magnetyczny), **nietrzymanie moczu**, otępienie; poszerzone komory; poprawa po upuście płynu, leczenie zastawką`],
 ['Stwardnienie zanikowe boczne',`Zwyrodnienie **górnego i dolnego neuronu ruchowego**. Jednocześnie zaniki, fascykulacje i osłabienie (dolny neuron) oraz wygórowane odruchy i objawy piramidowe (górny). Początek kończynowy lub **opuszkowy** (dyzartria, dysfagia – gorsze rokowanie). **Czucie, ruchy gałek i zwieracze zwykle zachowane.** Część chorych ma otępienie czołowo-skroniowe (mutacja C9orf72).

Rozpoznanie: kryteria kliniczne i EMG (odnerwienie w kilku okolicach). Przeżycie zwykle 3–5 lat, zgon z niewydolności oddechowej.

Leczenie: **ryluzol**, edarawon, w postaci SOD1 – tofersen; wentylacja nieinwazyjna, gastrostomia, opieka paliatywna.

`+src(['pod','int'])]],
 w:[]},
{s:'Padaczka',lead:'Jeden napad to jeszcze nie padaczka. Padaczka to skłonność do powtarzania się napadów nieprowokowanych – i w większości daje się ją dobrze kontrolować lekami.',
 key:['padaczka: ≥ 2 napady nieprowokowane w odstępie > 24 h albo 1 napad z dużym ryzykiem kolejnych, albo zespół padaczkowy','napady: ogniskowe (ze świadomością zachowaną lub zaburzoną), uogólnione, o nieznanym początku (ILAE 2017/2025)','napady uogólnione: walproinian (unikać u kobiet w wieku rozrodczym), lamotrygina, lewetyracetam','napady ogniskowe: lamotrygina, lewetyracetam, karbamazepina, okskarbazepina','stan padaczkowy: benzodiazepina (≥ 5 min), potem lewetyracetam, walproinian lub fenytoina, potem znieczulenie ogólne'],
 c:[['Definicje',`**Napad padaczkowy** – przejściowe objawy wynikające z nadmiernej, synchronicznej aktywności neuronów.

**Padaczka** (ILAE 2014) – co najmniej **2 napady nieprowokowane** w odstępie powyżej 24 h, **albo 1 napad** nieprowokowany przy dużym (≥ 60%) ryzyku kolejnych (np. zmiana w MR, wyładowania w EEG), **albo rozpoznany zespół padaczkowy**.

Napady **prowokowane** (ostre objawowe) – hipoglikemia, hiponatremia, odstawienie alkoholu lub benzodiazepin, uraz, udar w ostrej fazie, gorączka u dziecka – nie oznaczają padaczki.

**Stan padaczkowy** – napad trwający ≥ 5 min (w przypadku napadu toniczno-klonicznego) lub kolejne napady bez powrotu świadomości między nimi. Po 30 min rośnie ryzyko trwałego uszkodzenia neuronów.`],
 ['Rodzaje napadów',`Według ILAE (2017, aktualizacja 2025):
- **ogniskowe** – zaczynają się w jednej półkuli; opisuje się je według stanu świadomości (zachowana lub zaburzona) i objawów: ruchowe (kloniczne, toniczne, automatyzmy), czuciowe, autonomiczne, emocjonalne, poznawcze; mogą przejść w obustronny napad toniczno-kloniczny,
- **uogólnione** – od początku obejmują obie półkule: toniczno-kloniczne, **nieświadomości** (absence – kilkusekundowe „wyłączenia”, iglica-fala 3 Hz), miokloniczne, atoniczne, toniczne, skurcze padaczkowe,
- **o nieznanym początku** i niesklasyfikowane.

Odróżnienie od **omdlenia**: omdlenie ma prodromy (mroczki, poty), trwa krótko, z szybkim powrotem świadomości; po napadzie toniczno-klonicznym jest splątanie, przygryzienie boku języka, bóle mięśni.`],
 ['Zespoły padaczkowe',`- **Zespół Westa** – niemowlęta: skurcze padaczkowe w seriach, hipsarytmia w EEG, regres rozwoju; leczenie: ACTH lub sterydy, wigabatryna (szczególnie w stwardnieniu guzowatym).
- **Zespół Lennoxa–Gastauta** – dzieci: wiele rodzajów napadów (toniczne, atoniczne z upadkami), wolne iglica-fala, niepełnosprawność intelektualna; lekooporny.
- **Dziecięca padaczka z napadami nieświadomości** – dzieci w wieku szkolnym, liczne napady nieświadomości dziennie, wyzwalane hiperwentylacją; etosuksymid, walproinian.
- **Młodzieńcza padaczka miokloniczna** – nastolatki: poranne mioklonie (np. rozlanie kawy), napady toniczno-kloniczne po niewyspaniu i alkoholu; **walproinian**, lewetyracetam, lamotrygina; karbamazepina może pogorszyć.
- **Padaczka płata skroniowego ze stwardnieniem hipokampa** – aura (uczucie w nadbrzuszu, déjà vu), automatyzmy; często lekooporna, dobre wyniki leczenia operacyjnego.
- **Łagodna padaczka z iglicami centralno-skroniowymi** – napady nocne z objawami w okolicy ust; zwykle mija w okresie dojrzewania.`],
 ['Diagnostyka i leczenie',`Diagnostyka: dokładny wywiad od świadka, **EEG** (także po deprywacji snu, wideo-EEG), **MR** głowy, badania laboratoryjne (glukoza, sód, wapń, magnez), EKG.

Leczenie zaczyna się zwykle po drugim napadzie (lub po pierwszym przy dużym ryzyku), **monoterapią** w małej dawce stopniowo zwiększanej.
- **napady ogniskowe**: lamotrygina, lewetyracetam, karbamazepina, okskarbazepina, lakozamid,
- **napady uogólnione**: walproinian (najskuteczniejszy, ale **teratogenny** – unikać u dziewcząt i kobiet w wieku rozrodczym), lamotrygina, lewetyracetam,
- **napady nieświadomości**: etosuksymid, walproinian, lamotrygina; karbamazepina, fenytoina, gabapentyna, wigabatryna mogą je nasilać.

**Padaczka lekooporna** – brak kontroli po dwóch właściwie dobranych i stosowanych lekach: kwalifikacja do operacji (np. resekcja przednia płata skroniowego), stymulacja nerwu błędnego, dieta ketogenna, kannabidiol w wybranych zespołach.

Kobieta w ciąży: kontynuować leczenie (lamotrygina, lewetyracetam najbezpieczniejsze), kwas foliowy. Wielu chorych ma ograniczenia w prowadzeniu pojazdów.`],
 ['Postępowanie w napadzie i stanie padaczkowym',`**W czasie napadu:** chronić głowę, nie wkładać nic do ust, nie przytrzymywać na siłę, po napadzie ułożyć w pozycji bocznej, mierzyć czas.

**Stan padaczkowy:**
1. **0–5 min:** ABC, tlen, glikemia (u alkoholika tiamina przed glukozą), dostęp dożylny.
2. **≥ 5 min:** **benzodiazepina** – lorazepam 0,1 mg/kg i.v. (maks. 4 mg na dawkę) albo diazepam 10 mg i.v., albo **midazolam 10 mg domięśniowo** lub donosowo; można powtórzyć raz.
3. **Napady nadal po benzodiazepinie:** lek dożylny – **lewetyracetam 60 mg/kg** (maks. 4500 mg), **walproinian 40 mg/kg**, fenytoina lub fosfenytoina 20 mg/kg; skuteczność podobna (badanie ESETT).
4. **Stan oporny:** OIT, znieczulenie ogólne (midazolam, propofol, tiopental) pod kontrolą EEG.

`+src(['ilae','se','pod'])]],
 w:[]}
];

const NUMX={
'Nerwy czaszkowe i mowa':[['72 h','prednizon w porażeniu Bella','najlepiej w ciągu 3 dni od początku']],
'Badanie ruchowe i odruchy':[['0–5','skala siły MRC','3 – ruch przeciw grawitacji'],['C5–C6','odruch z mięśnia dwugłowego','i ramienno-promieniowy'],['L3–L4','odruch kolanowy','skokowy – S1']],
'Zespoły neurologiczne i lokalizacja':[['S3–S5','stożek rdzeniowy','wcześnie zwieracze, znieczulenie siodłowe']],
'Chory nieprzytomny':[['3–15','skala Glasgow','≤ 8 – zabezpieczyć drogi oddechowe'],['30°','uniesienie głowy','przy wzroście ciśnienia śródczaszkowego']],
'Udar niedokrwienny i TIA':[['4,5 h','okno trombolizy','od początku objawów'],['24 h','trombektomia','po kwalifikacji w badaniach perfuzyjnych'],['185/110','maks. ciśnienie przed trombolizą','mmHg'],['0,25 mg/kg','tenekteplaza','jeden bolus'],['0–42','skala NIHSS','ciężkość udaru']],
'Krwotoki śródczaszkowe i zakrzepica zatok':[['4.–14. dzień','szczyt skurczu naczyń','po krwotoku podpajęczynówkowym'],['21 dni','nimodypina doustnie','profilaktyka niedokrwienia'],['~85%','SAH z tętniaka','pozostałe – m.in. okołośródmózgowiowe']],
'Choroby demielinizacyjne':[['5','lokalizacji w kryteriach 2024','okołokomorowa, korowa/przykorowa, podnamiotowa, rdzeń, nerw wzrokowy'],['3–5 dni','metyloprednizolon w rzucie','500–1000 mg/d'],['≥ 3','segmenty rdzenia','zapalenie rdzenia typowe dla NMOSD'],['0–10','skala EDSS','niesprawność w SM']],
'Bóle i zawroty głowy':[['4–72 h','napad migreny','bez leczenia'],['15–180 min','napad bólu klasterowego','do kilku razy na dobę'],['100%','tlen w bólu klasterowym','12–15 l/min przez maskę']],
'Guzy OUN':[['~15 mies.','mediana przeżycia','w glejaku wielopostaciowym leczonym standardowo']],
'Zaburzenia ruchowe i choroba Parkinsona':[['4–6 Hz','drżenie spoczynkowe','choroba Parkinsona']],
'Choroby nerwów obwodowych':[['≤ 4 tyg.','narastanie objawów GBS','CIDP – ponad 8 tygodni'],['0,4 g/kg','IVIG przez 5 dni','zespół Guillaina–Barrégo'],['< 20 ml/kg','pojemność życiowa','wskazanie do intubacji w GBS']],
'Kręgosłup i rdzeń kręgowy':[['60°','objaw Lasègue’a','ból przy unoszeniu wyprostowanej nogi']],
'Choroby nerwowo-mięśniowe':[['~85%','przeciwciała anty-AChR','w miastenii uogólnionej'],['10–15%','grasiczak','u chorych na miastenię']],
'Otępienia i choroby neurozwyrodnieniowe':[['3','objawy triady Hakima','chód, nietrzymanie moczu, otępienie'],['3–5 lat','przeżycie w SLA','od rozpoznania']],
'Padaczka':[['5 min','stan padaczkowy','napad toniczno-kloniczny trwający dłużej'],['60 mg/kg','lewetyracetam i.v.','maks. 4500 mg'],['3 Hz','iglica-fala','napady nieświadomości'],['2','napady nieprowokowane','w odstępie > 24 h – padaczka']]
};

const GL=[['GCS','skala śpiączki Glasgow',''],['NIHSS','skala udarowa NIH','0–42 pkt'],['TIA','przemijający atak niedokrwienny',''],['SAH','krwotok podpajęczynówkowy',''],['ICH','krwotok śródmózgowy',''],['SM','stwardnienie rozsiane',''],['CIS','zespół klinicznie izolowany','pierwszy epizod demielinizacji'],['NMOSD','choroby z kręgu zapalenia nerwów wzrokowych i rdzenia',''],['AQP4','akwaporyna-4',''],['ADEM','ostre rozsiane zapalenie mózgu i rdzenia',''],['EDSS','rozszerzona skala niesprawności','w SM'],['GBS','zespół Guillaina–Barrégo',''],['CIDP','przewlekła zapalna polineuropatia demielinizacyjna',''],['IVIG','immunoglobuliny dożylne',''],['SLA','stwardnienie zanikowe boczne',''],['SMA','rdzeniowy zanik mięśni',''],['LEMS','zespół miasteniczny Lamberta–Eatona',''],['AChR','receptor acetylocholiny',''],['MuSK','kinaza tyrozynowa swoista dla mięśni',''],['MCI','łagodne zaburzenia poznawcze',''],['DLB','otępienie z ciałami Lewy’ego',''],['FTD','otępienie czołowo-skroniowe',''],['NPH','wodogłowie normotensyjne',''],['MSA','zanik wieloukładowy',''],['PSP','postępujące porażenie nadjądrowe',''],['EEG','elektroencefalografia',''],['EMG','elektromiografia',''],['MMSE','krótka skala oceny stanu psychicznego',''],['MoCA','montrealska skala oceny funkcji poznawczych','']];
const TR=[['neu_babinski','Objaw Babińskiego','Babińsk','Grzbietowe zgięcie palucha przy drażnieniu podeszwy – objaw uszkodzenia drogi piramidowej.'],['neu_lasegue','Objaw Lasègue’a','Las[eè]gue','Ból korzeniowy przy unoszeniu wyprostowanej kończyny dolnej – podrażnienie korzeni L5–S1.'],['neu_wallenberg','Zespół Wallenberga','Wallenberg','Zawał bocznej części rdzenia przedłużonego: objawy opuszkowe, Horner i czucie twarzy po stronie zawału, czucie bólu tułowia po przeciwnej.'],['neu_brown','Zespół Brown-Séquarda','Brown-S[eé]quard','Połowicze uszkodzenie rdzenia: niedowład i czucie głębokie po stronie uszkodzenia, ból i temperatura po przeciwnej.'],['neu_gowers','Objaw Gowersa','Gowers','Wstawanie z podłogi przez „wspinanie się” rękami po własnych nogach – osłabienie mięśni obręczy biodrowej.'],['neu_hakim','Triada Hakima','Hakim','Zaburzenia chodu, nietrzymanie moczu i otępienie w wodogłowiu normotensyjnym.']];
const CS=[
{id:'neu_udar',mod:'Udar niedokrwienny i TIA',ic:'brain',title:'Nagła afazja przy śniadaniu',
 intro:'Pan Jerzy, 71 lat, z migotaniem przedsionków (nie bierze leków), o 8:10 przy śniadaniu nagle przestał mówić i upuścił kubek prawą ręką. Żona wezwała pogotowie. Na SOR jest o 9:00.',
 steps:[
 {t:'Afazja mieszana, niedowład prawej ręki i dolnej części twarzy, gałki zwrócone w lewo. NIHSS 14. Glikemia 118 mg/dl, RR 172/96 mmHg.',v:{NIHSS:'14',RR:'172/96',glikemia:'118'},q:'Co robisz najpierw?',
  o:[['TK głowy i angio-TK bez zwłoki',1,'TK wyklucza krwotok, a angio-TK pokazuje zamknięcie dużej tętnicy. Każda minuta zwłoki to utrata neuronów.'],['Najpierw MR, bo jest dokładniejszy',0,'MR wydłuża czas do leczenia; standardem w ostrym udarze jest TK z angio-TK.'],['Kwas acetylosalicylowy i obserwacja',0,'Przed wykluczeniem krwotoku nie podaje się leków przeciwpłytkowych, a chory może skorzystać z reperfuzji.']]},
 {t:'TK bez krwotoku i bez rozległego zawału. Angio-TK: zamknięcie lewej tętnicy środkowej mózgu (M1). Jest 9:25.',v:{czas:'1 h 15 min',TK:'bez krwawienia',naczynie:'M1 lewa'},q:'Jakie leczenie?',
  o:[['Tromboliza dożylna i pilna trombektomia mechaniczna',1,'Chory jest w oknie trombolizy (do 4,5 h), a zamknięcie M1 to wskazanie do trombektomii. Trombolizy nie odkłada się na rzecz trombektomii, ale też nie opóźnia ona transportu na salę.'],['Tylko heparyna we wlewie',0,'Heparyna nie jest leczeniem ostrego udaru i zwiększa ryzyko krwawienia.'],['Obniżyć ciśnienie do 120/80 mmHg i czekać',0,'Przed trombolizą wystarczy < 185/110 mmHg; zbyt silne obniżenie pogarsza ukrwienie strefy półcienia.']]},
 {t:'Po leczeniu niedowład wyraźnie się zmniejszył. Po 5 dniach chory chodzi sam.',v:{NIHSS:'3'},q:'Jaka prewencja wtórna jest kluczowa?',
  o:[['Doustny antykoagulant z powodu migotania przedsionków, statyna, kontrola ciśnienia',1,'Przyczyną był zator sercowopochodny – antykoagulant zmniejsza ryzyko kolejnego udaru o ok. 2/3.'],['Tylko kwas acetylosalicylowy',0,'W migotaniu przedsionków leki przeciwpłytkowe są wyraźnie słabsze od antykoagulantów.'],['Endarterektomia bez badania tętnic szyjnych',0,'Zabieg rozważa się tylko przy istotnym zwężeniu tętnicy szyjnej.']]}],
 sum:'Udar z zamknięciem dużej tętnicy: TK i angio-TK, tromboliza do 4,5 h i trombektomia (do 6 h, a po kwalifikacji obrazowej do 24 h). W migotaniu przedsionków prewencja wtórna to antykoagulant.',
 src:[['ESO expedited recommendation on tenecteplase (2023)','https://pmc.ncbi.nlm.nih.gov/articles/PMC10069183']]},
{id:'neu_gbs',mod:'Choroby nerwów obwodowych',ic:'nerve',title:'Słabną nogi po biegunce',
 intro:'Pani Ola, 29 lat, dwa tygodnie temu przechorowała biegunkę. Od 3 dni drętwieją jej stopy, dziś nie może wejść po schodach.',
 steps:[
 {t:'Symetryczny niedowład nóg (MRC 3/5) i słabszy rąk, zniesione odruchy kolanowe i skokowe, czucie nieznacznie osłabione w stopach.',v:{siła:'3/5 nogi',odruchy:'zniesione'},q:'Jakie rozpoznanie jest najbardziej prawdopodobne?',
  o:[['Zespół Guillaina–Barrégo',1,'Wstępujący, symetryczny wiotki niedowład z arefleksją po zakażeniu (np. Campylobacter jejuni) to typowy obraz.'],['Udar mózgu',0,'Udar daje objawy połowicze i ośrodkowe, nie symetryczną arefleksję.'],['Miastenia',0,'W miastenii odruchy są zachowane, a objawy zaczynają się zwykle od powiek.']]},
 {t:'Nakłucie lędźwiowe: białko 1,2 g/l, cytoza 3/µl. Pojemność życiowa 2,8 l.',v:{białko:'1,2 g/l',komórki:'3/µl',VC:'2,8 l'},q:'Jakie leczenie?',
  o:[['Immunoglobuliny dożylne 0,4 g/kg przez 5 dni (lub plazmafereza) i monitorowanie oddechu',1,'IVIG i plazmafereza są równie skuteczne. Trzeba regularnie mierzyć pojemność życiową – przy < 20 ml/kg chory wymaga intubacji.'],['Metyloprednizolon w dużych dawkach',0,'Glikokortykosteroidy nie pomagają w GBS.'],['Wypis do domu z kontrolą za tydzień',0,'Objawy mogą narastać do 4 tygodni, z ryzykiem niewydolności oddechowej i arytmii.']]}],
 sum:'GBS: wstępujący wiotki niedowład, arefleksja, rozszczepienie białkowo-komórkowe. Leczenie IVIG lub plazmaferezą, bez sterydów; monitorowanie oddechu i rytmu serca.',
 src:[['EAN/PNS guideline on Guillain–Barré syndrome (2023)','https://pubmed.ncbi.nlm.nih.gov/37814552/']]},
{id:'neu_se',mod:'Padaczka',ic:'neu_bolt',title:'Drgawki, które nie ustają',
 intro:'Pan Marek, 35 lat, choruje na padaczkę, od tygodnia nie bierze leków. Żona widzi uogólnione drgawki od ok. 6 minut, nie odzyskuje przytomności.',
 steps:[
 {t:'Zespół ratownictwa: drgawki toniczno-kloniczne trwają, SpO₂ 90%, glikemia 104 mg/dl. Brak dostępu dożylnego.',v:{czas:'7 min',SpO2:'90%',glikemia:'104'},q:'Co podać?',
  o:[['Midazolam 10 mg domięśniowo (lub donosowo)',1,'Napad trwający ponad 5 min to stan padaczkowy. Gdy brak dostępu dożylnego, midazolam domięśniowo jest co najmniej tak skuteczny jak lorazepam dożylnie.'],['Fenytoina doustnie',0,'Nie da się jej podać doustnie choremu w napadzie, a działa za wolno.'],['Odczekać jeszcze 15 minut',0,'Im dłużej trwa stan padaczkowy, tym trudniej go przerwać.']]},
 {t:'Po benzodiazepinie i drugiej dawce drgawki nadal trwają. Jest dostęp dożylny.',v:{czas:'20 min'},q:'Kolejny krok?',
  o:[['Lewetyracetam 60 mg/kg i.v. (albo walproinian lub fenytoina)',1,'Druga linia: lewetyracetam, walproinian i fosfenytoina mają podobną skuteczność (ESETT). Przy dalszym utrzymywaniu się napadów – znieczulenie ogólne na OIT.'],['Trzecia i czwarta dawka benzodiazepiny',0,'Kolejne dawki benzodiazepin nasilają depresję oddechową bez dodatkowej korzyści.'],['Haloperidol',0,'Neuroleptyk obniża próg drgawkowy.']]}],
 sum:'Stan padaczkowy: benzodiazepina po 5 minutach, potem lewetyracetam, walproinian lub fenytoina, a przy oporności – znieczulenie ogólne pod kontrolą EEG. Zawsze sprawdź glikemię.',
 src:[['ENLS Status Epilepticus Protocol v6 (2024)','https://www.neurocriticalcare.org/']]}
];
return {PATH,LESSONS,NUMX,WINTRO:{},GLOSS:GL,TERMS:TR,CASES:CS,FIGS:{},SEC,forCard};
})();
