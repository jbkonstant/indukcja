/* Zdjęcia z Wikimedia Commons – każde z autorem, licencją i linkiem do strony pliku.
   k: makro | mikro | kliniczne;  FOTO_S – zdjęcia w lekcji (moduł), FOTO_T – w opisie pojęcia */
window.PHOTOS={
l_perlak:{f:'img/l_perlak.jpg',k:'kliniczne',t:'Perlak w części wiotkiej (attyku) – otoskopia',d:'W górnej części błony bębenkowej (część wiotka) widać ubytek wypełniony białymi, łuszczącymi się masami naskórka.',a:'Michael Hawke, MD',l:'CC BY 4.0',u:'https://commons.wikimedia.org/wiki/File:Attic_Cholesteatoma.jpg'},
l_wysiek:{f:'img/l_wysiek.jpg',k:'kliniczne',t:'Wysiękowe zapalenie ucha środkowego u dorosłego – otoskopia',d:'Błona bębenkowa jest wciągnięta, a przez nią prześwieca bursztynowy płyn wypełniający jamę bębenkową; widoczne pęcherzyki powietrza.',a:'Michael Hawke, MD',l:'CC BY-SA 4.0',u:'https://commons.wikimedia.org/wiki/File:Adult_Serous_Otitis_Media.jpg'},
l_tsk:{f:'img/l_tsk.jpg',k:'kliniczne',t:'Tympanoskleroza – otoskopia',d:'Białe, kredowe ogniska złogów w błonie bębenkowej po przebytym zapaleniu (oznaczone kreskami).',a:'Ronak Darji (RJDS Medix)',l:'CC BY-SA 4.0',u:'https://commons.wikimedia.org/wiki/File:Tympanosclerosis.jpg'},
l_ropien:{f:'img/l_ropien.jpg',k:'kliniczne',t:'Ropień okołomigdałkowy',d:'Uwypuklenie podniebienia po jednej stronie (strzałka) z przesunięciem języczka na stronę przeciwną.',a:'James Heilman, MD',l:'CC BY-SA 3.0',u:'https://commons.wikimedia.org/wiki/File:PeritonsilarAbsess.jpg'},
l_leuko:{f:'img/l_leuko.jpg',k:'kliniczne',t:'Leukoplakia jamy ustnej',d:'Białawe, niedające się zetrzeć zmiany na błonie śluzowej przedsionka jamy ustnej i dziąsła dolnego – stan przedrakowy.',a:'National Cancer Institute',l:'domena publiczna',u:'https://commons.wikimedia.org/wiki/File:Leukoplakia.jpg'},
l_pleo:{f:'img/l_pleo.jpg',k:'mikro',t:'Gruczolak wielopostaciowy – małe powiększenie (H&E)',d:'Pasma komórek nabłonkowych i mioepitelialnych na tle jasnego, śluzowo-chrzęstnego podścieliska; u góry torebka i tkanka tłuszczowa.',a:'Mikael Häggström, MD',l:'CC0',u:'https://commons.wikimedia.org/wiki/File:Histopathology_of_pleomorphic_adenoma_(low_magnification).jpg'},
l_warthin:{f:'img/l_warthin.jpg',k:'mikro',t:'Guz Warthina (H&E)',d:'Dwuwarstwowy nabłonek onkocytarny wyściełający torbielowate przestrzenie, a między nimi gęsty naciek limfocytarny.',a:'Wikimedia Commons – autor podany na stronie pliku',l:'CC BY-SA 3.0 / GFDL',u:'https://commons.wikimedia.org/wiki/File:Warthin_tumor_(1).jpg'},
l_acc:{f:'img/l_acc.jpg',k:'mikro',t:'Rak gruczołowo-torbielowaty – duże powiększenie (H&E)',d:'Gniazda drobnych komórek nowotworowych z przestrzeniami wypełnionymi śluzowatą substancją, obok prawidłowego miąższu ślinianki.',a:'Nephron',l:'CC BY-SA 3.0',u:'https://commons.wikimedia.org/wiki/File:Adenoid_cystic_carcinoma_-_high_mag.jpg'},
l_guzek:{f:'img/l_guzek.jpg',k:'mikro',t:'Guzek lub polip fałdu głosowego (H&E)',d:'Nabłonek wielowarstwowy płaski nad obrzękniętym podścieliskiem z różowym, bezpostaciowym materiałem – materiał z biopsji fałdu głosowego.',a:'KGH',l:'CC BY-SA 3.0',u:'https://commons.wikimedia.org/wiki/File:Laryngeal_nodule_(1).jpg'}
};
window.FOTO_S={
'Zapalenia ucha środkowego':['l_wysiek','l_perlak'],
'Otoskleroza i procesy zejściowe':['l_tsk'],
'Gardło i migdałki':['l_ropien'],
'Krtań: zapalenia i zaburzenia głosu':['l_guzek'],
'Nowotwory krtani, gardła i jamy ustnej':['l_leuko'],
'Ślinianki':['l_pleo','l_warthin','l_acc']
};
window.FOTO_T={l_perlak:['l_perlak'],l_kieszonka:['l_perlak'],l_tsk:['l_tsk'],l_ropien:['l_ropien'],l_leuko:['l_leuko'],l_pleo:['l_pleo'],l_warthin:['l_warthin'],l_acc:['l_acc'],l_guzki:['l_guzek'],l_dren:['l_wysiek']};
