/* Immunologia: schematy własne (SVG), rysowane od zera na podstawie wiedzy podręcznikowej; nie są kopią cudzych grafik. */
(()=>{if(!window.IMMU||!window.FIGS)return;
const sv=(w,h,b)=>`<svg class="il fig" viewBox="0 0 ${w} ${h}" role="img">${b}</svg>`;
const DK={w:1,y:1,l:1};
const T=(x,y,t,s=12,a='middle',c='tx',wt)=>`<text x="${x}" y="${y}" class="${c}" font-size="${s}" style="text-anchor:${a}${wt?';font-weight:'+wt:''}">${t}</text>`;
const t2=(x,y,t,s=11,a='middle',dk)=>T(x,y,t,s,a,dk?'tx dk':'tx',600);
/* prostokąt z tekstem: pierwsza linia pogrubiona, kolejne zwykłe */
const B=(x,y,w,h,f,ls,fs=11.5,a='middle')=>{const dk=DK[f],n=ls.length,lh=fs*1.22,y0=y+h/2-(n-1)*lh/2+fs*.36,tx=a==='start'?x+8:x+w/2;
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${f}"/>`+ls.map((l,i)=>T(tx,y0+i*lh,l,i?fs-1:fs,a,dk?'tx dk':'tx',i?600:800)).join('')};
const OC={w:'o',y:'oy',c:'oc',l:'ol',d:'od'};
/* strzałka */
const A=(x1,y1,x2,y2,c='w',sw=2.5)=>{const an=Math.atan2(y2-y1,x2-x1),L=8,W=4.5,bx=x2-L*Math.cos(an),by=y2-L*Math.sin(an),px=-Math.sin(an)*W,py=Math.cos(an)*W;
 return `<path d="M${x1} ${y1}L${bx.toFixed(1)} ${by.toFixed(1)}" class="${OC[c]}" style="stroke-width:${sw}"/><path d="M${x2} ${y2}L${(bx+px).toFixed(1)} ${(by+py).toFixed(1)}L${(bx-px).toFixed(1)} ${(by-py).toFixed(1)}Z" class="${c}"/>`};
/* hamowanie (linia zakończona poprzeczką) */
const H=(x1,y1,x2,y2,c='c')=>{const an=Math.atan2(y2-y1,x2-x1),px=-Math.sin(an)*7,py=Math.cos(an)*7;return `<path d="M${x1} ${y1}L${x2} ${y2}M${(x2+px).toFixed(1)} ${(y2+py).toFixed(1)}L${(x2-px).toFixed(1)} ${(y2-py).toFixed(1)}" class="${OC[c]}" style="stroke-width:3"/>`};
const ln=(d,c='w',sw=2,da)=>`<path d="${d}" class="${OC[c]}" style="stroke-width:${sw}${da?';stroke-dasharray:'+da:''}"/>`;
const C=(x,y,r,f,st)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${f}"${st?` style="${st}"`:''}/>`;
const X=(x,y)=>`${C(x,y,9,'c')}${ln(`M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}`,'w',2.5)}`;
/* przeciwciało w kształcie Y; s – skala, r – obrót */
const Y=(x,y,s=1,r=0,f='y')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0V16M0 0L-11 -12M0 0L11 -12" class="${OC[f]}" style="stroke-width:4.5"/></g>`;
const SRC='Schemat własny na podstawie podręczników immunologii (Abbas i wsp. „Cellular and Molecular Immunology”; Murphy i wsp. „Janeway’s Immunobiology”; Gołąb i wsp. „Immunologia”)';
const F={
i_arms:{t:'Odporność wrodzona i nabyta w czasie zakażenia',c:'Odporność wrodzona działa od pierwszych minut i godzin, ale „rozpoznaje” tylko wspólne wzorce drobnoustrojów. Odporność nabyta potrzebuje kilku dni na namnożenie swoistych klonów limfocytów, za to jest precyzyjna i zostawia pamięć – przy ponownym kontakcie zadziała szybciej i silniej.',
 s:sv(400,300,`${ln('M40 190H388','w',2)}${ln('M40 190V24','w',2)}
 ${[[40,'0'],[95,'6 h'],[135,'12 h'],[170,'1 d'],[225,'3 d'],[262,'5 d'],[295,'7 d'],[370,'14 d']].map(([x,t])=>ln(`M${x} 190v5`,'w',2)+t2(x,208,t,10.5)).join('')}
 ${T(22,110,'siła odpowiedzi',10.5,'middle','tx',600).replace('<text','<text transform="rotate(-90 22 110)"')}
 <path d="M40 186C68 70 120 46 165 56S240 160 388 176" class="oc" style="stroke-width:4"/>
 <path d="M205 188C236 186 262 52 304 46S368 104 388 116" class="oy" style="stroke-width:4"/>
 ${t2(214,230,'czas od wniknięcia drobnoustroju (oś nieliniowa)',10.5)}
 ${B(6,246,190,48,'c',['Wrodzona – minuty, godziny','bariery, neutrofile, makrofagi, NK'],10.5)}
 ${B(204,246,190,48,'y',['Nabyta – dni','limfocyty T i B, przeciwciała'],10.5)}`)},
i_extrav:{t:'Jak leukocyt wychodzi z naczynia do miejsca zapalenia',c:'Najpierw selektyny śródbłonka spowalniają leukocyt (toczenie), chemokiny aktywują jego integryny, które wiążą ICAM-1 i zatrzymują komórkę. Potem leukocyt przeciska się między komórkami śródbłonka i podąża za gradientem chemoatraktantów. Brak integryny β2 (CD18) to niedobór adhezji leukocytów typu 1 (LAD-1): zakażenia bez ropy i opóźnione odpadnięcie pępowiny.',
 s:sv(400,270,`<rect x="0" y="10" width="400" height="88" rx="10" class="l" style="opacity:.25"/>${t2(10,26,'światło naczynia – przepływ krwi →',10.5,'start')}
 ${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${4+i*50}" y="98" width="${i===5?36:46}" height="14" rx="7" class="w"/>`).join('')}
 ${C(56,76,14,'y')}${ln('M38 56a20 20 0 0 1 36 0','y',2)}${A(70,52,76,58,'y',2)}
 ${C(136,82,14,'y')}${[0,1,2].map(i=>C(116+i*5,60-i*6,3,'c')).join('')}
 <ellipse cx="214" cy="88" rx="22" ry="10" class="y"/>
 <path d="M278 82c10 0 14 8 10 18 -2 6 0 14 6 20 4 6 0 12 -8 12 -10 0 -14 -6 -12 -14 2 -8 -6 -14 -4 -24 1 -8 4 -12 8 -12Z" class="y"/>
 ${C(336,186,14,'y')}${A(330,140,334,168,'y')}${[0,1,2,3].map(i=>`<ellipse cx="${362+(i%2)*14}" cy="${222+Math.floor(i/2)*10}" rx="6" ry="3.5" class="c"/>`).join('')}
 ${[[56,'1'],[136,'2'],[214,'3'],[288,'4'],[310,'5']].map(([x,n],i)=>C(i<4?x:300,i<4?40:186,9,'d')+T(i<4?x:300,i<4?44:190,n,11)).join('')}
 ${B(4,124,92,58,'d',['Toczenie','selektyny E i P','(sialyl-Lewis X)'],10.5)}
 ${B(100,124,92,58,'d',['Aktywacja','chemokiny,','np. IL-8 (CXCL8)'],10.5)}
 ${B(196,124,92,58,'d',['Przyleganie','integryny LFA-1,','VLA-4 → ICAM-1'],10.5)}
 ${B(4,196,180,58,'d',['Diapedeza (4)','przejście między komórkami','śródbłonka (PECAM-1, CD31)'],10.5)}
 ${B(196,196,140,58,'d',['Chemotaksja (5)','C5a, IL-8, LTB4,','peptydy fMLP'],10.5)}${t2(372,248,'bakterie',10)}`)},
i_compl:{t:'Trzy drogi aktywacji dopełniacza i ich wspólny finał',c:'Wszystkie drogi prowadzą do konwertazy C3, która tnie C3 na C3a i C3b. C3b opłaszcza drobnoustrój (opsonizacja) i tworzy konwertazę C5. C5b zapoczątkowuje kompleks atakujący błonę (C5b–9). Konwertazę C3 drogi klasycznej i lektynowej oznacza się tradycyjnie C4b2a (w nowszej nomenklaturze C4b2b). Niedobory C5–C9: nawracające zakażenia Neisseria; niedobór C1-INH: obrzęk naczynioruchowy (bradykinina).',
 s:sv(400,330,`${B(6,8,124,62,'l',['Klasyczna','C1q wiąże kompleks','antygen–IgG lub IgM'],10.5)}${B(138,8,124,62,'l',['Lektynowa','MBL / fikoliny wiążą','cukry drobnoustroju'],10.5)}${B(270,8,124,62,'l',['Alternatywna','spontaniczna hydroliza','C3 + czynniki B, D'],10.5)}
 ${A(68,70,120,100)}${A(200,70,160,100)}${A(332,70,300,100)}
 ${B(66,102,120,44,'w',['C4b2a','konwertaza C3'],11)}${B(234,102,124,44,'w',['C3bBb','(stabilizuje properdyna)'],11)}
 ${A(126,146,184,176)}${A(296,146,232,176)}
 ${B(150,178,100,30,'y',['C3 → C3a + C3b'],11)}
 ${ln('M150 193H68V258','c',2,'4 4')}${A(68,256,68,274,'c',2)}${t2(74,226,'C3b',10,'start')}
 ${ln('M250 188Q300 176 300 150','l',2,'4 4')}${A(300,156,300,148,'l',2)}${t2(306,174,'pętla wzmocnienia',9.5,'start')}
 ${A(200,208,200,236)}${t2(206,226,'C3b → konwertaza C5',9.5,'start')}${B(132,238,136,30,'y',['C5 → C5a + C5b'],11)}${A(200,268,200,274,'c',2)}${A(268,253,320,274,'c',2)}
 ${B(6,276,124,48,'c',['Opsonizacja','C3b → fagocytoza'],10.5)}${B(138,276,124,48,'c',['Zapalenie','C3a, C5a – anafilatoksyny'],10.5)}${B(270,276,124,48,'c',['Liza','MAC: C5b-6-7-8-9'],10.5)}
`)},
i_hemat:{t:'Krwiotworzenie – skąd pochodzą komórki odpornościowe',c:'Wszystkie komórki krwi pochodzą z krwiotwórczej komórki macierzystej (HSC) w szpiku. Linia mieloidalna daje komórki odporności wrodzonej (granulocyty, monocyty, komórki tuczne) oraz erytrocyty i płytki; linia limfoidalna – limfocyty B, T i komórki NK. Limfocyty T kończą dojrzewanie w grasicy.',
 s:sv(400,270,`${B(170,8,100,40,'y',['HSC','szpik kostny'],11)}${A(196,48,130,76)}${A(244,48,320,76)}
 ${B(46,78,128,38,'l',['Progenitor','mieloidalny (CMP)'],10.5)}${B(270,78,120,38,'l',['Progenitor','limfoidalny (CLP)'],10.5)}
 ${[[4,58,['Erytrocyt']],[66,70,['Megakariocyt','→ płytki']],[140,72,['Granulocyty','N · E · B']],[216,50,['Monocyt']]].map(([x,w,l])=>A(110,116,x+w/2,148,'w',2)+B(x,150,w,40,'w',l,9.5)).join('')}
 ${A(241,190,212,218,'w',2)}${A(241,190,280,218,'w',2)}${B(172,220,76,28,'d',['makrofag'],10)}${B(256,220,104,28,'d',['kom. dendrytyczna'],9.5)}
 ${[[274,36,['B']],[316,36,['T']],[356,38,['NK']]].map(([x,w,l])=>A(330,116,x+w/2,148,'w',2)+B(x,150,w,40,'c',l,11)).join('')}
 ${t2(334,206,'T dojrzewa w grasicy',9.5)}${t2(64,214,'+ komórki tuczne',9.5)}${t2(64,228,'(z linii mieloidalnej)',9)}`)},
i_lnode:{t:'Budowa węzła chłonnego',c:'Antygen i komórki dendrytyczne przypływają naczyniami chłonnymi doprowadzającymi. Limfocyty B skupiają się w grudkach kory (z ośrodkami rozmnażania po aktywacji), limfocyty T – w strefie przykorowej, do której wnikają z krwi przez żyłki z wysokim śródbłonkiem (HEV). W rdzeniu leżą komórki plazmatyczne; chłonka odpływa naczyniem odprowadzającym we wnęce.',
 s:sv(400,270,`<path d="M230 25C330 25 380 80 380 135C380 190 330 245 230 245C160 245 120 210 110 175C140 170 150 150 150 135C150 120 140 100 110 95C120 60 160 25 230 25Z" class="l"/>
 <path d="M230 60C305 60 345 98 345 135C345 172 305 210 230 210C190 210 165 192 158 175C172 168 178 150 178 135C178 120 172 102 158 95C165 78 190 60 230 60Z" class="w" style="opacity:.45"/>
 <path d="M228 100C268 100 300 115 300 135C300 155 268 170 228 170C210 170 196 160 190 135C196 110 210 100 228 100Z" class="d" style="opacity:.6"/>
 ${ln('M205 120Q240 112 285 128M205 150Q240 160 285 142','c',2.5)}
 ${[-75,-45,-15,15,45,75,105,135].map(d=>{const r=d*Math.PI/180,x=250+112*Math.sin(r)*1.08,y=135-92*Math.cos(r)*1.08;return C(x.toFixed(0),y.toFixed(0),13,'y')+C(x.toFixed(0),y.toFixed(0),6,'w')}).join('')}
 ${[[215,80],[322,140],[262,192]].map(([x,y])=>C(x,y,5,'d','stroke:#fff;stroke-width:2')).join('')}${t2(262,212,'HEV',9.5,'middle',1)}
 ${[-35,0,35,70,110].map(d=>{const r=d*Math.PI/180,x1=245+176*Math.sin(r),y1=135-142*Math.cos(r),x2=245+146*Math.sin(r),y2=135-116*Math.cos(r);return A(x1.toFixed(0),y1.toFixed(0),x2.toFixed(0),y2.toFixed(0),'w',2.5)}).join('')}
 ${t2(396,14,'naczynia chłonne doprowadzające',10,'end')}
 ${ln('M150 128H70','y',4)}${A(80,128,58,128,'y',3)}${ln('M58 142H150','c',3.5)}${A(132,142,152,142,'c',3)}${ln('M150 156H70','l',3.5)}${A(80,156,58,156,'l',3)}
 ${B(4,6,112,40,'y',['Grudki (kora)','limfocyty B'],10)}${ln('M116 30L150 58','y',1.5)}
 ${B(4,58,104,40,'w',['Strefa przykorowa','limfocyty T'],9.5)}${ln('M108 78L208 96','w',1.5)}
 ${B(290,236,106,28,'d',['rdzeń: plazmocyty'],9.5)}${ln('M320 236L262 150','w',1.5)}
 ${ln('M6 196h20','y',4)}${t2(30,200,'chłonka (odpływ)',9.5,'start')}${ln('M6 214h20','c',4)}${t2(30,218,'tętnica',9.5,'start')}${ln('M6 232h20','l',4)}${t2(30,236,'żyła',9.5,'start')}${t2(60,118,'wnęka',9.5,'middle')}`)},
i_ab:{t:'Budowa przeciwciała (IgG)',c:'Każde przeciwciało ma dwa łańcuchy ciężkie i dwa lekkie połączone mostkami disiarczkowymi. Domeny zmienne (VH i VL) na końcach ramion tworzą miejsce wiązania antygenu – ich hiperzmienne pętle (CDR) decydują o swoistości. Fragment Fc wiąże receptory Fc na komórkach, dopełniacz (C1q) i FcRn (przejście przez łożysko, długi okres półtrwania IgG). Papaina tnie powyżej mostków w zawiasie i daje dwa Fab i jeden Fc.',
 s:sv(400,290,(()=>{const hx=200,hy=128,dom=(cx,cy,ang,f)=>`<rect x="${(cx-8).toFixed(1)}" y="${(cy-19).toFixed(1)}" width="16" height="38" rx="7" class="${f}" transform="rotate(${ang} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;
 let o='',L='';for(const sg of [-1,1]){const th=sg*45*Math.PI/180,ux=Math.sin(th),uy=-Math.cos(th),px=-uy*sg,py=ux*sg;/* p – na zewnątrz ramienia */
  const P=(d,off)=>[hx+ux*d+px*off,hy+uy*d+py*off];
  for(const [d,nm] of [[44,'C'],[88,'V']]){const [hxc,hyc]=P(d,-9),[lxc,lyc]=P(d,9);o+=dom(hxc,hyc,sg*45,'c')+dom(lxc,lyc,sg*45,'y');
   const [a1,b1]=P(d,34),[a2,b2]=P(d,-27);L+=t2(a1.toFixed(0),(b1+4).toFixed(0),nm+'L',11)+t2(a2.toFixed(0),(b2+4).toFixed(0),nm==='C'?'CH1':'VH',nm==='C'?9:10.5)}
  const [k1,k2]=P(25,-9);o+=ln(`M${hx+sg*9} ${hy}L${k1.toFixed(1)} ${k2.toFixed(1)}`,'c',5);const [s1,s2]=P(30,-9),[s3,s4]=P(30,9);o+=ln(`M${s1.toFixed(1)} ${s2.toFixed(1)}L${s3.toFixed(1)} ${s4.toFixed(1)}`,'w',2);
  const [tx,ty]=P(116,0);o+=`<polygon points="${tx-9},${ty-14} ${tx+9},${ty-14} ${tx+13},${ty-3} ${tx},${ty+4} ${tx-13},${ty-3}" class="w"/>`}
 o+=dom(191,168,0,'c')+dom(209,168,0,'c')+dom(191,212,0,'c')+dom(209,212,0,'c')+ln('M191 128V149M209 128V149','c',5)+ln('M192 136H208M192 143H208','w',2);
 return o+L+t2(232,172,'CH2',11,'start')+t2(232,216,'CH3',11,'start')+t2(160,140,'zawias',10,'end')+ln('M162 137L186 138','w',1.5)
 +t2(200,14,'antygen ⬠ wiąże się na końcach ramion (CDR w VH i VL)',10)
 +B(4,92,80,40,'d',['Fab','wiąże antygen'],10.5)+B(316,92,80,40,'d',['Fab','wiąże antygen'],10.5)
 +B(4,196,150,44,'d',['Fc – funkcje efektorowe','FcγR, C1q, FcRn'],10)+ln('M154 218H180','w',1.5,'4 3')
 +`<rect x="270" y="250" width="14" height="14" rx="3" class="c"/>`+t2(290,261,'łańcuch ciężki',10,'start')+`<rect x="270" y="270" width="14" height="14" rx="3" class="y"/>`+t2(290,281,'łańcuch lekki',10,'start')
 +t2(4,262,'— mostki disiarczkowe',10,'start')})())},
