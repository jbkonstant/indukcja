/* Psychiatria: ilustracje, lekcje, widżety, schematy, słownik i przypadki */
window.PSY = (()=>{
/* ---------- ilustracje (viewBox 0 0 120 120) ---------- */
let lobeN=0;
Object.assign(ART.A,{
head:()=>`<path d="M40 106V88C26 80 20 66 22 52C24 28 44 14 66 16C88 18 102 34 102 54C102 60 100 64 104 72L108 80H100V90C100 96 96 100 90 100H78V106Z" class="l"/><path d="M42 48c0-12 10-20 22-20s22 8 22 20c0 10-8 18-20 18H58c-8 0-16-8-16-18z" class="y"/><path d="M58 30v34M71 31c-5 8 5 14 0 22M46 46h36" class="od"/>`,
eye:()=>`<path d="M8 62q52-48 104 0q-52 48-104 0z" class="w"/><circle cx="60" cy="62" r="23" class="l"/><circle cx="60" cy="62" r="11" class="d"/><circle cx="66" cy="56" r="4" class="w"/><path d="M22 28l8 9M60 12v13M98 28l-8 9" class="oy"/>`,
ear:()=>`<path d="M50 18c26-6 46 10 46 34 0 16-10 22-16 30-6 9-4 22-20 24-12 1-18-8-18-16 7 0 11-3 13-9 3-7 9-11 11-17 3-10-3-20-15-20-9 0-15 6-15 13H24c0-18 10-33 26-39z" class="l"/><path d="M60 46c7 0 11 4 9 11" class="od"/><path d="M14 46q-7 16 0 32M4 38q-10 24 0 48" class="oc"/>`,
memory:()=>`<g transform="rotate(-9 26 54)"><rect x="8" y="32" width="36" height="44" rx="5" class="w"/><rect x="12" y="36" width="28" height="24" rx="3" class="l"/><circle cx="20" cy="44" r="4" class="y"/></g><rect x="44" y="26" width="34" height="44" rx="5" class="oc" style="stroke-dasharray:6 5"/><text x="61" y="56" class="tx" font-size="22">?</text><g transform="rotate(9 96 54)"><rect x="78" y="32" width="36" height="44" rx="5" class="w"/><rect x="82" y="36" width="28" height="24" rx="3" class="y"/><path d="M86 56l7-8 6 6 5-4 6 6" class="od" style="stroke-width:3"/></g><path d="M12 100h96" class="ow"/><circle cx="26" cy="100" r="5" class="y"/><circle cx="61" cy="100" r="5" class="c"/><circle cx="96" cy="100" r="5" class="y"/>`,
thought:()=>`<path d="M30 74c-15 0-21-19-8-27 0-17 19-25 31-17 8-13 31-11 35 4 17 0 23 19 13 29 4 15-12 23-25 17-8 10-27 8-31-2-7 2-15-1-15-4z" class="w"/><path d="M36 54c10-12 20 10 30-2s16 12 24 2M40 66c8-6 14 4 22-2" class="od"/><circle cx="30" cy="92" r="6" class="w"/><circle cx="18" cy="106" r="4" class="w"/>`,
bell:()=>`<path d="M8 100C34 100 40 28 60 28S86 100 112 100z" class="l"/><path d="M42 100C48 70 52 28 60 28S72 70 78 100z" class="y"/><path d="M8 100h104" class="ow"/><path d="M60 28v72" class="od" style="stroke-dasharray:4 4"/><text x="60" y="116" class="tx" font-size="12">100</text>`,
figure:()=>`<circle cx="58" cy="22" r="11" class="y"/><path d="M58 34v38M58 72l-16 34M58 72l16 34M58 46L30 36M58 46l26-24" class="ow" style="stroke-width:8"/><path d="M92 14l8-6M96 26h10" class="oy"/><path d="M22 30l-8 4" class="oc" style="stroke-dasharray:3 4"/>`,
mood:()=>`<circle cx="60" cy="60" r="46" class="y"/><path d="M60 14a46 46 0 0 0 0 92z" class="l"/><circle cx="42" cy="52" r="5" class="d"/><circle cx="78" cy="52" r="5" class="d"/><path d="M30 84q12-11 24 0" class="od"/><path d="M66 78q12 11 24 0" class="od"/>`,
levels:()=>`<rect x="14" y="16" width="92" height="17" rx="8" class="y"/><rect x="14" y="39" width="72" height="17" rx="8" class="l"/><rect x="14" y="62" width="52" height="17" rx="8" class="w" opacity=".75"/><rect x="14" y="85" width="32" height="17" rx="8" class="w" opacity=".35"/><path d="M78 92q12 9 26 0" class="ow"/><path d="M84 97l-3 6M98 97l3 6" class="ow" style="stroke-width:3"/>`,
lobes:()=>{const id='lbc'+(++lobeN);return `<defs><clipPath id="${id}"><path d="M12 58C8 32 34 14 62 14C92 14 112 32 112 54C112 74 96 82 76 82H42C24 82 14 72 12 58Z"/></clipPath></defs><path d="M60 78l-3 30h12l2-30z" class="l" opacity=".85"/><ellipse cx="90" cy="86" rx="18" ry="11" class="l"/><path d="M76 84q14 4 28 0M78 90q12 3 24 0" class="od" style="stroke-width:2"/><g clip-path="url(#${id})"><path d="M0 0H60L52 50L0 92Z" class="y"/><path d="M60 0H120L94 48L52 50Z" class="l"/><path d="M94 48L120 0V100H90Z" class="c"/><path d="M0 92L52 50L94 48L90 100H0Z" class="w"/><path d="M60 0L52 50L94 48M52 50L46 70" class="od" style="stroke-width:3"/><path d="M24 34q8-8 16 0M70 24q8 6 16-2M64 38q10 4 18-2M24 66q10-6 18 2M60 64q10 4 22 0" class="od" style="stroke-width:2.5"/></g>`},
synapse:()=>`<path d="M44 6h32v22c16 5 26 17 26 30H18c0-13 10-25 26-30z" class="l"/><circle cx="48" cy="42" r="6" class="w"/><circle cx="64" cy="36" r="6" class="w"/><circle cx="76" cy="46" r="6" class="w"/><circle cx="40" cy="68" r="4" class="y"/><circle cx="56" cy="72" r="4" class="y"/><circle cx="70" cy="66" r="4" class="y"/><circle cx="84" cy="72" r="4" class="y"/><rect x="14" y="84" width="92" height="28" rx="10" class="w"/><rect x="30" y="78" width="10" height="10" rx="2" class="c"/><rect x="55" y="78" width="10" height="10" rx="2" class="c"/><rect x="80" y="78" width="10" height="10" rx="2" class="c"/>`,
talk:()=>`<path d="M10 16h60a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10H38L24 74V62H20a10 10 0 0 1-10-10V26a10 10 0 0 1 10-10z" class="w"/><path d="M22 32h44M22 44h30" class="od"/><path d="M110 50H54a10 10 0 0 0-10 10v24a10 10 0 0 0 10 10h28l14 12V94h4a10 10 0 0 0 10-10V60a10 10 0 0 0-10-10z" class="y"/><path d="M58 66h40M58 78h24" class="od"/>`
});
const SEC={'Wstęp do psychopatologii':'head','Zaburzenia spostrzegania':'eye','Zaburzenia pamięci':'memory','Zaburzenia myślenia':'thought','Zaburzenia intelektu':'bell','Zaburzenia aktywności ruchowej i woli':'figure','Zaburzenia emocji i lęku':'mood','Zaburzenia świadomości':'levels','Neuropsychiatria – płaty mózgu':'lobes','Neuroprzekaźniki':'synapse','Wywiad psychiatryczny':'talk','Badanie stanu psychicznego':'clipboard'};
Object.assign(ART.SEC,SEC);
const RULES=[
[/samobój|wywiad|dokumentac|rozmow|osób trzecich/i,'talk'],
[/dopamin|serotonin|noradrenal|GABA|glutamin|acetylochol|histamin|neuroprzek|NMDA|AMPA|SSRI|neurolept|prolaktyn|szlak|ekscytotoks|glicyn/i,'synapse'],
[/omam\w* słuch|głos|słysz|Wernick|afazj|słuch|echolal/i,'ear'],
[/omam|halucyn|iluzj|pareidol|agnoz|wzrok|spostrzeg|derealiz|depersonaliz|Liepmann|Reichardt|Aschaffenburg/i,'eye'],
[/pamię|amnez|konfab|mnez|déjà|jamais|Korsakow|ekmnez|zapamięt/i,'memory'],
[/IQ|inteligenc|Binet|Wechsler|Stern|niepełnospraw|WAIS|WISC/i,'bell'],
[/płat|kor[ay]|Brodmann|Gerstmann|Klüver|móżdż|wzgórz|wysp|pień|istota czarna|miejsce sinawe|jądr|hipokamp|migdał|Hakim|gnoz|adiadoch|anozogn/i,'lobes'],
[/katat|katalep|katapleks|stupor|osłup|agitac|posturyzm|manieryzm|echoprak|negatywizm|kompuls|stereotyp|ruch|automatyzm nakaz|awolic|abuli|ambitend/i,'figure'],
[/świadomoś|somnolen|sopor|śpiączk|majacz|deliri|pomroczn|splątan|przymgl|zmącen|zawężen|orientac/i,'levels'],
[/nastr|afekt|emoc|lęk|strach|fobi|panik|anhedon|tymi|uczuć|uczuciow/i,'mood'],
[/urojen|myśl|obsesj|rozkojarz|neologizm|otamow|mutyzm|wypowied|persewer|metonim|werbiger|alogi/i,'thought']
];
const forCard=c=>{for(const [re,id] of RULES)if(re.test(c.q))return ART.svg(id);for(const [re,id] of RULES)if(re.test(c.q+' '+c.a))return ART.svg(id);return ART.svg(SEC[c.s]||'head')};

const PATH=['Wstęp do psychopatologii','Zaburzenia spostrzegania','Zaburzenia pamięci','Zaburzenia myślenia','Zaburzenia intelektu','Zaburzenia aktywności ruchowej i woli','Zaburzenia emocji i lęku','Zaburzenia świadomości','Neuropsychiatria – płaty mózgu','Neuroprzekaźniki','Wywiad psychiatryczny','Badanie stanu psychicznego'];

/* ---------- lekcje ---------- */
const LESSONS=[
{s:'Wstęp do psychopatologii',lead:'Zanim nazwiesz objaw, ustal, czy to przesadzona, ale zrozumiała reakcja, czy coś zupełnie nowego. To jedno rozróżnienie porządkuje całą psychopatologię.',
 c:[['Trzy wymiary życia psychicznego','Poznawczy (spostrzeganie, pamięć, myślenie, intelekt), emocjonalno-motywacyjny (uczucia, napęd, wola) i wykonawczy (ruch i działanie). Moduły tej ścieżki idą w tej kolejności.'],
 ['Objaw a zespół','Objaw to najprostsze zaburzenie jednej funkcji, np. urojenie. Zespół to grupa objawów występujących razem, np. zespół maniakalny.'],
 ['Objawy homonomiczne','Ilościowa zmiana naturalnej reakcji: smutek przechodzi w depresję reaktywną, ostrożność w fobię. Da się je zrozumieć z historii życia i osobowości pacjenta.'],
 ['Objawy heteronomiczne','Jakościowo nowe zjawiska bez odpowiednika w zdrowiu: omamy, urojenia, zaburzenia formalne myślenia, katatonia. Są obce dotychczasowej osobowości i wynikają z procesu chorobowego.'],
 ['Mechanizm','Homonomiczne: stresor → nasilona fizjologiczna reakcja. Heteronomiczne: proces endogenny albo organiczne uszkodzenie mózgu.'],
 ['Po co to rozróżnienie?','Pokazuje, czy objaw jest „zrozumiały psychologicznie”, czy sygnalizuje psychozę lub chorobę mózgu, która wymaga pilnej diagnostyki.']],w:['p_homo']},
{s:'Zaburzenia spostrzegania',lead:'Spostrzeganie to dwa sądy: czy coś istnieje i co to jest. Każde zaburzenie psuje jeden z nich – i od tego zależy, jak je nazwiesz.',
 c:[['Sąd realizujący i klasyfikujący','Realizujący odpowiada na pytanie „czy to istnieje?”, klasyfikujący – „co to jest?”.'],
 ['Pareidolie','Widzenie kształtów w bezpostaciowych bodźcach (zwierzęta w chmurach). Pacjent wie, że to gra wyobraźni.'],
 ['Iluzje','Bodziec istnieje, ale zostaje źle sklasyfikowany (cień wzięty za człowieka). Bywają fizjologiczne, np. ze zmęczenia.'],
 ['Omamy','Spostrzeżenie bez bodźca z pełnym przekonaniem o jego realności: brak krytycyzmu, perswazja nie działa. Słuchowe są typowe przy jasnej świadomości, wzrokowe i sceniczne – przy zaburzonej. Obrazowanie mózgu zleca się przy podejrzeniu przyczyny organicznej – nie rutynowo w pierwszym epizodzie psychozy (NICE).'],
 ['Halucynoidy','Spostrzeżenie bez bodźca, ale z zachowanym krytycyzmem, np. mroczki w aurze migrenowej.'],
 ['Pseudohalucynacje','Doznanie rzutowane tam, dokąd zmysły nie sięgają: „głos w głowie”, w brzuchu, z kosmosu. Typowe dla psychoz ze spektrum schizofrenii.'],
 ['Omamy z ciała','Cenestetyczne – dziwaczne doznania z narządów lub skóry („wędrujące jelita”). Kinestetyczne – odczucie ruchu mimo bezruchu.'],
 ['Objawy majaczenia drżennego','Omamy wywołane sugestią: Liepmanna (ucisk gałek ocznych), Reichardta (czytanie z czystej kartki), Aschaffenburga (rozmowa przez wyłączony telefon), nawlekanie nieistniejącej nitki.'],
 ['Agnozja, afazja, apraksja','Agnozja – nierozpoznawanie mimo sprawnego zmysłu (wzrokowa – płat potyliczny; prozopagnozja – twarze). Afazja Wernickego – nie rozumie, mówi płynnie; Broki – rozumie, mówi z trudem. Apraksja – brak celowych ruchów bez niedowładu.'],
 ['Depersonalizacja i derealizacja','„Ja się zmieniam” albo „świat się zmienił” – poczucie obcości siebie lub otoczenia. Należą do zaburzeń dysocjacyjnych.']],w:['p_perc']},
{s:'Zaburzenia pamięci',lead:'Pamięć to magazyny o różnej pojemności i trwałości. Zaburzenia są ilościowe (luki) albo jakościowe (zniekształcone lub wytworzone wspomnienia).',
 c:[['Magazyny pamięci','Sensoryczna (ok. 1 s) → krótkotrwała, czyli operacyjna („RAM”) → długotrwała o nieograniczonej pojemności, której zapis wymaga uwagi.'],
 ['Deklaratywna i proceduralna','Deklaratywną da się opisać słowami: epizodyczna („pamiętam, że…”) i semantyczna („wiem, że…”). Proceduralna to wyuczone ruchy i nawyki, działa automatycznie.'],
 ['Amnezja','Luka pamięciowa: wsteczna (przed zdarzeniem), śródczesna albo następcza. Przyczyny: uszkodzenie mózgu, zespół Korsakowa, zaburzenia świadomości.'],
 ['Ekmnezja','Pamięć bieżąca zawodzi, dawne wspomnienia zostają, więc pacjent żyje przeszłością – idzie do pracy, której nie ma od 30 lat.'],
 ['Allomnezje','Zniekształcenia prawdziwych wspomnień: iluzje pamięci (pod wpływem emocji, zwykle korygowalne), kryptomnezje (cudze wspomnienie wzięte za własny pomysł), złudzenia utożsamiające (déjà vu, jamais vu).'],
 ['Pseudomnezje','Wspomnienia całkowicie wytworzone. Konfabulacje wypełniają luki, są zmienne i podatne na sugestię (zespół Korsakowa). Omamy pamięci to urojenia rzutowane w przeszłość – stałe i niekorygowalne.']],w:['p_mem']},
{s:'Zaburzenia myślenia',lead:'Oceniasz dwie rzeczy: co pacjent myśli (treść) i jak myśli (forma i tok). Urojenia zaburzają treść, rozkojarzenie – formę.',
 c:[['Urojenia','Fałszywe przekonania, których nie podziela otoczenie i których nie zmieniają oczywiste dowody. Dla chorego są oczywiste.'],
 ['Treść urojeń','Prześladowcze, odnoszące, oddziaływania, nasyłania i zabierania myśli, odsłonięcia myśli, błędnego utożsamiania (zespół Capgrasa – bliski zastąpiony sobowtórem), niewierności (paranoja alkoholowa), somatyczne, erotyczne, wielkościowe, depresyjne.'],
 ['Struktura urojeń','Paranoiczne – usystematyzowane i pozornie logiczne. Paranoidalne – dziwaczne, niemożliwe, niepowiązane. Oniryczne – jak sen, z poczuciem udziału. Inkoherentne – bez spójności.'],
 ['Wysycenie emocjonalne','Syntymiczne (zgodne z nastrojem), paratymiczne (niezgodne), atymiczne (bez uczuć), katatymiczne (życzeniowe).'],
 ['Myśli nadwartościowe i obsesje','Nadwartościowe – dominujące, sztywne przekonanie (np. o otyłości w anoreksji), ale nie absurdalne. Obsesje – natrętne, niechciane myśli rozpoznawane jako własne, którym chory się opiera; często z kompulsjami (OCD).'],
 ['Tok myślenia','Spowolnienie aż do zahamowania, przyspieszenie aż do gonitwy myśli, otamowanie – nagłe urwanie wątku, mantyzm – natłok myśli.'],
 ['Forma wypowiedzi','Perseweracje, drobiazgowość, uskokowość, werbigeracje, echolalia, alogia, mutyzm.'],
 ['Myślenie paralogiczne','Metonimie („aparat kroczący”), neologizmy („głowoserce”), myślenie magiczne, symboliczne, katatymiczne i dereistyczne.'],
 ['Rozkojarzenie i nieskładność','Rozkojarzenie – zdania poprawne, ale razem bez sensu; w skrajnej postaci sałata słowna. Nieskładność – rozpada się także gramatyka, zwykle przy zaburzeniach świadomości.']],w:['p_delus','p_speech']},
{s:'Zaburzenia intelektu',lead:'Inteligencję mierzy się dziś, porównując wynik z rówieśnikami: średnia 100, odchylenie standardowe 15.',
 c:[['Definicja','Zdolność przystosowania się do zmian dzięki dostrzeganiu abstrakcyjnych relacji, korzystaniu z doświadczeń i kontroli nad procesami poznawczymi.'],
 ['Rodzaje','Płynna – wrodzona, część tych zdolności słabnie już po ok. 18. roku życia. Skrystalizowana – wyuczona wiedza, zmienia się z doświadczeniem. Emocjonalna – rozumienie emocji swoich i cudzych.'],
 ['Historia pomiaru','Binet i Simon (1905) – pierwszy standaryzowany test, oceniał wiek umysłowy. Stern (1912) – IQ = WU / WŻ × 100, użyteczny tylko u dzieci.'],
 ['Wechsler i IQ dewiacyjny','Skale WAIS (dorośli) i WISC (dzieci) mają część słowną i bezsłowną. Wynik porównuje się z grupą wiekową – to dziś złoty standard.'],
 ['Niepełnosprawność intelektualna','Dotyczy 1–3% populacji. Skrypt dzieli ją na lżejszą (lekką) i głębszą (umiarkowaną, znaczną, głęboką).']],w:['p_iq']},
{s:'Zaburzenia aktywności ruchowej i woli',lead:'Patrz, jak pacjent się porusza i czy potrafi zacząć działanie. Katatonia to najbardziej wyrazisty przykład zaburzeń ruchu.',
 c:[['Zmiany ilościowe','Agitacja – chaotyczne pobudzenie z napięciem. Spowolnienie – mniej ruchów i mimiki. Stupor – pacjent przytomny, ale nieruchomy i niemy.'],
 ['Zespół katatoniczny','Hipokinetyczny (osłupienie, mutyzm) albo hiperkinetyczny (pobudzenie). Może mieć przyczynę somatyczną, nie tylko psychiatryczną.'],
 ['Katalepsja ≠ katapleksja','Katalepsja – giętkość woskowata, nadana pozycja zostaje. Katapleksja – nagły spadek napięcia z upadkiem przy pełnej świadomości, wyzwalany emocjami (narkolepsja).'],
 ['Dziwaczne ruchy','Stereotypie (mechaniczne powtarzanie), manieryzmy (dziwne gesty), posturyzmy (aktywnie przyjmowane dziwne pozy), grymasy, echopraksja (naśladowanie ruchów).'],
 ['Negatywizm i automatyzm nakazowy','Negatywizm bierny – nie wykonuje poleceń; czynny – robi odwrotnie. Automatyzm nakazowy – bezkrytycznie wykonuje każde polecenie.'],
 ['Aktywność złożona','Obniżona w depresji i katatonii, podwyższona w manii. Odhamowanie – utrata kontroli nad impulsami i normami. Kompulsje – przymusowe czynności w odpowiedzi na obsesje.'],
 ['Wola','Awolicja – nie potrafi zacząć i utrzymać działania. Abulia – bezczynność, brak chęci. Ambitendencja – sprzeczne dążenia blokują decyzję.']],w:['p_cata']},
{s:'Zaburzenia emocji i lęku',lead:'Nastrój to klimat, afekt to pogoda. Sprawdzasz też, czy emocja pasuje do tego, o czym pacjent mówi.',
 c:[['Nastrój i afekt','Nastrój – stan długotrwały (eutymia = nastrój wyrównany). Afekt – stan bieżący, w zdrowiu żywy i dostosowany.'],
 ['Anhedonia','Utrata zdolności przeżywania przyjemności z tego, co dotąd cieszyło.'],
 ['Dostosowanie emocji','Syntymia – mowa, zachowanie i emocje są spójne. Paratymia – emocja niepasująca do treści (śmiech przy opowieści o śmierci). Katatymia – emocje życzeniowo przekształcają przeżycia.'],
 ['Ekspresja','Hipertymia – nadmierna ekspresja. Atymia (hipotymia) – afekt blady, pusty, chłodny, np. w schizofrenii.'],
 ['Lepkość i zaleganie','Lepkość – pacjent nie umie oderwać się od emocji w danej rozmowie. Zaleganie – emocja trwa z tą samą siłą długo po bodźcu.'],
 ['Strach a lęk','Strach – wobec realnego, obecnego zagrożenia. Lęk – wobec spodziewanego. Lęk jest patologiczny, gdy jest silniejszy, dłuższy i nieadekwatny do bodźca.'],
 ['Postacie lęku','Wolnopłynący (bez źródła), uogólniony (wiele codziennych spraw), paniczny (nagły atak z objawami z ciała), fobia (konkretny obiekt i unikanie go).']],w:['p_aff']},
{s:'Zaburzenia świadomości',lead:'Najpierw ustal, czy świadomość jest jasna. Zaburzenia ilościowe obniżają przytomność, jakościowe zmieniają sposób przeżywania świata.',
 c:[['Orientacja','Autopsychiczna – kim jestem. Allopsychiczna – gdzie i kiedy jestem. W zaburzeniach świadomości zwykle pierwsza psuje się allopsychiczna.'],
 ['Zaburzenia ilościowe','Somnolencja – senność, rozmowa wymaga silnych bodźców. Sopor – reakcja tylko na ból. Śpiączka – brak reakcji nawet na najsilniejsze bodźce.'],
 ['Przymglenie','Najłagodniejsze: mniej jasności i orientacji allopsychicznej – „chodzenie we mgle”.'],
 ['Zmącenie i zawężenie','Zmącenie – zniekształcone spostrzeganie, iluzje i omamy, utrudniony kontakt, niepamięć fragmentaryczna. Zawężenie – tunelowe pole uwagi, kontakt niemożliwy, całkowita niepamięć.'],
 ['Majaczenie (delirium)','Orientacja allopsychiczna zaburzona, autopsychiczna zachowana. Przebieg falujący z nasileniem w nocy, żywe omamy wzrokowe, lęk, bezsenność. Klasyczny przykład: 3. doba po odstawieniu alkoholu.'],
 ['Stan pomroczny','Nagły i głęboki, z zachowaniem pozornie celowym (chodzi, ubiera się, prowadzi auto) i całkowitą niepamięcią. Po urazie, upojeniu patologicznym albo napadzie padaczkowym.'],
 ['Splątanie','Głębokie zaburzenia orientacji auto- i allopsychicznej z gonitwą myśli i pobudzeniem. Postać amentywna – brak kontaktu, bezładne miotanie się, stan bardzo ciężki.']],w:['p_loc']},
{s:'Neuropsychiatria – płaty mózgu',lead:'Każdy płat ma swoje funkcje i swoje objawy uszkodzenia. Kliknij w mózg poniżej, żeby je zobaczyć.',
 c:[['Pola Brodmanna i rzędy kory','Kora I-rzędowa odbiera bodźce danego zmysłu, II-rzędowa składa je w całość (gnozja – jej uszkodzenie daje agnozję), III-rzędowa łączy różne zmysły i złożone funkcje (płat czołowy i styk ciemieniowo-skroniowo-potyliczny).'],
 ['Płat czołowy','Ok. 1/3 kory. Kora ruchowa (niedowład, apraksja) i kora przedczołowa: nadoczodołowa – zachowanie, brzuszno-przyśrodkowa – emocje, grzbietowo-boczna – planowanie. Uszkodzenie podstawy daje odhamowanie i morię, wypukłości – apatię i abulię.'],
 ['Płat skroniowy','Kora słuchowa (obustronne uszkodzenie – głuchota korowa), ośrodek Wernickego, hipokamp (pamięć). Obustronne uszkodzenie daje zespół Klüvera-Bucy’ego.'],
 ['Płat ciemieniowy','Czucie, orientacja w przestrzeni, rozumienie symboli. Uszkodzenie: astereognozja, anozognozja (półkula niedominująca), apraksja konstrukcyjna, zespół Gerstmanna (półkula dominująca).'],
 ['Płat potyliczny','Widzenie. Uszkodzenie: agnozja wzrokowa i barw, niedowidzenie połowicze jednoimienne, ślepota korowa.'],
 ['Układ limbiczny i wyspa','Hipokamp – pamięć i neurogeneza (pobudza ją nauka i leki przeciwdepresyjne, hamuje stres). Ciało migdałowate – strach, złość, agresja. Wyspa – smak i regulacja autonomiczna.'],
 ['Międzymózgowie, pień i móżdżek','Wzgórze filtruje bodźce, podwzgórze reguluje głód, temperaturę i rytm dobowy. Istota czarna (dopamina), miejsce sinawe (noradrenalina), jądra szwu (serotonina), twór siatkowaty (czuwanie). Móżdżek – chód, równowaga, adiadochokineza. Triada Hakima: otępienie, zaburzenia chodu, nietrzymanie moczu.']],w:['p_lobes']},
{s:'Neuroprzekaźniki',lead:'Leki psychiatryczne działają przez neuroprzekaźniki. Gdy zrozumiesz cztery szlaki dopaminowe, zrozumiesz też objawy niepożądane neuroleptyków.',
 c:[['Pobudzające i hamujące','Skrypt wymienia jako pobudzające dopaminę, noradrenalinę, serotoninę, acetylocholinę, glutaminian i histaminę, a jako hamujące – GABA i glicynę.'],
 ['Dopamina','Ruch, nagroda, funkcje poznawcze. Nadmiar w szlaku mezolimbicznym → objawy pozytywne; niedobór w mezokortykalnym → objawy negatywne; nigrostriatalny → parkinsonizm; guzkowo-lejkowy → prolaktyna.'],
 ['Noradrenalina i serotonina','Noradrenalina z miejsca sinawego: nastrój, czuwanie, funkcje poznawcze. Serotonina z jąder szwu: nastrój, lęk, stres (przez CRH), sen. Projekcje zstępujące obu modulują ból. Na tych układach działają SSRI i SNRI.'],
 ['Acetylocholina','Jądro Meynerta i jądra przegrody – pamięć; pień mózgu – sen i czuwanie. W chorobie Alzheimera ubywa neuronów cholinergicznych.'],
 ['Glutaminian','Główny przekaźnik pobudzający (receptory NMDA, AMPA, mGlu): plastyczność, pamięć, uczenie się. Jego nadmiar zabija neurony (ekscytotoksyczność) – w udarze, chorobach neurozwyrodnieniowych, urazach.'],
 ['Histamina i GABA','Histamina z podwzgórza – czuwanie (stąd senność po neuroleptykach o działaniu przeciwhistaminowym). GABA – działanie przeciwdrgawkowe, przeciwlękowe i nasenne; obniżone w schizofrenii, zaburzeniach lękowych i ChAD.']],w:['p_dopa']},
{s:'Wywiad psychiatryczny',lead:'Dobry wywiad psychiatryczny to rozmowa, a nie przesłuchanie. Ma stałą kolejność, dzięki której niczego nie pominiesz.',
 c:[['Zasady rozmowy','Przedstaw się, wyjaśnij cel, poproś o zgodę, przypomnij o tajemnicy lekarskiej. Zadawaj pytania otwarte i niesugerujące. Urojeń nie potwierdzaj, ale też ich nie obalaj.'],
 ['Dokumentacja','Zapisuj w 3. osobie („pacjent podaje, że…”) albo dosłownym cytatem. Nie nazywaj objawów przedwcześnie.'],
 ['Wywiad od osób trzecich','Kluczowy przy zaburzeniach świadomości, po urazie i pod wpływem substancji. Rodzina, znajomi, personel, policja – i zawsze dokumentacja medyczna.'],
 ['Obserwacja','Pierwsze wrażenie, wygląd i higiena, sygnały niewerbalne, mimika a nastrój, sposób mówienia, zachowanie, stosunek do badającego.'],
 ['Życiorys','Dane podstawowe, rodzina (choroby psychiczne, uzależnienia, samobójstwa), rozwój, szkoła, praca, związki, konflikty z prawem – bez utrwalania przyznania się do winy.'],
 ['Osobowość przedchorobowa i choroby','Jaki był pacjent przed chorobą. Choroby somatyczne: urazy głowy, padaczka, tarczyca, zatrucia. U kobiet – miesiączki, porody, poronienia.'],
 ['Substancje','Ilość i rodzaj alkoholu, picie „na klina”, tolerancja, ciągi, utrata kontroli, objawy odstawienne, okresy niepamięci, izba wytrzeźwień.'],
 ['Obecna choroba','Pierwsze objawy, przebieg (remisje i nawroty), leczenie i jego przestrzeganie, hospitalizacje, obecne pogorszenie.']],w:['p_interview']},
{s:'Badanie stanu psychicznego',lead:'To „badanie fizykalne” psychiatry: od orientacji, przez pamięć i nastrój, po myśli samobójcze i treść myślenia.',
 c:[['Orientacja','Autopsychiczna – dane osobowe. Allopsychiczna – pełna data, a przy błędzie osobno rok, miesiąc, dzień; miejsce, oddział, piętro.'],
 ['Pamięć i uwaga','Trzy słowa (jabłko, telefon, rzeka), zadanie rozpraszające 100 − 7, odtworzenie słów. Uwaga: czy trzeba powtarzać pytania, czy obejrzy cały film, czy pamięta czytany tekst.'],
 ['Myślenie abstrakcyjne','Definicje, podobieństwa (krokodyl i niedźwiedź), różnice (krzesło i fotel), interpretacja przysłów.'],
 ['Nastrój, lęk, napęd','Pytaj o nastrój i okresy podwyższonego nastroju, objawy somatyczne lęku, codzienną aktywność, sen i apetyt (masa ciała, objadanie się, wymioty).'],
 ['Myśli samobójcze','Zapytaj wprost: myśli, plan, wcześniejsze próby, motywy, hospitalizacje i czynniki chroniące – co powstrzymuje pacjenta.'],
 ['Treść i forma myślenia','Urojenia odnoszące, odsłonięcia i oddziaływania myśli, błędnego utożsamiania; obsesje i kompulsje; tok i tempo myśli.'],
 ['Spostrzeganie','Czy słyszy głosy, gdy nikogo nie ma; kto mówi, co mówi, skąd dochodzi głos – z zewnątrz czy z głowy.'],
 ['Utrudniony kontakt','Proste pytania, gest potwierdzenia, propozycja pisania; polecenia: spójrz, podaj rękę, zamknij oczy, wysuń język. Oceń negatywizm.']],w:['p_mse','p_suic']}
];

const NUMX={
'Wstęp do psychopatologii':[['3','wymiary życia psychicznego','poznawczy, emocjonalno-motywacyjny i wykonawczy'],['2','rodzaje objawów','homonomiczne (zmiana ilościowa) i heteronomiczne (zjawisko jakościowo nowe)']],
'Zaburzenia spostrzegania':[['2','sądy w spostrzeganiu','realizujący („czy to istnieje?”) i klasyfikujący („co to jest?”)'],['4','objawy sugestii w delirium tremens','Liepmanna, Reichardta, Aschaffenburga, nawlekanie nitki'],['1.','badanie przy omamach','obrazowanie mózgu – najpierw wyklucz przyczynę organiczną']],
'Zaburzenia pamięci':[['ok. 1 s','pamięć sensoryczna','tyle trwa najkrótszy magazyn, zanim informacja trafi dalej'],['3','cechy konfabulacji','wypełniają luki, mają zmienną treść, są podatne na sugestię'],['30 lat','typowa ekmnezja','pacjent żyje czasem sprzed dekad, bo nie zapisuje bieżących zdarzeń']],
'Zaburzenia myślenia':[['4','struktury urojeń','paranoiczne, paranoidalne, oniryczne, inkoherentne (+ proste)'],['4','wysycenie emocjonalne','syntymiczne, paratymiczne, atymiczne, katatymiczne'],['3','typowe w schizofrenii','rozkojarzenie, otamowanie, alogia']],
'Zaburzenia intelektu':[['100','średni IQ','w IQ dewiacyjnym wynik porównuje się z grupą wiekową'],['15','odchylenie standardowe','ok. 68% ludzi ma IQ między 85 a 115'],['1–3%','niepełnosprawność intelektualna','odsetek populacji'],['1905 · 1912','Binet-Simon · Stern','pierwszy test inteligencji · wprowadzenie pojęcia IQ']],
'Zaburzenia aktywności ruchowej i woli':[['2','postacie katatonii','hipokinetyczna (osłupienie) i hiperkinetyczna (pobudzenie)'],['2','rodzaje negatywizmu','bierny (nie robi) i czynny (robi odwrotnie)']],
'Zaburzenia emocji i lęku':[['klimat','nastrój','stan długotrwały'],['pogoda','afekt','stan bieżący'],['4','postacie lęku','wolnopłynący, uogólniony, paniczny, fobia']],
'Zaburzenia świadomości':[['3','stopnie ilościowe','somnolencja → sopor → śpiączka'],['noc','majaczenie','objawy falują i nasilają się wieczorem i w nocy'],['3. doba','delirium tremens','typowy czas po odstawieniu alkoholu (przykład ze skryptu)']],
'Neuropsychiatria – płaty mózgu':[['1/3','kory','tyle zajmują płaty czołowe – największe w mózgu'],['4','zespół Gerstmanna','agnozja palców, agrafia, dyskalkulia, zaburzenie rozróżniania prawo-lewo'],['3','triada Hakima','otępienie, zaburzenia chodu, nietrzymanie moczu']],
'Neuroprzekaźniki':[['4','szlaki dopaminowe','mezolimbiczny, mezokortykalny, nigrostriatalny, guzkowo-lejkowy'],['2','przekaźniki hamujące','GABA i glicyna'],['NMDA · AMPA','receptory glutaminianu','jonotropowe; ich nadmierne pobudzenie daje ekscytotoksyczność']],
'Wywiad psychiatryczny':[['3. osoba','dokumentacja','„pacjent podaje, że…” albo dosłowny cytat'],['0','przyznań do winy w dokumentacji','pytając o konflikty z prawem, nie utrwalamy przyznania się']],
'Badanie stanu psychicznego':[['3','słowa do zapamiętania','jabłko, telefon, rzeka'],['100 − 7','zadanie rozpraszające','93, 86, 79, 72, 65'],['6','pytań o samobójstwo','od sensu życia, przez myśli i plan, po czynniki chroniące']]
};
const WINTRO={
p_homo:'Przeczytaj opis i zdecyduj: to przesadzona, ale zrozumiała reakcja (homonomiczny) czy zjawisko zupełnie nowe (heteronomiczny)?',
p_perc:'Odpowiedz na trzy pytania o to, co przeżywa pacjent. Schemat sam doprowadzi Cię do właściwej nazwy objawu.',
p_mem:'Każdy opis to inne zaburzenie pamięci. Wybierz nazwę, a zobaczysz uzasadnienie.',
p_delus:'Przełączaj struktury urojeń. Paski pokazują, jak bardzo urojenie jest uporządkowane i na ile jego treść mogłaby być prawdziwa.',
p_speech:'Oto wypowiedzi pacjentów. Rozpoznaj zaburzenie formy myślenia.',
p_iq:'Przesuń suwak. Krzywa pokazuje, jaki odsetek rówieśników ma niższy wynik. Niżej możesz policzyć iloraz Sterna.',
p_cata:'Dwa podobne słowa, dwa przeciwne zjawiska. Przełącz i porównaj.',
p_aff:'Czy emocja pasuje do treści wypowiedzi? Nazwij to, co widzisz u pacjenta.',
p_loc:'Wybierz stan świadomości i porównaj kontakt, orientację, omamy i pamięć po epizodzie.',
p_lobes:'Kliknij płat, móżdżek albo pień mózgu, żeby zobaczyć jego funkcje i objawy uszkodzenia.',
p_dopa:'Wybierz szlak dopaminowy. Zobaczysz, skąd dokąd biegnie, za co odpowiada i co robi z nim neuroleptyk blokujący receptory D2.',
p_interview:'Przejdź wywiad krok po kroku – w kolejności ze skryptu, z przykładowymi pytaniami.',
p_mse:'Wykonaj sam test pamięci z badania stanu psychicznego: zapamiętaj trzy słowa, policz 100 − 7 i spróbuj je odtworzyć.',
p_suic:'Pytania o myśli samobójcze zadaje się stopniowo, od ogólnych do konkretnych. Kliknij „Dalej”, żeby zobaczyć kolejne.'
};

/* ---------- widżety ---------- */
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const seg=(opts,cur)=>`<div class="seg" role="group">${opts.map(([v,t])=>`<button data-v="${v}" aria-pressed="${String(v)===String(cur)}">${t}</button>`).join('')}</div>`;
function sorter(el,cats,items){
 let order=sh(items),i=0,ok=0,done=false;
 const r=()=>{
  if(i>=order.length){el.innerHTML=`<div class="srt"><p class="big">${ok} z ${order.length} trafnie</p><p>${ok===order.length?'Bezbłędnie!':'Wróć do tekstu powyżej i spróbuj jeszcze raz.'}</p><button class="sec" type="button">Jeszcze raz</button></div>`;el.querySelector('button').onclick=()=>{order=sh(items);i=0;ok=0;r()};return}
  const [t,k,w]=order[i];done=false;
  el.innerHTML=`<div class="srt"><div class="srth"><small>${i+1} z ${order.length}</small><small>trafnie: ${ok}</small></div><p class="srtq">${t}</p><div class="seg">${cats.map(([c,l])=>`<button type="button" data-c="${c}">${l}</button>`).join('')}</div><div class="srtf" aria-live="polite"></div></div>`;
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(done)return;done=true;const g=b.dataset.c===k;if(g)ok++;
   b.classList.add(g?'okb':'nob');if(!g)el.querySelector(`[data-c="${k}"]`).classList.add('okb');
   el.querySelector('.srtf').innerHTML=`<p><b class="${g?'okc':'badc'}">${g?'Dobrze.':'Nie tym razem.'}</b> ${w}</p><button class="pri" type="button">${i+1<order.length?'Dalej →':'Wynik →'}</button>`;
   const n=el.querySelector('.srtf button');n.onclick=()=>{i++;r()};n.focus()})};
 r();
}
function stepper(el,steps){
 let i=0;const r=()=>{const [t,d]=steps[i];
  el.innerHTML=`<div class="stp"><div class="stpd">${steps.map((_,j)=>`<i class="${j<i?'d':j===i?'n':''}"></i>`).join('')}</div><small>Krok ${i+1} z ${steps.length}</small><h4>${t}</h4><div class="stpb">${d}</div><div class="row"><button class="sec" type="button" data-a="-1" ${i?'':'disabled'}>← Wstecz</button><button class="pri" type="button" data-a="1" ${i<steps.length-1?'':'disabled'}>Dalej →</button></div></div>`;
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(steps.length-1,i+ +b.dataset.a));r()})};r();
}
const W={};
W.p_homo={t:'Homonomiczny czy heteronomiczny?',f(el){sorter(el,[['ho','homonomiczny'],['he','heteronomiczny']],[
 ['Po śmierci męża pacjentka od miesięcy jest smutna, płacze i wraca myślami do wspólnych lat.','ho','To zrozumiała reakcja na stratę, tylko nasilona – depresja reaktywna.'],
 ['Wcześniej zdrowy mężczyzna słyszy głos, który komentuje każdą jego czynność.','he','Omamy nie mają odpowiednika w zdrowym życiu psychicznym – zjawisko jakościowo nowe.'],
 ['Po wypadku samochodowym kierowca boi się wsiąść do auta.','ho','Lęk ma zrozumiałą przyczynę i jest nasiloną naturalną reakcją – fobia po wypadku.'],
 ['Pacjent jest przekonany, że jego myśli są nadawane w radiu.','he','Urojenie odsłonięcia myśli – objaw heteronomiczny.'],
 ['Osoba od zawsze pedantyczna i sumienna zaczyna wielokrotnie sprawdzać, czy zamknęła drzwi.','ho','Objawy OCD wyrastają tu z przedchorobowych cech anankastycznych – są dla osobowości „zrozumiałe”.'],
 ['Pacjent godzinami tkwi w dziwacznej, nieruchomej pozycji.','he','Objawy katatoniczne są jakościowo nowe – heteronomiczne.'],
 ['Pacjent tworzy nowe słowa, zrozumiałe tylko dla niego.','he','Neologizmy to zaburzenie formalne myślenia – objaw heteronomiczny.']])}};
