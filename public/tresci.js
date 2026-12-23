/* Pochodzenie treści. Wersja publiczna (GitHub) pokazuje tylko materiały z kolumny „publiczne”.
   Wersja prywatna (kopia na claude.ai) ma pelna:false i pokazuje wszystko. */
window.TRESCI={
 pelna:false,
 przedmioty:{
  anest:{zrodlo:'notatki założyciela',status:'własny – do potwierdzenia'},
  psych:{zrodlo:'notatki założyciela',status:'własny – do potwierdzenia'},
  onko:{zrodlo:'notatki założyciela',status:'własny – do potwierdzenia'},
  laryng:{zrodlo:'notatki: Wiktoria Siemieniuk',status:'od autora – brak zgody'},
  sadowa:{zrodlo:'notatki: Wiktoria Siemieniuk',status:'od autora – brak zgody'},
  ekg:{zrodlo:'Indukcja (napisane od zera)',status:'własny'}
 },
 bazy:{
  'lek-mr.json':{zrodlo:'pytania LEK (zbiór studencki)',status:'giełda – źródło nieznane'},
  'onko-baza.json':{zrodlo:'Onkobaza (zbiór studencki)',status:'giełda – źródło nieznane'},
  'laryng-gielda.json':{zrodlo:'Giełda laryngologiczna',status:'giełda – źródło nieznane'},
  'sad-baza.json':{zrodlo:'Sądobaza',status:'giełda – źródło nieznane'}
 },
 publiczne:['anest','psych','onko','sadowa'],
 bazyPubliczne:['sad-baza.json']
};
