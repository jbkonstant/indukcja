/* Pochodzenie treści. Wersja publiczna (GitHub) pokazuje tylko materiały z kolumny „publiczne”.
   Wersja prywatna (kopia na claude.ai) ma pelna:false i pokazuje wszystko. */
window.TRESCI={
 pelna:false,
 przedmioty:{
  anest:{zrodlo:'notatki założyciela',status:'własny – do potwierdzenia'},
  psych:{zrodlo:'notatki założyciela',status:'własny – do potwierdzenia'},
  onko:{zrodlo:'notatki założyciela',status:'własny – do potwierdzenia'},
  laryng:{zrodlo:'notatki autorki',status:'czeka na zgodę autorki – tylko wersja prywatna'},
  sadowa:{zrodlo:'notatki autorki',status:'czeka na zgodę autorki – tylko wersja prywatna'},
  neuro:{zrodlo:'Indukcja (napisane od zera na podstawie wytycznych i podręczników; zakres wg zagadnień na zaliczenie)',status:'własny'},
  nukl:{zrodlo:'Indukcja (napisane od zera na podstawie wytycznych EANM/SNMMI/ATA)',status:'własny'},
  mikro:{zrodlo:'Indukcja (napisane od zera na podstawie podręczników mikrobiologii lekarskiej: Murray; Sherris; Jawetz; Heczko oraz wytycznych EUCAST, WHO, IDSA, ESCMID i EAU)',status:'własny'},
 fizjo:{zrodlo:'Indukcja (napisane od zera na podstawie podręczników fizjologii: Konturek, Guyton i Hall, Boron, Ganong, Kandel, West)',status:'własny'},
  immu:{zrodlo:'Indukcja (napisane od zera na podstawie podręczników immunologii i wytycznych IUIS, EAACI, ESMO)',status:'własny'},
  zak:{zrodlo:'Indukcja (napisane od zera na podstawie wytycznych PTN AIDS, EASL, ESCMID, WHO, CDC, PSO; zakres wg zagadnień na zaliczenie)',status:'własny'},
  ekg:{zrodlo:'Indukcja (napisane od zera)',status:'własny'}
 },
 bazy:{
  'lek-mr.json':{zrodlo:'pytania LEK (zbiór studencki)',status:'giełda – źródło nieznane'},
  'onko-baza.json':{zrodlo:'Onkobaza (zbiór studencki)',status:'giełda – źródło nieznane'},
  'laryng-gielda.json':{zrodlo:'Giełda laryngologiczna',status:'giełda – źródło nieznane'},
  'sad-baza.json':{zrodlo:'Sądobaza',status:'giełda – źródło nieznane'},
  'neuro-baza.json':{zrodlo:'Neurobaza (zbiór studencki)',status:'giełda – źródło nieznane'},
  'zak-baza.json':{zrodlo:'Baza zakaźna do 2025 (zbiór studencki)',status:'giełda – źródło nieznane'},
  'nukl-baza.json':{zrodlo:'giełda z medycyny nuklearnej (zbiór studencki)',status:'giełda – źródło nieznane'}
 },
 // link do profilu „Postaw mi kawę” (np. https://buycoffee.to/twoj-profil); pusty = ikona ukryta
 kawa:'',
 publiczne:['anest','psych','onko','nukl','neuro','zak','immu','fizjo','mikro','sadowa'],
 bazyPubliczne:[],
 // logowanie włączone na prośbę właściciela; lista oczekujących wyłączona, dopóki polityka prywatności jest szkicem
 konta:true,
 lista:false
};