W.p_perc={t:'Jak nazwać to, co pacjent widzi lub słyszy?',f(el){
 const a={};const r=()=>{
  const Q=[['bodziec','Czy w otoczeniu jest realny bodziec (przedmiot, dźwięk, cień)?',[['t','tak'],['n','nie']]]];
  if(a.bodziec==='t')Q.push(['wie','Czy pacjent wie, że kształt to tylko gra wyobraźni?',[['t','tak, wie'],['n','nie – bierze go za coś innego']]]);
  if(a.bodziec==='n')Q.push(['kryt','Czy pacjent wie, że to nie jest rzeczywiste (krytycyzm)?',[['t','tak'],['n','nie, jest pewien']]]);
  if(a.bodziec==='n'&&a.kryt==='n')Q.push(['gdzie','Gdzie pacjent umiejscawia doznanie?',[['z','na zewnątrz, w przestrzeni'],['w','wewnątrz ciała lub w niemożliwym miejscu']]]);
  let res=null;
  if(a.bodziec==='t'&&a.wie==='t')res=['Pareidolia','Pacjent widzi kształty w bezpostaciowym bodźcu i traktuje je jako grę wyobraźni (zwierzęta w chmurach).','eye'];
  if(a.bodziec==='t'&&a.wie==='n')res=['Iluzja (złudzenie)','Bodziec jest, ale zostaje błędnie sklasyfikowany – np. cień wzięty za sylwetkę. Może być fizjologiczna (zmęczenie).','eye'];
  if(a.bodziec==='n'&&a.kryt==='t')res=['Halucynoid (parahalucynacja)','Brak bodźca, ale krytycyzm zachowany – np. mroczki w aurze migrenowej.','eye'];
  if(a.gdzie==='z')res=['Omam (halucynacja)','Brak bodźca i pełne przekonanie o realności. Słuchowe – częste przy jasnej świadomości, wzrokowe – przy zaburzonej. Zleć badanie obrazowe mózgu.','ear'];
  if(a.gdzie==='w')res=['Pseudohalucynacja','Doznanie rzutowane do wnętrza ciała („głos w głowie”) lub w niemożliwą przestrzeń – typowe dla psychoz ze spektrum schizofrenii.','ear'];
  el.innerHTML=`<div class="wg"><div class="g">${ART.svg(res?res[2]:'eye',undefined,'wil')}</div><div>${Q.map(([k,q,o])=>`<div class="pq"><b>${q}</b><div class="seg" data-k="${k}">${o.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${a[k]===v}">${t}</button>`).join('')}</div></div>`).join('')}${res?`<p class="big">${res[0]}</p><p>${res[1]}</p><button class="lnk" type="button" id="pReset">Zacznij od nowa</button>`:'<p class="note">Wybierz odpowiedź.</p>'}</div></div>`;
  el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{const k=b.parentNode.dataset.k,i=Q.findIndex(q=>q[0]===k);for(const q of Q.slice(i+1))delete a[q[0]];a[k]=b.dataset.v;if(k==='bodziec'){delete a.wie;delete a.kryt;delete a.gdzie}if(k==='kryt')delete a.gdzie;r()});
  const x=el.querySelector('#pReset');if(x)x.onclick=()=>{for(const k in a)delete a[k];r()}};r()}};
