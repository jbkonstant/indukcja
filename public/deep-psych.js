/* Warstwa „Pogłęb” – psychiatria */
window.DEEP=window.DEEP||{};window.DEEPT=window.DEEPT||{};
(()=>{
const S={
cddr:['WHO 2024 – Clinical descriptions and diagnostic requirements for ICD-11 mental, behavioural and neurodevelopmental disorders (CDDR)','https://www.who.int/publications-detail-redirect/9789240077263'],
reed:['Reed i wsp. – Innovations and changes in the ICD-11 classification of mental disorders (World Psychiatry 2019)','https://pmc.ncbi.nlm.nih.gov/articles/PMC6313247/'],
icdpl:['Ministerstwo Zdrowia – wdrażanie ICD-11 w Polsce','https://www.gov.pl/web/zdrowie/wdrozenia-icd-11'],
icdq:['Ministerstwo Zdrowia – pytania i odpowiedzi dotyczące ICD-11','https://www.gov.pl/web/zdrowie/pytania-i-odpowiedzi-icd-11'],
ah:['StatPearls – Auditory Hallucinations','https://www.ncbi.nlm.nih.gov/books/NBK557633/'],
cbs:['StatPearls – Charles Bonnet Syndrome (aktualizacja 12.2025)','https://www.ncbi.nlm.nih.gov/books/NBK585133/'],
halrev:['Przegląd terminologii omamów i zjawisk pokrewnych (PMC 2020)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7707075'],
vh:['Visual hallucinations: differentiating psychiatric and neurologic causes (Current Psychiatry 2023)','https://www.mdedge.com/content/visual-hallucinations-differentiating-psychiatric-and-neurologic-causes/page/0/5'],
nice:['NICE CG100 – majaczenie drżenne i zespół abstynencyjny','https://www.nice.org.uk/guidance/cg100/chapter/1-Guidance'],
skr:['Skrypt: Psychopatologia ogólna + neuropsychiatria','']
};
window.DEEP['Wstęp do psychopatologii']={
'Trzy wymiary życia psychicznego':{k:'jak z tego zbudować badanie',b:[
 ['p','Podział na wymiar poznawczy, emocjonalno-motywacyjny i wykonawczy jest szkieletem badania stanu psychicznego. Oceniając pacjenta, przechodzisz kolejno przez świadomość i orientację, spostrzeganie, pamięć, myślenie i intelekt (poznanie), potem nastrój, afekt, lęk, napęd i wolę (emocje i motywacja), a na końcu aktywność ruchową i zachowanie (wykonanie).'],
 ['note','Zaburzenia w jednym wymiarze zwykle wpływają na pozostałe: lęk zaburza uwagę i pamięć, a depresja spowalnia myślenie i ruch. Dlatego objawy opisuje się osobno, ale interpretuje razem.']],src:[S.skr]},
'Objaw a zespół':{k:'od objawu do rozpoznania wg ICD',b:[
 ['p','W psychiatrii nie ma zwykle badania, które „potwierdza” rozpoznanie. Lekarz zbiera objawy, łączy je w zespoły, a następnie sprawdza, czy spełniają wymagania diagnostyczne klasyfikacji (czas trwania, nasilenie, wpływ na funkcjonowanie, wykluczenie przyczyn somatycznych i substancji).'],
 ['tab',[['Poziom','Przykład','Pytanie, które zadajesz'],['Objaw','omamy słuchowe','Co dokładnie pacjent przeżywa?'],['Zespół','zespół paranoidalny (urojenia + omamy)','Jakie objawy występują razem?'],['Rozpoznanie (ICD)','schizofrenia','Czy spełnione są kryteria czasu, przebiegu i wykluczeń?']]],
 ['h','ICD-10 i ICD-11'],
 ['p','W polskim systemie ochrony zdrowia w dokumentacji nadal stosuje się ICD-10. ICD-11 obowiązuje jako klasyfikacja międzynarodowa od 1 stycznia 2022 r., a Polska jest w okresie przejściowym wdrażania. W 2024 r. WHO wydała kliniczny podręcznik diagnostyczny ICD-11 dla zaburzeń psychicznych (CDDR).'],
 ['p','Ważna zmiana w ICD-11: obok kategorii pojawiły się opisy wymiarowe. Na przykład przy pierwotnych zaburzeniach psychotycznych można opisać nasilenie objawów pozytywnych, negatywnych, depresyjnych, maniakalnych, psychomotorycznych i poznawczych – a więc dokładnie tych grup objawów, których uczysz się w psychopatologii ogólnej.']],src:[S.icdpl,S.icdq,S.cddr,S.reed]},
'Objawy homonomiczne':{k:'„zrozumiałe” – Jaspers i praktyka',b:[
 ['p','Podział wywodzi się z psychopatologii fenomenologicznej. Karl Jaspers odróżniał zjawiska, które można „zrozumieć” (wynikają w sensowny sposób z przeżyć i osobowości), od takich, które można jedynie „wyjaśnić” przyczynowo procesem chorobowym. Objawy homonomiczne należą do pierwszej grupy.'],
 ['ul',['Smutek po stracie, który przechodzi w depresję reaktywną.','Lęk po wypadku, który przechodzi w unikanie i fobię.','Przymusy u osoby z przedchorobowymi cechami anankastycznymi (pedantyzm, potrzeba kontroli).']],
 ['note','„Zrozumiały” nie znaczy „niegroźny”. Depresja reaktywna może prowadzić do myśli samobójczych – ocena ryzyka jest zawsze potrzebna.']],src:[S.skr]},
'Objawy heteronomiczne':{k:'kiedy myśleć o psychozie lub chorobie mózgu',b:[
 ['p','Objawy heteronomiczne nie mają odpowiednika w zdrowym życiu psychicznym i nie wynikają w zrozumiały sposób z historii pacjenta. Należą do nich omamy, urojenia, zaburzenia formalne myślenia (np. rozkojarzenie) i objawy katatoniczne.'],
 ['h','Co robisz, gdy je stwierdzasz?'],
 ['ul',['Oceń świadomość – omamy wzrokowe przy zaburzonej świadomości sugerują majaczenie i przyczynę somatyczną.','Zbierz wywiad dotyczący substancji (alkohol, narkotyki, leki) i chorób somatycznych.','Zleć badania somatyczne i obrazowe mózgu przy pierwszym epizodzie.','Oceń bezpieczeństwo pacjenta i otoczenia.']]],src:[S.skr,S.nice]},
'Mechanizm':{k:'endogenne, egzogenne, psychogenne',b:[
 ['p','Tradycyjnie przyczyny zaburzeń dzieli się na endogenne (wewnętrzne, biologiczne – np. schizofrenia, choroba afektywna dwubiegunowa), egzogenne lub organiczne (uszkodzenie mózgu, choroba somatyczna, substancje) i psychogenne (reakcja na stres i przeżycia). Ten podział odpowiada mechanizmom objawów heteronomicznych (endogenne i organiczne) i homonomicznych (psychogenne).'],
 ['note','Współczesny model biopsychospołeczny zakłada, że czynniki te zwykle współdziałają – np. podatność genetyczna i silny stres razem mogą wyzwolić pierwszy epizod psychozy.']],src:[S.skr]},
'Po co to rozróżnienie?':{k:'konsekwencje dla diagnostyki i leczenia',b:[
 ['tab',[['','Homonomiczne','Heteronomiczne'],['Zmiana','ilościowa','jakościowa'],['Związek z przeżyciami','zrozumiały','brak zrozumiałego związku'],['Typowe przykłady','depresja reaktywna, fobia','omamy, urojenia, katatonia'],['Pierwszy krok','ocena stresora i ryzyka','wykluczenie przyczyny organicznej, ocena psychozy'],['Leczenie','często psychoterapia ± farmakoterapia','zwykle farmakoterapia + leczenie przyczyny']]]]},
};
window.DEEP['Zaburzenia spostrzegania']={
'Sąd realizujący i klasyfikujący':{k:'jak „zepsuć” spostrzeżenie',b:[
 ['p','Spostrzeżenie powstaje, gdy mózg łączy bodziec z doświadczeniem. Sąd realizujący decyduje, czy coś istnieje, a sąd klasyfikujący – czym to jest. Ta prosta para pozwala uporządkować wszystkie zaburzenia:'],
 ['ul',['Błąd sądu klasyfikującego przy realnym bodźcu → iluzja.','Błąd sądu realizującego bez bodźca → omam.','Pełny krytycyzm przy błędnym doznaniu → halucynoid.']]],src:[S.skr]},
'Pareidolie':{k:'zjawisko normalne',b:[
 ['p','Pareidolie są zjawiskiem fizjologicznym: mózg szuka znanych wzorów, zwłaszcza twarzy. Mają znaczenie diagnostyczne tylko wtedy, gdy pacjent traci świadomość ich wyobrażeniowego charakteru – wtedy przechodzą w iluzje.']],src:[S.skr]},
'Iluzje':{k:'fizjologiczne i patologiczne',b:[
 ['ul',['Fizjologiczne: zmęczenie, słabe oświetlenie, silne emocje (np. w ciemnym lesie gałąź wygląda jak postać). Ustępują po zmianie warunków.','Patologiczne: majaczenie (np. wzór na zasłonie „porusza się” jak owady), zatrucia, gorączka, lęk o dużym nasileniu.']],
 ['note','Iluzje są częste w majaczeniu i nasilają się w półmroku. Dobre oświetlenie i spokojne otoczenie to część niefarmakologicznego leczenia majaczenia.']],src:[S.skr]},
'Omamy':{k:'epidemiologia, przyczyny organiczne, różnicowanie',b:[
 ['h','Jak częste są omamy?'],
 ['p','Omamy słuchowe zgłasza od 5% do 28% populacji ogólnej, a u osób ze schizofrenią występują u ok. 75% (StatPearls). Sama obecność pojedynczego doznania nie przesądza więc o psychozie – liczą się kontekst, krytycyzm, inne objawy i funkcjonowanie.'],
 ['h','Wskazówki, że przyczyna może być organiczna'],
 ['ul',['Omamy wzrokowe, węchowe, smakowe lub dotykowe (bardziej niż izolowane słuchowe).','Zaburzona lub falująca świadomość, dezorientacja – podejrzenie majaczenia.','Pierwszy epizod w późnym wieku, objawy neurologiczne, napady padaczkowe.','Pogorszenie wzroku lub słuchu – omamy „z deprywacji”.','Przyjmowanie lub odstawienie substancji (alkohol, benzodiazepiny, leki przeciwcholinergiczne, dopaminergiczne).']],
 ['p','Omamy wzrokowe są częste w otępieniu, chorobie Parkinsona i chorobach oka lub drogi wzrokowej, a słuchowe – przy niedosłuchu.'],
 ['h','Omamy fizjologiczne'],
 ['p','Omamy hipnagogiczne (przy zasypianiu) i hipnopompiczne (przy budzeniu) występują u zdrowych osób i nie wymagają leczenia.'],
 ['h','Omamy słuchowe – co zapisać w badaniu'],
 ['ul',['Czy to głos, czy inne dźwięki; jeden czy wiele głosów; znane czy obce.','Czy głosy komentują, rozmawiają ze sobą, czy wydają polecenia (imperatywne – ocena ryzyka!).','Skąd dochodzą – z zewnątrz czy z głowy (pseudohalucynacje).','Jak pacjent na nie reaguje: czy się z nimi zgadza, czy je wykonuje.']],
 ['note','Omamy imperatywne nakazujące zrobienie krzywdy sobie lub innym wymagają pilnej oceny bezpieczeństwa.']],src:[S.ah,S.halrev,S.vh,S.skr]},
'Halucynoidy':{k:'zespół Charlesa Bonneta',b:[
 ['p','Dobrym przykładem halucynoidów jest zespół Charlesa Bonneta: złożone omamy wzrokowe (np. postaci, wzory, twarze) u osób ze znacznym ubytkiem wzroku, które zachowują świadomość, że obrazy nie są prawdziwe. Pacjenci nie mają innych objawów psychotycznych.'],
 ['p','Obrazy pojawiają się zwykle w obszarze ubytku pola widzenia. Leczenie opiera się na wyjaśnieniu i uspokojeniu pacjenta oraz poprawie widzenia; ważne jest odróżnienie zespołu od majaczenia, otępienia, psychozy i omamów polekowych.'],
 ['note','Wielu pacjentów nie mówi o tych obrazach z obawy, że zostaną uznani za chorych psychicznie. Zapytaj wprost osoby starsze z chorobą oczu.']],src:[S.cbs,S.vh]},
'Pseudohalucynacje':{k:'definicje się różnią',b:[
 ['p','W tradycji polskiej i niemieckiej pseudohalucynacje to doznania rzutowane do „wnętrza” – głowy, ciała – albo w miejsce, z którego nie mogą dochodzić. W piśmiennictwie anglojęzycznym tego terminu używa się czasem inaczej: na doznania, którym towarzyszy krytycyzm (co w polskiej terminologii odpowiada halucynoidom).'],
 ['warn','Czytając podręczniki zagraniczne lub ICD-11, sprawdzaj, w jakim znaczeniu użyto słowa „pseudohallucination”. Na egzaminie w Polsce obowiązuje znaczenie ze skryptu: doznanie rzutowane do wnętrza ciała.']],src:[S.halrev,S.skr]},
'Omamy z ciała':{k:'cenestetyczne, kinestetyczne, dotykowe',b:[
 ['ul',['Cenestetyczne – dziwaczne doznania z narządów („jelita się przesuwają”, „mózg wysycha”); typowe dla schizofrenii.','Kinestetyczne – poczucie ruchu ciała mimo bezruchu.','Dotykowe – np. „robaki pod skórą” (formikacja) w zatruciu kokainą lub amfetaminą, w majaczeniu alkoholowym; podłoże urojeniowe ma parazytoza urojeniowa (zespół Ekboma).']]],src:[S.skr,S.halrev]},
'Objawy majaczenia drżennego':{k:'kontekst kliniczny i leczenie',b:[
 ['p','Objawy wywoływane sugestią świadczą o dużej podatności na sugestię przy zaburzonej świadomości. Majaczenie drżenne zwykle pojawia się w 2.–3. dobie po odstawieniu alkoholu i zagraża życiu.'],
 ['p','Według wytycznych NICE pierwszym wyborem w majaczeniu drżennym jest lorazepam doustnie; gdy objawy się utrzymują lub pacjent odmawia leków doustnych, podaje się lorazepam pozajelitowo albo haloperidol. Nie stosuje się fenytoiny w drgawkach alkoholowych. U osób z ryzykiem encefalopatii Wernickego podaje się tiaminę.'],
 ['note','Rozwiąż przypadek kliniczny „Pająki na ścianie w 3. dobie po operacji” w zakładce Przypadki kliniczne.']],src:[S.nice,S.skr]},
'Agnozja, afazja, apraksja':{k:'lokalizacja uszkodzeń',b:[
 ['tab',[['Zaburzenie','Na czym polega','Typowa lokalizacja'],['Agnozja wzrokowa','nie rozpoznaje przedmiotu wzrokiem, ale rozpozna dotykiem','kora potyliczna II-rzędowa'],['Prozopagnozja','nie rozpoznaje znanych twarzy','prawy styk ciemieniowo-skroniowo-potyliczny (zakręt wrzecionowaty)'],['Afazja Wernickego','płynna mowa z parafazjami, zaburzone rozumienie','tylna część zakrętu skroniowego górnego półkuli dominującej'],['Afazja Broki','mowa niepłynna, rozumienie zachowane','dolny zakręt czołowy półkuli dominującej'],['Apraksja','nie wykona celowego ruchu mimo zachowanej siły','kora przedruchowa, płat ciemieniowy']]],
 ['note','To zaburzenia neurologiczne, nie psychotyczne. Afazja Wernickego bywa mylona z rozkojarzeniem myślenia – pomocne jest to, że pacjent z afazją zwykle nie rozumie poleceń, a w badaniu neurologicznym stwierdza się objawy ogniskowe.']],src:[S.skr]},
'Depersonalizacja i derealizacja':{k:'kiedy to zaburzenie',b:[
 ['p','Przejściowe poczucie obcości siebie lub świata zdarza się zdrowym osobom przy zmęczeniu, braku snu czy silnym stresie, a także w napadach paniki. Krytycyzm jest zachowany – pacjent mówi „czuję się, jakby…”, a nie „jestem…”.'],
 ['p','Jako osobne zaburzenie (zespół depersonalizacji-derealizacji) rozpoznaje się je, gdy objawy są uporczywe lub nawracające i powodują cierpienie lub pogorszenie funkcjonowania; należy wykluczyć substancje, padaczkę skroniową i inne zaburzenia psychiczne.']],src:[S.cddr,S.skr]}
};
/* hasła słownika – pogłębienie */
window.DEEPT.p_omamy={b:[['p','Omamy słuchowe zgłasza od 5% do 28% populacji ogólnej; u osób ze schizofrenią występują u ok. 75%. Omamy wzrokowe, węchowe i dotykowe częściej niż słuchowe mają przyczynę organiczną (majaczenie, otępienie, choroba Parkinsona, choroby oczu, substancje).'],['p','Omamy hipnagogiczne i hipnopompiczne są fizjologiczne.']],src:[S.ah,S.halrev]};
window.DEEPT.p_halucynoid={b:[['p','Przykład kliniczny: zespół Charlesa Bonneta – złożone omamy wzrokowe u osób ze znacznym ubytkiem wzroku, z zachowanym krytycyzmem i bez innych objawów psychotycznych.']],src:[S.cbs]};
window.DEEPT.p_pseudoh={b:[['warn','W literaturze anglojęzycznej termin „pseudohallucination” bywa używany na doznania z zachowanym krytycyzmem. W polskiej terminologii (i na egzaminie) oznacza doznanie rzutowane do wnętrza ciała lub w niemożliwą przestrzeń.']],src:[S.halrev]};
})();