i_igcls:{t:'Pięć klas immunoglobulin',c:'IgG stanowi większość przeciwciał surowicy i jako jedyna przechodzi przez łożysko. IgM (pentamer z łańcuchem J) pojawia się pierwsza i najsilniej aktywuje dopełniacz. IgA w wydzielinach to dimer z łańcuchem J i fragmentem wydzielniczym. IgE wiąże się z FcεRI na mastocytach (alergia, pasożyty). IgD z IgM jest receptorem naiwnych limfocytów B.',
 s:sv(400,300,`${[['IgM','pentamer + łańcuch J','pierwsza w odpowiedzi pierwotnej; najsilniej wiąże C1q'],['IgA','dimer + J + fragment wydzielniczy','błony śluzowe, ślina, mleko; niedobór IgA najczęstszy'],['IgG','monomer · 4 podklasy','~75% Ig surowicy; przechodzi przez łożysko (FcRn)'],['IgE','monomer','wiąże FcεRI mastocytów: alergia typu I, pasożyty'],['IgD','monomer','z IgM receptor naiwnych limfocytów B']].map(([a,b,c],i)=>{const y=8+i*58;return `<rect x="4" y="${y}" width="392" height="52" rx="10" class="w" style="opacity:.08"/>`+T(100,y+21,a,15,'start','tx')+t2(146,y+21,b,10.5,'start')+t2(100,y+40,c,10.5,'start')}).join('')}
 ${[0,72,144,216,288].map(r=>`<g transform="rotate(${r} 50 34)"><path d="M50 30V18M50 18L42 9M50 18L58 9" class="oy" style="stroke-width:3.5"/></g>`).join('')}${C(50,34,4,'c')}
 ${Y(36,92,.9,90,'l')}${Y(64,92,.9,-90,'l')}${C(50,92,4,'c')}<path d="M32 104Q50 114 68 104" class="ow" style="stroke-width:2.5"/>
 ${Y(50,152,1.1,0,'w')}${Y(50,210,1.1,0,'c')}${Y(50,268,1.1,0,'l')}`)},