W.p_mem={t:'Rozpoznaj zaburzenie pamięci',f(el){sorter(el,[['k','konfabulacja'],['o','omam pamięci'],['e','ekmnezja'],['kr','kryptomnezja'],['u','złudzenie utożsamiające']],[
 ['Pacjent z zespołem Korsakowa za każdym razem inaczej opowiada, co robił wczoraj.','k','Zmienna treść, która wypełnia lukę pamięciową – konfabulacja.'],
 ['Pacjentka od lat niezmiennie twierdzi, że w dzieciństwie porwali ją kosmici; żadne dowody jej nie przekonują.','o','Stałe, niekorygowalne „wspomnienie”, które nie wypełnia luki – omam pamięci, czyli urojenie rzutowane w przeszłość.'],
 ['Emerytowany kolejarz wychodzi rano „na zmianę” na dworzec, na którym pracował 30 lat temu.','e','Bieżąca pamięć zawodzi, dawna zostaje – pacjent traktuje przeszłość jak teraźniejszość.'],
 ['Autor publikuje „swój” wiersz, który w rzeczywistości przeczytał wiele lat temu.','kr','Nieuświadomione wspomnienie wzięte za własny pomysł – nieświadomy plagiat.'],
 ['Wchodzisz pierwszy raz do kawiarni i masz silne wrażenie, że już tu byłeś.','u','Nowa sytuacja odbierana jako znana – déjà vu.'],
 ['Po sugestii lekarza pacjent chętnie „przypomina sobie” wczorajszą wizytę w kinie, której nie było.','k','Podatność na sugestię to cecha konfabulacji, nie omamów pamięci.'],
 ['Znana od lat ulica nagle wydaje się zupełnie obca.','u','Znana sytuacja odbierana jako nowa – jamais vu.']])}};
