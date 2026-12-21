/* Anestezjologia – rozszerzenia: schematy, wyjaśnienia pod fiszkami (CARDX) i rozbudowane hasła słownika (DEEPT) */
(()=>{
const sv=(w,h,b,lab)=>`<svg class="il fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab||''}">${b}</svg>`;
const T=(x,y,t,s=12,a='middle',c='tx')=>`<text x="${x}" y="${y}" class="${c}" font-size="${s}" style="text-anchor:${a}">${t}</text>`;
const OWN='Schemat własny aplikacji';

/* ---------- Mallampati: 4 klasy ---------- */
const mall=(()=>{const tops=[152,120,93,50],lab=['I','II','III','IV'],
 txt=[['podniebienie miękkie,','języczek i łuki'],['podniebienie miękkie','i języczek'],['podniebienie miękkie','i podstawa języczka'],['tylko podniebienie','twarde']];
 let o='';
 for(let i=0;i<4;i++){const x=90+i*160,cy=100;
  o+=`<defs><clipPath id="mm${i}"><ellipse cx="${x}" cy="${cy}" rx="56" ry="74"/></clipPath></defs>
  <g clip-path="url(#mm${i})">
   <rect x="${x-60}" y="20" width="120" height="160" style="fill:#4a1d24"/>
   <ellipse cx="${x}" cy="${cy+28}" rx="26" ry="36" style="fill:#2b0d12"/>
   <path d="M${x-60} 26H${x+60}V52Q${x} 40 ${x-60} 52Z" class="w" opacity=".92"/>
   <path d="M${x-60} 52Q${x} 40 ${x+60} 52V66Q${x+30} 62 ${x+12} 72Q${x} 66 ${x-12} 72Q${x-30} 62 ${x-60} 66Z" style="fill:#f4a3a8"/>
   <path d="M${x-10} 70Q${x} 64 ${x+10} 70Q${x+9} 98 ${x} 103Q${x-9} 98 ${x-10} 70Z" style="fill:#f4a3a8;stroke:#c76a73;stroke-width:1.5"/>
   <path d="M${x-44} 64Q${x-30} 92 ${x-36} 160M${x+44} 64Q${x+30} 92 ${x+36} 160" style="fill:none;stroke:#f4a3a8;stroke-width:7;stroke-linecap:round"/>
   <path d="M${x-26} 70Q${x-16} 100 ${x-22} 160M${x+26} 70Q${x+16} 100 ${x+22} 160" style="fill:none;stroke:#d98088;stroke-width:5;stroke-linecap:round"/>
   <ellipse cx="${x}" cy="${tops[i]+78}" rx="70" ry="78" class="c"/>
   <path d="M${x} ${tops[i]+6}V${tops[i]+40}" style="stroke:#d94f42;stroke-width:2;fill:none"/>
  </g>
  <ellipse cx="${x}" cy="${cy}" rx="56" ry="74" class="o" style="stroke-width:5"/>
  ${T(x,200,'Klasa '+lab[i],17)}
  ${T(x,220,txt[i][0],12.5)}${T(x,236,txt[i][1],12.5)}
  ${i>1?`<rect x="${x-62}" y="246" width="124" height="22" rx="11" class="c"/>${T(x,261.5,'trudna intubacja?',12)}`:`<rect x="${x-40}" y="246" width="80" height="22" rx="11" class="l"/>${T(x,261.5,'łatwiej',12,'middle','tx dk')}`}`}
 return sv(640,274,o,'Cztery klasy skali Mallampatiego')})();

/* ---------- EKG: elektrody i odprowadzenia ---------- */
const ekg=sv(460,300,`
 <path d="M120 40Q190 22 260 40L300 60Q318 70 316 96L306 286H74L64 96Q62 70 80 60Z" class="w" opacity=".14"/>
 <path d="M120 40Q190 22 260 40L300 60Q318 70 316 96L306 286H74L64 96Q62 70 80 60Z" class="o" style="stroke-width:2.5;opacity:.6"/>
 ${T(200,18,'widok z przodu – prawa strona pacjenta jest po lewej stronie rysunku',10.5)}
 <g transform="rotate(35 200 150)"><path d="M200 118c-20-24-58-6-48 26c6 20 30 38 48 54c18-16 42-34 48-54c10-32-28-50-48-26z" class="c"/></g>
 <path d="M100 74L232 236" class="oy" style="stroke-width:5"/><path d="M232 236l-18-4l12-12z" class="y"/>
 ${T(174,192,'odprowadzenie II',12,'end','tx')}${T(176,206,'biegnie wzdłuż osi serca',10,'end')}${T(180,219,'→ wysokie, wyraźne P',10,'end')}
 <circle cx="100" cy="74" r="13" style="fill:#e5484d"/>${T(100,78,'R',11)}
 <circle cx="280" cy="74" r="13" class="y"/>${T(280,78,'L',11,'middle','tx dk')}
 <circle cx="240" cy="246" r="13" style="fill:#30a46c"/>${T(240,250,'F',11)}
 <circle cx="140" cy="246" r="13" style="fill:#222"/>${T(140,250,'N',11)}
 <circle cx="284" cy="170" r="13" class="w"/>${T(284,174,'V5',10,'middle','tx dk')}
 <path d="M284 170L236 150" class="ow" style="stroke-width:2;stroke-dasharray:4 4"/>
 ${T(328,150,'V5',12,'start')}${T(328,166,'5. międzyżebrze,',10,'start')}${T(328,180,'linia pachowa przednia',10,'start')}${T(328,194,'→ ściana boczna LK',10,'start')}
 ${T(56,70,'prawe',10,'end')}${T(56,82,'ramię',10,'end')}${T(334,70,'lewe',10,'start')}${T(334,82,'ramię',10,'start')}${T(262,272,'lewa noga',10,'start')}
`,'Rozmieszczenie elektrod EKG i odprowadzenia II i V5');

/* ---------- ASA: drabina klas ---------- */
const asaRows=[['I','Zdrowy','zdrowy, niepalący, prawie nie pije alkoholu','#7fd1c8'],['II','Łagodna choroba','palacz, ciąża, BMI 30–40, wyrównane NT/cukrzyca','#b6d98a'],['III','Ciężka choroba z ograniczeniami','BMI ≥ 40, POChP, przebyty zawał > 3 mies., dializy','#ffd21f'],['IV','Choroba stale zagrażająca życiu','zawał/udar/stent < 3 mies., EF ≤ 40%, sepsa, wstrząs','#ff9a5b'],['V','Umierający bez operacji','pęknięty tętniak aorty, ciężki uraz wielonarządowy','#ff6b5b'],['VI','Śmierć mózgu – dawca narządów','pobranie narządów do przeszczepu','#9aa7a6']];
const asaH=`<div class="asa">${asaRows.map(([k,n,e,c],i)=>`<div class="asr"><span class="asb" style="background:${c};width:${44+i*9}%"><b>ASA ${k}</b></span><div><b>${n}</b><small>${e}</small></div></div>`).join('')}<p class="asn"><b>+ E</b> (np. ASA III E) – zabieg w trybie nagłym: zwłoka zwiększa zagrożenie życia lub narządu.</p></div>`;

/* ---------- tabele ---------- */
const ALDRETE=[['Kryterium','2 pkt','1 pkt','0 pkt'],
 ['Aktywność ruchowa','rusza 4 kończynami na polecenie','rusza 2 kończynami','nie rusza kończynami'],
 ['Oddech','głęboko oddycha i kaszle','duszność lub płytki, ograniczony oddech','bezdech'],
 ['Krążenie (RR)','± 20% wartości sprzed znieczulenia','± 20–49%','± ≥ 50%'],
 ['Przytomność','w pełni przytomny','budzi się na wołanie','nie reaguje'],
 ['SpO₂','> 92% na powietrzu','potrzebuje tlenu, by utrzymać > 90%','< 90% mimo tlenu']];
const WILSON=[['Cecha','0 pkt','1 pkt','2 pkt'],
 ['Masa ciała','< 90 kg','90–110 kg','> 110 kg'],
 ['Ruchomość głowy i szyi','> 90°','ok. 90° (± 10°)','< 90°'],
 ['Ruchomość żuchwy','rozwarcie siekaczy ≥ 5 cm lub żuchwa wysuwa się przed górne zęby','rozwarcie < 5 cm i dolne siekacze tylko do linii górnych','rozwarcie < 5 cm i dolne siekacze nie dochodzą do górnych'],
 ['Cofnięta żuchwa','brak','umiarkowana','wyraźna'],
 ['Wystające zęby (górne siekacze)','brak','umiarkowane','wyraźne']];

/* ---------- schematy do FIGS ---------- */
Object.assign(window.FIGS.F,{
 x_mall:{t:'Skala Mallampatiego – co widać w gardle',c:'Pacjent siedzi, szeroko otwiera usta i maksymalnie wysuwa język, nie mówiąc „aaa”. Badający patrzy na poziomie oczu pacjenta. Im wyżej sięga język (koralowy), tym mniej widać struktur gardła – i tym mniej miejsca, by w laryngoskopii odsunąć język i zobaczyć głośnię. Klasy III–IV = ryzyko trudnej intubacji.',s:mall,src:OWN},
 x_ekg:{t:'Gdzie leżą elektrody i co „widzą” odprowadzenia II i V5',c:'Układ 3-elektrodowy (R, L, F) daje odprowadzenia kończynowe – wybieramy II, bo biegnie równolegle do osi elektrycznej serca: załamki P są najwyższe, więc najłatwiej rozpoznać rytm i zaburzenia rytmu. W układzie 5-elektrodowym dochodzi elektroda neutralna N i jedna przedsercowa – ustawiona w pozycji V5 patrzy na ścianę boczną lewej komory, gdzie najczęściej widać niedokrwienie (obniżenie ST).',s:ekg,src:OWN+' · kolory elektrod wg standardu europejskiego (IEC)'},
 x_asa:{t:'Klasyfikacja ASA – od zdrowego do dawcy narządów',c:'Klasę przyznaje anestezjolog na podstawie ogólnego stanu chorego – nie rodzaju operacji. Pasek rośnie razem z ryzykiem powikłań i zgonu okołooperacyjnego.',h:asaH,src:OWN+' na podstawie ASA Physical Status Classification System (2020)'},
});

const S_ASA=['ASA Physical Status Classification System (aktualizacja 2020)','https://www.asahq.org/standards-and-practice-parameters/statement-on-asa-physical-status-classification-system'];
const S_DAS=['Frerk C i wsp. Difficult Airway Society 2015 guidelines for management of unanticipated difficult intubation in adults. Br J Anaesth 2015;115:827–48','https://doi.org/10.1093/bja/aev371'];
const S_ANA=['Resuscitation Council UK / Association of Anaesthetists – Perioperative anaphylaxis: immediate management (karta, 2024)','https://www.resus.org.uk/sites/default/files/2024-01/2526%20AAP%20RCUK%20periop%20anaphylaxis-8C.pdf'];
const S_ANZ=['ANZAAG/ANZCA Perioperative anaphylaxis management guideline 2022','https://journals.sagepub.com/doi/10.1177/0310057X231215823'];
const S_WIL=['Wilson ME i wsp. Predicting difficult intubation. Br J Anaesth 1988;61:211–6; kryteria za: Roth D i wsp., Cochrane CD008874 (2018)','https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD008874.pub2/full'];
const S_ALD=['Aldrete JA. The post-anesthesia recovery score revisited. J Clin Anesth 1995;7:89–91','https://doi.org/10.1016/0952-8180(94)00001-K'];
const S_EKG=['London MJ i wsp. Intraoperative myocardial ischemia: localization by continuous 12-lead electrocardiography. Anesthesiology 1988;69:232–41','https://doi.org/10.1097/00000542-198808000-00013'];

/* ---------- wyjaśnienia pod fiszkami (klucz: id karty w deck.json) ---------- */
const anaB=[
 ['tab',[['Krok','Co robisz','Dlaczego'],
  ['1. Przerwij','odstaw podejrzany lek, koloid, chlorheksydynę, lateks; wezwij pomoc, zanotuj czas','każda minuta ekspozycji podtrzymuje uwalnianie mediatorów'],
  ['2. Tlen i drogi oddechowe','100% O₂; przy obrzęku krtani/języka – wczesna intubacja','obrzęk narasta i z czasem intubacja staje się niemożliwa'],
  ['3. Adrenalina','i.v. 50 µg (0,5 ml roztworu 1:10 000), powtarzaj co 1–2 min wg ciśnienia; bez dostępu i.v.: 0,5 mg i.m. w udo','jedyny lek, który odwraca mechanizm: kurczy naczynia (α₁), wzmacnia serce (β₁), rozkurcza oskrzela i hamuje komórki tuczne (β₂)'],
  ['4. Płyny','krystaloid szybko 20 ml/kg (dorosły ok. 500–1000 ml), powtarzaj; unieś nogi','naczynia są rozszerzone i przepuszczalne – „ucieka” nawet 1/3 objętości krwi'],
  ['5. NZK?','SBP < 50 mmHg lub brak tętna → RKO, adrenalina 1 mg co 3–5 min','przy tak niskim ciśnieniu mózg i serce nie są perfundowane'],
  ['6. Oporna','po ok. 3 bolusach – wlew adrenaliny; dalej noradrenalina lub wazopresyna; przy β-blokerach glukagon 1 mg i.v.','β-blokery osłabiają działanie adrenaliny; glukagon działa niezależnie od receptorów β'],
  ['7. Skurcz oskrzeli','salbutamol wziewnie (± ipratropium)','gdy mimo adrenaliny utrzymuje się świst i wysokie ciśnienia w drogach oddechowych'],
  ['8. Po opanowaniu','hydrokortyzon 200 mg i.v. przy ciężkiej lub opornej reakcji; lek p/histaminowy H1 (± H2) na objawy skórne','działają dopiero po godzinach – nie leczą wstrząsu'],
  ['9. Potwierdź i zabezpiecz','tryptaza: jak najszybciej, po 1–2 h i > 24 h; obserwacja na OIT/sali budzeń; skierowanie do alergologa','wzrost tryptazy potwierdza anafilaksję; testy wskażą lek, którego trzeba unikać']]],
 ['warn','Starsze schematy stawiały leki przeciwhistaminowe i sterydy obok adrenaliny. Aktualne karty postępowania (Resuscitation Council UK/Association of Anaesthetists, ANZCA) przenoszą je na koniec – nie wolno nimi opóźniać adrenaliny i płynów.']];

const X={
 73:{b:anaB,src:[S_ANA,S_ANZ]},
 72:{b:[['p','To dawka miareczkowana dla pacjenta monitorowanego na sali operacyjnej (dlatego mniejsza niż 0,5 mg i.m. poza szpitalem). Zaczynasz od 50 µg i powtarzasz co 1–2 min, patrząc na ciśnienie. Pełne postępowanie krok po kroku – przy fiszce „Postępowanie w anafilaksji śródoperacyjnej”.']],src:[S_ANA]},
 39:{b:[['fig','x_ekg'],
  ['ul',['Odprowadzenie II – biegnie od prawego ramienia do lewej nogi, prawie równolegle do osi serca. Dlatego załamki P są w nim najwyraźniejsze i najłatwiej ocenić rytm (np. migotanie przedsionków, bloki).','V5 – elektroda przedsercowa w 5. międzyżebrzu w linii pachowej przedniej. Patrzy na ścianę boczną lewej komory, która najczęściej „pokazuje” niedokrwienie (obniżenie odcinka ST).','Sam V5 wykrywa ok. 75% epizodów niedokrwienia w trakcie znieczulenia, a połączenie II + V5 ok. 80% – dlatego te dwa odprowadzenia są standardem monitorowania u chorych z chorobą wieńcową.']],
  ['note','Kolory elektrod (standard europejski): R – czerwona, prawe ramię; L – żółta, lewe ramię; F – zielona, lewa noga; N – czarna, prawa noga (uziemienie); V – biała. Zapamiętaj: „czerwony – żółty – zielony” jak sygnalizacja, idąc od prawego barku do lewej nogi.']],src:[S_EKG]},
 88:{b:[['foto',['a_dlt']],['ul',['Dwa kanały w jednej rurce: krótszy kończy się w tchawicy, dłuższy wchodzi do oskrzela głównego (zwykle lewego). Każdy ma własny mankiet – przezroczysty tchawiczy i niebieski oskrzelowy.','Zaciskając jeden kanał, wyłączasz z wentylacji jedno płuco – chirurg ma „zapadnięte” płuco i miejsce do operacji, a drugie płuco jest chronione przed krwią lub ropą.','Zwykle zakłada się rurkę lewostronną, bo prawe oskrzele górnopłatowe odchodzi bardzo blisko rozwidlenia i łatwo je zatkać. Położenie sprawdza się fiberoskopem.']]],src:[]},
 5:{b:[['fig','x_mall'],['p','Skala ocenia stosunek wielkości języka do jamy ustnej. Duży język względem gardła trudno odsunąć łyżką laryngoskopu, więc głośnia „chowa się” za nim. Sama skala ma umiarkowaną czułość – łącz ją z testem Patila, oceną rozwarcia ust i ruchomości szyi (LEMON).']],src:[]},
 65:{b:[['fig','das'],
  ['p','CICO to sytuacja, w której zawiodły wszystkie sposoby dostarczenia tlenu przez usta: intubacja (plan A), urządzenie nadgłośniowe (plan B) i wentylacja maską (plan C), a saturacja spada. Mózg ma kilka minut – jedyną drogą zostaje dostęp przez szyję (plan D).'],
  ['h','Plan D – krikotyreotomia „skalpel–bougie–rurka”'],
  ['ul',['Głośno ogłoś: „To jest CICO”. Podawaj dalej 100% tlen przez górne drogi.','Upewnij się, że pacjent jest w pełni zwiotczony (np. rokuronium).','Odegnij szyję, palcami zlokalizuj błonę pierścienno-tarczową (między chrząstką tarczowatą a pierścieniowatą).','Nacięcie poprzeczne skalpelem przez skórę i błonę, obrót ostrza o 90°, wzdłuż ostrza wprowadź bougie, po nim rurkę z mankietem 6,0.','Napompuj mankiet, wentyluj i potwierdź położenie kapnografią. Gdy błony nie da się wyczuć – najpierw pionowe nacięcie skóry 8–10 cm.']]],src:[S_DAS]},
 16:{b:[['fig','x_asa'],['p','ASA mówi, jak chory jest pacjent, a nie jak duża jest operacja. Ten sam pacjent ASA II może mieć małe ryzyko przy usunięciu znamienia i duże przy resekcji trzustki – dlatego ryzyko zabiegu ocenia się osobno.']],src:[S_ASA]},
 23:{b:[['fig','x_asa']],src:[S_ASA]},
 37:{b:[['p','Omeprazol (inhibitor pompy protonowej) zmniejsza wydzielanie kwasu solnego – rośnie pH soku żołądkowego i maleje jego objętość. Jeśli w czasie indukcji dojdzie do zachłyśnięcia, mniej kwaśna treść słabiej uszkadza płuca (zespół Mendelsona).'],
  ['ul',['Dla kogo: chorzy z ryzykiem aspiracji – pełny żołądek / szybka indukcja (RSI), refluks i przepuklina rozworu, ciąża (cięcie cesarskie), duża otyłość, cukrzyca z gastroparezą.','Nie u każdego – u zdrowego, poprawnie wygłodzonego pacjenta nie jest potrzebny.','Nie zastępuje głodzenia: nie opróżnia żołądka, tylko zmienia jego zawartość.']]],src:[]},
 60:{b:[['tab',ALDRETE],['p','Oceniasz co kilka minut. Wypis z sali budzeń na oddział: co najmniej 9 z 10 pkt w dwóch kolejnych ocenach (w odstępie najwyżej 30 min).']],src:[S_ALD]},
 61:{b:[['tab',ALDRETE]],src:[S_ALD]},
 62:{b:[['tab',ALDRETE]],src:[S_ALD]},
 8:{b:[['tab',WILSON],['p','Suma 0–10 pkt. Wynik > 2 sugeruje trudną intubację. Skala ma wysoką swoistość (rzadko „straszy” niepotrzebnie), ale umiarkowaną czułość – część trudnych intubacji przeoczy.']],src:[S_WIL]},
 9:{b:[['tab',WILSON]],src:[S_WIL]},
};
window.CARDX=Object.assign(window.CARDX||{},{anest:X});

/* ---------- zdjęcie DLT ---------- */
window.PHOTOS=window.PHOTOS||{};
window.PHOTOS.a_dlt={f:'img/a_dlt.jpg',k:'kliniczne',t:'Rurka dwukanałowa typu Carlensa',d:'Widoczne dwa mankiety: przezroczysty tchawiczy i niebieski oskrzelowy, oraz dwa przewody do napełniania.',a:'bigomar2',l:'CC BY-SA 3.0',u:'https://commons.wikimedia.org/wiki/File:Carlens.jpg'};
window.FOTO_T=window.FOTO_T||{};window.FOTO_T['ab:DLT']=['a_dlt'];

/* ---------- rozbudowane hasła słownika ---------- */
const D=window.DEEPT=window.DEEPT||{};
D.mallampati={b:[['fig','x_mall'],['p','Badanie: pacjent siedzi, głowa w pozycji neutralnej, maksymalnie otwiera usta i wysuwa język bez fonacji. Oceniasz, które struktury widać.'],['tab',[['Klasa','Co widać'],['I','podniebienie miękkie, języczek, łuki podniebienne'],['II','podniebienie miękkie i języczek'],['III','podniebienie miękkie i tylko podstawa języczka'],['IV','tylko podniebienie twarde']]],['note','Klasy III–IV wskazują na możliwą trudną intubację, ale skala sama w sobie jest mało czuła – zawsze łącz ją z innymi testami (LEMON, Patil, Wilson).']],src:[]};
D.aldrete={b:[['tab',ALDRETE],['p','Maksymalnie 10 pkt. Pacjent może opuścić salę budzeń, gdy uzyska co najmniej 9 pkt w dwóch kolejnych ocenach. W pierwotnej wersji skali (1970) zamiast SpO₂ oceniano kolor skóry – zmodyfikowana skala (1995) zastąpiła go pulsoksymetrią.']],src:[S_ALD]};
D.wilson={b:[['tab',WILSON],['p','Suma 0–10 pkt; > 2 pkt sugeruje trudną intubację. Wadą skali jest to, że każda cecha waży tyle samo, choć ich znaczenie jest różne.']],src:[S_WIL]};
D.anafilaksja={b:[['h','Postępowanie w anafilaksji w czasie znieczulenia'],...anaB],src:[S_ANA,S_ANZ]};
D['ab:ASA']={b:[['fig','x_asa'],['p','Klasyfikację stosuje się przed każdym znieczuleniem. Opisuje ogólny stan zdrowia pacjenta – im wyższa klasa, tym większe ryzyko powikłań i zgonu okołooperacyjnego. Nie uwzględnia wielkości operacji, wieku ani trudnych dróg oddechowych.'],['note','Szybki sprawdzian: aktywny palacz – ASA II; BMI 42 – ASA III; stent wieńcowy 2 miesiące temu – ASA IV; pęknięty tętniak aorty – ASA V E.']],src:[S_ASA]};
D['ab:CICO']={b:[['p','Can’t intubate, can’t oxygenate – nie da się zaintubować ani natlenić: zawiodły intubacja, urządzenie nadgłośniowe i wentylacja maską, a saturacja spada. To stan bezpośredniego zagrożenia życia, który wymaga natychmiastowego dostępu chirurgicznego przez szyję.'],['fig','das'],['ul',['Ogłoś głośno „CICO”, podawaj dalej tlen przez górne drogi.','Pełne zwiotczenie.','Krikotyreotomia: skalpel → bougie → rurka z mankietem 6,0; potwierdź kapnografią.']]],src:[S_DAS]};
D['ab:DLT']={b:[['ul',['Rurka z dwoma kanałami i dwoma mankietami: tchawiczym (przezroczystym) i oskrzelowym (niebieskim).','Pozwala wentylować każde płuco osobno – wentylacja jednego płuca.','Wskazania: torakochirurgia (resekcje płuca, VATS), operacje przełyku i aorty piersiowej, ochrona zdrowego płuca przed krwią lub ropą, przetoka oskrzelowo-opłucnowa, płukanie płuca.','Najczęściej rurka lewostronna; rozmiary u dorosłych zwykle 35–41 Fr. Położenie sprawdza się fiberoskopem.','Alternatywa: bloker oskrzelowy wprowadzany przez zwykłą rurkę.']]],src:[]};

/* poprawka definicji Aldreta (SpO₂ zamiast koloru skóry) */
for(const t of window.TERMS||[])if(t[0]==='aldrete')t[3]='Ocena pacjenta na sali budzeń: ruch, oddech, krążenie, przytomność i SpO₂, każde po 0–2 pkt. ≥ 9 pkt w dwóch kolejnych ocenach = zgoda na powrót na oddział.';
})();