i_mhc:{t:'Dwie drogi prezentacji antygenu',c:'MHC klasy I jest na wszystkich komórkach jądrzastych i pokazuje limfocytom T CD8+ peptydy z białek powstających w cytoplazmie (np. wirusowych). MHC klasy II mają głównie komórki prezentujące (dendrytyczne, makrofagi, limfocyty B); pokazują limfocytom T CD4+ peptydy z białek wchłoniętych z zewnątrz. Komórki dendrytyczne potrafią też umieścić antygen zewnętrzny na MHC I (prezentacja krzyżowa).',
 s:sv(400,340,`${T(100,18,'MHC klasy I',14,'middle','tx')}${T(300,18,'MHC klasy II',14,'middle','tx')}
 ${[['Białko w cytoplazmie','np. wirusowe, nowotworowe'],['Proteasom','tnie na peptydy 8–10 aa'],['TAP','transport do ER'],['ER: łańcuch α + β2-mikroglobulina','ładowanie peptydu'],['Powierzchnia komórki','→ limfocyt T CD8+']].map((l,i)=>B(6,30+i*62,188,44,i===4?'y':'l',l,10.5)+(i<4?A(100,74+i*62,100,92+i*62):'')).join('')}
 ${[['Antygen zewnątrzkomórkowy','fagocytoza / endocytoza'],['Endosom → lizosom','katepsyny, peptydy 13–25 aa'],['ER: MHC II + łańcuch Ii','Ii blokuje rowek, kieruje do endosomu'],['Endosom: HLA-DM','wymienia CLIP na peptyd z antygenu'],['Powierzchnia komórki','→ limfocyt T CD4+']].map((l,i)=>B(206,30+i*62,188,44,i===4?'c':'w',l,10.5)+(i<4?A(300,74+i*62,300,92+i*62):'')).join('')}
 ${T(200,338,'',1)}`)},
i_thymus:{t:'Dojrzewanie limfocytów T w grasicy',c:'Tymocyty wędrują od kory do rdzenia. W korze przeżywają tylko te, których receptor TCR słabo rozpoznaje własne MHC (selekcja pozytywna) – one „wybierają” CD4 lub CD8. W rdzeniu komórki nabłonkowe dzięki AIRE pokazują białka narządowe; tymocyty reagujące z nimi zbyt silnie giną albo stają się limfocytami Treg (selekcja negatywna). Większość tymocytów obumiera.',
 s:sv(400,300,`<path d="M20 30Q200 0 380 30V270Q200 300 20 270Z" class="l" style="opacity:.3"/><path d="M90 150Q200 110 310 150V250Q200 280 90 250Z" class="w" style="opacity:.2"/>
 ${t2(48,200,'KORA',11)}${t2(300,272,'RDZEŃ',11,'end')}
 ${B(14,40,104,40,'y',['Progenitor','ze szpiku'],10.5)}${A(118,60,140,60)}
 ${B(140,40,110,40,'w',['DN','CD4− CD8−'],10.5)}${A(250,60,270,60)}
 ${B(270,40,104,40,'w',['DP','CD4+ CD8+'],10.5)}${A(322,80,322,96)}
 ${B(180,96,198,46,'d',['Selekcja pozytywna','słabe wiązanie własnego MHC'],10.5)}${A(180,119,140,119,'c')}${B(14,98,126,42,'c',['brak wiązania →','śmierć (zaniedbanie)'],10)}
 ${A(240,142,170,166)}${A(320,142,290,166)}${B(110,166,90,34,'w',['CD4+ (MHC II)'],10)}${B(250,166,90,34,'w',['CD8+ (MHC I)'],10)}
 ${A(156,200,170,214)}${A(294,200,260,214)}
 ${B(110,214,180,48,'d',['Selekcja negatywna (AIRE)','silne wiązanie autoantygenu'],10.5)}${A(110,238,84,238,'c')}${B(10,214,74,48,'c',['apoptoza','lub Treg'],10)}
 ${A(290,238,318,238)}${B(318,218,72,40,'y',['naiwny T','→ krew'],10)}`)},
i_3sig:{t:'Trzy sygnały aktywacji limfocytu T',c:'Sam sygnał 1 (TCR rozpoznaje peptyd na MHC) bez kostymulacji wywołuje anergię – to jeden z mechanizmów tolerancji. Sygnał 2 dają cząsteczki B7 (CD80/CD86) komórki dendrytycznej wiążące CD28. Cytokiny (sygnał 3) kierują różnicowaniem. CTLA-4 i PD-1 hamują odpowiedź – ich blokada to podstawa immunoterapii nowotworów.',
 s:sv(400,280,`<path d="M4 20Q80 4 150 30Q166 100 150 150Q168 200 150 262Q80 278 4 266Z" class="l"/>${T(60,44,'Komórka',12,'middle','tx dk')}${T(60,58,'dendrytyczna',12,'middle','tx dk')}
 ${C(310,150,84,'y')}${T(330,146,'Limfocyt',13,'middle','tx dk')}${T(330,162,'T CD4+',13,'middle','tx dk')}
 <rect x="142" y="90" width="40" height="20" rx="5" class="w"/>${t2(162,104,'MHC II',8.5,'middle',1)}${C(193,100,6,'c')}<rect x="204" y="90" width="58" height="20" rx="5" class="d"/>${t2(230,104,'TCR',9.5)}
 <rect x="214" y="114" width="44" height="16" rx="5" class="d"/>${t2(236,126,'CD4',8.5)}${ln('M182 108L214 120','w',1.5)}
 ${t2(140,90,'peptyd',9,'end',1)}${t2(146,124,'Sygnał 1',10.5,'end',1)}
 <rect x="142" y="152" width="44" height="20" rx="5" class="w"/>${t2(164,166,'CD80/86',8,'middle',1)}<rect x="208" y="152" width="40" height="20" rx="5" class="d"/>${t2(228,166,'CD28',9)}${ln('M186 162H208','w',2.5)}${t2(140,188,'Sygnał 2',10.5,'end',1)}
 <rect x="142" y="200" width="44" height="18" rx="5" class="w"/>${t2(164,213,'CD80/86',8,'middle',1)}<rect x="212" y="200" width="50" height="18" rx="5" class="c"/>${t2(237,213,'CTLA-4',8.5)}${ln('M186 209H212','c',2.5)}
 ${A(152,234,254,226,'w',2)}${A(152,248,268,240,'w',2)}${t2(144,256,'Sygnał 3:',10.5,'end',1)}${t2(144,268,'cytokiny',10.5,'end',1)}
 ${B(270,8,126,50,'c',['hamulce:','CTLA-4 zabiera B7,','PD-1 ↔ PD-L1'],9.5)}`)},