W.p_delus={t:'Struktura urojeń',f(el){const D={pr:['Proste',2,3,'„Słyszę głos, więc ktoś musiał mi wszczepić nadajnik.”','Pojedyncze, mało rozbudowane – proste wyjaśnienie innego objawu, np. omamu.'],
 pa:['Paranoiczne',5,4,'„Szef od lat zbiera na mnie haki: przekłada moje dokumenty, zmienia hasła, a koledzy mu w tym pomagają.”','Usystematyzowane, spójne z osobowością i pozornie logiczne. Treść mogłaby być prawdziwa – i to utrudnia rozpoznanie.'],
 pd:['Paranoidalne',1,1,'„Kosmici z Wenus sterują moją wątrobą przez sygnalizację świetlną.”','Nieusystematyzowane, dziwaczne, niemożliwe, oderwane od osobowości i realiów życia. Typowe dla schizofrenii.'],
 on:['Oniryczne',1,1,'„Wszędzie płonie, trwa wojna, muszę uratować świat!”','Niekonsekwentne, przeżywane jak sen z poczuciem aktywnego udziału – zwykle przy zaburzonej świadomości.'],
 in:['Inkoherentne',0,0,'„Wątroba króla, zielony wtorek, poczta mnie zjadła.”','Brak jakiejkolwiek spójności, absurdalne wypowiedzi.']};
 const bar=(n,l)=>`<div class="br"><span>${l}</span><i style="--w:${n*20}%"></i><b>${n}/5</b></div>`;
 const r=k=>{const [t,s,p,q,d]=D[k];el.innerHTML=`${seg(Object.entries(D).map(([k,v])=>[k,v[0]]),k)}<blockquote class="pquote">${q}</blockquote><div class="bars wide">${bar(s,'Usystematyzowanie')}${bar(p,'Prawdopodobna treść')}</div><p><b>${t}.</b> ${d}</p>`;el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>r(b.dataset.v))};r('pa')}};
W.p_speech={t:'Co słyszysz w wypowiedzi pacjenta?',f(el){sorter(el,[['ot','otamowanie'],['pe','perseweracje'],['we','werbigeracje'],['ec','echolalia'],['ne','neologizm'],['me','metonimia'],['ro','rozkojarzenie'],['us','uskokowość']],[
 ['„Wczoraj poszedłem do… (długa cisza) …nie wiem, co chciałem powiedzieć.”','ot','Nagłe zatrzymanie sprawnie biegnącego wątku – otamowanie, typowe w schizofrenii.'],
 ['Lekarz: „Co pan jadł na śniadanie?” Pacjent: „Dobrze się czuję, dobrze się czuję.” (to była odpowiedź na poprzednie pytanie)','pe','Pacjent „zapętla się” na jednej odpowiedzi niezależnie od pytania.'],
 ['„Dola, fiola, gola, kola, mola…”','we','Słowa powtarzane według brzmienia, bez znaczenia.'],
 ['Lekarz: „Ile ma pan lat?” Pacjent: „Ile ma pan lat?”','ec','Bezwiedne powtarzanie cudzej wypowiedzi.'],
 ['„Od rana boli mnie głowoserce.”','ne','Nowe słowo, zrozumiałe tylko dla pacjenta.'],
 ['„Mój aparat kroczący jest dziś zmęczony.” (o nogach)','me','Właściwe słowo zastąpione innym, luźno z nim związanym.'],
 ['„Niebo jest niebieskie, bo kupiłem buty. Mama dobrze gotuje, więc prezydent ma rację.”','ro','Każde zdanie jest poprawne, ale razem nie mają logicznego związku.'],
 ['Lekarz: „Gdzie pan mieszka?” Pacjent: „Lubię jesień i stare tramwaje.”','us','Odpowiedź luźno związana albo niezwiązana z pytaniem.']])}};
W.p_iq={t:'Krzywa IQ i iloraz Sterna',f(el){
 const X=v=>10+(v-40)/120*300,Y=v=>130-105*Math.exp(-(((v-100)/15)**2)/2);
 const curve=to=>{let d=`M${X(40)} 130`;for(let v=40;v<=to;v+=1)d+=`L${X(v).toFixed(1)} ${Y(v).toFixed(1)}`;return d+`L${X(to).toFixed(1)} 130Z`};
 const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x>=0?y:-y};
 const cat=v=>v>=130?'bardzo wysoki':v>=115?'powyżej przeciętnej':v>=85?'przeciętny':v>=70?'poniżej przeciętnej (obszar pograniczny)':v>=50?'niepełnosprawność intelektualna lekka':v>=35?'niepełnosprawność umiarkowana':v>=20?'niepełnosprawność znaczna':'niepełnosprawność głęboka';
 el.innerHTML=`<div class="pfig"><svg class="il fig" viewBox="0 0 320 152" role="img" aria-label="Rozkład normalny IQ"><path class="l" opacity=".35" d="${curve(160)}"/><path class="y" id="iqA"/><path d="M10 130H310" class="ow" style="stroke-width:2"/>${[55,70,85,100,115,130,145].map(v=>`<path d="M${X(v)} 130v6" class="ow" style="stroke-width:2"/><text x="${X(v)}" y="148" class="tx" font-size="11">${v}</text>`).join('')}<path id="iqL" class="oc" style="stroke-width:3"/></svg></div>
 <label for="iqR">IQ: <b id="iqV"></b></label><input id="iqR" type="range" min="40" max="160" value="100"><p class="big" id="iqC"></p><p id="iqP"></p>
 <div class="form2" style="margin-top:14px"><label>Wiek umysłowy (lata)<input id="wu" type="number" min="1" max="30" value="8" inputmode="decimal"></label><label>Wiek życia (lata)<input id="wz" type="number" min="1" max="30" value="10" inputmode="decimal"></label></div><p class="big" id="st"></p><p class="note">Progi stopni niepełnosprawności podano wg ICD-10 (F70–F73). Iloraz Sterna nie sprawdza się u dorosłych, bo wiek umysłowy przestaje rosnąć.</p>`;
 const r=()=>{const v=+el.querySelector('#iqR').value,p=(1+erf((v-100)/15/Math.SQRT2))/2*100;
  el.querySelector('#iqA').setAttribute('d',curve(v));el.querySelector('#iqL').setAttribute('d',`M${X(v)} 130V${Y(v)-4}`);
  el.querySelector('#iqV').textContent=v;el.querySelector('#iqC').textContent=cat(v);
  el.querySelector('#iqP').textContent=`Ok. ${p<1?p.toFixed(1):Math.round(p)}% rówieśników ma niższy wynik. To ${((v-100)/15).toFixed(1).replace('.',',')} odchylenia standardowego od średniej.`};
 const s=()=>{const a=+el.querySelector('#wu').value,b=+el.querySelector('#wz').value;el.querySelector('#st').textContent=a>0&&b>0?`IQ Sterna = ${a} / ${b} × 100 = ${Math.round(a/b*100)}`:'Wpisz oba wieki.'};
 el.querySelector('#iqR').oninput=r;el.querySelectorAll('#wu,#wz').forEach(x=>x.oninput=s);r();s()}};
W.p_cata={t:'Katalepsja czy katapleksja?',f(el){
 const fig={kl:`<svg class="il wil" viewBox="0 0 120 120"><circle cx="58" cy="20" r="10" class="y"/><path d="M58 31v38M58 69l-14 36M58 69l14 36M58 42L28 26" class="ow" style="stroke-width:8"/><path d="M58 42l24 10" class="ow" style="stroke-width:8"/><circle cx="24" cy="24" r="6" class="c"/><path d="M14 10l6 6M30 6v8" class="oy"/><text x="92" y="30" class="tx" font-size="12">trwa</text></svg>`,
  kp:`<svg class="il wil" viewBox="0 0 120 120"><circle cx="86" cy="84" r="10" class="y"/><path d="M76 88L38 96M38 96l-24-8M38 96l-20 10M62 92l-10-14M62 92l6-16" class="ow" style="stroke-width:8"/><path d="M58 20v30M50 42l8 8 8-8" class="oy"/><text x="60" y="14" class="tx" font-size="12">nagle</text></svg>`};
 const D={kl:['Katalepsja','Giętkość woskowata: unosisz rękę pacjenta, a ona zostaje w powietrzu przez długi czas – nawet w niewygodnej pozycji.',[['Napięcie mięśni','wzmożone, plastyczne'],['Świadomość','zachowana, pacjent w osłupieniu'],['Wyzwalacz','badający nadaje pozycję'],['Gdzie','zespół katatoniczny']]],
  kp:['Katapleksja','Nagły, krótki spadek napięcia mięśni z upadkiem przy pełnej świadomości – np. podczas śmiechu.',[['Napięcie mięśni','nagle obniżone'],['Świadomość','zachowana'],['Wyzwalacz','silne emocje, np. śmiech'],['Gdzie','narkolepsja']]]};
 const r=k=>{const [t,d,rows]=D[k];el.innerHTML=`${seg([['kl','Katalepsja'],['kp','Katapleksja']],k)}<div class="wg"><div class="g">${fig[k]}</div><div><p class="big">${t}</p><p>${d}</p><dl class="pdl">${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div></div>`;el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>r(b.dataset.v))};r('kl')}};
W.p_aff={t:'Pasuje czy nie pasuje? Oceń afekt',f(el){sorter(el,[['sy','syntymia'],['pa','paratymia'],['at','atymia'],['hi','hipertymia'],['an','anhedonia']],[
 ['Pacjentka ze łzami w oczach opowiada o śmierci swojego psa.','sy','Emocja pasuje do treści – tak powinno być.'],
 ['Pacjent z uśmiechem, a nawet śmiechem opowiada, jak zginął jego brat.','pa','Emocja niedostosowana do treści przeżyć.'],
 ['Pacjent bez zmiany mimiki i tonu głosu mówi zarówno o weselu córki, jak i o swojej chorobie.','at','Ekspresja uczuć ograniczona lub zniesiona – afekt blady, pusty.'],
 ['Pacjentka żywiołowo gestykuluje, głośno się śmieje i płacze przy drobnych sprawach.','hi','Nadmierna ekspresja uczuciowa.'],
 ['Pacjent mówi, że mecze, które kochał, przestały go cieszyć.','an','Utrata przeżywania przyjemności z dotychczasowych źródeł.']])}};
W.p_loc={t:'Stany świadomości – porównanie',f(el){
 const D={jas:['Jasna świadomość',0,'pełny','zachowana','brak','pełna','Zdrowa osoba – punkt odniesienia.'],
  som:['Somnolencja',1,'tylko przy silnych bodźcach','zwykle zachowana','brak','częściowa','Pacjent zasypia w trakcie rozmowy, trzeba go budzić.'],
  sop:['Sopor',2,'reakcja tylko na ból','nie do oceny','brak','brak','Stan przedśpiączkowy.'],
  spi:['Śpiączka',3,'brak','nie do oceny','brak','brak','Brak reakcji nawet na najsilniejsze bodźce.'],
  prz:['Przymglenie',1,'zachowany','allopsychiczna nieco zaburzona','zwykle brak','zwykle zachowana','„Chodzenie we mgle” – najłagodniejsze zaburzenie jakościowe.'],
  zma:['Zmącenie',1,'utrudniony','allo-, czasem autopsychiczna zaburzona','częste i nasilone','fragmentaryczna','Zmienny nastrój, niepokój, nieadekwatne reakcje.'],
  zaw:['Zawężenie',2,'niemożliwy','allopsychiczna zaburzona','zwykle brak','całkowita niepamięć','Tunelowe pole uwagi; bierność lub powtarzalne ruchy.'],
  maj:['Majaczenie',2,'utrudniony, falujący','allopsychiczna zaburzona, autopsychiczna zachowana','żywe, głównie wzrokowe','luki','Nasila się nocą. Przykład: 3. doba po odstawieniu alkoholu, pacjent strzepuje „owady”.'],
  pom:['Stan pomroczny',2,'pozornie zachowany','auto- i allopsychiczna głęboko zaburzona','brak','całkowita niepamięć','Zachowanie pozornie celowe: może się ubrać, iść, prowadzić auto. Po urazie, upojeniu patologicznym, napadzie padaczkowym.'],
  spl:['Splątanie',3,'bardzo utrudniony lub brak','auto- i allopsychiczna głęboko zaburzona','możliwe','duże luki','Gonitwa myśli, pobudzenie; postać amentywna – bezładne miotanie się.']};
 const r=k=>{const [t,lv,ko,or,om,pa,d]=D[k];el.innerHTML=`<div class="pq"><b>Ilościowe</b>${seg([['jas','jasna'],['som','somnolencja'],['sop','sopor'],['spi','śpiączka']],k)}</div><div class="pq"><b>Jakościowe</b>${seg([['prz','przymglenie'],['zma','zmącenie'],['zaw','zawężenie'],['maj','majaczenie'],['pom','pomroczny'],['spl','splątanie']],k)}</div>
 <div class="wg"><div class="g"><svg class="il wil" viewBox="0 0 120 120">${[0,1,2,3].map(i=>`<rect x="14" y="${16+i*23}" width="${92-i*20}" height="17" rx="8" class="${i<=3-lv?'y':'w'}" opacity="${i<=3-lv?1:.2}"/>`).join('')}</svg></div><div><p class="big">${t}</p><dl class="pdl"><dt>Kontakt</dt><dd>${ko}</dd><dt>Orientacja</dt><dd>${or}</dd><dt>Omamy, iluzje</dt><dd>${om}</dd><dt>Pamięć po epizodzie</dt><dd>${pa}</dd></dl><p>${d}</p></div></div>`;
 el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>r(b.dataset.v))};r('maj')}};
