/* Medycyna nuklearna: lekcje, liczby, widżety, słownik, przypadki.
   Treść napisana od zera dla Indukcji na podstawie wytycznych EANM/SNMMI/ATA i podręczników (źródła na końcu każdej lekcji).
   Zakres dobrany do pytań z giełdy, ale bez kopiowania jej treści. */
window.NUKL=(()=>{
Object.assign(ART.A,{
n_atom:()=>`<circle cx="60" cy="60" r="10" class="y"/><ellipse cx="60" cy="60" rx="46" ry="17" class="ow" style="fill:none;stroke-width:5"/><ellipse cx="60" cy="60" rx="46" ry="17" class="ol" style="fill:none;stroke-width:5" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="46" ry="17" class="oc" style="fill:none;stroke-width:5" transform="rotate(120 60 60)"/><circle cx="104" cy="58" r="5" class="c"/>`,
n_trefoil:()=>`<circle cx="60" cy="60" r="50" class="y"/><circle cx="60" cy="60" r="9" class="d"/><path d="M60 46L44 18a48 48 0 0 1 32 0zM72 67l32-1a48 48 0 0 1-16 28zM48 67L32 94a48 48 0 0 1-16-28z" class="d"/>`,
n_camera:()=>`<rect x="20" y="14" width="80" height="44" rx="10" class="w"/><rect x="26" y="52" width="68" height="10" class="d"/><path d="M30 62v6M42 62v6M54 62v6M66 62v6M78 62v6M90 62v6" class="od" style="stroke-width:3"/><rect x="18" y="92" width="84" height="12" rx="6" class="l"/><ellipse cx="60" cy="88" rx="22" ry="8" class="c"/><path d="M60 72v10M50 74l4 8M70 74l-4 8" class="oy" style="stroke-width:3"/>`,
n_pet:()=>`<circle cx="60" cy="60" r="48" class="w"/><circle cx="60" cy="60" r="30" class="l"/><circle cx="60" cy="60" r="7" class="y"/><path d="M60 60L22 30M60 60l38 30" class="oc" style="stroke-width:4"/><circle cx="22" cy="30" r="5" class="c"/><circle cx="98" cy="90" r="5" class="c"/>`,
n_thyroid:()=>`<path d="M42 30c-14 6-18 30-12 50s20 22 26 10c2-6 4-10 4-10s2 4 4 10c6 12 20 10 26-10s2-44-12-50c-8-3-14 6-18 14-4-8-10-17-18-14z" class="c"/><rect x="52" y="10" width="16" height="22" rx="6" class="w"/><circle cx="76" cy="52" r="7" class="y"/>`,
n_bone:()=>`<path d="M30 22a12 12 0 0 1 20 6l22 44a12 12 0 0 1 14 18 12 12 0 0 1-20-6L44 40a12 12 0 0 1-14-18z" class="w"/><circle cx="58" cy="58" r="7" class="c"/><circle cx="74" cy="84" r="4" class="y"/>`,
n_shield:()=>`<path d="M60 10l40 14v30c0 28-18 46-40 56-22-10-40-28-40-56V24z" class="w"/><path d="M60 22l28 10v22c0 20-12 34-28 42z" class="l"/><circle cx="60" cy="58" r="10" class="y"/>`,
n_liver:()=>`<path d="M14 54c0-22 30-32 62-30s32 10 30 22c-2 20-30 22-44 34s-26 18-36 10S14 70 14 54z" class="c"/><path d="M62 30c-4 20-2 36 6 48" class="od" style="stroke-width:3"/><circle cx="88" cy="74" r="9" class="y"/>`
});
const SEC={'Radiofarmaceutyki i izotopy':'n_atom','Aparatura: gamma kamera, SPECT i PET':'n_camera','Ochrona radiologiczna i dawki':'n_trefoil','Tarczyca – diagnostyka':'n_thyroid','Leczenie radiojodem':'n_thyroid','Kardiologia nuklearna':'heart','Płuca: scyntygrafia V/P':'lungs','Układ kostny':'n_bone','Nerki i drogi moczowe':'kidney','Mózg i OUN':'brain','Onkologia: PET i guzy neuroendokrynne':'n_pet','Przewód pokarmowy, zakażenia i radiosynowektomia':'n_liver'};
Object.assign(ART.SEC,SEC);
const RULES=[[/jod|tarczyc|Graves|Basedow|TSH|radiojod|I-131|I-123|Marinell/i,'n_thyroid'],[/PET|FDG|SUV|koincyd|anihil|pozyton|PSMA|DOTA/i,'n_pet'],[/kolimat|kryszt|fotopowiel|SPECT|gamma kamer/i,'n_camera'],[/Gy\b|Sv\b|siwert|grej|ALARA|osłon|dozymetr|skażen|bekerel|kiur|Bq\b|Ci\b/i,'n_trefoil'],[/mięśni\w* serc|perfuzj\w* serc|MIBI|tetrofosmin|tal|wentrykulograf|adenozyn|regadenozon|dipirydamol|dobutamin|akinez|amyloid/i,'heart'],[/płuc|MAA|zator|Technegas|wentylac/i,'lungs'],[/kości|kostn|difosfon|MDP|superscan|przerzut\w* do kości|Sm-153|Ra-223|Sr-89/i,'n_bone'],[/nerk|MAG3|DMSA|DTPA.*nerk|kaptopryl|furosemid|renogra/i,'kidney'],[/mózg|HMPAO|ECD|DaT|ioflupan|cysternograf|PMR|śmierć mózgu/i,'brain'],[/wątrob|żółc|HIDA|IDA|Meckel|krwawien|koloid|leukocyt|synow/i,'n_liver']];
const forCard=c=>{for(const [re,id] of RULES)if(re.test(c.q))return ART.svg(id);for(const [re,id] of RULES)if(re.test(c.q+' '+c.a))return ART.svg(id);return ART.svg(SEC[c.s]||'n_atom')};
const PATH=Object.keys(SEC);

const Z={
 rsp:'Saha G.B. Fundamentals of Nuclear Pharmacy, 8. wyd., Springer 2023',
 fiz:'Cherry S.R., Sorenson J.A., Phelps M.E. Physics in Nuclear Medicine, 4. wyd., Elsevier 2012',
 nndc:'NNDC / IAEA – dane rozpadu radionuklidów (półokresy, energie)',
 icrp:'ICRP Publication 103 (2007) i 128 (2015) – dawki i zalecenia ochrony radiologicznej',
 pl:'Ustawa Prawo atomowe i rozporządzenie MZ w sprawie bezpiecznego stosowania promieniowania jonizującego w medycynie',
 rai:'EANM guideline on radioiodine therapy of benign thyroid disease, Eur J Nucl Med Mol Imaging 2023;50:3324–3348',
 ata:'2025 ATA Management Guidelines for Adult Patients with Differentiated Thyroid Cancer, Thyroid 2025;35:841–985',
 mpi:'EANM procedural guidelines for radionuclide myocardial perfusion imaging with SPECT and SPECT/CT, 2015',
 vq:'EANM guideline for ventilation/perfusion SPECT (Bajc i wsp.), Eur J Nucl Med Mol Imaging 2019;46:2429–2451',
 bone:'EANM practice guidelines for bone scintigraphy, Eur J Nucl Med Mol Imaging 2016;43:1723–1738',
 renal:'SNMMI/EANM guideline for diuretic renal scintigraphy in adults (2018) i renal scintigraphy in adults',
 fdg:'FDG PET/CT: EANM procedure guidelines for tumour imaging, version 2.0, 2015',
 psma:'PSMA PET/CT: joint EANM/SNMMI procedure guideline 2.0, 2023',
 rso:'EANM guideline for radiosynoviorthesis, Eur J Nucl Med Mol Imaging 2022;49:681–708'
};
const src=k=>'**Źródła:** '+k.map(x=>Z[x]).join(' · ');

const LESSONS=[
{s:'Radiofarmaceutyki i izotopy',lead:'Medycyna nuklearna pokazuje, jak narząd pracuje, a nie tylko jak wygląda. Wszystko zaczyna się od radiofarmaceutyku – cząsteczki, która jedzie tam, gdzie chcemy, i niesie ze sobą sygnał.',
 key:['radiofarmaceutyk = nośnik (dokąd trafi) + radionuklid (sygnał albo leczenie)','γ i β+ służą do diagnostyki, β− i α do leczenia','1/Tef = 1/Tfiz + 1/Tbiol, więc półokres efektywny jest zawsze krótszy od obu','reaktor – nadmiar neutronów (I-131, Mo-99); cyklotron – niedobór (F-18, C-11, I-123); generator – Tc-99m, Ga-68, Rb-82','Tc-99m: generator Mo-99, 6 h, γ 140 keV'],
 c:[['Czym jest radiofarmaceutyk',`Radiofarmaceutyk ma dwie części. **Nośnik** decyduje, gdzie cząsteczka się zgromadzi (np. difosfonian w kości, MAA w naczyniach płuc). **Radionuklid** wysyła promieniowanie, które rejestrujemy albo którym leczymy.

Podaje się go w ilościach śladowych, więc nie działa farmakologicznie i rzadko daje reakcje uboczne. Obraz pokazuje czynność: przepływ, metabolizm, wydzielanie, receptory.`],
 ['Rodzaje promieniowania',`| Rodzaj | Co to jest | Zasięg w tkance | Zastosowanie
| α | jądro helu (2 protony + 2 neutrony) | < 0,1 mm | leczenie (Ra-223)
| β− | elektron z jądra | milimetry | leczenie (I-131, Lu-177, Y-90, Sm-153)
| β+ | pozyton → anihilacja → 2 fotony 511 keV | ok. 1–2 mm do anihilacji | PET (F-18, Ga-68, C-11, N-13, O-15, Rb-82)
| γ | foton z jądra | przenika ciało | scyntygrafia, SPECT (Tc-99m, I-123, In-111)

Promieniowanie lecznicze ma oddać energię blisko celu, więc musi mieć mały zasięg – to cecha β− i α. Do obrazowania potrzebny jest foton, który wyjdzie z ciała do detektora.`],
 ['Półokresy',`**Półokres fizyczny** (Tfiz) to czas, po którym rozpada się połowa jąder – czyli aktywność spada do połowy. Nie da się go zmienić.

**Półokres biologiczny** (Tbiol) to czas, w którym organizm usuwa połowę substancji (nerki, żółć, metabolizm).

**Półokres efektywny** łączy oba procesy: 1/Tef = 1/Tfiz + 1/Tbiol. Dlatego Tef jest zawsze krótszy od półokresu fizycznego i od biologicznego.

Po 10 półokresach zostaje ok. 0,1% aktywności – stąd np. zasada przechowywania odpadów i skażonych rzeczy do rozpadu.`],
 ['Skąd się biorą radionuklidy',`- **Reaktor jądrowy** – jądra bombardowane neutronami dostają ich nadmiar i rozpadają się β−: I-131, Mo-99, Lu-177, Sm-153, Sr-89, C-14.
- **Cyklotron** – przyspieszone protony dają jądra z niedoborem neutronów, które rozpadają się β+ lub przez wychwyt elektronu: F-18, C-11, N-13, O-15, I-123, Tl-201, Ga-67, In-111.
- **Generator** – długożyciowy radionuklid macierzysty rozpada się do krótkożyciowego potomnego, który wymywa się z kolumny: Mo-99 (66 h) → Tc-99m (6 h), Ge-68 (271 dni) → Ga-68 (68 min), Sr-82 (25 dni) → Rb-82 (75 s).

> C-11 (20 min), N-13 (10 min) i O-15 (2 min) żyją tak krótko, że ośrodek musi mieć własny cyklotron. F-18 (110 min) można dowieźć, a Ga-68 bierze się z generatora.`],
 ['Technet-99m – koń roboczy',`Tc-99m wysyła prawie wyłącznie fotony γ o energii **140 keV** – idealnej dla gamma kamery. Ma półokres **6 h** – wystarczy na badanie, a pacjent szybko przestaje promieniować. Nie emituje β, więc dawka jest mała.

Powstaje w **generatorze molibdenowym** w każdym zakładzie: Mo-99 rozpada się do Tc-99m, który wymywa się solą fizjologiczną jako nadtechnecjan sodu. Z gotowych zestawów znakuje się nim dziesiątki nośników: MDP (kości), MIBI (serce), MAA (płuca), MAG3 i DMSA (nerki), HMPAO (mózg), koloidy (wątroba, węzły chłonne).`],
 ['Idealny radioznacznik',`Do diagnostyki:
- czysty emiter γ (bez α i β – niepotrzebna dawka),
- energia 100–200 keV (najlepiej ok. 140 keV),
- półokres krótki, ale dłuższy niż czas badania,
- tani i łatwo dostępny,
- gromadzi się swoiście w badanym narządzie i szybko znika z tła.

Do leczenia odwrotnie: emiter β− lub α, półokres rzędu dni i duża energia oddana lokalnie.`],
 ['Kontrola jakości preparatu',`- **Czystość radionuklidowa** – brak obcych radionuklidów, np. molibdenu-99 w eluacie technetu (tzw. przebicie Mo-99).
- **Czystość radiochemiczna** – ten sam radionuklid w niewłaściwej formie chemicznej, np. wolny nadtechnecjan w preparacie znakowanym. Daje wychwyt w tarczycy, żołądku i śliniankach.
- **Czystość chemiczna** – brak domieszek nieradioaktywnych, np. jonów glinu z kolumny generatora.
- **Jałowość i apirogenność.**`],
 ['Najważniejsze radionuklidy',`| Radionuklid | Półokres | Promieniowanie | Główne użycie
| Tc-99m | 6 h | γ 140 keV | większość scyntygrafii
| I-123 | 13 h | γ 159 keV | tarczyca, MIBG, DaTscan
| I-131 | 8 dni | β− + γ 364 keV | leczenie tarczycy, MIBG
| F-18 | 110 min | β+ | FDG, PSMA, fluorek
| Ga-68 | 68 min | β+ | DOTATATE, PSMA
| C-11 | 20 min | β+ | cholina, metionina
| Rb-82 | 75 s | β+ | perfuzja serca PET
| Tl-201 | 73 h | promieniowanie X/γ (wychwyt elektronu) | perfuzja serca
| In-111 | 2,8 dnia | γ 171 i 245 keV | pentetreotyd, leukocyty, cysternografia
| Lu-177 | 6,6 dnia | β− + γ | PRRT, PSMA

`+src(['rsp','fiz','nndc'])]],
 w:['n_decay','n_teff']},
{s:'Aparatura: gamma kamera, SPECT i PET',lead:'Detektor ma zobaczyć fotony wylatujące z pacjenta i ustalić, skąd przyszły. Gamma kamera robi to kolimatorem z ołowiu, PET – elektroniką koincydencji.',
 key:['tor fotonu: kolimator → kryształ NaI(Tl) → fotopowielacze → analizator amplitudy','światło po pochłonięciu fotonu emituje kryształ scyntylacyjny','zbieżny i otworkowy kolimator powiększają, rozbieżny pomniejsza','PET: anihilacja → 2 × 511 keV pod 180° → rejestracja w koincydencji','koincydencja przypadkowa = fotony z dwóch różnych anihilacji'],
 c:[['Gamma kamera krok po kroku',`1. **Kolimator** z ołowiu przepuszcza tylko fotony lecące pod określonym kątem. Bez niego nie byłoby obrazu, tylko rozmyta plama.
2. **Kryształ scyntylacyjny** (jodek sodu domieszkowany talem, NaI(Tl)) pochłania foton γ i emituje błysk światła.
3. **Fotopowielacze** zamieniają światło na impuls elektryczny i go wzmacniają.
4. **Układ pozycjonujący i analizator amplitudy** ustalają miejsce błysku i energię. Okno energetyczne odrzuca fotony rozproszone, które straciły energię.
5. **Komputer** składa zliczenia w obraz.`],
 ['Rodzaje kolimatorów',`| Kolimator | Obraz | Kiedy
| równoległootworowy | wielkość 1:1 | standard; niskoenergetyczny wysokiej rozdzielczości dla Tc-99m, średnio- i wysokoenergetyczny dla In-111, Ga-67, I-131
| zbieżny | powiększa | małe narządy, dzieci
| rozbieżny | pomniejsza | duże pole widzenia na małej kamerze
| otworkowy (pinhole) | silnie powiększa | tarczyca, małe stawy

Grubsze przegrody kolimatora są potrzebne przy fotonach o większej energii, bo inaczej przechodzą przez ołów.`],
 ['Rodzaje badań',`- **Statyczne** – jeden obraz po zgromadzeniu znacznika (tarczyca, DMSA).
- **Dynamiczne** – seria obrazów i krzywe aktywność–czas (renoscyntygrafia, przepływ).
- **Całego ciała** – przesuw głowic wzdłuż pacjenta (kości, rak tarczycy).
- **Bramkowane EKG** – zliczenia z kolejnych faz cyklu serca (bramkowany SPECT, wentrykulografia).
- **SPECT** – głowice obracają się wokół pacjenta, a komputer rekonstruuje przekroje (metody iteracyjne lub projekcja wsteczna z filtrem). Filtr wygładzający szum stosuje się w ramach rekonstrukcji albo po niej – zależy od metody.`],
 ['PET – fizyka koincydencji',`Pozyton po przebyciu ok. 1–2 mm łączy się z elektronem i **anihiluje**: powstają dwa fotony po **511 keV** lecące w przeciwne strony (ok. 180°). Pierścień detektorów rejestruje parę tylko wtedy, gdy oba fotony dotrą prawie jednocześnie (w oknie rzędu nanosekund) – to **koincydencja**. Źródło leży na linii łączącej oba detektory.

Taka „kolimacja elektroniczna” nie wymaga ołowiu, więc PET ma większą czułość i rozdzielczość niż SPECT.

| Koincydencja | Co się stało
| prawdziwa | oba fotony z tej samej anihilacji, bez rozproszenia
| rozproszona | jeden foton zmienił kierunek w ciele – błędna linia
| przypadkowa (losowa) | dwa fotony z **różnych** anihilacji trafiły w tym samym oknie czasu`],
 ['SUV i hybrydy',`**SUV** (standaryzowany wskaźnik wychwytu) = stężenie znacznika w tkance / (aktywność podana / masa ciała). SUV = 1 oznacza rozkład równomierny. Zależy od czasu od podania, glikemii, masy ciała i aparatu – porównuje się go ostrożnie.

**Hybrydy** łączą obraz czynnościowy z anatomicznym: SPECT/CT, PET/CT i PET/MR – wszystkie są w użyciu. CT służy też do korekcji pochłaniania fotonów w ciele.

`+src(['fiz','fdg'])]],
 w:[]},
{s:'Ochrona radiologiczna i dawki',lead:'Promieniowanie da się zmierzyć i ograniczyć. Trzy słowa wystarczą na większość pytań: czas, odległość, osłona.',
 key:['Bq = 1 rozpad/s; 1 Ci = 37 GBq; 1 mCi = 37 MBq','Gy – dawka pochłonięta (1 Gy = 100 rad); Sv – równoważna i skuteczna','ALARA – tak nisko, jak to rozsądnie osiągalne','β osłania tworzywo sztuczne, γ ołów','ciąża i karmienie piersią – bezwzględne przeciwwskazania do leczenia radiojodem'],
 c:[['Jednostki',`| Wielkość | Jednostka SI | Dawna jednostka
| aktywność | bekerel (Bq) = 1 rozpad na sekundę | kiur (Ci) = 3,7 × 10¹⁰ Bq = 37 GBq
| dawka pochłonięta | grej (Gy) = 1 J/kg | rad; 1 Gy = 100 rad
| dawka równoważna i skuteczna | siwert (Sv) | rem; 1 Sv = 100 rem
| ekspozycja (jonizacja powietrza) | C/kg | rentgen; 1 R = 2,58 × 10⁻⁴ C/kg

Przeliczenia na egzamin: **1 mCi = 37 MBq**, więc 10 mCi = 370 MBq, a 20 mCi = 740 MBq. Grej i siwert to różne wielkości – nie przelicza się ich na bekerele.`],
 ['Dawki',`- **Dawka pochłonięta** (Gy) – energia oddana jednostce masy.
- **Dawka równoważna** (Sv) – dawka pochłonięta pomnożona przez współczynnik wagowy promieniowania (fotony i elektrony 1, cząstki α 20).
- **Dawka skuteczna** (Sv) – suma dawek równoważnych w narządach pomnożonych przez współczynniki wagowe tkanek. Opisuje ryzyko późnych skutków i pozwala porównać różne badania.

Skutki **deterministyczne** mają próg, a powyżej niego nasilają się z dawką (rumień, zaćma, niepłodność). Skutki **stochastyczne** (nowotwory, zmiany genetyczne) nie mają progu – z dawką rośnie ich prawdopodobieństwo.`],
 ['Zasady ochrony',`Trzy zasady: **uzasadnienie** (badanie musi przynieść korzyść), **optymalizacja** (ALARA – „as low as reasonably achievable”, tak nisko, jak to rozsądnie osiągalne) i **limity dawek** (dla pracowników 20 mSv rocznie dawki skutecznej, dla ludności 1 mSv; nie dotyczą pacjenta).

W praktyce:
- **czas** – krócej przy źródle,
- **odległość** – moc dawki maleje z kwadratem odległości: dwa razy dalej to cztery razy mniej,
- **osłony** – α zatrzyma kartka papieru, β tworzywo sztuczne lub pleksi (ołów jako pierwsza warstwa wytwarza promieniowanie hamowania), γ ołów lub wolfram.

> Plastikowa strzykawka pochłania całe promieniowanie czystego emitera β, takiego jak Sr-89. Przy Tc-99m czy I-131 (γ) potrzebna jest osłona wolframowa.`],
 ['Dozymetria i mierniki',`Pracownicy noszą **dozymetry indywidualne**: termoluminescencyjne (TLD), luminescencyjne OSL, filmowe (kasety) lub elektroniczne, a przy pracy z preparatami – dozymetry pierścionkowe na palce.

Licznik **Geigera–Müllera** wykrywa skażenia i mierzy moc dawki „tu i teraz” – to miernik, a nie dozymetr osobisty sumujący dawkę.

Mierniki kalibruje się **przed pierwszym użyciem, okresowo (zwykle co roku) i po każdej naprawie**. Kalibrator aktywności sprawdza się codziennie.`],
 ['Skażenie',`Skażone ubranie: **natychmiast zdjąć**, włożyć do worka i przechować do rozpadu (Tc-99m po kilku dniach), potem zmierzyć. Nie prać od razu.

Skażona skóra: myć letnią wodą z mydłem, delikatnie, bez szorowania i gorącej wody (rozszerza naczynia i ułatwia wchłanianie). Kontrolować miernikiem.`],
 ['Ciąża, karmienie, otoczenie pacjenta',`- **Ciąża** – leczenie radioizotopowe (zwłaszcza I-131) jest bezwzględnie przeciwwskazane. Badanie diagnostyczne tylko przy wyraźnym uzasadnieniu, z najmniejszą aktywnością. Przed leczeniem – test ciążowy.
- **Karmienie piersią** – po I-131 karmienie tego dziecka trzeba zakończyć na stałe (laktację najlepiej przerwać kilka tygodni przed leczeniem). Po większości preparatów technetu przerwa nie jest potrzebna albo trwa kilka godzin; po nadtechnecjanie zwykle ok. 12 h. Odciągnięty w tym czasie pokarm się wylewa.
- **Otoczenie** – po badaniu pacjent przez kilka godzin unika bliskiego kontaktu z małymi dziećmi i ciężarnymi; po leczeniu I-131 – przez kilka dni (zasady ustala zakład).

Inne przeciwwskazania względne do terapii radioizotopowej: niewydolność szpiku (leukocyty, płytki), nietrzymanie moczu (skażenie otoczenia), brak współpracy.

`+src(['icrp','pl','fiz'])]],
 w:['n_units']},
{s:'Tarczyca – diagnostyka',lead:'Tarczyca wychwytuje jod przez symporter NIS. Ten sam transporter przepuszcza nadtechnecjan – dlatego da się ją obejrzeć technetem, a leczyć jodem.',
 key:['NIS wychwytuje jod i nadtechnecjan, ale tylko jod jest organifikowany','wysoki wychwyt: Graves, wole guzkowe toksyczne; niski: zapalenia, nadmiar jodu, egzogenna tyroksyna','podstawowym badaniem obrazowym tarczycy jest USG','scyntygrafia nie jest badaniem przesiewowym','scyntygrafia całego ciała w raku: TSH > 30 mIU/l – odstawienie L-T4 na 3–4 tyg. albo rhTSH'],
 c:[['Fizjologia w pigułce',`Tyreocyty pobierają jodek z krwi przez **symporter sodowo-jodkowy (NIS)**, a peroksydaza tarczycowa wbudowuje go w tyreoglobulinę (organifikacja). Gruczoł wydziela głównie **tyroksynę (T4)** – ok. 80–90% hormonów; T3 powstaje w większości z T4 w tkankach.

Nadtechnecjan ma podobny ładunek i wielkość jak jodek, więc też wnika przez NIS, ale **nie jest organifikowany** – pokazuje sam wychwyt.`],
 ['Radioznaczniki',`| Znacznik | Cechy | Kiedy
| Tc-99m nadtechnecjan | dostępny, tani, obraz po ok. 20 min od podania i.v. | rutynowa scyntygrafia
| I-123 | idealny: γ 159 keV, 13 h, bez β | wychwyt i obraz, gdy dostępny
| I-131 | β− + γ 364 keV, 8 dni – duża dawka dla tarczycy | diagnostyka raka po tyreoidektomii (całe ciało), test wychwytu przed leczeniem

I-131 do zwykłej scyntygrafii nie nadaje się: daje tarczycy dużo większą dawkę niż technet i gorszy obraz.`],
 ['Wychwyt jodu',`Wychwyt radiojodu mierzy się zwykle po 24 h; prawidłowo to ok. 15–30% podanej aktywności (zależy od podaży jodu w regionie).

- **Wysoki:** choroba Gravesa-Basedowa, wole guzkowe toksyczne, niedobór jodu.
- **Niski:** zapalenia tarczycy (podostre de Quervaina, bezbolesne, poporodowe), nadmiar jodu (kontrast, amiodaron), przyjmowanie tyroksyny (tyreotoksykoza egzogenna).

Tyreotoksykoza z niskim wychwytem oznacza, że gruczoł nie produkuje nadmiaru hormonu, tylko go uwalnia albo hormon pochodzi z zewnątrz – radiojod w takiej sytuacji nie zadziała.`],
 ['Obrazy, które trzeba znać',`- **Choroba Gravesa** – powiększony gruczoł, rozlany, jednolicie wzmożony wychwyt.
- **Guzek autonomiczny (toksyczny)** – „gorące” ognisko, reszta miąższu wygaszona przez obniżone TSH.
- **Wole wieloguzkowe toksyczne** – kilka gorących ognisk na tle słabego wychwytu.
- **Guzek „zimny”** – brak wychwytu; wymaga USG i biopsji, bo może być rakiem.
- **Zapalenie tarczycy** – słaby lub żaden wychwyt.
- **Tarczyca ektopowa** – wychwyt u nasady języka lub w śródpiersiu.`],
 ['Wskazania',`- różnicowanie przyczyn nadczynności (Graves, autonomia, zapalenie),
- guzki przy obniżonym TSH – szukanie autonomii,
- kwalifikacja do leczenia radiojodem i kontrola po nim,
- wole zamostkowe,
- tarczyca ektopowa, wrodzona niedoczynność (brak gruczołu czy ektopia),
- rak zróżnicowany po operacji – scyntygrafia całego ciała.

Scyntygrafia **nie** jest badaniem przesiewowym. Podstawą obrazowania tarczycy jest **USG**.`],
 ['Scyntygrafia całego ciała w raku zróżnicowanym',`Komórki raka słabiej wychwytują jod niż zdrowa tarczyca, więc potrzebują silnej stymulacji: **TSH > 30 mIU/l**. Można ją uzyskać na dwa sposoby:
- **odstawić lewotyroksynę na 3–4 tygodnie** (pacjent przechodzi przez niedoczynność),
- podać **rekombinowane TSH (rhTSH)** – dwa wstrzyknięcia domięśniowe w dwa kolejne dni, bez odstawiania hormonu. Wytyczne ATA 2025 wolą tę drogę przed ablacją.

Do tego dieta uboga w jod przez 1–2 tygodnie i brak kontrastu jodowego. Do badania diagnostycznego podaje się zwykle kilkadziesiąt do ok. 185 MBq I-131 (albo I-123) i oznacza tyreoglobulinę stymulowaną. Aktywności rzędu setek MBq i gigabekereli to już leczenie.

`+src(['rsp','rai','ata'])]],
 w:[]},
{s:'Leczenie radiojodem',lead:'I-131 to pierwszy lek teranostyczny: promieniowanie γ pokazuje, gdzie jest, a β niszczy komórki, które go wychwyciły. Od 1941 r. leczy nadczynność tarczycy.',
 key:['wskazania łagodne: Graves, guzek autonomiczny, wole wieloguzkowe toksyczne, duże wole obojętne','przeciwwskazania bezwzględne: ciąża i karmienie piersią','Graves leczymy w eutyreozie; guzki autonomiczne przy subklinicznej nadczynności (TSH < 0,1)','wzór Marinellego: dawka docelowa, masa tarczycy, wychwyt, półokres efektywny – bez wieku','najwyższe aktywności: rak zróżnicowany tarczycy'],
 c:[['Jak działa',`I-131 gromadzi się w tyreocytach przez NIS. Promieniowanie β− o zasięgu kilku milimetrów niszczy komórki od środka i oszczędza tkanki wokół gruczołu. Promieniowanie γ (364 keV) pozwala zobaczyć, gdzie jod trafił.

Efekt narasta przez kilka tygodni do miesięcy, dlatego część pacjentów przez pewien czas nadal bierze tyreostatyk lub β-bloker.`],
 ['Wskazania',`Choroby łagodne:
- **choroba Gravesa-Basedowa** – zwłaszcza nawrót po leczeniu tyreostatykami (ok. 12–18 miesięcy), działania niepożądane tyreostatyków (np. agranulocytoza), przeciwwskazania do operacji,
- **guzek autonomiczny toksyczny**,
- **wole wieloguzkowe toksyczne**,
- **duże wole obojętne** – w celu zmniejszenia objętości, gdy operacja jest niemożliwa lub niechciana.

Rak zróżnicowany tarczycy (po tyreoidektomii): ablacja resztek (zwykle 1,1–3,7 GBq) i leczenie przerzutów (zwykle 3,7–7,4 GBq) – to **największe** aktywności I-131.

Nie leczy się radiojodem zapaleń tarczycy ani tyreotoksykozy z niskim wychwytem – jod nie wejdzie do komórek.`],
 ['Przeciwwskazania',`**Bezwzględne:** ciąża i karmienie piersią. Kobieta nie powinna zajść w ciążę przez co najmniej 6 miesięcy po leczeniu; mężczyznom zaleca się kilkumiesięczną antykoncepcję.

**Względne:**
- nieopanowana, ciężka tyreotoksykoza – najpierw wyrównanie tyreostatykiem,
- aktywna, umiarkowana lub ciężka orbitopatia – najpierw jej leczenie; przy łagodnej osłona glikokortykosteroidem,
- podejrzenie raka w guzku – operacja,
- brak możliwości przestrzegania zasad ochrony radiologicznej (np. nietrzymanie moczu, opieka nad małym dzieckiem bez zastępstwa).

Młody wiek sam w sobie przeciwwskazaniem nie jest.`],
 ['Przygotowanie i stan hormonalny',`- Tyreostatyk odstawia się kilka dni przed podaniem (zwykle 3–7 dni), żeby nie blokował wychwytu.
- Dieta uboga w jod, brak kontrastu jodowego przez kilka tygodni, odstawienie preparatów jodu i (jeśli się da) amiodaronu.
- Test ciążowy u kobiet w wieku rozrodczym.

Stan tarczycy w chwili leczenia:
- **choroba Gravesa** – eutyreoza lub nadczynność opanowana lekami (TSH > 0,1, fT4 i fT3 w normie),
- **guzek autonomiczny i wole guzkowe toksyczne** – **subkliniczna nadczynność** (TSH < 0,1, fT4 w normie). Zahamowane TSH wygasza zdrowy miąższ, więc jod trafia głównie do autonomicznych guzków, a zdrowa tkanka jest chroniona.`],
 ['Ile podać – wzór Marinellego',`Aktywność można ustalić stałą (np. kilkaset MBq w chorobie Gravesa) albo wyliczyć ze wzoru Marinellego:

**A = (D × m × K) / (wychwyt₂₄ × Tef)**

gdzie D – zamierzona dawka pochłonięta w tarczycy (Gy), m – masa tarczycy lub guzka (z USG), wychwyt – maksymalny wychwyt jodu (%), Tef – półokres efektywny w tarczycy (dni), K – stała przeliczeniowa.

Wynik zależy od dawki docelowej, masy gruczołu, wychwytu i półokresu efektywnego. **Nie zależy od wieku** ani bezpośrednio od półokresu biologicznego (ten jest ukryty w efektywnym).`],
 ['Powikłania i kontrola',`**Wczesne:** popromienne zapalenie tarczycy (ból szyi, zwykle łagodny), przejściowe zaostrzenie nadczynności (uwolnienie hormonów), po dużych aktywnościach w raku – zapalenie ślinianek, suchość w ustach, nudności.

**Późne:** niedoczynność tarczycy – w chorobie Gravesa częsta i właściwie oczekiwana; narasta z czasem, więc TSH i fT4 kontroluje się co 4–6 tygodni, potem rzadziej i do końca życia. Możliwe zaostrzenie orbitopatii (ryzyko zwiększa palenie).

Po leczeniu chorób łagodnych nie wykazano wzrostu ryzyka raka tarczycy, białaczek ani wad u potomstwa. Nadczynność przytarczyc i zapalenie węzłów chłonnych nie są typowymi powikłaniami.

`+src(['rai','ata','rsp'])]],
 w:[]},
{s:'Kardiologia nuklearna',lead:'Scyntygrafia perfuzyjna pokazuje, czy mięsień sercowy dostaje dość krwi w spoczynku i w stresie. Różnica między obrazami to niedokrwienie.',
 key:['znaczniki perfuzji SPECT: Tc-99m MIBI, Tc-99m tetrofosmina, Tl-201','ubytek tylko w stresie = niedokrwienie; w stresie i spoczynku = blizna','stres farmakologiczny: adenozyna, regadenozon, dipirydamol (rozszerzają naczynia) lub dobutamina','wazodilatatory przeciwwskazane w astmie z aktywnym skurczem oskrzeli i bloku AV II/III stopnia; kofeina odstawiona 12–24 h','bramkowany SPECT: perfuzja + frakcja wyrzutowa + ruchomość ścian'],
 c:[['Znaczniki perfuzji',`- **Tc-99m sestamibi (MIBI)** i **Tc-99m tetrofosmina** – lipofilne kationy, gromadzą się w mitochondriach kardiomiocytów proporcjonalnie do przepływu. Prawie nie redystrybuują, więc można obrazować po kilkudziesięciu minutach.
- **Tl-201** – analog potasu, wchodzi przez pompę Na⁺/K⁺. Redystrybuuje się w czasie, co pozwala ocenić żywotność, ale daje większą dawkę i gorszy obraz.
- **PET:** Rb-82 (z generatora), amoniak N-13, woda O-15 – pozwalają zmierzyć przepływ w ml/min/g.

Do obrazowania serca **nie** służy Tc-99m difosfonian (kości). Do oceny czynności komór – krwinki znakowane Tc-99m.`],
 ['Stres: wysiłek czy lek',`Preferowany jest **wysiłek** (bieżnia, cykloergometr). Lek wybiera się, gdy pacjent nie może ćwiczyć, albo przy bloku lewej odnogi i stymulatorze (wysiłek daje wtedy fałszywe ubytki w przegrodzie).

| Lek | Jak działa
| adenozyna | pobudza receptory A2A – rozszerza naczynia wieńcowe 3–5×
| regadenozon | wybiórczy agonista A2A, jedno wstrzyknięcie
| dipirydamol | blokuje zwrotny wychwyt adenozyny – podnosi jej stężenie
| dobutamina | zwiększa pracę serca jak wysiłek

Furosemid, kaptopryl czy propranolol nie służą do stresu farmakologicznego.`],
 ['Przeciwwskazania',`**Adenozyna i dipirydamol:** astma lub POChP z aktywnym skurczem oskrzeli, blok AV II/III stopnia lub chory węzeł zatokowy bez stymulatora, hipotensja. Kofeina i inne metyloksantyny blokują receptor – odstawia się je 12–24 h wcześniej. Odtrutka: aminofilina.

**Dobutamina:** niestabilna choroba wieńcowa i świeży zawał, groźne arytmie komorowe, ciężka stenoza aortalna, niewyrównane nadciśnienie.

**Wysiłek:** niestabilna dławica, świeży zawał, niekontrolowane arytmie, objawowa ciężka stenoza aortalna, ostra zatorowość płucna, zapalenie mięśnia sercowego. Przy bloku lewej odnogi zamiast wysiłku wybiera się wazodilatator.`],
 ['Jak czytać obraz',`| Stres | Spoczynek | Rozpoznanie
| ubytek | prawidłowo | **niedokrwienie** (ubytek odwracalny)
| ubytek | ubytek | **blizna** po zawale (ubytek utrwalony)
| prawidłowo | prawidłowo | prawidłowa perfuzja

Ruchomość ścian: **hipokineza** – zmniejszona, **akineza** – brak ruchu, **dyskineza** – ruch paradoksalny (np. tętniak).`],
 ['Bramkowany SPECT i wentrykulografia',`**Bramkowany SPECT** dzieli każdy cykl serca na fazy według EKG. Z jednego badania daje perfuzję, **frakcję wyrzutową lewej komory**, objętości oraz ruchomość i pogrubienie ścian.

**Wentrykulografia radioizotopowa** (MUGA) używa krwinek czerwonych znakowanych Tc-99m. Mierzy frakcję wyrzutową bardzo powtarzalnie (np. kontrola kardiotoksyczności antracyklin i trastuzumabu), objętości i ruchomość, ale **nie ocenia perfuzji**. Krwinki znakuje się in vivo, metodą zmodyfikowaną albo in vitro – ta ostatnia daje najwyższą wydajność i najmniej wolnego nadtechnecjanu.`],
 ['Żywotność i amyloidoza',`**Żywotność:** PET z FDG pokazuje metabolizm glukozy. Zmniejszona perfuzja z zachowanym metabolizmem (niedopasowanie) to mięsień hibernowany – żywy, skorzysta na rewaskularyzacji. Brak perfuzji i metabolizmu to blizna. Inne metody: redystrybucja Tl-201, MIBI po nitratach.

**Amyloidoza transtyretynowa (ATTR):** znaczniki kostne – Tc-99m pirofosforan, DPD, HMDP – gromadzą się w sercu z amyloidem. Wychwyt w sercu równy lub większy niż w żebrach przy braku białka monoklonalnego pozwala rozpoznać ATTR bez biopsji. Pirofosforanem obrazuje się więc i kości, i serce (dawniej świeży zawał).

`+src(['mpi','rsp'])]],
 w:[]},
{s:'Płuca: scyntygrafia V/P',lead:'Zator blokuje dopływ krwi, ale nie powietrza. Dlatego płuco z zatorem jest wentylowane, a nieperfundowane – to klucz do całej metody.',
 key:['perfuzja: Tc-99m MAA – mikrozatory w naczyniach włosowatych','wentylacja: Technegas, Kr-81m, aerozol Tc-99m DTPA','zator = ubytek perfuzji przy zachowanej wentylacji (niedopasowanie) – ≥ 1 segment lub 2 podsegmenty','V/P SPECT ma wyższą czułość i swoistość niż obrazy planarne','dobra alternatywa dla angio-TK w ciąży, niewydolności nerek i alergii na kontrast'],
 c:[['Perfuzja',`Po podaniu dożylnym **makroagregaty albuminy (MAA)** znakowane Tc-99m (10–100 µm) zatrzymują się w ułamku procenta naczyń włosowatych i przedwłośniczkowych płuc. Rozkład cząstek odwzorowuje przepływ krwi – obszar bez cząstek nie dostaje krwi.

Zator blokuje naczynia włosowate tylko przejściowo i w znikomej części, więc badanie jest bezpieczne. U chorych z ciężkim nadciśnieniem płucnym lub przeciekiem prawo-lewym podaje się mniej cząstek.`],
 ['Wentylacja',`Wdycha się:
- **Technegas** – ultradrobne cząstki węgla znakowane Tc-99m,
- **Kr-81m** – gaz z generatora, bardzo krótki półokres,
- **aerozol Tc-99m DTPA** – w POChP osiada w dużych oskrzelach, dlatego wytyczne EANM wolą wtedy Technegas lub krypton,
- Xe-133 – starszy gaz.`],
 ['Interpretacja',`| Obraz | Znaczenie
| ubytek perfuzji, prawidłowa wentylacja (**niedopasowanie**) | zator płucny
| ubytek perfuzji i wentylacji w tym samym miejscu (dopasowanie) | choroba miąższu: POChP, zapalenie, niedodma
| wentylacja gorsza niż perfuzja (odwrotne niedopasowanie) | zapalenie płuc, niedodma, płyn

Według EANM (2019) zator rozpoznaje się przy niedopasowaniu obejmującym co najmniej **jeden segment albo dwa podsegmenty**. Tomografia (V/P SPECT) ma wyższą czułość i swoistość niż obrazy planarne i nie ma bezwzględnych przeciwwskazań.`],
 ['Wskazania',`- podejrzenie zatoru płucnego, zwłaszcza gdy angio-TK jest przeciwwskazana (niewydolność nerek, alergia na kontrast jodowy, ciąża – mniejsza dawka dla piersi; w ciąży często sama perfuzja ze zmniejszoną aktywnością),
- kontrola po leczeniu zatorowości,
- **przewlekłe zakrzepowo-zatorowe nadciśnienie płucne** – badanie przesiewowe z wyboru; prawidłowy wynik praktycznie je wyklucza,
- ilościowa ocena perfuzji przed resekcją płuca.

Astma, POChP i zapalenie płuc **nie są** wskazaniem do badania – choć wpływają na jego obraz.`],
 ['Czynniki ryzyka żylnej choroby zakrzepowo-zatorowej',`- unieruchomienie, duże operacje (zwłaszcza ortopedyczne), złamanie biodra lub kości udowej, uraz,
- nowotwór i chemioterapia,
- ciąża i połóg, estrogeny (antykoncepcja, hormonalna terapia zastępcza),
- trombofilie (czynnik V Leiden, mutacja genu protrombiny), przebyta zakrzepica,
- wiek, otyłość; palenie tytoniu podnosi ryzyko słabiej.

`+src(['vq','rsp'])]],
 w:[]},
{s:'Układ kostny',lead:'Difosfoniany znakowane technetem przyklejają się tam, gdzie kość się przebudowuje. Scyntygrafia widzi więc zmianę, zanim zobaczy ją zdjęcie RTG.',
 key:['Tc-99m MDP/HDP: wychwyt zależy od przepływu i aktywności osteoblastów','przerzuty najczęściej: kręgosłup, miednica, żebra, czaszka, bliższe części kości długich','superscan: jednolicie wzmożony wychwyt w kośćcu, słabo widoczne nerki i pęcherz','flare: przejściowy wzrost wychwytu po skutecznym leczeniu','u dzieci fizjologicznie silny wychwyt w chrząstkach wzrostowych'],
 c:[['Jak to działa',`**Difosfoniany** znakowane Tc-99m (MDP, HDP, DPD) wiążą się z hydroksyapatytem tam, gdzie kość jest przebudowywana. Wychwyt zależy od **przepływu krwi** i **aktywności osteoblastów**. Obrazy wykonuje się 2–4 h po podaniu, gdy znacznik zniknie z tkanek miękkich.

Pacjent powinien **pić dużo i często oddawać mocz** – zmniejsza to dawkę dla pęcherza (narządu krytycznego) i poprawia obraz.`],
 ['Badanie trójfazowe',`1. **Przepływ** – seria obrazów zaraz po wstrzyknięciu.
2. **Pula krwi** – po kilku minutach (tkanki miękkie).
3. **Faza kostna** – po 2–4 h.

Zapalenie kości i szpiku daje ognisko we wszystkich trzech fazach. Zapalenie tkanek miękkich – w dwóch pierwszych, bez ogniska w fazie kostnej. Trójfazowo bada się też zespół bólowy kończyny (CRPS).`],
 ['Wskazania',`- **przerzuty** – rak prostaty, piersi, płuca,
- złamania przeciążeniowe i złamania niewidoczne w RTG,
- martwica jałowa (wcześnie „zimna”, potem „gorąca”),
- zapalenie kości i szpiku, obluzowanie i zakażenie protezy,
- choroba Pageta, kostniak kostninowy, guzy pierwotne (mięsak Ewinga i kostniakomięsak są złośliwe; choroba Pageta i kostniak kostninowy – nie),
- niejasny ból kości.

**Osteoporozy** nie rozpoznaje się scyntygrafią – służy do tego densytometria (DXA). Szpiczak daje zmiany osteolityczne bez reakcji osteoblastów, więc scyntygrafia je przeoczy.`],
 ['Przerzuty i przewaga nad RTG',`Przerzuty siadają głównie w szkielecie osiowym z czerwonym szpikiem: **kręgosłup, miednica, żebra, czaszka**, bliższe części kości ramiennych i udowych.

Przewaga scyntygrafii: obejmuje cały szkielet za jednym razem i wykrywa ognisko już przy niewielkiej zmianie metabolizmu. W RTG zmiana staje się widoczna, gdy kość straci ok. 30–50% minerału.`],
 ['Obrazy specjalne',`- **Superscan** – jednolicie wzmożony wychwyt w całym kośćcu, przy czym nerki i pęcherz są słabo widoczne lub niewidoczne. Najczęściej rozsiane przerzuty (prostata, pierś); także osteodystrofia nerkowa, nadczynność przytarczyc.
- **Fenomen flare** – po skutecznej chemio- lub hormonoterapii ogniska przez kilka miesięcy świecą mocniej, bo kość się goi. Nie mylić z progresją.
- **Dzieci** – silny, symetryczny wychwyt w **chrząstkach wzrostowych** to norma.
- **Wolny nadtechnecjan** – wychwyt w tarczycy, żołądku i śliniankach świadczy o złym znakowaniu preparatu, a nie o przerzutach.`],
 ['Leczenie bólu z przerzutów',`- **Sm-153 EDTMP** – β− z fotonem γ 103 keV (można obrazować),
- **Sr-89** – czysty emiter β−, analog wapnia,
- **Ra-223** – emiter α; w raku prostaty opornym na kastrację z przerzutami do kości (bez przerzutów trzewnych) wydłuża przeżycie.

Warunki: przerzuty osteoblastyczne potwierdzone scyntygrafią i wydolny szpik. Ucisk rdzenia i złamanie patologiczne wymagają najpierw radioterapii lub operacji.

`+src(['bone','rsp'])]],
 w:[]},
{s:'Nerki i drogi moczowe',lead:'Jedne znaczniki nerka filtruje, inne wydziela kanalikami, a jeszcze inne zatrzymuje w korze. Wybór znacznika to wybór pytania.',
 key:['DTPA – filtracja kłębuszkowa; MAG3 i EC – wydzielanie kanalikowe; DMSA – kora (badanie statyczne)','po furosemidzie znacznik zostaje w kielichach = przeszkoda mechaniczna','test kaptoprylowy: podejrzenie nadciśnienia naczyniowo-nerkowego','przed testem kaptoprylowym odstawić ACEI, nawodnić pacjenta','DMSA: blizny po odmiedniczkowym zapaleniu, nieprawidłowe położenie i kształt nerek'],
 c:[['Znaczniki',`| Znacznik | Droga | Badanie
| Tc-99m DTPA | filtracja kłębuszkowa | dynamiczne, pomiar GFR
| Tc-99m MAG3 | wydzielanie kanalikowe | dynamiczne – preferowane, także przy słabej funkcji i u dzieci
| Tc-99m EC | wydzielanie kanalikowe | dynamiczne
| Tc-99m DMSA | wiązanie w korze (kanaliki proksymalne) | statyczne – miąższ`],
 ['Renoscyntygrafia dynamiczna',`Seria obrazów przez 20–30 min daje **renogram** – krzywą z fazą napływu, wychwytu (szczyt po kilku minutach) i wydalania. Liczy się też **udział każdej nerki** w łącznej czynności (prawidłowo ok. 45–55%).

Wskazania:
- czynność każdej nerki osobno (np. przed nefrektomią),
- podejrzenie przeszkody w odpływie (z furosemidem),
- podejrzenie nadciśnienia naczyniowo-nerkowego (z kaptoprylem),
- nerka przeszczepiona (ostra martwica cewek, odrzucanie, przeciek moczu),
- gdy kontrast jodowy jest przeciwwskazany,
- urazy i guzy nerek (ocena czynności).`],
 ['Test furosemidowy',`Pacjent jest dobrze nawodniony i ma pusty pęcherz. Po furosemidzie:
- znacznik **szybko wypływa** z poszerzonej miedniczki – poszerzenie bez przeszkody,
- znacznik **zostaje w kielichach i miedniczce** – przeszkoda mechaniczna.

Przy słabej czynności nerki odpowiedź na furosemid jest słaba i wynik trudno ocenić.`],
 ['Test kaptoprylowy',`W nerce za zwężeniem tętnicy filtrację podtrzymuje angiotensyna II, która obkurcza tętniczkę odprowadzającą. **Kaptopryl** (doustnie ok. 1 h przed badaniem) to blokuje – filtracja w chorej nerce spada, a renogram się pogarsza (wolniejszy wychwyt, późniejszy szczyt, zaleganie w korze).

Wskazanie: podejrzenie **nadciśnienia naczyniowo-nerkowego**.

Przygotowanie: odstawić inhibitory ACE (i sartany) na kilka dni, dobrze nawodnić pacjenta, na kilka godzin na czczo (lepsze wchłanianie kaptoprylu); w czasie badania kontrola ciśnienia – grozi hipotensja.`],
 ['Scyntygrafia statyczna DMSA',`DMSA wiąże się w korze, więc pokazuje zdrowy miąższ. Wskazania:
- ostre odmiedniczkowe zapalenie nerek (ubytki),
- **blizny** po nawracających zakażeniach (zwykle ok. 6 miesięcy po infekcji),
- nieprawidłowe położenie i kształt nerek (ektopia, nerka podkowiasta),
- odróżnienie pseudoguza (np. garbu) od guza,
- udział nerek w czynności, alergia na kontrast jodowy.

`+src(['renal','rsp'])]],
 w:[]},
{s:'Mózg i OUN',lead:'Do mózgu wejdzie tylko to, co pokona barierę krew–mózg. Lipofilne znaczniki pokazują przepływ, a te, które jej nie pokonują, pokazują jej uszkodzenie.',
 key:['HMPAO i ECD przechodzą przez nieuszkodzoną barierę – perfuzja mózgu SPECT','DTPA i nadtechnecjan nie przechodzą przez zdrową barierę','śmierć mózgu: brak przepływu wewnątrzczaszkowego, najlepiej znacznikiem lipofilnym (HMPAO, ECD)','DaTscan (I-123 ioflupan): choroba Parkinsona vs drżenie samoistne','cysternografia: In-111 DTPA podany dokanałowo – krążenie płynu mózgowo-rdzeniowego'],
 c:[['Perfuzja mózgu SPECT',`**Tc-99m HMPAO** i **Tc-99m ECD** są lipofilne – przechodzą przez nieuszkodzoną barierę krew–mózg i zostają w neuronach proporcjonalnie do przepływu. Obraz „zamraża się” kilka minut po wstrzyknięciu, więc znacznik podany w czasie napadu pokaże przepływ z tamtej chwili, nawet jeśli skan zrobi się później.

Wskazania: padaczka (ognisko w napadzie – nadmierny przepływ, między napadami – zmniejszony), otępienia, ocena udaru i skurczu naczyń, śmierć mózgu.

**Tc-99m DTPA** podany dożylnie przez zdrową barierę nie przechodzi – jego wychwyt w mózgu oznacza uszkodzenie bariery.`],
 ['Śmierć mózgu',`Badanie potwierdza **brak przepływu wewnątrzczaszkowego**: mózg nie wychwytuje znacznika („pusta czaszka”). Najlepsze są znaczniki lipofilne (HMPAO, ECD), bo pokazują perfuzję samej tkanki mózgowej, w tym pnia. Badanie przepływu DTPA ocenia tylko duże naczynia.`],
 ['DaTscan',`**I-123 ioflupan** wiąże się z transporterem dopaminy w zakończeniach neuronów prążkowia. W **chorobie Parkinsona** i innych zespołach parkinsonowskich (zanik wieloukładowy, postępujące porażenie nadjądrowe) oraz w otępieniu z ciałami Lewy'ego wychwyt spada – zwykle najpierw w skorupie, asymetrycznie.

Wychwyt jest **prawidłowy** w drżeniu samoistnym, parkinsonizmie polekowym i psychogennym. Tarczycę chroni się przed I-123 jodkiem potasu lub nadchloranem.`],
 ['PET mózgu',`- **FDG** – metabolizm glukozy. Choroba Alzheimera: zmniejszony metabolizm w korze skroniowo-ciemieniowej i tylnym zakręcie obręczy. Otępienie czołowo-skroniowe: płaty czołowe i skroniowe. Otępienie z ciałami Lewy'ego: płat potyliczny. Padaczka: między napadami ognisko ma obniżony metabolizm.
- **Amyloid PET** i **tau PET** – złogi białek w chorobie Alzheimera.
- **Aminokwasy** (F-18 FET, C-11 metionina) – glejaki, odróżnienie wznowy od martwicy popromiennej; FDG jest tu słabszy przez wysoki wychwyt w zdrowej korze.`],
 ['Cysternografia',`**In-111 DTPA** (rzadziej Tc-99m DTPA) podaje się **dokanałowo** – przez nakłucie lędźwiowe, rzadziej podpotyliczne – i obserwuje krążenie płynu mózgowo-rdzeniowego w przestrzeni podpajęczynówkowej przez 24–48 h.

Wskazania: wodogłowie normotensyjne (znacznik cofa się do komór i zalega), wyciek płynu z nosa lub ucha (waciki w nosie liczy się po badaniu), drożność zastawek komorowych.

`+src(['rsp','fiz'])]],
 w:[]},
{s:'Onkologia: PET i guzy neuroendokrynne',lead:'Komórka nowotworowa je dużo glukozy, często ma receptory somatostatynowe albo PSMA. Każda z tych cech to cel dla znacznika – a coraz częściej także dla leczenia.',
 key:['FDG: analog glukozy uwięziony w komórce po fosforylacji – nieswoisty (zapalenie też świeci)','przygotowanie do FDG: na czczo 4–6 h, glikemia poniżej ok. 200 mg/dl (11 mmol/l), ciepło, bez wysiłku','rak prostaty: dziś PSMA PET, dawniej cholina (C-11, F-18)','NET: Ga-68 DOTATATE/DOTATOC (analogi somatostatyny), dawniej In-111 pentetreotyd','teranostyka: Lu-177 DOTATATE, Lu-177 PSMA, I-131 MIBG, Y-90 ibritumomab (Zevalin)'],
 c:[['FDG – jak działa',`FDG (fluorodeoksyglukoza znakowana F-18) wnika do komórek przez transportery glukozy GLUT i jest fosforylowana przez heksokinazę. FDG-6-fosforan nie przechodzi dalej przez glikolizę i zostaje w komórce – to **pułapka metaboliczna**. Obraz jest **metaboliczny**.

FDG nie jest swoisty dla raka: gromadzi się też w zapaleniu, ziarniniakach i gojących się tkankach. Fizjologicznie świecą: mózg, serce (zmiennie), nerki i pęcherz (wydalanie), wątroba, jelita, **brunatna tkanka tłuszczowa** i **napięte mięśnie**.`],
 ['Przygotowanie do FDG PET',`- na czczo co najmniej 4–6 h (woda dozwolona, dobre nawodnienie),
- glikemia przed podaniem – zwykle poniżej ok. 200 mg/dl (11 mmol/l); wyższa obniża wychwyt w guzie,
- bez intensywnego wysiłku dzień wcześniej,
- ciepło w poczekalni (mniej brunatnego tłuszczu), spokój, bez rozmów,
- żywienie pozajelitowe i płyny z glukozą odstawione co najmniej 4 h,
- obrazowanie ok. 60 min po podaniu.`],
 ['Zastosowania FDG',`- guzek płuca, rak płuca, chłoniaki, czerniak, rak przełyku, głowy i szyi – stopień zaawansowania,
- ocena odpowiedzi na leczenie (w chłoniakach skala Deauville),
- wznowa przy rosnących markerach, poszukiwanie ogniska pierwotnego,
- planowanie radioterapii i decyzje o chemioterapii,
- gorączka o nieznanej przyczynie, zapalenie naczyń.

Słabo widoczne w FDG: wczesny rak prostaty, rak nerkowokomórkowy, dobrze zróżnicowane NET.`],
 ['Rak prostaty',`**PSMA** (antygen błonowy swoisty dla prostaty) jest silnie wyrażony na komórkach raka. PET z ligandami PSMA (Ga-68 PSMA-11, F-18 DCFPyL, F-18 PSMA-1007) jest dziś standardem w nawrocie biochemicznym i w ocenie raka wysokiego ryzyka (EANM/SNMMI 2023).

Wcześniej stosowano **cholinę** znakowaną C-11 lub F-18 (wbudowuje się w błony komórkowe) i C-11 octan. FDG w raku prostaty sprawdza się słabo.`],
 ['Guzy neuroendokrynne',`NET mają receptory somatostatynowe (SSTR2). Obrazuje się je **analogami somatostatyny**: Ga-68 DOTATATE, DOTATOC, DOTANOC (PET) – albo starszym **In-111 pentetreotydem** (Octreoscan, SPECT).

Do guzów neuroendokrynnych należą m.in. rakowiaki (jelito, płuco), gastrinoma, somatostatinoma, insulinoma, guz chromochłonny, przyzwojaki, neuroblastoma, rak rdzeniasty tarczycy, rak drobnokomórkowy płuca, a według WHO także gruczolaki przysadki.

**MIBG** (metajodobenzyloguanidyna) to analog noradrenaliny: I-123 MIBG służy do diagnostyki guza chromochłonnego, przyzwojaków i neuroblastomy (oraz unerwienia serca), a **I-131 MIBG** do ich leczenia. Tarczycę chroni się jodkiem.`],
 ['Teranostyka i inne terapie',`Ten sam cel – inny radionuklid: Ga-68 do obrazu, Lu-177 do leczenia.
- **Lu-177 DOTATATE** – leczenie radioligandem receptorów somatostatynowych (PRRT) w dobrze zróżnicowanych NET.
- **Lu-177 PSMA-617** – rak prostaty oporny na kastrację po hormonoterapii nowej generacji i taksanach.
- **Y-90 ibritumomab tiuksetan (Zevalin)** – przeciwciało anty-CD20 z Y-90, chłoniaki nieziarnicze B-komórkowe.
- **Mikrosfery Y-90 (SIRT)** – guzy wątroby; przed zabiegiem Tc-99m MAA ocenia przeciek do płuc.

Węzeł wartownika: koloid znakowany Tc-99m podany przy guzie, limfoscyntygrafia i sonda gamma w czasie operacji (rak piersi, czerniak).

`+src(['fdg','psma','rsp'])]],
 w:[]},
{s:'Przewód pokarmowy, zakażenia i radiosynowektomia',lead:'Koloidy zjada układ siateczkowo-śródbłonkowy, pochodne IDA wydziela wątroba do żółci, a znakowane krwinki krążą w naczyniach. Każdy z tych szlaków odpowiada na inne pytanie.',
 key:['koloid Tc-99m – komórki Kupffera, śledziona, szpik','IDA (HIDA, mebrofenina) – hepatocyty i drogi żółciowe; brak pęcherzyka = ostre zapalenie','krwinki znakowane Tc-99m – naczyniak wątroby i krwawienie z przewodu pokarmowego','nadtechnecjan – uchyłek Meckela (ektopowa błona śluzowa żołądka)','radiosynowektomia: Y-90 kolano, Re-186 stawy średnie, Er-169 drobne stawy'],
 c:[['Wątroba i drogi żółciowe',`| Znacznik | Gdzie się gromadzi | Do czego
| koloid Tc-99m (siarczkowy, albuminowy) | komórki Kupffera, śledziona, szpik | miąższ wątroby i śledziony; FNH wychwytuje, gruczolak zwykle nie
| pochodne IDA (HIDA, mebrofenina, BrIDA) | hepatocyty → żółć | drogi żółciowe, pęcherzyk
| krwinki znakowane Tc-99m | krew | **naczyniak wątroby**
| Ga-67 cytrynian | guzy, zapalenia | HCC, ropnie – mało swoisty

**Cholescyntygrafia:** brak uwidocznienia pęcherzyka (niedrożny przewód pęcherzykowy) oznacza ostre zapalenie pęcherzyka. Brak przejścia żółci do jelita u noworodka wskazuje na atrezję dróg żółciowych. Badanie pokazuje też przeciek żółci i frakcję wyrzutową pęcherzyka.`],
 ['Krwawienie i uchyłek Meckela',`**Krwawienie z przewodu pokarmowego:** krwinki znakowane Tc-99m krążą długo, więc można obrazować wielokrotnie i złapać krwawienie przerywane. Badanie wykrywa krwawienia rzędu dziesiątych części ml/min – mniejsze niż angiografia. Koloid znika z krwi w kilka minut, więc pokaże tylko krwawienie trwające w chwili podania.

**Uchyłek Meckela:** nadtechnecjan wychwytuje błona śluzowa żołądka, także ektopowa w uchyłku. Badanie robi się u dzieci z krwawieniem z dolnego odcinka przewodu pokarmowego; bloker H2 lub IPP przed badaniem poprawia czułość.

Inne: opróżnianie żołądka (posiłek znakowany koloidem), czynność ślinianek (nadtechnecjan).`],
 ['Zakażenia i zapalenia',`- **leukocyty autologiczne** znakowane In-111 (oksyna) lub Tc-99m HMPAO – zapalenie kości obwodowych, zakażenie protez, ropnie, zapalenie jelit,
- **Ga-67 cytrynian** – czuły, ale mało swoisty,
- **FDG PET** – gorączka o nieznanej przyczynie, zapalenie dużych naczyń, sarkoidoza, zakażenia protez naczyniowych,
- dawniej: przeciwciała przeciwgranulocytarne znakowane Tc-99m, ludzkie immunoglobuliny poliklonalne znakowane In-111 lub Tc-99m.`],
 ['Radiosynowektomia',`Do stawu podaje się **koloid emitera β−**. Makrofagi błony maziowej go pochłaniają, błona ulega zwłóknieniu – maleje wysięk i ból.

| Radionuklid | Średni zasięg w tkance | Stawy
| Y-90 | ok. 3,6 mm | kolano
| Re-186 | ok. 1,2 mm | średnie: barkowy, łokciowy, nadgarstkowy, biodrowy, skokowy
| Er-169 | ok. 0,3 mm | drobne: śródręczno-paliczkowe, międzypaliczkowe

Wskazania: przewlekłe zapalenie błony maziowej mimo leczenia (RZS i inne zapalenia stawów, hemofilia, nawracające wysięki). Przeciwwskazania: ciąża, karmienie piersią, zakażenie stawu lub skóry, pęknięta torbiel Bakera.

`+src(['rso','rsp'])]],
 w:[]}
];

const NUMX={
'Radiofarmaceutyki i izotopy':[['6 h','półokres Tc-99m','wystarczy na badanie, pacjent szybko przestaje promieniować'],['140 keV','energia Tc-99m','idealna dla gamma kamery'],['8 dni','półokres I-131','β− leczy, γ 364 keV pozwala obrazować'],['110 min','półokres F-18','można go dowieźć z cyklotronu'],['10 × T','ok. 0,1% aktywności','tyle zostaje po 10 półokresach']],
'Aparatura: gamma kamera, SPECT i PET':[['511 keV','foton anihilacyjny','dwa fotony lecą w przeciwne strony'],['180°','kąt między fotonami','źródło leży na linii łączącej detektory'],['SUV 1','rozkład równomierny','stężenie / (aktywność / masa ciała)']],
'Ochrona radiologiczna i dawki':[['37 MBq','1 mCi','10 mCi = 370 MBq, 20 mCi = 740 MBq'],['37 GBq','1 Ci','3,7 × 10¹⁰ rozpadów na sekundę'],['100 rad','1 Gy','1 Gy = 1 J/kg'],['20 mSv','limit roczny pracownika','ludność: 1 mSv'],['× 4','mniej promieniowania','gdy odległość od źródła rośnie dwukrotnie']],
'Tarczyca – diagnostyka':[['15–30%','wychwyt jodu po 24 h','zależy od podaży jodu w regionie'],['> 30 mIU/l','TSH przed scyntygrafią całego ciała','odstawienie L-T4 albo rhTSH'],['3–4 tyg.','odstawienie L-T4','alternatywa: rhTSH przez 2 dni']],
'Leczenie radiojodem':[['6 mies.','bez ciąży po leczeniu','u kobiet; mężczyźni – kilka miesięcy antykoncepcji'],['TSH < 0,1','guzek autonomiczny','subkliniczna nadczynność chroni zdrowy miąższ'],['1,1–3,7 GBq','ablacja w raku','leczenie przerzutów zwykle 3,7–7,4 GBq']],
'Kardiologia nuklearna':[['12–24 h','bez kofeiny','przed adenozyną, regadenozonem, dipirydamolem'],['3–5×','wzrost przepływu','po pobudzeniu receptorów A2A'],['17','segmentów lewej komory','podział do oceny perfuzji']],
'Płuca: scyntygrafia V/P':[['10–100 µm','cząstki MAA','zatrzymują się w naczyniach włosowatych'],['1 segment','lub 2 podsegmenty','niedopasowanie, przy którym rozpoznaje się zator (EANM)']],
'Układ kostny':[['2–4 h','do fazy kostnej','po podaniu difosfonianu'],['30–50%','utraty minerału','tyle potrzeba, by zmiana była widoczna w RTG'],['3 fazy','przepływ, pula krwi, kość','dodatnie wszystkie – zapalenie kości']],
'Nerki i drogi moczowe':[['45–55%','udział nerki','prawidłowy podział czynności'],['1 h','kaptopryl przed badaniem','doustnie, pacjent nawodniony']],
'Mózg i OUN':[['24–48 h','obserwacja w cysternografii','In-111 DTPA podany dokanałowo']],
'Onkologia: PET i guzy neuroendokrynne':[['4–6 h','na czczo przed FDG','woda dozwolona'],['< 200 mg/dl','glikemia przed FDG','ok. 11 mmol/l'],['60 min','od podania do skanu','typowy czas wychwytu FDG']],
'Przewód pokarmowy, zakażenia i radiosynowektomia':[['3,6 mm','zasięg Y-90','kolano'],['1,2 mm','zasięg Re-186','stawy średnie'],['0,3 mm','zasięg Er-169','drobne stawy']]
};

const WINTRO={n_decay:'Wybierz radionuklid i przesuń czas – zobaczysz, ile aktywności zostaje. Spróbuj 10 półokresów.',n_teff:'Wpisz półokres fizyczny i biologiczny – policzę efektywny. Sprawdź, że zawsze wyjdzie krótszy od obu.',n_units:'Przelicz milikiury na megabekerele i odwrotnie – typowe zadanie z egzaminu.'};

/* ---------- widżety ---------- */
const W={};
const ISO=[['Tc-99m',6.01,'h'],['I-123',13.2,'h'],['F-18',109.8,'min'],['Ga-68',67.7,'min'],['I-131',8.02,'d'],['Lu-177',6.65,'d']];
const fmt=x=>x>=100?Math.round(x).toLocaleString('pl-PL'):x.toLocaleString('pl-PL',{maximumFractionDigits:x<1?3:1});
W.n_decay={t:'Rozpad promieniotwórczy',f(el){
 el.innerHTML=`<div class="row" style="gap:10px;flex-wrap:wrap"><label>Radionuklid <select id="ndI">${ISO.map((x,i)=>`<option value="${i}">${x[0]} (T½ ${String(x[1]).replace('.',',')} ${x[2]})</option>`).join('')}</select></label><label>Aktywność początkowa <input id="ndA" type="number" min="1" value="740" style="width:90px"> MBq</label></div>
 <label for="ndT" style="display:block;margin-top:10px">Czas: <b id="ndTv"></b></label><input id="ndT" type="range" min="0" max="100" value="10" style="width:100%">
 <p class="big" id="ndR"></p><div style="height:14px;border-radius:7px;background:var(--line);overflow:hidden"><i id="ndB" style="display:block;height:100%;background:var(--y)"></i></div><p class="note" id="ndN"></p>`;
 const q=s=>el.querySelector(s),r=()=>{const [n,T,u]=ISO[+q('#ndI').value],k=+q('#ndT').value/10,A0=Math.max(0,+q('#ndA').value||0),A=A0*Math.pow(.5,k);
  q('#ndTv').textContent=`${fmt(k*T)} ${u} (${k.toLocaleString('pl-PL')} półokresu)`;q('#ndR').textContent=`Zostało ${fmt(A)} MBq z ${fmt(A0)} MBq`;q('#ndB').style.width=(A0?A/A0*100:0)+'%';
  q('#ndN').textContent=k>=10?'Po 10 półokresach zostaje ok. 0,1% – dlatego odpady przechowuje się do rozpadu.':`A = A₀ × (½)^(t/T½) = ${fmt(A0)} × ${Math.pow(.5,k).toLocaleString('pl-PL',{maximumFractionDigits:4})}`};
 ['#ndI','#ndT','#ndA'].forEach(s=>q(s).oninput=r);r()}};
W.n_teff={t:'Półokres efektywny',f(el){
 el.innerHTML=`<div class="row" style="gap:10px;flex-wrap:wrap"><label>Fizyczny <input id="neF" type="number" min="0.1" step="0.1" value="8" style="width:80px"> dni</label><label>Biologiczny <input id="neB" type="number" min="0.1" step="0.1" value="24" style="width:80px"> dni</label></div><p class="big" id="neR"></p><p class="note">1/T<sub>ef</sub> = 1/T<sub>fiz</sub> + 1/T<sub>biol</sub>. Przykład: I-131 w tarczycy – fizyczny 8 dni, biologiczny kilkanaście–kilkadziesiąt dni.</p>`;
 const q=s=>el.querySelector(s),r=()=>{const f=+q('#neF').value,b=+q('#neB').value;if(!(f>0&&b>0)){q('#neR').textContent='Wpisz dodatnie liczby.';return}const e=f*b/(f+b);q('#neR').textContent=`Półokres efektywny: ${fmt(e)} dni – krótszy od ${fmt(Math.min(f,b))}`};
 q('#neF').oninput=r;q('#neB').oninput=r;r()}};
W.n_units={t:'Przelicznik mCi ⇄ MBq',f(el){
 el.innerHTML=`<div class="row" style="gap:10px;flex-wrap:wrap;align-items:center"><label><input id="nuC" type="number" min="0" step="0.1" value="10" style="width:90px"> mCi</label><span>=</span><label><input id="nuM" type="number" min="0" step="1" value="370" style="width:100px"> MBq</label></div><p class="note">1 mCi = 37 MBq · 1 Ci = 37 GBq · 1 Bq = 1 rozpad na sekundę. Gy i Sv to dawki, nie aktywność – nie przelicza się ich na bekerele.</p>`;
 const c=el.querySelector('#nuC'),m=el.querySelector('#nuM');c.oninput=()=>{m.value=+(c.value*37).toFixed(1)};m.oninput=()=>{c.value=+(m.value/37).toFixed(3)}}};
Object.assign(WIDGETS,W);

/* ---------- słownik i pojęcia ---------- */
const GL=[['SPECT','tomografia emisyjna pojedynczych fotonów',''],['PET','pozytonowa tomografia emisyjna',''],['FDG','fluorodeoksyglukoza (F-18)','analog glukozy'],['SUV','standaryzowany wskaźnik wychwytu',''],['MIBI','sestamibi znakowane Tc-99m','perfuzja serca'],['MAA','makroagregaty albuminy','perfuzja płuc'],['MDP','metylenodifosfonian','scyntygrafia kości'],['HDP','hydroksymetylenodifosfonian','scyntygrafia kości'],['DTPA','kwas dietylenotriaminopentaoctowy','filtracja kłębuszkowa, wentylacja, cysternografia'],['MAG3','merkaptoacetylotriglicyna','wydzielanie kanalikowe'],['DMSA','kwas dimerkaptobursztynowy','kora nerek'],['HMPAO','eksametazym','perfuzja mózgu, znakowanie leukocytów'],['ECD','etylenodicysteinian dietylu (bicisate)','perfuzja mózgu'],['MIBG','metajodobenzyloguanidyna','analog noradrenaliny'],['PSMA','antygen błonowy swoisty dla prostaty',''],['SSTR','receptory somatostatynowe',''],['PRRT','leczenie radioligandem receptorów peptydowych',''],['RAI','leczenie radiojodem',''],['rhTSH','rekombinowane ludzkie TSH',''],['NIS','symporter sodowo-jodkowy',''],['MUGA','wentrykulografia radioizotopowa bramkowana',''],['RSO','radiosynowektomia',''],['ALARA','tak nisko, jak to rozsądnie osiągalne',''],['IDA','pochodne kwasu iminodioctowego','HIDA, mebrofenina'],['SIRT','wewnątrztętnicza radioterapia mikrosferami','Y-90 w guzach wątroby']];
const TR=[['n_teff','Półokres efektywny','półokres\\w* efektywn','Czas, po którym aktywność w organizmie spada o połowę dzięki rozpadowi i wydalaniu razem; 1/Tef = 1/Tfiz + 1/Tbiol.'],
 ['n_mismatch','Niedopasowanie wentylacji i perfuzji','niedopasowani','Ubytek perfuzji przy zachowanej wentylacji – obraz zatoru płucnego.'],
 ['n_superscan','Superscan','superscan','Jednolicie wzmożony wychwyt znacznika w całym kośćcu przy słabo widocznych nerkach i pęcherzu.'],
 ['n_flare','Fenomen flare','flare','Przejściowy wzrost wychwytu w ogniskach kostnych po skutecznym leczeniu, związany z gojeniem.'],
 ['n_koinc','Koincydencja','koincydencj','Jednoczesna rejestracja dwóch fotonów anihilacyjnych przez przeciwległe detektory PET.'],
 ['n_marinelli','Wzór Marinellego','Marinell','Wzór na aktywność I-131: dawka docelowa × masa tarczycy × stała, podzielone przez wychwyt i półokres efektywny.']];

/* ---------- przypadki ---------- */
const CS=[
{id:'n_graves',mod:'Leczenie radiojodem',ic:'n_thyroid',title:'Nawrót nadczynności po tyreostatykach',
 intro:'Pani Anna, 42 lata, choruje na chorobę Gravesa-Basedowa. Po 18 miesiącach metimazolu i jego odstawieniu nadczynność wróciła. Nie planuje ciąży, nie karmi piersią, oczy bez objawów orbitopatii.',
 steps:[
 {t:'TSH < 0,01 mIU/l, fT4 podwyższone. W scyntygrafii powiększony gruczoł z rozlanym, wzmożonym wychwytem.',v:{TSH:'< 0,01',fT4:'↑',wychwyt:'↑'},q:'Jakie leczenie radykalne rozważysz?',
  o:[['Leczenie radiojodem I-131',1,'Nawrót po pełnym kursie tyreostatyków to klasyczne wskazanie do radiojodu (alternatywą jest tyreoidektomia).'],['Kolejne 18 miesięcy metimazolu bez zmian',0,'Po nawrocie szansa na trwałą remisję po ponownym kursie jest mała – wskazane jest leczenie radykalne.'],['Leczenie Lu-177 DOTATATE',0,'To terapia guzów neuroendokrynnych, nie tarczycy.']]},
 {t:'Pacjentka pyta, kiedy można podać jod.',v:{TSH:'< 0,01',fT4:'↑',wychwyt:'↑'},q:'W jakim stanie hormonalnym ją leczymy?',
  o:[['W eutyreozie lub nadczynności opanowanej tyreostatykiem, który odstawia się kilka dni przed jodem',1,'W chorobie Gravesa leczy się po wyrównaniu czynności – mniejsze ryzyko zaostrzenia nadczynności po leczeniu.'],['W jawnej, nieleczonej nadczynności',0,'Nieopanowana tyreotoksykoza to przeciwwskazanie względne – najpierw wyrównanie.'],['W niedoczynności po odstawieniu leków',0,'Niedoczynność przed leczeniem nie jest celem w chorobie Gravesa.']]},
 {t:'Planujesz aktywność ze wzoru Marinellego.',v:{masa:'45 g',wychwyt:'55%',Tef:'5 dni'},q:'Od czego aktywność NIE zależy?',
  o:[['Od wieku pacjentki',1,'Wzór uwzględnia dawkę docelową, masę tarczycy, wychwyt i półokres efektywny – wieku nie.'],['Od masy tarczycy',0,'Większy gruczoł wymaga większej aktywności.'],['Od wychwytu jodu',0,'Im większy wychwyt, tym mniejsza potrzebna aktywność.'],['Od półokresu efektywnego',0,'Dłuższe zaleganie jodu w tarczycy zmniejsza potrzebną aktywność.']]},
 {t:'8 tygodni po leczeniu pacjentka jest zmęczona, przytyła 3 kg.',v:{TSH:'18',fT4:'↓'},q:'Co się stało?',
  o:[['Niedoczynność tarczycy – spodziewany skutek leczenia; włączamy lewotyroksynę',1,'Niedoczynność po radiojodzie w chorobie Gravesa jest częsta i przewidywalna. Wymaga leczenia i kontroli do końca życia.'],['Nawrót choroby Gravesa',0,'Wysokie TSH i niskie fT4 to niedoczynność, nie nadczynność.'],['Rak tarczycy wywołany jodem',0,'Po leczeniu chorób łagodnych nie wykazano wzrostu ryzyka raka tarczycy.']]}],
 sum:'Nawrót choroby Gravesa po tyreostatykach to wskazanie do radiojodu. Leczy się w eutyreozie, po kilku dniach przerwy w tyreostatyku; aktywność zależy od dawki docelowej, masy gruczołu, wychwytu i półokresu efektywnego. Niedoczynność po leczeniu jest oczekiwana – kontrola TSH co 4–6 tygodni.',
 src:[['EANM guideline on radioiodine therapy of benign thyroid disease (2023)','https://pmc.ncbi.nlm.nih.gov/articles/PMC10542302/']]},
{id:'n_pe',mod:'Płuca: scyntygrafia V/P',ic:'lungs',title:'Duszność w 30. tygodniu ciąży',
 intro:'Pani Kasia, 31 lat, 30. tydzień ciąży, od rana duszność i kłucie w klatce przy wdechu. HR 108/min, SpO₂ 94%. USG żył kończyn dolnych bez zakrzepicy, RTG klatki piersiowej prawidłowe.',
 steps:[
 {t:'Podejrzewasz zatorowość płucną.',v:{HR:'108',SpO2:'94%',RTG:'prawidłowe'},q:'Które badanie obrazowe ma tu dobre uzasadnienie?',
  o:[['Scyntygrafia perfuzyjna płuc ze zmniejszoną aktywnością',1,'Przy prawidłowym RTG scyntygrafia (często sama perfuzja) daje dużo mniejszą dawkę na pierś matki niż angio-TK i jest bardzo czuła.'],['FDG PET/CT',0,'FDG nie służy do rozpoznawania zatoru.'],['Scyntygrafia kości',0,'Nie ma związku z podejrzeniem zatoru.']]},
 {t:'W perfuzji widać dwa klinowate ubytki obejmujące całe segmenty w płacie dolnym prawym. Wykonujesz też wentylację – jest prawidłowa.',v:{perfuzja:'2 ubytki',wentylacja:'prawidłowa'},q:'Jak opiszesz wynik?',
  o:[['Niedopasowanie wentylacji i perfuzji – zator płucny',1,'Według EANM zator rozpoznaje się przy niedopasowaniu obejmującym co najmniej 1 segment lub 2 podsegmenty.'],['Dopasowane ubytki – zapalenie płuc',0,'W zapaleniu ubytki wentylacji i perfuzji pokrywają się, a tu wentylacja jest prawidłowa.'],['Wynik prawidłowy',0,'Segmentalne ubytki perfuzji to wynik nieprawidłowy.']]}],
 sum:'W ciąży z prawidłowym RTG scyntygrafia perfuzyjna jest dobrą metodą rozpoznania zatoru. Klucz interpretacji: ubytek perfuzji przy zachowanej wentylacji (niedopasowanie) ≥ 1 segment lub 2 podsegmenty.',
 src:[['EANM guideline for V/P SPECT (2019)','https://pubmed.ncbi.nlm.nih.gov/31410539/']]}
];
return {PATH,LESSONS,NUMX,WINTRO,GLOSS:GL,TERMS:TR,CASES:CS,FIGS:{},SEC,forCard};
})();