i_th:{t:'Subpopulacje limfocytów T pomocniczych',c:'Naiwny limfocyt CD4+ różnicuje się zależnie od cytokin obecnych podczas aktywacji. Każda subpopulacja ma swój „główny” czynnik transkrypcyjny i zestaw wydzielanych cytokin. Nadmiar Th1/Th17 sprzyja chorobom autoimmunologicznym, Th2 – alergii, a niedobór Treg (mutacja FOXP3) daje zespół IPEX.',
 s:sv(400,320,`${C(40,160,30,'y')}${T(40,156,'naiwny',10,'middle','tx dk')}${T(40,170,'CD4+',11,'middle','tx dk')}
 ${[['Th1 · T-bet','powstaje pod wpływem IL-12 · wydziela IFN-γ','makrofagi, patogeny wewnątrzkomórkowe','c'],['Th2 · GATA3','pod wpływem IL-4 · wydziela IL-4, IL-5, IL-13','pasożyty, IgE, eozynofile, alergia','l'],['Th17 · RORγt','pod wpływem IL-6 + TGF-β · wydziela IL-17','neutrofile, grzyby; łuszczyca, ZZSK','c'],['Treg · FOXP3','pod wpływem TGF-β + IL-2 · wydziela IL-10','tolerancja obwodowa; brak FOXP3 → IPEX','w'],['Tfh · BCL6','pod wpływem IL-6, IL-21 · wydziela IL-21','pomoc limfocytom B w ośrodkach rozmnażania','l']].map(([a,b,c,f],i)=>{const y=8+i*62;return A(70,160,104,y+27,'w',2)+`<rect x="106" y="${y}" width="288" height="54" rx="8" class="w" style="opacity:.12"/><rect x="106" y="${y}" width="7" height="54" rx="3" class="${f}"/>`+T(120,y+17,a,12.5,'start','tx')+t2(120,y+33,b,10.5,'start')+t2(120,y+48,c,10.5,'start')}).join('')}`)},
i_gc:{t:'Ośrodek rozmnażania – gdzie przeciwciała „uczą się” lepiej wiązać',c:'Limfocyt B, który związał antygen, dostaje pomoc od limfocytu Tfh (CD40L–CD40, IL-21). W strefie ciemnej ośrodka rozmnażania intensywnie się dzieli, a enzym AID wprowadza mutacje do genów regionów zmiennych (hipermutacja somatyczna). W strefie jasnej komórki z najlepiej wiążącym receptorem dostają sygnał przeżycia – to dojrzewanie powinowactwa. AID odpowiada też za przełączanie klas (brak CD40L lub AID → zespół hiper-IgM).',
 s:sv(400,260,`<ellipse cx="200" cy="126" rx="150" ry="104" class="l" style="opacity:.3"/>
 <path d="M200 30A110 96 0 0 0 200 222Z" class="d" style="opacity:.6"/><path d="M200 30A110 96 0 0 1 200 222Z" class="w" style="opacity:.35"/>
 ${t2(150,50,'STREFA CIEMNA',10.5)}${t2(252,50,'STREFA JASNA',10.5)}
 ${[[130,90],[160,110],[120,140],[156,160],[136,190]].map(([x,y])=>C(x,y,11,'y')+`<path d="M${x-4} ${y}l3-3 3 3 3-3" class="od" style="stroke-width:1.5"/>`).join('')}
 ${t2(140,214,'podziały + SHM (AID)',10)}
 ${C(250,110,13,'c')}${t2(250,114,'FDC',8.5)}${C(282,136,11,'y')}${C(240,160,12,'w')}${t2(240,164,'Tfh',8.5,'middle',1)}${C(282,180,11,'y')}${X(304,180)}
 ${t2(264,214,'selekcja: przeżywają',10)}${t2(264,226,'najlepiej wiążące',10)}
 ${A(190,128,220,128,'w',2)}${A(222,146,178,146,'w',2)}
 ${B(4,96,46,34,'y',['B'],12)}${A(50,113,96,120)}
 ${A(326,90,350,60)}${A(326,160,350,190)}
 ${B(320,24,76,40,'c',['Plazmocyt','→ szpik'],10)}${B(320,190,76,40,'y',['Limfocyt B','pamięci'],10)}`)},
i_resp:{t:'Odpowiedź pierwotna i wtórna',c:'Przy pierwszym kontakcie przeciwciała pojawiają się po 5–10 dniach, najpierw IgM. Przy ponownym kontakcie limfocyty pamięci reagują w 1–3 dni, wytwarzają głównie IgG o wyższym powinowactwie i w znacznie większej ilości. Na tym opierają się dawki przypominające szczepionek. Wykryte IgM świadczą zwykle o świeżym zakażeniu.',
 s:sv(400,240,`${ln('M40 200H390','w',2)}${ln('M40 200V20','w',2)}${T(22,110,'miano przeciwciał (log)',10.5,'middle','tx',600).replace('<text','<text transform="rotate(-90 22 110)"')}
 ${A(60,24,60,196,'y',2)}${A(222,24,222,196,'y',2)}${t2(60,18,'1. kontakt',10)}${t2(222,18,'2. kontakt',10)}
 <path d="M60 198C90 198 96 120 116 124S150 190 200 194" class="oc" style="stroke-width:3.5"/>
 <path d="M60 198C100 198 110 140 132 146S176 170 222 172" class="ow" style="stroke-width:3.5"/>
 <path d="M222 196C238 196 240 160 252 166S290 194 380 196" class="oc" style="stroke-width:3.5"/>
 <path d="M222 172C232 172 236 40 260 44S320 70 388 96" class="ow" style="stroke-width:3.5"/>
 ${B(282,112,104,40,'d',['IgG ↑↑, szybko,','wyższe powinowactwo'],9.5)}
 <rect x="56" y="214" width="14" height="6" class="c"/>${t2(76,220,'IgM',10,'start')}<rect x="120" y="214" width="14" height="6" class="w"/>${t2(140,220,'IgG',10,'start')}
 ${t2(300,226,'czas (tygodnie)',10.5)}`)},
i_mab:{t:'Jak czytać nazwy przeciwciał monoklonalnych',c:'Końcówka mówi, ile białka jest ludzkiego: im więcej, tym mniejsze ryzyko przeciwciał przeciw lekowi. Ten system obowiązywał dla leków nazwanych przed 2017 r. – nowsze przeciwciała mają końcówki -tug, -bart, -mig lub -ment i nazwa nie zdradza już pochodzenia. Białka fuzyjne z receptorem mają końcówkę -cept (etanercept, abatacept).',
 s:sv(400,210,`${[['-omab','mysie','np. muromonab','c',0],['-ximab','chimeryczne','rytuksymab, infliksymab','w',26],['-zumab','humanizowane','trastuzumab, tocilizumab','w',9],['-umab','ludzkie','adalimumab, niwolumab','w',0]].map(([a,b,c,f,m],i)=>{const x=50+i*100;
  const arm=sg=>{const hx=sg<0?x-14:x+2,lx=sg<0?x-26:x+16;return `<g transform="rotate(${sg*28} ${x} 78)"><rect x="${hx}" y="20" width="12" height="54" rx="4" class="${f}"/><rect x="${lx}" y="20" width="10" height="30" rx="4" class="${f}"/>${m?`<rect x="${hx}" y="20" width="12" height="${m}" rx="4" class="c"/><rect x="${lx}" y="20" width="10" height="${Math.min(m,15)}" rx="4" class="c"/>`:''}</g>`};
  return arm(-1)+arm(1)+`<rect x="${x-13}" y="80" width="26" height="46" rx="5" class="${f}"/>`+T(x,150,a,14,'middle','tx')+t2(x,166,b,10.5)+c.split(', ').map((q,j)=>t2(x,182+j*13,q,9.5)).join('')}).join('')}
 <rect x="300" y="2" width="12" height="10" class="c"/>${t2(316,11,'mysie',9.5,'start')}<rect x="350" y="2" width="12" height="10" class="w"/>${t2(366,11,'ludzkie',9.5,'start')}`)},
i_bio:{t:'Leki biologiczne – cel i przykłady',c:'Przed lekami anty-TNF i innymi silnymi immunosupresantami wyklucza się utajoną gruźlicę (IGRA lub próba tuberkulinowa) i WZW B. Rytuksymab usuwa limfocyty B na wiele miesięcy – szczepienia najlepiej podać przed leczeniem.',
 h:`<table class="ptab"><thead><tr><th>Cel</th><th>Leki</th><th>Główne wskazania</th></tr></thead><tbody>
 <tr><th>TNF-α</th><td>infliksymab, adalimumab, etanercept (białko fuzyjne), certolizumab, golimumab</td><td>RZS, ZZSK, łuszczyca, choroba Leśniowskiego-Crohna, WZJG</td></tr>
 <tr><th>receptor IL-6</th><td>tocilizumab, sarilumab</td><td>RZS, olbrzymiokomórkowe zapalenie tętnic, zespół uwalniania cytokin</td></tr>
 <tr><th>IL-1</th><td>anakinra, kanakinumab</td><td>choroby autozapalne (CAPS), choroba Stilla</td></tr>
 <tr><th>IL-17A / IL-23 / IL-12+23 (p40)</th><td>sekukinumab, iksekizumab / guselkumab, risankizumab / ustekinumab</td><td>łuszczyca, ŁZS, ZZSK; IL-23 i p40 także Crohn</td></tr>
 <tr><th>IL-4Rα / IL-5 / IgE</th><td>dupilumab / mepolizumab, benralizumab (IL-5R) / omalizumab</td><td>AZS, astma eozynofilowa, pokrzywka przewlekła</td></tr>
 <tr><th>CD20</th><td>rytuksymab, okrelizumab, ofatumumab</td><td>chłoniaki B, RZS, zapalenia naczyń ANCA, SM</td></tr>
 <tr><th>kostymulacja CD80/86</th><td>abatacept (CTLA-4-Ig), belatacept</td><td>RZS; zapobieganie odrzucaniu nerki</td></tr>
 <tr><th>integryna α4β7 / α4</th><td>wedolizumab / natalizumab</td><td>WZJG, Crohn / SM (ryzyko PML)</td></tr>
 <tr><th>BAFF (BLyS)</th><td>belimumab</td><td>toczeń rumieniowaty układowy</td></tr>
 <tr><th>JAK (małe cząsteczki)</th><td>tofacytynib, baricytynib, upadacytynib</td><td>RZS, AZS, WZJG</td></tr></tbody></table>`},