W.p_lobes={t:'Interaktywna mapa mózgu',f(el){
 const D={cz:['Płat czołowy','Ruch (kora ruchowa I- i II-rzędowa), mowa ruchowa (ośrodek Broki), kora przedczołowa: zachowanie, emocje, planowanie, uwaga.','Niedowład przeciwstronny, apraksja ruchowa, afazja Broki, zwrot gałek ocznych w stronę ogniska. Podstawa płata: odhamowanie, moria, agresja. Wypukłość: apatia, abulia.'],
  ci:['Płat ciemieniowy','Czucie somatyczne, orientacja w przestrzeni, łączenie czucia i wzroku, rozumienie języka symbolicznego.','Astereognozja, anomia, adermoleksja, apraksja konstrukcyjna. Półkula niedominująca: anozognozja, anozodiaforia. Pogranicze w półkuli dominującej: zespół Gerstmanna.'],
  sk:['Płat skroniowy','Słuch, rozumienie mowy (ośrodek Wernickego w półkuli dominującej), hipokamp – pamięć, ciało migdałowate – emocje.','Głuchota korowa (obustronnie), afazja Wernickego z parafazjami, zaburzenia zapamiętywania, zespół Klüvera-Bucy’ego (obustronnie). Napady skroniowe: wrażenia węchowe i smakowe, mikropsje, makropsje.'],
  po:['Płat potyliczny','Widzenie.','Agnozja wzrokowa (nie rozpozna wzrokiem, rozpozna dotykiem), agnozja barw, niedowidzenie połowicze jednoimienne, ślepota korowa (obustronnie).'],
  mo:['Móżdżek','Koordynacja ruchów, równowaga, płynność mowy.','Zaburzenia chodu, równowagi i mowy, adiadochokineza – częste u osób uzależnionych od alkoholu.'],
  pi:['Pień mózgu','Istota czarna (dopamina), miejsce sinawe (noradrenalina), jądra szwu (serotonina), twór siatkowaty – utrzymanie czuwania.','Zaburzenia czuwania i przytomności; zaburzenia przekaźników z tych jąder leżą u podłoża wielu objawów psychiatrycznych.']};
 el.innerHTML=`<div class="lobes"><svg class="il fig" viewBox="0 0 360 230" role="group" aria-label="Mózg – widok z boku, przód po lewej">
 <path data-l="cz" tabindex="0" role="button" aria-label="Płat czołowy" class="y lb" d="M44 136C24 96 50 42 110 28C132 22 152 20 170 22L158 120C140 122 118 126 100 132C80 142 56 148 44 136Z"/>
 <path data-l="ci" tabindex="0" role="button" aria-label="Płat ciemieniowy" class="l lb" d="M170 22C216 24 254 38 278 60L264 120C232 118 198 118 158 120Z"/>
 <path data-l="po" tabindex="0" role="button" aria-label="Płat potyliczny" class="c lb" d="M278 60C304 84 314 112 304 138C296 152 280 158 264 156L264 120Z"/>
 <path data-l="sk" tabindex="0" role="button" aria-label="Płat skroniowy" class="w lb" d="M100 132C118 126 140 122 158 120C198 118 232 118 264 120L264 156C242 166 212 176 182 178C150 180 120 172 106 158C98 150 96 140 100 132Z"/>
 <ellipse data-l="mo" tabindex="0" role="button" aria-label="Móżdżek" class="d lb" cx="276" cy="182" rx="40" ry="22"/>
 <path data-l="pi" tabindex="0" role="button" aria-label="Pień mózgu" class="l lb" opacity=".8" d="M206 176H234L230 222H212Z"/>
 <text x="104" y="84" class="tx dk" font-size="14">czołowy</text><text x="218" y="78" class="tx dk" font-size="14">ciemieniowy</text><text x="284" y="112" class="tx" font-size="12">potyl.</text><text x="182" y="152" class="tx dk" font-size="14">skroniowy</text><text x="282" y="186" class="tx" font-size="12">móżdżek</text><text x="190" y="214" class="tx" font-size="11">pień</text>
 <text x="14" y="18" class="tx" font-size="11" style="text-anchor:start">← przód</text></svg><div class="lbox" aria-live="polite"></div></div>`;
 const r=k=>{const [t,f,u]=D[k];el.querySelectorAll('.lb').forEach(p=>p.classList.toggle('sel',p.dataset.l===k));el.querySelector('.lbox').innerHTML=`<p class="big">${t}</p><h4>Funkcje</h4><p>${f}</p><h4>Objawy uszkodzenia</h4><p>${u}</p>`};
 el.querySelectorAll('.lb').forEach(p=>{p.onclick=()=>r(p.dataset.l);p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();r(p.dataset.l)}}});r('cz')}};
W.p_dopa={t:'Cztery szlaki dopaminowe',f(el){
 const N={pfc:[64,70,'kora przedczołowa',64,94,'middle'],str:[130,68,'prążkowie',130,54,'middle'],lim:[172,96,'układ limbiczny',184,90,'start'],vta:[206,128,'VTA (nakrywka)',218,132,'start'],sn:[178,146,'istota czarna',178,166,'middle'],hyp:[128,124,'podwzgórze',116,128,'end'],pit:[120,158,'przysadka',108,162,'end']};
 const P={ml:['Mezolimbiczny','vta','lim','Nagroda, motywacja, emocje.','Nadmiar dopaminy → objawy pozytywne schizofrenii (urojenia, omamy).','Blokada D2 zmniejsza objawy pozytywne – to efekt leczniczy.'],
  mk:['Mezokortykalny','vta','pfc','Funkcje wykonawcze i poznawcze, kontrola emocji.','Niedobór dopaminy → objawy negatywne (apatia, anhedonia, izolacja).','Blokada może nasilić objawy negatywne i poznawcze (wtórny zespół neuroleptyczny).'],
  ns:['Nigrostriatalny','sn','str','Płynność i kontrola ruchów (układ pozapiramidowy).','Niedobór → parkinsonizm.','Blokada daje objawy pozapiramidowe: parkinsonizm polekowy, dystonię, akatyzję, dyskinezy.'],
  gl:['Guzkowo-lejkowy','hyp','pit','Hamuje wydzielanie prolaktyny.','Niedobór → hiperprolaktynemia.','Blokada podnosi prolaktynę: mlekotok, brak miesiączki, ginekomastia, spadek libido.']};
 const r=k=>{const [t,a,b,f,z,n]=P[k];const [x1,y1]=N[a],[x2,y2]=N[b];const on=id=>id===a||id===b;
  el.innerHTML=`${seg(Object.entries(P).map(([k,v])=>[k,v[0]]),k)}<div class="pfig"><svg class="il fig" viewBox="0 0 320 210" role="img" aria-label="Szlak ${t}: ${N[a][2]} → ${N[b][2]}"><path d="M28 120C22 62 70 20 150 18C228 16 292 54 294 108C296 140 276 160 246 164L222 166L214 200H194L192 170C156 178 124 178 98 172C62 164 32 150 28 120Z" class="d" opacity=".8"/><ellipse cx="256" cy="170" rx="34" ry="18" class="d"/>
  <path d="M${x1} ${y1}Q${(x1+x2)/2} ${Math.min(y1,y2)-34} ${x2} ${y2}" class="oc" style="stroke-width:5;stroke-dasharray:10 6"/>
  ${Object.entries(N).map(([id,[x,y,l,lx,ly,an]])=>`<circle cx="${x}" cy="${y}" r="${on(id)?8:5}" class="${on(id)?'y':'w'}" opacity="${on(id)?1:.55}"/><text x="${lx}" y="${ly}" class="tx" font-size="${on(id)?12:10}" opacity="${on(id)?1:.6}" style="text-anchor:${an}">${l}</text>`).join('')}
  <text x="14" y="16" class="tx" font-size="10" style="text-anchor:start" opacity=".7">← przód</text></svg></div>
  <dl class="pdl"><dt>Przebieg</dt><dd>${N[a][2]} → ${N[b][2]}</dd><dt>Funkcja</dt><dd>${f}</dd><dt>Zaburzenie</dt><dd>${z}</dd><dt>Neuroleptyk (blokada D2)</dt><dd>${n}</dd></dl>`;
  el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>r(b.dataset.v))};r('ml')}};
W.p_interview={t:'Wywiad psychiatryczny krok po kroku',f(el){stepper(el,[
 ['Początek rozmowy','Przedstaw się, wyjaśnij cel rozmowy i poproś o zgodę. Przypomnij o tajemnicy lekarskiej – to buduje zaufanie.<br><i>„Nazywam się…, jestem lekarzem. Chciałbym porozmawiać o tym, co Pana do nas sprowadza. Czy możemy?”</i>'],
 ['Obserwacja','Od pierwszej chwili oceniasz wygląd, higienę, ubiór, mimikę, sposób mówienia, zachowanie i stosunek do badającego.'],
 ['Dane podstawowe','Wiek, wykształcenie, praca, stan cywilny, powód i tryb przyjęcia.'],
 ['Wywiad rodzinny','Choroby psychiczne i neurologiczne w rodzinie, uzależnienia, samobójstwa i próby samobójcze, ważne wydarzenia rodzinne.'],
 ['Życiorys','Ciąża i poród, kamienie milowe rozwoju, przedszkole, szkoła, praca, związki, dzieci. Konflikty z prawem – bez utrwalania przyznania się do winy.'],
 ['Osobowość przedchorobowa','Jakim człowiekiem był pacjent przed chorobą: towarzyskość, okazywanie uczuć, decyzyjność, zainteresowania, plany.'],
 ['Choroby somatyczne','Urazy głowy i utraty przytomności, zatrucia, choroby tarczycy, padaczka. U kobiet: miesiączki, porody, poronienia.'],
 ['Substancje','<i>„Ile i co Pan pije? Czy zdarza się pić następnego dnia, żeby poczuć się lepiej? Czy może Pan wypić więcej niż kiedyś?”</i> Ciągi, utrata kontroli, objawy odstawienne, okresy niepamięci.'],
 ['Obecna choroba','Pierwsze objawy i stosunek do nich, przebieg, leczenie i jego przestrzeganie, hospitalizacje, co się zmieniło teraz.<br><i>„Jak często zdarza się Panu pominąć dawkę leku?”</i>'],
 ['Badanie stanu psychicznego','Orientacja, pamięć, uwaga, myślenie abstrakcyjne, nastrój, lęk, myśli samobójcze, sen, łaknienie, napęd, myślenie, spostrzeganie – szczegóły w module „Badanie stanu psychicznego”.']])}};
W.p_mse={t:'Test pamięci z badania stanu psychicznego',f(el){
 const WORDS=['jabłko','telefon','rzeka'],ANS=[93,86,79,72,65];let step=0;
 const r=()=>{
  if(step===0)el.innerHTML=`<div class="mse"><small>Krok 1 z 3 · zapamiętywanie</small><p>Przeczytaj i zapamiętaj trzy słowa:</p><div class="words">${WORDS.map(w=>`<b>${w}</b>`).join('')}</div><button class="pri" type="button" id="m1">Zapamiętałem →</button></div>`;
  if(step===1)el.innerHTML=`<div class="mse"><small>Krok 2 z 3 · zadanie rozpraszające</small><p>Odejmuj po 7, zaczynając od 100.</p><div class="sub7">${ANS.map((_,i)=>`<label>${i?'… − 7':'100 − 7'}<input type="number" inputmode="numeric" data-i="${i}"></label>`).join('')}</div><button class="pri" type="button" id="m2">Sprawdź →</button><p id="m2r"></p></div>`;
  if(step===2)el.innerHTML=`<div class="mse"><small>Krok 3 z 3 · odtwarzanie</small><p>Jakie były trzy słowa z kroku 1?</p><input id="m3i" type="text" placeholder="wpisz słowa po przecinku" autocomplete="off"><button class="pri" type="button" id="m3">Sprawdź</button><div id="m3r" aria-live="polite"></div></div>`;
  const b1=el.querySelector('#m1');if(b1)b1.onclick=()=>{step=1;r()};
  const b2=el.querySelector('#m2');if(b2)b2.onclick=()=>{const v=[...el.querySelectorAll('[data-i]')].map(x=>+x.value);let ok=0;v.forEach((x,i)=>{const prev=i?v[i-1]:100;const g=x===prev-7;if(g)ok++;el.querySelector(`[data-i="${i}"]`).classList.toggle('bad',!g)});el.querySelector('#m2r').innerHTML=`${ok}/5 poprawnych odejmowań. Poprawny ciąg: ${ANS.join(', ')}. <button class="pri" type="button" id="m2n">Dalej →</button>`;el.querySelector('#m2n').onclick=()=>{step=2;r()}};
  const b3=el.querySelector('#m3');if(b3)b3.onclick=()=>{const t=el.querySelector('#m3i').value.toLowerCase();const hit=WORDS.filter(w=>t.includes(w.slice(0,5)));el.querySelector('#m3r').innerHTML=`<p class="big">${hit.length}/3 słowa</p><p>${hit.length===3?'Pamięć świeża zachowana.':'U pacjenta trudności z odtworzeniem słów po zadaniu rozpraszającym przemawiają za zaburzeniami pamięci świeżej lub uwagi.'} Każde odejmowanie liczymy osobno – błąd w jednym kroku nie przekreśla kolejnych.</p><button class="sec" type="button" id="m0">Od początku</button>`;el.querySelector('#m0').onclick=()=>{step=0;r()}};
 };r()}};
W.p_suic={t:'Jak pytać o myśli samobójcze',f(el){stepper(el,[
 ['Sens życia','<i>„Czy przychodzą Panu myśli, że życie nie ma sensu?”</i><br>Zaczynasz ogólnie – to otwiera rozmowę.'],
 ['Myśli rezygnacyjne','<i>„Czy zdarza się Panu myśleć, że lepiej byłoby już nie żyć?”</i>'],
 ['Myśli samobójcze i plan','<i>„Czy myślał Pan o tym, żeby odebrać sobie życie? Czy zastanawiał się Pan, jak to zrobić?”</i><br>Konkretny plan oznacza większe ryzyko.'],
 ['Wcześniejsze próby','<i>„Czy kiedyś próbował Pan odebrać sobie życie?”</i> Zapytaj o metodę, okoliczności, motywy i czy skończyło się hospitalizacją.'],
 ['Czynniki chroniące','<i>„Co Pana powstrzymuje? Czy są powody, dla których warto żyć?”</i><br>Rodzina, dzieci, wiara, plany – to ważna część oceny.'],
 ['Pamiętaj','Pytanie wprost nie zwiększa ryzyka samobójstwa – badania nie wykazały, by rozmowa o tym nasilała myśli samobójcze. W sytuacji bezpośredniego zagrożenia życia – numer alarmowy 112.']])}};