i_tol:{t:'Tolerancja centralna i obwodowa',c:'Tolerancja centralna usuwa najbardziej autoreaktywne limfocyty już w grasicy i szpiku, ale część z nich zawsze ucieka. Pilnują ich mechanizmy obwodowe. Defekt pojedynczego genu tych mechanizmów daje ciężką autoimmunizację: AIRE – APECED (APS-1), FOXP3 – IPEX, Fas lub FasL – ALPS, CTLA-4 – haploniewydolność CTLA-4.',
 s:sv(400,290,`${T(100,20,'Centralna',14,'middle','tx')}${T(300,20,'Obwodowa',14,'middle','tx')}${t2(100,36,'grasica (T), szpik (B)',10)}${t2(300,36,'węzły, tkanki',10)}
 ${[['Selekcja negatywna','AIRE pokazuje białka narządowe'],['Edycja receptora (B)','ponowna rearanżacja łańcucha lekkiego'],['Powstawanie Treg','FOXP3+ z tymocytów autoreaktywnych']].map((l,i)=>B(6,46+i*58,188,50,'l',l,10.5)).join('')}
 ${[['Anergia','sygnał 1 bez kostymulacji'],['Supresja przez Treg','IL-10, TGF-β, CTLA-4'],['Delecja','apoptoza przez Fas–FasL'],['Ignorancja','miejsca uprzywilejowane:','oko, jądro, mózg']].map((l,i)=>B(206,46+i*58,188,50,i%2?'w':'y',l,10.5)).join('')}
 ${B(6,226,188,54,'c',['Gdy zawiedzie:','AIRE → APECED','FOXP3 → IPEX'],10.5)}`)},
i_hyp:{t:'Cztery typy nadwrażliwości (Gell i Coombs)',c:'Typy I–III zależą od przeciwciał, typ IV od limfocytów T. W typie II przeciwciało wiąże antygen utrwalony na komórce lub tkance; w typie III krążące kompleksy odkładają się w ścianach naczyń, kłębuszkach i stawach. Typ IV rozwija się po 48–72 godzinach.',
 s:sv(400,340,`${[[0,0],[200,0],[0,170],[200,170]].map(([x,y])=>`<rect x="${x+3}" y="${y+3}" width="194" height="164" rx="12" class="w" style="opacity:.1"/>`).join('')}
 ${T(12,24,'I · natychmiastowa (IgE)',12,'start','tx')}${C(70,74,30,'l')}${[[62,66],[78,70],[66,84],[80,86]].map(([x,y])=>C(x,y,4,'d')).join('')}${Y(52,40,.8,-30,'y')}${Y(86,40,.8,30,'y')}${C(69,30,5,'c')}${[0,1,2].map(i=>C(112+i*8,60+i*12,3,'d')).join('')}
 ${t2(116,96,'histamina,',9.5,'start')}${t2(116,108,'tryptaza',9.5,'start')}${t2(12,124,'minuty: anafilaksja, astma,',10,'start')}${t2(12,138,'pyłkowica, pokrzywka',10,'start')}${t2(12,154,'alergen mostkuje IgE na mastocycie',9,'start')}
 ${T(212,24,'II · cytotoksyczna',12,'start','tx')}${C(260,72,26,'c')}${C(260,72,12,'c','opacity:.5')}${Y(240,46,.8,-40,'y')}${Y(282,48,.8,40,'y')}${Y(262,104,.8,180,'y')}${C(330,70,18,'l')}${A(312,70,290,72,'l',2)}${t2(260,76,'komórka',8.5)}${t2(330,74,'Mφ',9,'middle',1)}${t2(330,100,'fagocytoza',8.5)}${t2(330,112,'lub MAC',8.5)}
 ${t2(212,124,'IgG/IgM przeciw komórce:',10,'start')}${t2(212,138,'AIHA, reakcja poprzetocz.,',10,'start')}${t2(212,152,'Goodpasture, Graves, miastenia',10,'start')}
 ${T(12,194,'III · kompleksy immunolog.',12,'start','tx')}<rect x="20" y="236" width="160" height="10" rx="4" class="l"/>${[40,70,100,130,160].map(x=>C(x,230,6,'y')+C(x,230,2.5,'c')).join('')}${[60,120].map(x=>C(x,258,7,'w')).join('')}${t2(100,216,'kompleksy Ag–Ab + C3',9)}${t2(140,262,'neutrofile',9,'start')}${t2(170,250,'',1)}
 ${t2(12,282,'odkładanie w naczyniach:',10,'start')}${t2(12,296,'toczeń, pozakaźne kłębuszk.',10,'start')}${t2(12,310,'zapalenie, choroba posurowicza',10,'start')}
 ${T(212,194,'IV · późna (komórkowa)',12,'start','tx')}${C(254,232,18,'y')}${t2(254,236,'T',11,'middle',1)}${C(330,236,22,'l')}${t2(330,240,'Mφ',10,'middle',1)}${A(274,232,306,234,'w',2)}${t2(290,222,'IFN-γ',9)}
 ${t2(212,282,'48–72 h: odczyn tuberkulinowy,',10,'start')}${t2(212,296,'kontaktowe zap. skóry (nikiel),',10,'start')}${t2(212,310,'zespół Stevensa-Johnsona',10,'start')}`)},
i_pid:{t:'Gdzie „psuje się” odporność – mapa wrodzonych niedoborów',c:'Miejsce bloku tłumaczy obraz kliniczny. Blok przed rozdzieleniem linii T i B (SCID) daje ciężkie zakażenia od pierwszych miesięcy życia, w tym oportunistyczne. Brak limfocytów B (XLA) to zakażenia bakteriami otoczkowymi po 6. miesiącu, gdy znikają przeciwciała matki. Defekt fagocytów (CGD) – ropnie gronkowcowe i grzybice (Aspergillus).',
 s:sv(400,300,`${B(6,130,56,40,'y',['HSC'],12)}${A(62,150,98,150)}${X(80,150)}${B(100,130,56,40,'l',['CLP'],11)}
 ${B(4,184,160,46,'c',['SCID','IL2RG (γc), JAK3,','RAG1/2, ADA'],10)}${ln('M80 159V184','c',1.5)}
 ${A(34,130,96,56)}${B(80,20,100,34,'l',['mieloidalne'],10.5)}${A(180,37,200,37)}${B(202,16,100,42,'w',['neutrofil,','makrofag'],10)}${X(310,37)}
 ${B(322,8,74,62,'c',['CGD','(NADPH)','LAD (CD18)'],9.5)}
 ${A(156,140,190,104)}${B(190,84,58,34,'w',['pre-B'],10.5)}${A(248,101,276,101)}${X(262,101)}${B(278,84,40,34,'w',['B'],12)}${A(318,101,330,101)}${B(332,84,62,34,'c',['IgM'],10.5)}
 ${t2(262,134,'XLA – BTK',10.5)}${A(363,118,363,150)}${X(363,134)}${B(332,152,62,30,'c',['IgG/A/E'],9.5)}
 ${t2(320,200,'hiper-IgM: CD40L, AID',10,'end')}${t2(396,214,'CVID: ↓ IgG i IgA',10,'end')}
 ${A(156,160,190,236)}${B(190,226,64,34,'w',['grasica'],10.5)}${A(254,243,290,243)}${B(292,226,50,34,'w',['T'],12)}${X(222,274)}${t2(236,278,'DiGeorge (22q11.2)',10.5,'start')}`)},
i_rej:{t:'Rodzaje odrzucania przeszczepu w czasie',c:'Nadostremu odrzucaniu zapobiega zgodność ABO i próba krzyżowa (cross-match) przed przeszczepieniem. Ostre odrzucanie komórkowe zwykle dobrze odpowiada na pulsy glikokortykosteroidów. Przewlekła waskulopatia i włóknienie są dziś główną przyczyną utraty narządu po latach.',
 s:sv(400,250,`${ln('M10 214H390','w',2)}${[[20,'minuty'],[140,'dni–tygodnie'],[260,'miesiące'],[370,'lata']].map(([x,t])=>ln(`M${x} 214v6`,'w',2)+t2(x,236,t,10.5)).join('')}
 ${B(10,10,120,58,'c',['Nadostre','gotowe przeciwciała','(ABO, HLA) → zakrzepy'],10)}
 ${B(80,78,180,58,'y',['Ostre komórkowe','limfocyty T niszczą miąższ;','dobra odpowiedź na steroidy'],10)}
 ${B(120,146,200,58,'l',['Ostre humoralne (AMR)','przeciwciała DSA przeciw HLA,','C4d+ w biopsji'],10)}
 ${B(266,10,128,126,'w',['Przewlekłe','waskulopatia,','włóknienie,','zanik narządu;','główna przyczyna','utraty po latach'],10)}`)},
i_isup:{t:'Gdzie działają leki immunosupresyjne – aktywacja limfocytu T',c:'Inhibitory kalcyneuryny (cyklosporyna, takrolimus) blokują NFAT i transkrypcję IL-2. Inhibitory mTOR (syrolimus, ewerolimus) blokują przekazywanie sygnału z receptora IL-2, czyli przejście do proliferacji. Mykofenolan i azatiopryna hamują syntezę puryn potrzebnych do podziałów. Bazyliksymab blokuje CD25 (receptor IL-2), belatacept – kostymulację, a globulina antytymocytarna (ATG) usuwa limfocyty T.',
 s:sv(400,330,`<rect x="40" y="20" width="230" height="300" rx="40" class="l" style="opacity:.2"/>${t2(155,14,'limfocyt T',11)}
 ${B(52,30,80,30,'w',['TCR (sygn. 1)'],10)}${B(150,30,80,30,'w',['CD28 (sygn. 2)'],10)}
 ${A(92,60,92,86)}${B(52,88,100,32,'y',['kalcyneuryna'],10.5)}${A(102,120,102,140)}${B(62,142,80,30,'y',['NFAT'],10.5)}${A(102,172,102,192)}
 ${B(52,194,120,32,'w',['gen IL-2 (jądro)'],10)}${A(172,210,216,170)}
 ${B(190,128,74,36,'w',['IL-2R','(CD25)'],10)}${A(226,164,226,190)}${B(190,192,74,30,'y',['mTOR'],10.5)}${A(226,222,226,242)}${B(170,244,94,32,'y',['synteza DNA'],10)}${A(216,276,190,294)}${B(110,284,100,24,'d',['proliferacja'],10)}
 ${H(300,104,152,104)}${B(300,86,96,36,'c',['cyklosporyna,','takrolimus'],10)}
 ${H(300,206,264,206)}${B(300,190,96,32,'c',['syrolimus,','ewerolimus'],9.5)}
 ${H(300,146,264,146)}${B(300,130,96,32,'c',['bazyliksymab'],10)}
 ${H(300,260,264,260)}${B(300,244,96,32,'c',['MMF,','azatiopryna'],9.5)}
 ${H(300,45,230,45)}${B(300,30,96,32,'c',['belatacept'],10)}
 ${B(4,234,40,74,'d',['GKS:','NF-κB,','szeroko'],8.5)}`)},
i_abo:{t:'Układ ABO – co komu można przetoczyć',c:'Naturalne przeciwciała anty-A i anty-B (klasy IgM) pojawiają się w pierwszych miesiącach życia bez kontaktu z obcą krwią. Dlatego niezgodność ABO grozi ostrą hemolizą już przy pierwszym przetoczeniu. Przed każdą transfuzją wykonuje się badanie zgodności serologicznej (próbę krzyżową), a przy łóżku chorego – sprawdzenie grupy biorcy.',
 h:`<table class="ptab"><thead><tr><th>Grupa</th><th>Antygen na krwinkach</th><th>Przeciwciała w osoczu</th><th>Może dostać KKCz</th><th>Może dostać osocze</th></tr></thead><tbody>
 <tr><th>0</th><td>brak</td><td>anty-A i anty-B</td><td>0</td><td>0, A, B, AB</td></tr>
 <tr><th>A</th><td>A</td><td>anty-B</td><td>A, 0</td><td>A, AB</td></tr>
 <tr><th>B</th><td>B</td><td>anty-A</td><td>B, 0</td><td>B, AB</td></tr>
 <tr><th>AB</th><td>A i B</td><td>brak</td><td>AB, A, B, 0</td><td>AB</td></tr></tbody></table>
 <p class="note" style="margin-top:8px">Uniwersalny dawca krwinek: 0 Rh−. Uniwersalny dawca osocza: AB. KKCz – koncentrat krwinek czerwonych.</p>`},
i_cycle:{t:'Cykl odporności przeciwnowotworowej',c:'Odporność przeciwnowotworowa to powtarzający się cykl. Nowotwór może go przerwać na każdym etapie, np. tracąc MHC I, wydzielając TGF-β lub wystawiając PD-L1. Inhibitory CTLA-4 działają głównie w fazie aktywacji w węźle, a inhibitory PD-1/PD-L1 – w guzie, gdzie limfocyty mają zabić komórki nowotworowe. Schemat według koncepcji Chen i Mellman (Immunity, 2013).',
 s:sv(400,320,`<circle cx="200" cy="160" r="112" class="ol" style="stroke-width:3;stroke-dasharray:6 6"/>${[...Array(7)].map((_,i)=>{const an=-Math.PI/2+(i+.5)*2*Math.PI/7,x=200+112*Math.cos(an),y=160+112*Math.sin(an),tx=-Math.sin(an),ty=Math.cos(an);return A((x-tx*8).toFixed(1),(y-ty*8).toFixed(1),(x+tx*8).toFixed(1),(y+ty*8).toFixed(1),'l',3)}).join('')}
 ${[['1','Uwolnienie','antygenów'],['2','Prezentacja','przez DC'],['3','Aktywacja T','w węźle'],['4','Migracja T','do guza'],['5','Naciekanie','guza'],['6','Rozpoznanie','komórki raka'],['7','Zabicie','komórki raka']].map(([n,a,b],i)=>{const an=-Math.PI/2+i*2*Math.PI/7,x=200+112*Math.cos(an),y=160+112*Math.sin(an);return `<rect x="${(x-44).toFixed(0)}" y="${(y-21).toFixed(0)}" width="88" height="42" rx="10" class="${i===2||i===6?'y':'w'}"/>`+T(x-30,y+5,n,15,'middle','tx dk')+t2(x+8,y-2,a,9.5,'middle',1)+t2(x+8,y+11,b,9.5,'middle',1)}).join('')}
 ${B(140,136,120,48,'c',['anty-CTLA-4 → 3','anty-PD-1/PD-L1 → 7'],10.5)}`)},
i_icb:{t:'Jak działają inhibitory punktów kontrolnych',c:'CTLA-4 konkuruje z CD28 o cząsteczki B7 i wygasza aktywację limfocytów w węźle. PD-1 na zmęczonym limfocycie po związaniu PD-L1 komórki nowotworowej hamuje jego działanie. Przeciwciała blokujące „zwalniają hamulec”. Skutkiem ubocznym są immunologiczne działania niepożądane (irAE): zapalenie jelita grubego, skóry, wątroby, tarczycy, przysadki, płuc.',
 s:sv(400,250,`${T(100,18,'Węzeł chłonny',13,'middle','tx')}${T(300,18,'Guz',13,'middle','tx')}${ln('M200 8V240','w',1.5,'4 4')}
 <path d="M10 40Q50 30 70 50Q78 100 66 150Q40 170 10 160Z" class="l"/>${t2(34,104,'DC',11,'middle',1)}${C(150,96,40,'y')}${t2(162,100,'T',12,'middle',1)}
 <rect x="68" y="56" width="26" height="16" rx="4" class="w"/>${t2(81,68,'B7',9,'middle',1)}<rect x="104" y="56" width="26" height="16" rx="4" class="d"/>${t2(117,68,'CD28',7.5)}${ln('M94 64H104','w',2)}
 <rect x="68" y="120" width="26" height="16" rx="4" class="w"/>${t2(81,132,'B7',9,'middle',1)}<rect x="104" y="120" width="34" height="16" rx="4" class="c"/>${t2(121,132,'CTLA-4',7.5)}${ln('M94 128H104','w',2)}
 ${Y(121,152,1,0,'y')}${t2(100,200,'ipilimumab',10.5)}${t2(100,214,'(anty-CTLA-4)',9.5)}
 <path d="M386 50Q400 110 380 170Q330 180 320 150Q330 100 320 60Q340 40 386 50Z" class="c"/>${t2(358,114,'rak',11)}${C(254,108,34,'y')}${t2(248,112,'T',12,'middle',1)}
 <rect x="280" y="80" width="28" height="16" rx="4" class="d"/>${t2(294,92,'PD-1',8)}<rect x="314" y="80" width="30" height="16" rx="4" class="w"/>${t2(329,92,'PD-L1',8,'middle',1)}${ln('M308 88H314','w',2)}
 ${Y(294,116,1,0,'y')}${Y(329,116,1,0,'w')}${t2(300,186,'niwolumab,',10)}${t2(300,199,'pembrolizumab (PD-1)',9.5)}${t2(300,216,'atezolizumab,',10)}${t2(300,229,'durwalumab (PD-L1)',9.5)}`)},
i_car:{t:'Limfocyt CAR-T – budowa receptora i droga leczenia',c:'Chimeryczny receptor antygenowy łączy fragment przeciwciała (scFv) rozpoznający antygen na powierzchni komórki, np. CD19 lub BCMA, z domenami sygnałowymi limfocytu T. Dzięki temu limfocyt zabija komórkę nowotworową bez udziału MHC. Groźne działania niepożądane to zespół uwalniania cytokin (CRS – leczony tocilizumabem) i neurotoksyczność (ICANS – glikokortykosteroidy).',
 s:sv(400,300,`<rect x="10" y="118" width="190" height="16" rx="4" class="l"/>${t2(196,112,'błona komórkowa',9.5,'end')}
 <ellipse cx="78" cy="30" rx="18" ry="13" class="y"/><ellipse cx="112" cy="30" rx="18" ry="13" class="y"/>${t2(78,34,'VH',8.5,'middle',1)}${t2(112,34,'VL',8.5,'middle',1)}
 <rect x="90" y="44" width="10" height="72" rx="4" class="w"/>${t2(108,82,'zawias',9.5,'start')}
 <rect x="88" y="116" width="14" height="20" rx="3" class="d"/>${t2(14,112,'na zewnątrz',9.5,'start')}${t2(108,146,'',1)}
 <rect x="84" y="138" width="22" height="34" rx="6" class="c"/>${t2(112,159,'CD28/4-1BB (sygnał 2)',9.5,'start')}
 <rect x="84" y="176" width="22" height="46" rx="6" class="y"/>${t2(112,202,'CD3ζ (sygnał 1)',9.5,'start')}
 ${t2(136,26,'scFv – rozpoznaje',9.5,'start')}${t2(136,38,'np. CD19 bez MHC',9.5,'start')}${t2(14,236,'wnętrze limfocytu',9.5,'start')}
 ${[['1','Leukafereza','limfocyty chorego'],['2','Transdukcja','wektor lentiwirusowy'],['3','Namnażanie','kilka tygodni'],['4','Limfodeplecja','fludarabina + cyklofosfamid'],['5','Wlew CAR-T','obserwacja CRS/ICANS']].map(([n,a,b],i)=>B(226,8+i*58,170,48,i===4?'y':'w',[n+'. '+a,b],10.5)+(i<4?A(311,56+i*58,311,66+i*58,'w',2):'')).join('')}`)},