/* ---------- schematy ---------- */
const FX={
p_memtypes:{t:'Rodzaje pamięci',c:'Informacja przechodzi przez kolejne magazyny. Pamięć długotrwała dzieli się na deklaratywną (da się ją opisać słowami) i proceduralną (działa automatycznie).',
 h:`<div class="ptree"><div class="pn y">Pamięć sensoryczna <small>ok. 1 s</small></div><i>↓</i><div class="pn l">Pamięć krótkotrwała <small>operacyjna, „RAM”</small></div><i>↓</i><div class="pn w">Pamięć długotrwała <small>nieograniczona, zapis wymaga uwagi</small></div><i>↓</i><div class="prow"><div class="pn y">Deklaratywna<small>epizodyczna: „pamiętam, że…”<br>semantyczna: „wiem, że…”</small></div><div class="pn c">Proceduralna<small>nawyki, ruchy, odruchy warunkowe</small></div></div></div>`},
p_confab:{t:'Konfabulacje a omamy pamięci',c:'Obie są pseudomnezjami, czyli wspomnieniami bez pokrycia w rzeczywistości. Różnią się trzema cechami.',
 h:`<table class="ptab"><thead><tr><th></th><th>Konfabulacje</th><th>Omamy pamięci</th></tr></thead><tbody><tr><th>Wypełniają luki pamięciowe</th><td>tak</td><td>nie</td></tr><tr><th>Treść</th><td>zmienna</td><td>niezmienna</td></tr><tr><th>Podatność na sugestię</th><td>tak</td><td>nie</td></tr><tr><th>Typowo</th><td>zespół Korsakowa</td><td>psychozy (urojenia rzutowane w przeszłość)</td></tr></tbody></table>`},
p_perctab:{t:'Zaburzenia spostrzegania – porównanie',c:'Dwa pytania wystarczą: czy jest bodziec i czy pacjent zachował krytycyzm.',
 h:`<table class="ptab"><thead><tr><th></th><th>Bodziec</th><th>Krytycyzm</th><th>Przykład</th></tr></thead><tbody><tr><th>Pareidolia</th><td>jest</td><td>zachowany</td><td>zwierzęta w chmurach</td></tr><tr><th>Iluzja</th><td>jest</td><td>błędny sąd klasyfikujący</td><td>cień wzięty za człowieka</td></tr><tr><th>Halucynoid</th><td>brak</td><td>zachowany</td><td>mroczki w migrenie</td></tr><tr><th>Omam</th><td>brak</td><td>brak</td><td>głos z sąsiedniego pokoju</td></tr><tr><th>Pseudohalucynacja</th><td>brak</td><td>brak; rzutowana do wnętrza ciała</td><td>„głos w głowie”</td></tr></tbody></table>`},
p_delustab:{t:'Struktura urojeń',c:'Od uporządkowanych i prawdopodobnych do całkowicie niespójnych.',
 h:`<table class="ptab"><thead><tr><th>Urojenia</th><th>Treść i struktura</th><th>Wysycenie emocjonalne</th></tr></thead><tbody><tr><th>Proste</th><td>pojedyncze, interpretują inne objawy (np. omamy)</td><td>syntymiczne lub katatymiczne</td></tr><tr><th>Paranoiczne</th><td>usystematyzowane, spójne z osobowością, pozornie logiczne</td><td>zwykle syntymiczne</td></tr><tr><th>Paranoidalne</th><td>nieusystematyzowane, dziwaczne, niemożliwe</td><td>często paratymiczne</td></tr><tr><th>Oniryczne</th><td>niekonsekwentne, jak sen, poczucie udziału</td><td>silne, zmienne emocje</td></tr><tr><th>Inkoherentne</th><td>bez spójności</td><td>–</td></tr></tbody></table>`},
p_loctab:{t:'Zawężenie, zmącenie i stan pomroczny',c:'Trzy zaburzenia jakościowe, które łatwo pomylić. Kluczowe różnice: kontakt, omamy i zachowanie.',
 h:`<table class="ptab"><thead><tr><th></th><th>Zawężenie</th><th>Zmącenie</th><th>Stan pomroczny</th></tr></thead><tbody><tr><th>Pole uwagi</th><td>tunelowe</td><td>zamglone, zniekształcone</td><td>wąskie, ale obejmuje złożone czynności</td></tr><tr><th>Kontakt</th><td>niemożliwy</td><td>utrudniony</td><td>trudny; pacjent pozornie zorientowany</td></tr><tr><th>Omamy, iluzje</th><td>zwykle brak</td><td>częste i nasilone</td><td>mogą być wplecione w zachowanie</td></tr><tr><th>Orientacja</th><td>allopsychiczna upośledzona</td><td>allo-, czasem autopsychiczna</td><td>auto- i allopsychiczna znacznie upośledzona</td></tr><tr><th>Zachowanie</th><td>bierność lub powtarzalne ruchy</td><td>niepokój, zmienny nastrój</td><td>pozornie celowe, często gwałtowne</td></tr></tbody></table>`},
p_cortex:{t:'Trzy rzędy kory mózgu',c:'Im wyższy rząd, tym bardziej złożona funkcja. Uszkodzenie każdego poziomu daje inny objaw.',
 h:`<div class="ptree"><div class="pn y">Kora I-rzędowa <small>odbiera bodźce jednego zmysłu · uszkodzenie: utrata czucia, widzenia, słuchu lub niedowład</small></div><i>↓</i><div class="pn l">Kora II-rzędowa <small>składa wrażenia jednego zmysłu w całość (gnozja) · uszkodzenie: agnozja, apraksja</small></div><i>↓</i><div class="pn w">Kora III-rzędowa <small>łączy zmysły i złożone funkcje psychiczne · płat czołowy i styk ciemieniowo-skroniowo-potyliczny · uszkodzenie: np. zespół Gerstmanna</small></div></div>`}
};
for(const [k,v] of Object.entries(FX))FIGS.F[k]=Object.assign({src:'Opracowano na podstawie skryptu'},v);
const LFIGS={'Zaburzenia spostrzegania':['p_perctab'],'Zaburzenia pamięci':['p_memtypes','p_confab'],'Zaburzenia myślenia':['p_delustab'],'Zaburzenia świadomości':['p_loctab'],'Neuropsychiatria – płaty mózgu':['p_cortex']};
Object.assign(WIDGETS,W);


/* ---------- skróty ---------- */
const GL=[
['OUN','ośrodkowy układ nerwowy','mózgowie i rdzeń kręgowy'],['OCD','zaburzenie obsesyjno-kompulsyjne','z ang. obsessive-compulsive disorder'],['IQ','iloraz inteligencji','z ang. intelligence quotient'],['WU','wiek umysłowy','we wzorze Sterna'],['WŻ','wiek życia','we wzorze Sterna'],
['WAIS','Skala Inteligencji Wechslera dla Dorosłych','Wechsler Adult Intelligence Scale'],['WISC','Skala Inteligencji Wechslera dla Dzieci','Wechsler Intelligence Scale for Children'],['SD','odchylenie standardowe','w IQ dewiacyjnym wynosi 15'],
['DA','dopamina',''],['NA','noradrenalina',''],['5-HT','serotonina','5-hydroksytryptamina'],['ACh','acetylocholina',''],['GABA','kwas γ-aminomasłowy','główny neuroprzekaźnik hamujący'],
['NMDA','receptor N-metylo-D-asparaginianowy','jonotropowy receptor glutaminianu'],['AMPA','receptor AMPA','jonotropowy receptor glutaminianu'],['mGlu','metabotropowe receptory glutaminianu',''],
['CRH','kortykoliberyna','hormon uwalniający kortykotropinę, uruchamia oś stresu'],['SSRI','selektywne inhibitory wychwytu zwrotnego serotoniny','leki przeciwdepresyjne'],['SNRI','inhibitory wychwytu zwrotnego serotoniny i noradrenaliny','leki przeciwdepresyjne'],
['ChAD','choroba afektywna dwubiegunowa',''],['SM','stwardnienie rozsiane',''],['SLA','stwardnienie zanikowe boczne',''],['LSD','dietyloamid kwasu lizergowego','substancja halucynogenna'],
['ZZA','zespół zależności alkoholowej','uzależnienie od alkoholu'],['D2','receptor dopaminowy typu 2','główny cel neuroleptyków'],['EW','elektrowstrząsy','terapia elektrowstrząsowa, ang. ECT'],['ECT','terapia elektrowstrząsowa','z ang. electroconvulsive therapy'],
['EEG','elektroencefalografia','zapis czynności elektrycznej mózgu'],['ICD-10','Międzynarodowa Klasyfikacja Chorób, 10. rewizja',''],['DSM-5','klasyfikacja zaburzeń psychicznych Amerykańskiego Towarzystwa Psychiatrycznego',''],
['VTA','pole brzuszne nakrywki','ang. ventral tegmental area – początek szlaków mezolimbicznego i mezokortykalnego'],['SOR','szpitalny oddział ratunkowy',''],['NICE','brytyjski Narodowy Instytut Zdrowia i Doskonałości Klinicznej','wydaje wytyczne kliniczne'],['BAP','Brytyjskie Towarzystwo Psychofarmakologii','British Association for Psychopharmacology']
];
/* ---------- pojęcia ---------- */
const TR=[
['p_homo','Objawy homonomiczne','homonomiczn','Ilościowa zmiana naturalnej reakcji psychicznej, zrozumiała z osobowości i historii życia pacjenta (np. depresja reaktywna po stracie).'],
['p_hetero','Objawy heteronomiczne','heteronomiczn','Jakościowo nowe zjawiska bez odpowiednika w zdrowiu, obce dotychczasowej osobowości – omamy, urojenia, zaburzenia formalne myślenia.'],
['p_pareid','Pareidolie','pareidol','Dostrzeganie konkretnych kształtów w bezpostaciowych bodźcach, z zachowaną świadomością, że to gra wyobraźni.'],
['p_pseudoh','Pseudohalucynacje','pseudohalucyna|omam\\w* rzekom','Omamy rzutowane do wnętrza ciała lub w niemożliwą przestrzeń („głosy w głowie”); typowe dla psychoz ze spektrum schizofrenii.'],
['p_halucynoid','Halucynoidy','halucynoid|parahalucyn','Spostrzeżenia bez bodźca zewnętrznego z zachowanym krytycyzmem, np. mroczki w aurze migrenowej.'],
['p_cenest','Omamy cenestetyczne','omam\\w* cenestet|cenestet','Fałszywe, dziwaczne doznania z wnętrza ciała lub skóry, w których realność chory wierzy.'],
['p_kinest','Omamy kinestetyczne','omam\\w* kinestet','Odczucie ruchu własnego ciała lub jego części mimo bezruchu.'],
['p_omamy','Omamy (halucynacje)','omam|halucynac','Spostrzeżenia bez bodźca zewnętrznego z pełnym przekonaniem o ich realności – bez krytycyzmu, niepodatne na perswazję.'],
['p_iluzje','Iluzje (złudzenia)','iluzj|złudzen','Zniekształcone spostrzeganie istniejących przedmiotów – bodziec jest, ale zostaje błędnie sklasyfikowany.'],
['p_prozop','Prozopagnozja','prozopagnoz','Niemożność rozpoznawania znanych twarzy; uszkodzenie zakrętu wrzecionowatego – prawego lub obustronnie.'],
['p_agnoz','Agnozja','agnoz','Niemożność rozpoznania przedmiotu danym zmysłem mimo sprawnego narządu zmysłu.'],
['p_afaz','Afazja','afazj','Zaburzenie mowy z uszkodzenia ośrodków korowych: Wernickego (czuciowa – nie rozumie) lub Broki (ruchowa – mówi z trudem).'],
['p_aprak','Apraksja','apraksj','Niemożność wykonania celowego ruchu mimo braku niedowładu.'],
['p_deper','Depersonalizacja','depersonaliz','Poczucie bycia zewnętrznym obserwatorem własnego umysłu lub ciała – „ja się zmieniam”.'],
['p_dereal','Derealizacja','derealiz','Poczucie, że otoczenie jest obce, dziwne, nierzeczywiste.'],
['p_reich','Objaw Reichardta','Reichardt','Objaw czystej kartki: pod wpływem sugestii chory „czyta” tekst z pustej kartki – w majaczeniu drżennym.'],
['p_liep','Objaw Liepmanna','Liepmann','Ucisk gałek ocznych wywołuje omamy wzrokowe – w majaczeniu drżennym.'],
['p_asch','Objaw Aschaffenburga','Aschaffenburg','Pod wpływem sugestii chory rozmawia przez wyłączony telefon – w majaczeniu drżennym.'],
['p_amnez','Amnezja','amnezj','Luka pamięciowa – niemożność odtworzenia wydarzeń z określonego okresu.'],
['p_ekmn','Ekmnezja','ekmnez','Upośledzenie pamięci bieżącej przy zachowanych dawnych wspomnieniach – pacjent traktuje przeszłość jak teraźniejszość.'],
['p_kryptom','Kryptomnezje','kryptomnez','Nieuświadomione wspomnienia, które pacjent bierze za własne nowe pomysły (np. nieświadomy plagiat).'],
['p_allom','Allomnezje','allomnez','Jakościowe zaburzenia pamięci polegające na zniekształceniu prawdziwych wspomnień.'],
['p_pseudom','Pseudomnezje','pseudomnez','Wspomnienia rzekome, całkowicie wytworzone – konfabulacje i omamy pamięci.'],
['p_konfab','Konfabulacje','konfabul','Fałszywe wspomnienia wypełniające luki pamięciowe – zmienne, podatne na sugestię, nieintencjonalne; typowe dla zespołu Korsakowa.'],
['p_deja','Déjà vu i jamais vu','déjà vu|jamais vu','Złudzenia utożsamiające: nowa sytuacja wydaje się znana (déjà vu) albo znana – nowa (jamais vu).'],
['p_korsak','Zespół Korsakowa','Korsakow','Alkoholowy zespół amnestyczny z zaburzeniami pamięci świeżej i konfabulacjami; związany z niedoborem tiaminy.'],
['p_nadw','Myśli nadwartościowe','nadwartościow','Dominujące, mało elastyczne przekonanie wpływające na decyzje i emocje, np. o własnej otyłości w anoreksji.'],
['p_obses','Obsesje','obsesj','Natrętne, niechciane myśli, wyobrażenia lub impulsy, rozpoznawane jako własne, którym chory próbuje się przeciwstawić.'],
['p_kompul','Kompulsje','kompulsj','Przymusowe, powtarzane czynności wykonywane w odpowiedzi na obsesję, by zapobiec wyimaginowanemu zagrożeniu.'],
['p_urojen','Urojenia','urojen','Fałszywe przekonania niepodzielane przez otoczenie, niepodlegające korekcie mimo oczywistych dowodów.'],
['p_capgras','Zespół Capgrasa','Capgras','Urojenie błędnego utożsamiania: bliska osoba została rzekomo zastąpiona przez sobowtóra, oszusta lub kosmitę.'],
['p_otam','Otamowanie','otamowan','Nagłe zatrzymanie sprawnie biegnącego wątku myśli, np. w schizofrenii.'],
['p_mutyzm','Mutyzm','mutyzm','Całkowity brak wypowiedzi mimo zachęt, przy nieuszkodzonych ośrodkach mowy.'],
['p_persew','Perseweracje','persewerac','Powtarzanie tego samego zdania lub odpowiedzi niezależnie od tematu rozmowy.'],
['p_mantyzm','Mantyzm','mantyzm','Natłok myśli – uciążliwy nadmiar spontanicznie pojawiających się wątków.'],
['p_werbig','Werbigeracje','werbigerac','Mechaniczne powtarzanie tych samych słów lub zdań.'],
['p_echolal','Echolalia','echolali','Bezwiedne powtarzanie wypowiedzi innej osoby.'],
['p_alogia','Alogia','alogi','Zubożenie myślenia – ograniczenie ilości i treści wypowiedzi.'],
['p_neolog','Neologizmy','neologizm','Nowe, nieistniejące słowa tworzone przez pacjenta i zrozumiałe tylko dla niego.'],
['p_metonim','Metonimia','metonimi','Zastępowanie właściwego słowa innym, luźno z nim związanym („aparat kroczący” zamiast nogi).'],
['p_salata','Sałata słowna','sałat\\w* słown|schizofazj','Skrajna postać rozkojarzenia – rozpadają się nawet pojedyncze zdania.'],
['p_rozk','Rozkojarzenie myślenia','rozkojarz','Utrata logicznego związku między zdaniami – zdania poprawne gramatycznie, ale razem bez sensu.'],
['p_dereist','Myślenie dereistyczne','dereistyczn','Myślenie całkowicie oderwane od rzeczywistości, z absurdalną pseudologiką.'],
['p_katatym','Katatymia','katatymi','Życzeniowe przekształcanie przeżyć i myśli pod wpływem emocji.'],
['p_katalep','Katalepsja','katalep','Giętkość woskowata – pacjent biernie utrzymuje nadaną mu pozycję ciała.'],
['p_katapl','Katapleksja','katapleks','Nagły, krótki spadek napięcia mięśni z upadkiem przy zachowanej świadomości, wyzwalany emocjami; w narkolepsji.'],
['p_katat','Katatonia','katatoni','Zespół zaburzeń ruchowych i wolicjonalnych: stupor, katalepsja, posturyzmy, negatywizm, echopraksja; może mieć przyczynę somatyczną.'],
['p_stupor','Stupor (osłupienie)','stupor|osłupien','Skrajne zahamowanie ruchowe: pacjent przytomny, ale nieruchomy, niemy i niereagujący na bodźce.'],
['p_postur','Posturyzmy','posturyzm','Aktywne przyjmowanie i utrzymywanie dziwacznych pozycji ciała.'],
['p_manier','Manieryzmy','manieryzm','Dziwaczne ruchy lub gesty nieadekwatne do sytuacji.'],
['p_echopr','Echopraksja','echopraks','Mimowolne, wierne naśladowanie ruchów innej osoby.'],
['p_negat','Negatywizm','negatywizm','Bierny – niewykonywanie poleceń; czynny – robienie odwrotnie niż w poleceniu.'],
['p_autonak','Automatyzm nakazowy','automatyzm\\w* nakazow','Bezkrytyczne, mechaniczne wykonywanie poleceń, nawet absurdalnych.'],
['p_awol','Awolicja','awolic','Brak zdolności inicjowania i podtrzymywania działań.'],
['p_abul','Abulia','abuli','Bezczynność, brak chęci do działania.'],
['p_ambit','Ambitendencja','ambitendenc','Współwystępowanie sprzecznych dążeń, które uniemożliwia decyzję i działanie.'],
['p_ambiw','Ambiwalencja','ambiwalenc','Współwystępowanie sprzecznych myśli lub uczuć wobec tego samego obiektu.'],
['p_anhed','Anhedonia','anhedoni','Utrata lub ograniczenie odczuwania przyjemności z dotychczasowych źródeł.'],
['p_eutym','Eutymia','eutymi','Nastrój wyrównany.'],
['p_paratym','Paratymia','paratymi','Reakcja emocjonalna niedostosowana do treści przeżyć.'],
['p_atym','Atymia (hipotymia)','atymi|hipotymi','Ograniczenie lub zanik ekspresji uczuć – afekt blady, pusty, chłodny.'],
['p_hipertym','Hipertymia','hipertymi','Nadmierna ekspresja uczuciowa.'],
['p_syntym','Syntymia','syntymi','Spójność mowy, zachowania i emocji – stan prawidłowy.'],
['p_afekt','Afekt','afekt','Aktualny, bieżący stan emocjonalny („pogoda”), w odróżnieniu od długotrwałego nastroju („klimatu”).'],
['p_somn','Somnolencja','somnolenc','Senność patologiczna – utrzymanie rozmowy wymaga silnych bodźców.'],
['p_sopor','Sopor','sopor','Stan przedśpiączkowy – reakcja tylko na bardzo silne bodźce, np. ból.'],
['p_przym','Przymglenie świadomości','przymglen','Łagodne zmniejszenie jasności świadomości i orientacji allopsychicznej.'],
['p_zmac','Zmącenie świadomości','zmącen','Zniekształcone spostrzeganie z iluzjami i omamami, utrudniony kontakt, niepamięć fragmentaryczna.'],
['p_zawez','Zawężenie świadomości','zawężen|zwężen\\w* świadom','Tunelowe pole uwagi, kontakt niemożliwy, całkowita niepamięć epizodu.'],
['p_majacz','Majaczenie (delirium)','majaczen|deliri','Zaburzona orientacja allopsychiczna przy zachowanej autopsychicznej, przebieg falujący z nasileniem w nocy, żywe omamy wzrokowe.'],
['p_pomr','Stan pomroczny','pomroczn|zamroczen','Nagłe, głębokie zaburzenie świadomości z zachowaniem pozornie celowym, bez omamów, z całkowitą niepamięcią po epizodzie.'],
['p_splat','Splątanie','splątan','Głębokie zaburzenia orientacji auto- i allopsychicznej z gonitwą myśli i pobudzeniem.'],
['p_autops','Orientacja autopsychiczna','autopsychiczn','Orientacja co do własnej osoby – kim jestem.'],
['p_allops','Orientacja allopsychiczna','allopsychiczn','Orientacja co do miejsca i czasu.'],
['p_anozog','Anozognozja','anozognoz','Zaprzeczanie własnej niesprawności (np. niedowładu); uszkodzenie płata ciemieniowego półkuli niedominującej.'],
['p_astereo','Astereognozja','astereognoz','Nierozpoznawanie przedmiotów dotykiem.'],
['p_gerst','Zespół Gerstmanna','Gerstmann','Agnozja palców, agrafia, dyskalkulia i zaburzenia rozróżniania prawo-lewo; uszkodzenie pogranicza ciemieniowo-skroniowo-potylicznego półkuli dominującej.'],
['p_kluver','Zespół Klüvera-Bucy’ego','Klüver','Obustronne uszkodzenie płatów skroniowych: prozopagnozja, hiperseksualizm, impulsywność, utrudniony kontakt uczuciowy, otępienie.'],
['p_moria','Moria','mori[ae]','Wesołkowatość i niestosowne żarty przy uszkodzeniu podstawnych części płatów czołowych.'],
['p_adiad','Adiadochokineza','adiadochokinez','Niezdolność wykonywania szybkich ruchów naprzemiennych – objaw uszkodzenia móżdżku.'],
['p_hakim','Zespół Hakima','Hakim','Wodogłowie normotensyjne: narastające otępienie, zaburzenia chodu, nietrzymanie moczu.'],
['p_brodm','Pola Brodmanna','Brodmann','Obszary kory mózgu o określonych funkcjach; ich uszkodzenie daje korowe objawy ogniskowe.'],
['p_ekscyt','Ekscytotoksyczność','ekscytotoks','Śmierć neuronów z nadmiernego pobudzenia receptorów glutaminianu (NMDA, AMPA) i napływu wapnia.'],
['p_hiperprl','Hiperprolaktynemia','hiperprolaktyn','Podwyższone stężenie prolaktyny – m.in. po blokadzie D2 w szlaku guzkowo-lejkowym: mlekotok, brak miesiączki, ginekomastia.'],
['p_psychoza','Psychoza','psychoz','Stan silnie zakłóconego postrzegania rzeczywistości z urojeniami i omamami.'],
['p_ivdev','Dewiacyjny iloraz inteligencji','dewiacyjn','Wynik testu porównany z grupą w tym samym wieku: średnia 100, odchylenie standardowe 15.'],
['p_plynna','Inteligencja płynna','inteligencj\\w* płynn','Wrodzona zdolność dostrzegania złożonych relacji niezależnie od doświadczenia.'],
['p_skryst','Inteligencja skrystalizowana','skrystalizowan','Wiedza i umiejętności nabyte w danym kontekście kulturowym; zmienia się w ciągu życia.']
];