i_vtab:{t:'Rodzaje szczepionek',c:'Szczepionki żywe (atenuowane) dają silną i długą odporność, ale są przeciwwskazane w ciąży i w ciężkich niedoborach odporności. Szczepionki skoniugowane łączą cukier otoczki z białkiem nośnikowym, dzięki czemu odpowiedź staje się T-zależna i działa u niemowląt poniżej 2. roku życia.',
 h:`<table class="ptab"><thead><tr><th>Rodzaj</th><th>Jak działa</th><th>Przykłady</th></tr></thead><tbody>
 <tr><th>Żywe atenuowane</th><td>osłabiony drobnoustrój namnaża się w organizmie</td><td>MMR, ospa wietrzna, BCG, rotawirusy, żółta gorączka</td></tr>
 <tr><th>Inaktywowane (całe)</th><td>zabity drobnoustrój</td><td>IPV (polio), WZW A, wścieklizna, kleszczowe zapalenie mózgu</td></tr>
 <tr><th>Podjednostkowe / rekombinowane</th><td>wybrane białko, często z adiuwantem</td><td>WZW B (HBsAg), HPV (VLP), półpasiec (gE, rekombinowana), krztusiec bezkomórkowy</td></tr>
 <tr><th>Toksoidy (anatoksyny)</th><td>unieczynniona toksyna</td><td>tężec, błonica</td></tr>
 <tr><th>Skoniugowane</th><td>polisacharyd + białko nośnikowe → odpowiedź T-zależna</td><td>Hib, pneumokoki (PCV), meningokoki ACWY</td></tr>
 <tr><th>mRNA i wektorowe</th><td>komórki chorego same wytwarzają antygen</td><td>COVID-19, RSV (mRNA); Ebola (wektor)</td></tr></tbody></table>`},
i_flow:{t:'Jak działa cytometr przepływowy',c:'Płyn osłonowy ustawia komórki jedna za drugą (ogniskowanie hydrodynamiczne). Każda przecina wiązkę lasera: światło rozproszone do przodu (FSC) odpowiada wielkości komórki, rozproszone pod kątem prostym (SSC) – jej ziarnistości. Przeciwciała znakowane fluorochromami (np. anty-CD4) świecą w innych kolorach, a filtry kierują je do osobnych detektorów. Wynik to wykres punktowy, na którym zaznacza się populacje (bramkowanie).',
 s:sv(400,260,`<path d="M60 10H120V70L100 120H80L60 70Z" class="l" style="opacity:.5"/>${t2(90,24,'próbka',10,'middle',1)}${[0,1,2].map(i=>C(90,48+i*10,4,'y')).join('')}${A(36,46,66,74,'w',2)}${A(144,46,114,74,'w',2)}${t2(4,40,'płyn osłonowy',9.5,'start')}
 ${ln('M86 120V250M94 120V250','w',1.5)}${[150,180,226].map(y=>C(90,y,4,'y')).join('')}
 ${C(90,180,9,'w','opacity:.3')}${ln('M10 180H80','c',4)}${t2(12,172,'laser',10.5,'start')}
 ${ln('M100 180H226','c',1.5,'3 3')}${B(228,162,72,36,'w',['FSC','wielkość'],10)}
 ${ln('M90 170V130','y',1.5,'3 3').replace('M90 170V130','M100 172L160 112')}${B(160,92,80,36,'w',['SSC','ziarnistość'],10)}
 ${ln('M100 188L160 232','l',1.5,'3 3')}${B(150,226,94,30,'l',['FL1–FLn (filtry)'],9.5)}
 ${A(300,180,320,180,'w',2)}${ln('M326 120V240H396','w',2)}${[[340,220],[346,214],[352,222],[344,226],[378,170],[384,160],[372,166],[388,172],[380,150],[360,190],[366,196]].map(([x,y],i)=>C(x,y,2.5,i<4?'y':i<9?'c':'l')).join('')}
 ${t2(360,252,'FSC →',9.5)}${t2(322,110,'SSC',9.5)}<rect x="330" y="142" width="64" height="44" rx="6" class="oy" style="stroke-width:1.5;stroke-dasharray:3 3"/>${t2(362,138,'bramka',9)}`)},
i_elisa:{t:'ELISA kanapkowa krok po kroku',c:'Przeciwciało wychwytujące jest przytwierdzone do dna studzienki. Po dodaniu próbki wiąże badany antygen; nadmiar się wypłukuje. Drugie przeciwciało, sprzężone z enzymem (np. peroksydazą chrzanową), wiąże inny epitop antygenu. Enzym zmienia bezbarwny substrat w barwny produkt – intensywność barwy, porównana z krzywą wzorcową, odpowiada stężeniu antygenu.',
 s:sv(400,200,`${[0,1,2,3].map(i=>{const x=6+i*98;return `<path d="M${x} 40V128Q${x} 140 ${x+12} 140H${x+74}Q${x+86} 140 ${x+86} 128V40" class="o" style="stroke-width:3"/>${i===3?`<rect x="${x+4}" y="70" width="78" height="66" rx="6" class="y" style="opacity:.45"/>`:''}`+Y(x+28,120,1,0,'w')+Y(x+58,120,1,0,'w')+(i>0?C(x+28,101,5,'c')+C(x+58,101,5,'c'):'')+(i>1?Y(x+28,82,1,180,'l')+Y(x+58,82,1,180,'l')+C(x+28,62,5,'y')+C(x+58,62,5,'y'):'')+T(x+43,26,String(i+1),15,'middle','tx')}).join('')}
 ${t2(49,160,'przeciwciało',10)}${t2(49,173,'wychwytujące',10)}${t2(147,160,'antygen',10)}${t2(147,173,'z próbki',10)}${t2(245,160,'przeciwciało',10)}${t2(245,173,'+ enzym',10)}${t2(343,160,'substrat →',10)}${t2(343,173,'barwa ~ stężenie',10)}
 ${t2(200,196,'między krokami płukanie',9.5)}`)},
i_pcrc:{t:'PCR – jeden cykl i wykładniczy przyrost',c:'Każdy cykl składa się z trzech temperatur: rozdzielenie nici (ok. 95°C), przyłączenie starterów (zwykle 50–65°C, zależnie od starterów) i wydłużanie przez termostabilną polimerazę (72°C). Liczba kopii w każdym cyklu w przybliżeniu się podwaja, więc po 30 cyklach z jednej cząsteczki powstaje ok. 10⁹ kopii. W real-time PCR wartość Ct to cykl, w którym fluorescencja przekracza próg – im mniej materiału, tym wyższe Ct.',
 s:sv(400,230,`${ln('M30 150V20','w',2)}${ln('M30 150H260','w',2)}${t2(24,40,'95°',10,'end')}${t2(24,106,'55°',10,'end')}${t2(24,72,'72°',10,'end')}
 <path d="M30 120L46 36H110L120 102H170L176 68H240L250 36" class="oy" style="stroke-width:3.5"/>
 ${t2(78,30,'rozdzielenie',10)}${t2(145,118,'przyłączenie',10)}${t2(145,131,'starterów',10)}${t2(208,62,'wydłużanie',10)}${t2(140,168,'jeden cykl (ok. 1–2 min)',10.5)}
 ${[1,2,4,8].map((n,i)=>Array.from({length:n},(_,k)=>`<rect x="${284+i*28}" y="${32+k*16}" width="20" height="3.5" rx="1.5" class="y"/><rect x="${284+i*28}" y="${38+k*16}" width="20" height="3.5" rx="1.5" class="${k?'c':'y'}"/>`).join('')+t2(294+i*28,24,String(n),10)).join('')}${t2(338,174,'',1)}
 ${t2(338,184,'po n cyklach:',10)}${T(338,204,'2ⁿ kopii',14,'middle','tx')}${t2(338,220,'(nowe nici – koral)',9)}`)},
i_crispr:{t:'Edycja genów CRISPR-Cas9',c:'Krótkie RNA prowadzące (sgRNA) jest komplementarne do wybranego fragmentu DNA i kieruje tam nukleazę Cas9. Cas9 przecina obie nici kilka nukleotydów przed sekwencją PAM (dla Cas9 ze S. pyogenes: NGG). Komórka naprawia pęknięcie łączeniem niehomologicznych końców (NHEJ), co zwykle wyłącza gen przez małe insercje lub delecje, albo – gdy podamy matrycę – naprawą homologiczną (HDR), która wprowadza precyzyjną zmianę. Ex vivo zastosowano to np. w terapii eksagamglogen autotemcel (anemia sierpowata, β-talasemia).',
 s:sv(400,270,`${ln('M10 60H390','w',3)}${ln('M10 82H390','w',3)}${[...Array(25)].map((_,i)=>ln(`M${18+i*15} 62V80`,'w',1)).join('')}
 <ellipse cx="190" cy="70" rx="92" ry="42" class="l" style="opacity:.55"/>${T(190,28,'Cas9',13,'middle','tx')}
 <path d="M130 56H230" class="oy" style="stroke-width:4"/>${t2(150,52,'sgRNA',9.5,'middle')}<path d="M230 56q20 -20 30 0" class="oy" style="stroke-width:3"/>
 <rect x="240" y="84" width="34" height="14" rx="3" class="c"/>${t2(257,95,'PAM',9)}${t2(296,110,'NGG',10)}
 ${ln('M222 50V92','c',2.5,'4 3')}${T(222,124,'✂ cięcie obu nici',10.5,'middle','tx',600)}
 ${A(150,134,90,166)}${A(250,134,310,166)}
 ${B(10,168,170,90,'w',['NHEJ','szybkie „sklejenie” końców','małe insercje/delecje','→ wyłączenie genu'],10.5)}
 ${B(220,168,170,90,'y',['HDR','naprawa według matrycy','→ precyzyjna zamiana','(tylko dzielące się komórki)'],10.5)}`)},
i_potency:{t:'Potencjał komórek macierzystych',c:'Im wyżej na schemacie, tym więcej typów komórek może powstać. Zygota i najwcześniejsze blastomery są totipotencjalne (dają też łożysko). Komórki zarodkowe i indukowane pluripotencjalne (iPSC) mogą dać każdą komórkę ciała. Komórki macierzyste dorosłych są multi- lub unipotencjalne. iPSC uzyskuje się, wprowadzając do zróżnicowanych komórek cztery czynniki transkrypcyjne (Yamanaka, Nagroda Nobla 2012).',
 s:sv(400,280,`<path d="M160 10L320 262H0Z" class="l" style="opacity:.25"/>
 ${[['Totipotencjalne','zygota, wczesne blastomery','y',40],['Pluripotencjalne','ES, iPSC → każda komórka ciała','w',92],['Multipotencjalne','HSC, MSC, nerwowe','w',144],['Unipotencjalne','np. komórki satelitarne mięśni','w',196]].map(([a,b,f,y],i)=>{const w=150+i*36;return B(160-w/2,y,w,44,f,[a,b],10.5)}).join('')}
 ${t2(160,258,'komórki zróżnicowane',11)}
 <path d="M240 254C350 250 350 116 270 114" class="oc" style="stroke-width:3;stroke-dasharray:6 4"/>${A(282,114,268,114,'c',2)}
 ${t2(396,160,'przeprogra-',9.5,'end')}${t2(396,173,'mowanie:',9.5,'end')}${t2(396,190,'OCT4, SOX2,',9.5,'end')}${t2(396,203,'KLF4, c-MYC',9.5,'end')}`)},
i_te:{t:'Inżynieria tkankowa – trzy składniki',c:'Klasyczna triada to komórki, rusztowanie (biomateriał nadający kształt i podparcie) i sygnały – czynniki wzrostu oraz bodźce mechaniczne. Konstrukt dojrzewa w bioreaktorze, który zapewnia przepływ pożywki, tlen i obciążenia. Rusztowanie powinno być biozgodne, mieć odpowiednią porowatość i rozkładać się w tempie, w jakim powstaje nowa tkanka.',
 s:sv(400,240,`${B(10,14,110,56,'y',['Komórki','własne, MSC, iPSC'],10.5)}${B(10,92,110,56,'w',['Rusztowanie','kolagen, PLGA,','tkanka odkomórkowiona'],10)}${B(10,170,110,56,'l',['Sygnały','czynniki wzrostu,','bodźce mechaniczne'],10)}
 ${A(120,42,170,108)}${A(120,120,170,120)}${A(120,198,170,132)}
 <rect x="172" y="70" width="110" height="100" rx="14" class="ow" style="stroke-width:3"/>${ln('M175 105H279M175 131H279M201 72V168M227 72V168M253 72V168','l',1.2,'2 3')}${[...Array(12)].map((_,i)=>C(188+(i%4)*26,92+Math.floor(i/4)*26,6,i%3?'y':'l')).join('')}${t2(227,186,'bioreaktor',10.5)}
 ${A(282,120,312,120)}${B(314,90,80,60,'c',['Implantacja','lub model','badawczy'],10)}`)},
i_atmp:{t:'Produkty lecznicze terapii zaawansowanej (ATMP) w UE',c:'Rozporządzenie (WE) nr 1394/2007 dzieli ATMP na cztery grupy; rejestruje je centralnie Europejska Agencja Leków po opinii Komitetu ds. Terapii Zaawansowanych (CAT). CAR-T w UE są produktami terapii genowej, bo komórki modyfikuje się genetycznie. Przykłady na schemacie to leki dopuszczone w UE; aktualny status pozwolenia warto sprawdzić w rejestrze EMA.',
 s:sv(400,240,`${[['Terapia genowa','zmienia lub dodaje gen','Zolgensma (SMA, AAV9),','Luxturna (RPE65), CAR-T','y'],['Terapia komórkami','somatycznymi','komórki zmienione w procesie','(działanie farmakologiczne)','w'],['Inżynieria tkankowa','odtwarza tkankę','Holoclar (rogówka),','Spherox (chrząstka)','l'],['Produkty złożone','ATMP + wyrób medyczny','np. komórki na','matrycy lub implancie','c']].map(([a,b,c,d,f],i)=>B(6+(i%2)*196,8+Math.floor(i/2)*116,192,108,f,[a,b,c,d],10.5)).join('')}`)},
i_gt:{t:'Terapia genowa in vivo i ex vivo',c:'In vivo wektor (najczęściej AAV) podaje się bezpośrednio choremu – do krwi, oka lub płynu mózgowo-rdzeniowego. Ex vivo pobiera się komórki chorego (np. krwiotwórcze lub limfocyty T), modyfikuje je w laboratorium (lentiwirus, CRISPR) i podaje z powrotem. Wektory AAV rzadko integrują się z genomem; lentiwirusy integrują się, więc teoretycznie niosą ryzyko mutagenezy insercyjnej.',
 s:sv(400,230,`${T(100,20,'In vivo',14,'middle','tx')}${T(300,20,'Ex vivo',14,'middle','tx')}${ln('M200 10V220','w',1.5,'4 4')}
 <polygon points="60,60 74,52 88,60 88,76 74,84 60,76" class="y"/>${t2(74,98,'wektor AAV',10)}${A(96,68,132,80)}
 <circle cx="152" cy="84" r="13" class="w"/><path d="M130 132C130 100 174 100 174 132Z" class="w"/>${t2(152,150,'chory',10)}
 ${t2(100,170,'np. SMA (AAV9),',10)}${t2(100,184,'dystrofia siatkówki RPE65',10)}
 <circle cx="236" cy="84" r="13" class="w"/><path d="M214 132C214 100 258 100 258 132Z" class="w"/>${A(254,84,296,76)}${t2(274,66,'pobranie',9)}
 <rect x="298" y="52" width="60" height="44" rx="8" class="l"/>${t2(328,72,'modyfikacja',9.5,'middle',1)}${t2(328,85,'komórek',9.5,'middle',1)}${A(328,96,328,130)}
 ${C(328,146,12,'y')}${A(316,146,262,118,'w',2)}${t2(300,128,'',1)}${t2(236,150,'chory',10)}${t2(292,124,'podanie',9,'middle')}
 ${t2(300,180,'CAR-T, terapia CRISPR',10)}${t2(300,194,'w anemii sierpowatej',10)}`)}
};
for(const [k,v] of Object.entries(F))FIGS.F[k]=Object.assign({src:SRC},v);
Object.assign(IMMU.FIGS,{
 'Odporność wrodzona i zapalenie':['i_arms','i_extrav'],'Układ dopełniacza':['i_compl'],'Narządy limfatyczne i komórki układu odpornościowego':['i_hemat','i_lnode'],
 'Przeciwciała':['i_ab','i_igcls'],'MHC i prezentacja antygenu':['i_mhc'],'Limfocyty T':['i_thymus','i_3sig','i_th'],'Limfocyty B i odpowiedź humoralna':['i_gc','i_resp'],
 'Cytokiny i leki biologiczne':['i_mab','i_bio'],'Tolerancja i choroby autoimmunologiczne':['i_tol'],'Nadwrażliwość i anafilaksja':['i_hyp'],'Niedobory odporności':['i_pid'],
 'Transplantologia i immunologia krwi':['i_rej','i_isup','i_abo'],'Immunologia nowotworów i immunoterapia':['i_cycle','i_icb','i_car'],'Szczepienia i diagnostyka immunologiczna':['i_vtab'],
 'Technologie w medycynie: cytometria, ELISA, PCR, sekwencjonowanie':['i_flow','i_elisa','i_pcrc','i_crispr'],'Komórki macierzyste i regeneracja tkanek':['i_potency'],
 'Inżynieria tkankowa, biomateriały i organoidy':['i_te'],'Terapie komórkowe i genowe (ATMP)':['i_atmp','i_gt','i_car']});
})();