/* ---------- przypadki ---------- */
const CS=[
{id:'p_dt',mod:'Zaburzenia świadomości',ic:'levels',title:'Pająki na ścianie w 3. dobie po operacji',
 intro:'Pan Marek, 52 lata, jest w 3. dobie po planowej operacji przepukliny. W nocy pielęgniarka wzywa Cię, bo pacjent wyrywa wenflon i krzyczy, że po ścianach chodzą pająki.',
 steps:[
 {t:'Pacjent wie, jak się nazywa, ale twierdzi, że jest na dworcu i jest 1998 rok. Jest spocony, drży, strzepuje coś z kołdry. Żona mówi, że od lat pije ok. pół litra wódki dziennie; ostatni raz pił przed przyjęciem do szpitala.',v:{HR:'124',BP:'168/96',T:'38,1 °C',ORI:'auto + / allo −'},q:'Jak nazwiesz ten obraz?',
  o:[['Majaczenie drżenne (delirium tremens) w alkoholowym zespole abstynencyjnym',1,'Zaburzona orientacja allopsychiczna przy zachowanej autopsychicznej, omamy wzrokowe, objawy wegetatywne i ok. 3. doba od odstawienia alkoholu – klasyczny obraz.'],['Stan pomroczny',0,'W stanie pomrocznym zachowanie jest pozornie celowe, nie ma omamów, a zaburzona jest też orientacja autopsychiczna.'],['Zaostrzenie schizofrenii',0,'W schizofrenii omamy są zwykle słuchowe i występują przy jasnej świadomości. Tu świadomość jest zaburzona, a omamy – wzrokowe.'],['Somnolencja po opioidach',0,'Somnolencja to ilościowe obniżenie świadomości – pacjent byłby senny, a nie pobudzony z omamami.']]},
 {t:'Chcesz potwierdzić obraz przy łóżku. Podajesz pacjentowi czystą kartkę i prosisz, żeby przeczytał, co na niej napisano. Pacjent płynnie „czyta” zalecenia lekarskie.',v:{HR:'120',BP:'160/94',T:'38,0 °C',ORI:'auto + / allo −'},q:'Jak nazywa się ten objaw?',
  o:[['Objaw Reichardta',1,'Objaw czystej kartki – sugestia wywołuje omam. Typowy dla majaczenia drżennego.'],['Objaw Liepmanna',0,'Objaw Liepmanna to omamy wzrokowe wywołane uciskiem gałek ocznych.'],['Objaw Aschaffenburga',0,'To rozmowa przez wyłączony telefon pod wpływem sugestii.'],['Zespół Capgrasa',0,'Zespół Capgrasa to urojenie, że bliska osoba została zastąpiona sobowtórem – nie objaw sugestii.']]},
 {t:'Pacjent jest coraz bardziej pobudzony, nie chce przyjmować leków doustnie i próbuje wstać z łóżka.',v:{HR:'132',BP:'174/100',T:'38,4 °C',ORI:'auto + / allo −'},q:'Jakie leczenie jest pierwszym wyborem?',
  o:[['Lorazepam doustnie, a gdy objawy się utrzymują lub pacjent odmawia leków doustnych – lorazepam pozajelitowo lub haloperidol',1,'Tak zalecają wytyczne NICE CG100 w majaczeniu drżennym. Benzodiazepina leczy przyczynę – zespół odstawienny.'],['Fenytoina, żeby zapobiec drgawkom',0,'Wytyczne NICE wprost odradzają fenytoinę w drgawkach alkoholowych.'],['Podanie alkoholu, żeby złagodzić odstawienie',0,'Alkohol nie jest leczeniem zespołu abstynencyjnego – stosuje się benzodiazepiny w kontrolowanych dawkach.'],['Tylko obserwacja – objawy same ustąpią',0,'Majaczenie drżenne zagraża życiu. NICE zaleca leczenie w szpitalu z monitorowaniem.']]},
 {t:'Po opanowaniu pobudzenia zauważasz oczopląs i chwiejny chód. Pacjent jest wyraźnie niedożywiony.',v:{HR:'104',BP:'148/88',T:'37,6 °C',ORI:'poprawa'},q:'O czym musisz teraz pamiętać?',
  o:[['O tiaminie – pacjent ma duże ryzyko encefalopatii Wernickego',1,'NICE zaleca tiaminę u osób z dużym ryzykiem lub podejrzeniem encefalopatii Wernickego. Nieleczona może przejść w zespół Korsakowa z konfabulacjami.'],['O szybkim wlewie samej glukozy',0,'U niedożywionej osoby pijącej alkohol tiamina ma pierwszeństwo – sama glukoza zwiększa zapotrzebowanie na nią.'],['O wypisie, gdy tylko ustąpią omamy',0,'Pacjent wymaga dalszego leczenia, monitorowania i propozycji terapii uzależnienia.'],['Wyłącznie o tomografii głowy',0,'Obrazowanie bywa potrzebne, ale nie zastępuje podania tiaminy.']]}],
 sum:'Majaczenie drżenne rozpoznasz po zaburzonej orientacji allopsychicznej przy zachowanej autopsychicznej, omamach wzrokowych, objawach wegetatywnych i czasie od odstawienia alkoholu. Objawy sugestii (Reichardta, Liepmanna, Aschaffenburga) pomagają potwierdzić obraz. Pierwszym wyborem jest lorazepam; fenytoiny nie stosuje się. Zawsze pamiętaj o tiaminie.',
 src:[['NICE CG100 – Alcohol-use disorders: diagnosis and management of physical complications','https://www.nice.org.uk/guidance/cg100/chapter/1-Guidance'],['Skrypt: Psychopatologia ogólna – zaburzenia świadomości i spostrzegania','']]},
{id:'p_suic',mod:'Badanie stanu psychicznego',ic:'talk',title:'„Nic mnie już nie cieszy”',
 intro:'Pani Anna, 34 lata, przychodzi do poradni z powodu bezsenności. Od dwóch miesięcy budzi się o 4 rano, schudła 5 kg i przestała spotykać się ze znajomymi.',
 steps:[
 {t:'Pacjentka siedzi ze spuszczoną głową, mówi cicho i powoli. Pytana o samopoczucie, odpowiada: „Nic mnie już nie cieszy”.',v:{ORI:'pełna',NAP:'obniżony',SEN:'budzi się o 4:00',MASA:'−5 kg / 2 mies.'},q:'Jak nazwiesz utratę odczuwania przyjemności?',
  o:[['Anhedonia',1,'Utrata lub ograniczenie odczuwania przyjemności z dotychczasowych źródeł.'],['Abulia',0,'Abulia to brak chęci do działania. Może współwystępować, ale opis dotyczy przyjemności.'],['Atymia',0,'Atymia to ograniczona ekspresja uczuć – afekt blady, pusty. Tu chodzi o przeżywanie przyjemności.'],['Paratymia',0,'Paratymia to emocja niepasująca do treści wypowiedzi. U pacjentki smutek pasuje do treści.']]},
 {t:'Zastanawiasz się, czy zapytać o myśli samobójcze. Student na praktykach obawia się, że takie pytanie „podsunie jej pomysł”.',v:{ORI:'pełna',NAP:'obniżony',SEN:'budzi się o 4:00',MASA:'−5 kg / 2 mies.'},q:'Co robisz?',
  o:[['Pytam wprost i spokojnie – rozmowa o samobójstwie nie zwiększa ryzyka',1,'Przegląd badań (Dazzi i wsp., 2014) nie wykazał wzrostu myśli samobójczych po takich pytaniach; rozmowa może je wręcz zmniejszać.'],['Nie pytam, żeby nie zaszkodzić',0,'Pominięcie pytania sprawia, że ryzyko zostaje nierozpoznane.'],['Pytam tylko rodzinę, nie pacjentkę',0,'Wywiad od osób trzecich uzupełnia, ale nie zastępuje rozmowy z pacjentką.'],['Pytam na koniec wizyty, jeśli zostanie czas',0,'Ocena myśli samobójczych to obowiązkowa część badania stanu psychicznego u osoby z objawami depresji.']]},
 {t:'Pacjentka przyznaje, że „czasem myśli, że lepiej byłoby nie żyć”.',v:{ORI:'pełna',NAP:'obniżony',SEN:'budzi się o 4:00',MASA:'−5 kg / 2 mies.'},q:'O co pytasz dalej?',
  o:[['Czy ma plan, czy wcześniej podejmowała próby, jakie ma motywy i co ją powstrzymuje',1,'Ocena obejmuje obecne myśli, plan, wcześniejsze próby i ich okoliczności, motywy oraz czynniki chroniące.'],['Tylko, czy te myśli są codziennie',0,'Sama częstość to za mało – kluczowe są plan, wcześniejsze próby i czynniki chroniące.'],['Mówię, że ma wiele powodów do życia, i zmieniam temat',0,'Pocieszanie bez oceny zamyka rozmowę i pomija ocenę ryzyka.'],['Proszę o podpisanie obietnicy, że nic sobie nie zrobi, i kończę wizytę',0,'Taka obietnica nie zastępuje oceny ryzyka ani planu opieki.']]},
 {t:'Pacjentka mówi, że nie ma planu, nigdy nie próbowała odebrać sobie życia, a powstrzymuje ją myśl o córce.',v:{ORI:'pełna',NAP:'obniżony',SEN:'budzi się o 4:00',MASA:'−5 kg / 2 mies.'},q:'Jak to zapiszesz w dokumentacji?',
  o:[['„Pacjentka podaje, że miewa myśli rezygnacyjne; zaprzecza planom i próbom samobójczym; jako czynnik chroniący wskazuje córkę.”',1,'Zapis w 3. osobie, bez przedwczesnych etykiet, oddaje to, co pacjentka podała.'],['„Pacjentka ma depresję i jest bezpieczna.”',0,'To wniosek bez opisu – dokumentacja ma oddawać to, co podaje pacjent.'],['Nie zapisuję – temat jest zbyt osobisty',0,'Ocena myśli samobójczych musi być udokumentowana.'],['„Myśli samobójcze: brak.”',0,'To nieprawda – pacjentka opisała myśli rezygnacyjne.']]}],
 sum:'Obniżony nastrój, anhedonia, wczesne budzenie się i spadek masy ciała to sygnał, by ocenić ryzyko samobójcze. Pytaj wprost i stopniowo: myśli, plan, wcześniejsze próby, motywy, czynniki chroniące. Rozmowa o samobójstwie nie zwiększa ryzyka. Dokumentuj w 3. osobie. W sytuacji bezpośredniego zagrożenia życia – 112.',
 src:[['Dazzi i wsp. (2014) – Does asking about suicide and related behaviours induce suicidal ideation? Psychological Medicine','https://www.cambridge.org/core/product/FCAEE9E5BC840D76CF10AEBECD921AC9'],['Blades i wsp. (2018) – metaanaliza wpływu pytań o samobójstwo, Clin Psychol Rev','https://pubmed.ncbi.nlm.nih.gov/30014862/'],['Skrypt: Wywiad psychiatryczny – myśli i tendencje samobójcze','']]},
{id:'p_fep',mod:'Zaburzenia myślenia',ic:'thought',title:'Sąsiedzi słyszą moje myśli',
 intro:'Kuba, 21 lat, student. Rodzice przywożą go na SOR: od miesiąca zamyka się w pokoju, zakleił kamerkę w laptopie i przestał chodzić na zajęcia.',
 steps:[
 {t:'Kuba mówi: „Sąsiedzi słyszą, co myślę. Wiedzą wszystko, zanim to powiem.” Jest przytomny i w pełni zorientowany.',v:{HR:'92',BP:'128/80',T:'36,7 °C',ORI:'pełna'},q:'Jakie to urojenie?',
  o:[['Urojenie odsłonięcia myśli',1,'Przekonanie, że inni znają myśli chorego – typowe dla schizofrenii.'],['Urojenie wielkościowe',0,'Urojenia wielkościowe dotyczą wyjątkowych zdolności lub pozycji chorego.'],['Urojenie niewierności',0,'Dotyczy zdrady partnera – typowe dla paranoi alkoholowej.'],['Urojenie błędnego utożsamiania',0,'To przekonanie, że ktoś bliski został zastąpiony sobowtórem (zespół Capgrasa).']]},
 {t:'Opowiada też o głosie „w środku głowy”, który komentuje każdy jego ruch. Jest pewien, że głos jest prawdziwy.',v:{HR:'96',BP:'130/82',T:'36,7 °C',ORI:'pełna'},q:'Jak nazwiesz to doznanie?',
  o:[['Pseudohalucynacje słuchowe',1,'Doznanie rzutowane do wnętrza ciała – „głos w głowie”. Najczęściej w psychozach ze spektrum schizofrenii.'],['Halucynoidy',0,'Przy halucynoidach pacjent wie, że to nie jest rzeczywiste. Kuba wierzy w głos.'],['Iluzje słuchowe',0,'Iluzja wymaga realnego bodźca, który zostaje źle rozpoznany.'],['Omamy hipnagogiczne',0,'To fizjologiczne doznania przy zasypianiu.']]},
 {t:'To pierwszy taki epizod w życiu Kuby.',v:{HR:'90',BP:'126/80',T:'36,6 °C',ORI:'pełna'},q:'Co trzeba zrobić na początku diagnostyki?',
  o:[['Zlecić badanie obrazowe mózgu i badania somatyczne, żeby wykluczyć przyczynę organiczną',1,'Halucynacje często mają przyczynę organiczną w OUN, dlatego przy podejrzeniu przyczyny organicznej zleca się obrazowanie i badania somatyczne.'],['Od razu podać neuroleptyk bez badań',0,'Najpierw trzeba wykluczyć przyczyny organiczne i somatyczne.'],['Zlecić wyłącznie test inteligencji',0,'Test IQ nie odpowie na pytanie o przyczynę psychozy.'],['Odesłać do domu – to stres przed sesją',0,'Urojenia i pseudohalucynacje to objawy heteronomiczne, a nie zwykła reakcja na stres.']]},
 {t:'Po wykluczeniu przyczyn organicznych Kuba razem z lekarzem wybiera lek przeciwpsychotyczny. Po kilku tygodniach głosy cichną, ale pojawia się mlekotok i spadek libido.',v:{HR:'84',BP:'122/78',T:'36,6 °C',ORI:'pełna'},q:'Który szlak dopaminowy odpowiada za ten objaw niepożądany?',
  o:[['Guzkowo-lejkowy',1,'Blokada D2 znosi hamowanie prolaktyny – hiperprolaktynemia: mlekotok, zaburzenia libido.'],['Mezolimbiczny',0,'Blokada tego szlaku to efekt leczniczy – mniej objawów pozytywnych.'],['Nigrostriatalny',0,'Jego blokada daje objawy pozapiramidowe: parkinsonizm, akatyzję, dystonię.'],['Mezokortykalny',0,'Jego blokada może nasilać objawy negatywne.']]}],
 sum:'Urojenia odsłonięcia myśli i pseudohalucynacje słuchowe przy jasnej świadomości sugerują psychozę ze spektrum schizofrenii. Przy pierwszym epizodzie zawsze wyklucz przyczynę organiczną. Lek przeciwpsychotyczny wybiera się wspólnie z pacjentem. Objawy niepożądane neuroleptyków zrozumiesz przez szlaki dopaminowe.',
 src:[['NICE CG178 – Psychosis and schizophrenia in adults: prevention and management','https://www.nice.org.uk/guidance/cg178'],['Skrypt: Psychopatologia ogólna i neuropsychiatria – urojenia, omamy, szlaki dopaminowe','']]},
{id:'p_kors',mod:'Zaburzenia pamięci',ic:'memory',title:'Wczoraj byłem na rybach',
 intro:'Pan Henryk, 64 lata, od wielu lat nadużywa alkoholu. Córka zauważyła, że ojciec nie pamięta, co jadł na śniadanie, ale barwnie opowiada o czasach wojska.',
 steps:[
 {t:'Pytany, co robił wczoraj, z przekonaniem odpowiada, że był z kolegami na rybach. Córka mówi, że nie wychodził z domu. Następnego dnia na to samo pytanie opowiada o wizycie w banku.',v:{ORI:'czas −',HR:'78',BP:'136/84'},q:'Co to za objaw?',
  o:[['Konfabulacje',1,'Wypełniają lukę pamięciową, mają zmienną treść i są podatne na sugestię.'],['Omamy pamięci',0,'Omamy pamięci mają stałą treść i nie wypełniają luk.'],['Kryptomnezje',0,'To nieuświadomione wspomnienia brane za własne pomysły.'],['Déjà vu',0,'To złudzenie, że nowa sytuacja jest znana.']]},
 {t:'Mówisz: „Pewnie był pan wczoraj w kinie?”. Pacjent ochoczo opowiada o filmie.',v:{ORI:'czas −',HR:'78',BP:'136/84'},q:'Co pokazuje ta reakcja?',
  o:[['Podatność konfabulacji na sugestię',1,'To jedna z trzech cech odróżniających konfabulacje od omamów pamięci.'],['Urojenia wielkościowe',0,'Treść nie dotyczy wyjątkowości pacjenta.'],['Zachowaną pamięć bieżącą',0,'Wręcz przeciwnie – pamięć bieżąca jest głęboko upośledzona.'],['Celowe kłamstwo',0,'Konfabulacje są nieintencjonalne – pacjent nie kłamie świadomie.']]},
 {t:'Pewnego ranka pan Henryk zakłada garnitur, bo „musi iść do zakładu”, w którym pracował 30 lat temu.',v:{ORI:'czas −',HR:'80',BP:'138/86'},q:'Jak nazwiesz to zjawisko?',
  o:[['Ekmnezja',1,'Upośledzona pamięć bieżąca, zachowane dawne wspomnienia – pacjent traktuje przeszłość jak teraźniejszość.'],['Amnezja wsteczna',0,'Amnezja to luka; tu pacjent „żyje” w dawnym okresie.'],['Jamais vu',0,'To odbieranie znanej sytuacji jako nowej.'],['Stan pomroczny',0,'Stan pomroczny pojawia się nagle i kończy całkowitą niepamięcią epizodu.']]},
 {t:'Zbierasz objawy: głębokie zaburzenia pamięci świeżej, konfabulacje, wieloletnie nadużywanie alkoholu.',v:{ORI:'czas −',HR:'78',BP:'134/84'},q:'Jaki zespół rozpoznasz i jaki niedobór leży u jego podłoża?',
  o:[['Zespół amnestyczny Korsakowa – niedobór tiaminy (witaminy B1)',1,'Konfabulacje są charakterystyczne dla zespołu Korsakowa. U osób z ryzykiem encefalopatii Wernickego NICE zaleca tiaminę.'],['Zespół Hakima – wodogłowie',0,'Triada Hakima to otępienie, zaburzenia chodu i nietrzymanie moczu – bez typowych konfabulacji.'],['Majaczenie drżenne',0,'Brak zaburzeń świadomości, omamów i objawów wegetatywnych.'],['Zespół Gerstmanna',0,'To agnozja palców, agrafia, dyskalkulia i zaburzenie rozróżniania prawo-lewo.']]}],
 sum:'Konfabulacje wypełniają luki, zmieniają treść i poddają się sugestii – tym różnią się od omamów pamięci. Ekmnezja to życie przeszłością przy upośledzonej pamięci bieżącej. U osoby nadużywającej alkoholu ten obraz wskazuje na zespół Korsakowa; profilaktyka i leczenie opierają się na tiaminie.',
 src:[['NICE CG100 – Wernicke’s encephalopathy (tiamina)','https://www.nice.org.uk/guidance/cg100/chapter/1-Guidance'],['Skrypt: Psychopatologia ogólna – zaburzenia pamięci','']]},
{id:'p_cat',mod:'Zaburzenia aktywności ruchowej i woli',ic:'figure',title:'Zastygła na krześle',
 intro:'Pani Ewa, 45 lat, od dwóch dni nie je, nie pije i się nie odzywa. Mąż znalazł ją siedzącą nieruchomo na krześle w kuchni.',
 steps:[
 {t:'Pacjentka jest przytomna, wodzi wzrokiem, ale nie odpowiada na pytania. Unosisz jej rękę – ręka zostaje w powietrzu przez kilka minut.',v:{HR:'108',BP:'142/88',T:'37,4 °C',ORI:'brak kontaktu słownego'},q:'Jak nazywasz utrzymywanie nadanej pozycji?',
  o:[['Katalepsja',1,'Giętkość woskowata – pacjentka biernie utrzymuje pozycję nadaną przez badającego.'],['Katapleksja',0,'Katapleksja to nagły spadek napięcia mięśni w narkolepsji.'],['Posturyzm',0,'Posturyzm to aktywne przyjmowanie dziwnej pozy – tu pozycję nadałeś Ty.'],['Manieryzm',0,'Manieryzmy to dziwaczne gesty i ruchy.']]},
 {t:'Prosisz, żeby otworzyła usta – pacjentka jeszcze mocniej zaciska szczęki. Mimo zachęt nie mówi.',v:{HR:'110',BP:'144/90',T:'37,5 °C',ORI:'brak kontaktu słownego'},q:'Jakie objawy widzisz?',
  o:[['Negatywizm czynny i mutyzm',1,'Robi odwrotnie niż w poleceniu (negatywizm czynny) i nie mówi mimo zachęt (mutyzm).'],['Automatyzm nakazowy i echolalię',0,'Wtedy wykonywałaby polecenia i powtarzała słowa.'],['Agitację i gonitwę myśli',0,'Pacjentka jest w bezruchu, nie pobudzona.'],['Katapleksję i somnolencję',0,'Pacjentka jest przytomna, a napięcie mięśni jest wzmożone.']]},
 {t:'Kontakt słowny jest niemożliwy. Musisz ocenić stan psychiczny pacjentki.',v:{HR:'108',BP:'140/88',T:'37,4 °C',ORI:'brak kontaktu słownego'},q:'Jak badasz pacjentkę, która nie odpowiada?',
  o:[['Proste polecenia (spójrz na mnie, podaj rękę, zamknij oczy, wysuń język), prośba o gest, propozycja pisania',1,'Tak skrypt opisuje badanie w utrudnionym kontakcie – oceniasz też negatywizm.'],['Uznaję, że badanie jest niemożliwe',0,'Nawet bez słów da się zebrać dużo informacji.'],['Głośno krzyczę i potrząsam pacjentką',0,'To nie jest metoda badania i może wystraszyć pacjentkę – wiele osób w katatonii jest świadomych otoczenia.'],['Zlecam test inteligencji',0,'W tej sytuacji test IQ nic nie wnosi.']]},
 {t:'Rozpoznajesz zespół katatoniczny. Pacjentka od dwóch dni nie je i nie pije.',v:{HR:'112',BP:'146/90',T:'37,6 °C',ORI:'brak kontaktu słownego'},q:'Co dalej?',
  o:[['Szybko włączam lorazepam i jednocześnie szukam przyczyny, także somatycznej',1,'Wytyczne BAP (2023): leczenie zaczyna się szybko, nie zawsze czekając na wszystkie wyniki; lekiem z wyboru jest lorazepam, a gdy nie pomaga – elektrowstrząsy.'],['Czekam, aż pacjentka sama zacznie mówić',0,'Katatonia grozi odwodnieniem i innymi powikłaniami – wymaga szybkiego leczenia.'],['Podaję wysoką dawkę haloperidolu jako pierwszy lek',0,'Wytyczne BAP omawiają katatonię wywołaną neuroleptykami i złośliwy zespół neuroleptyczny – pierwszym wyborem są benzodiazepiny.'],['Uznaję, że to na pewno schizofrenia, i nie szukam innych przyczyn',0,'Katatonia może mieć przyczynę somatyczną; wytyczne wskazują m.in. obrazowanie i EEG.']]}],
 sum:'Katalepsja, negatywizm, mutyzm i stupor to objawy zespołu katatonicznego, który może mieć przyczynę psychiatryczną lub somatyczną. Badasz go prostymi poleceniami. Leczenie zaczyna się szybko: lorazepam (także jako próba diagnostyczna), a przy braku poprawy – elektrowstrząsy; równolegle szukasz przyczyny.',
 src:[['Rogers i wsp. (2023) – Evidence-based consensus guidelines for the management of catatonia (BAP)','https://pmc.ncbi.nlm.nih.gov/articles/PMC10101189/'],['Rogers, Zandi, David (2023) – The diagnosis and treatment of catatonia, Clinical Medicine','https://discovery.ucl.ac.uk/10170918/1/Diag%20and%20treatment%20of%20catatonia%20Rogers%20Clin%20Med%202023.pdf'],['Skrypt: Psychopatologia ogólna – zaburzenia aktywności ruchowej; Wywiad – badanie w utrudnionym kontakcie','']]}
];

return {PATH,LESSONS,NUMX,WINTRO,GLOSS:GL,TERMS:TR,CASES:CS,FIGS:LFIGS,SEC,forCard};
})();
