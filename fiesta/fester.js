const festivals = [
  {
    name:'De hellige tre konger', es:'Los Reyes Magos', place:'Mange byer i Spanien', time:'Januar', icon:'👑',
    source:['Spaniens turistkontor','https://www.spain.info/es/consulta/fiestas-enero-espana/'],
    stories:[
      'Se, der kommer en konge! Han har en krone på. Luna vinker, da de tre konger kører forbi. Vil du vinke med?',
      'Om aftenen den 5. januar står Luna på fortovet. Først ser hun én krone, så to, så tre. De hellige tre konger kører gennem byen i et stort optog.',
      'Den 5. januar går folk i mange spanske byer ud for at se de hellige tre konger. Optoget kaldes en cabalgata. Luna holder øje med de pyntede vogne. Kan du se alle tre konger på billedet?',
      'Luna har skrevet den 6. januar i kalenderen. Hvorfor står folk så allerede på gaden den 5.? Optoget finder sted aftenen før helligtrekongersdag. Mange børn håber på gaver fra kongerne. Andre familier fejrer dagen på en anden måde.'
    ],
    words:[['👑','la corona','kronen'],['⭐','la estrella','stjernen'],['🎁','el regalo','gaven'],['🤴','el rey','kongen'],['✉️','la carta','brevet']],
    lines:[['¡Hola, rey!','Hej, konge!'],['Veo una corona.','Jeg kan se en krone.'],['Los tres reyes llevan coronas.','De tre konger har kroner på.'],['La cabalgata pasa la noche del cinco de enero.','Optoget kommer forbi om aftenen den 5. januar.']],
    tasks:['Vink til en af kongerne, og hils.','Peg på en krone, og fortæl Luna, hvad du ser.','Fortæl en, der står bag dig, hvad kongerne har på.','En ven tror, at optoget kommer den 6. januar. Fortæl vennen, hvornår I skal mødes.'],
    quiz:[['Hvad er en cabalgata?','Et optog','En krone','En kage'],['Hvornår skal Luna gå ud for at se kongernes optog?','Om aftenen den 5. januar','Om aftenen den 6. januar','Om morgenen den 7. januar']]
  },
  {
    name:'Karneval i Cádiz', es:'Carnaval de Cádiz', place:'Cádiz · Andalusien', time:'Før fasten', icon:'🎭',
    source:['Spaniens turistkontor','https://www.spain.info/en/calendar/fiestas-carnival-cadiz/'],
    stories:[
      'Bum, bum! I Cádiz spiller en udklædt gruppe på gaden. Luna klapper til musikken. Kan du klappe med?',
      'Luna kan høre en tromme rundt om hjørnet. En flok sangere er klædt ens ud. De synger noget sjovt, og folk på pladsen griner. Det er karneval i Cádiz.',
      'Til karneval i Cádiz kan du møde en chirigota. Det er en gruppe, der klæder sig ud og synger sjove sange. Luna ser på tøjet, men hun spidser også ører. Hvad mon de synger om?',
      'I Cádiz kan en udklædt sanggruppe, en chirigota, synge om noget, folk i byen har talt om hele året. En sjov linje kan også være kritik af en beslutning eller en kendt person. Derfor kan de lokale grine af en sang, selv om en gæst har brug for at få joken forklaret.'
    ],
    words:[['🥁','el tambor','trommen'],['🎸','la guitarra','guitaren'],['🎭','el disfraz','udklædningen'],['🎵','la canción','sangen'],['👏','el aplauso','bifaldet']],
    lines:[['¡Bravo!','Bravo!'],['Suena el tambor.','Trommen lyder.'],['La chirigota canta en la calle.','Gruppen synger på gaden.'],['La canción cuenta con humor lo que pasa en la ciudad.','Sangen fortæller med humor om det, der sker i byen.']],
    tasks:['Klap, og råb bravo, når sangen slutter.','Trom med hænderne på knæene, og fortæl, hvad du hører.','Luna kan høre sang, men hun kan ikke se gruppen. Fortæl, hvor den synger.','En gæst spørger, hvorfor folk griner. Forklar på spansk, hvad sangen gør.'],
    quiz:[['Hvad gør en chirigota til karnevallet?','Synger sjove sange i kostumer','Bygger kæmpefigurer','Deler kongekroner ud'],['Hvorfor kan en gæst have svært ved at forstå en vittighed i sangen?','Den kan handle om en lokal begivenhed','Sangerne må kun nynne','Alle sangene handler om det samme']]
  },
  {
    name:'Figurfesten i Valencia', es:'Las Fallas', place:'Valencia', time:'Marts', icon:'🎨',
    source:['UNESCO','https://ich.unesco.org/en/RL/fallas-of-valencia-00859'],
    stories:[
      'Luna kigger op. Og længere op! En kæmpefigur står på pladsen i Valencia. Se på dens ansigt. Ser den glad eller sur ud?',
      'I marts kan gaderne i Valencia ligne et eventyr. Kunstnere har bygget store, farverige figurer. Luna finder den største. Kan du få øje på en lille figur ved siden af?',
      'En falla er et helt værk med figurer, som kaldes ninots. Nogle får folk til at grine. Under Las Fallas kan Luna gå rundt i Valencia og se værkerne. Ved festens slutning bliver de store værker brændt.',
      'I Valencia kaldes figurerne i de store festværker for ninots. Forestil dig at bygge en figur i månedsvis og se den brænde på én aften. Under Las Fallas er afslutningen en del af værket. Den kaldes la cremà på valenciansk. Nogle ninots bliver dog udvalgt til at blive bevaret. Hvilken ville du gerne gemme?'
    ],
    words:[['🎨','el color','farven'],['🖌️','el pincel','penslen'],['👃','la nariz','næsen'],['🗿','la figura','figuren'],['🔥','el fuego','ilden']],
    lines:[['¡Qué grande!','Hvor er den stor!'],['Veo una figura.','Jeg kan se en figur.'],['La figura tiene una nariz grande.','Figuren har en stor næse.'],['Quiero guardar este ninot porque me hace reír.','Jeg vil gemme denne figur, fordi den får mig til at grine.']],
    tasks:['Stræk armene op, og vis Luna, hvor stor figuren er.','Peg på en figur, og sig, hvad du ser.','Tegn en stor næse i luften, og beskriv din fantasifigur.','Vælg en figur på billedet. Fortæl, hvilken du ville gemme og hvorfor.'],
    quiz:[['Hvad kalder man en figur i en falla?','En ninot','En chirigota','En rosquilla'],['Hvad kan der ske med en udvalgt ninot, når festen slutter?','Den kan blive bevaret','Den bliver altid sendt til Cádiz','Den skal med i kongernes optog']]
  },
  {
    name:'På picnic til San Isidro', es:'San Isidro', place:'Madrid', time:'Maj', icon:'🧺',
    source:['Spaniens turistkontor','https://www.spain.info/es/agenda/fiestas-san-isidro/'],
    stories:[
      'Luna breder et tæppe ud på græsset i Madrid. Tæt ved danser to mennesker til musikken. Skal vi danse med?',
      'Til San Isidro går mange ud i det grønne i Madrid. Nogle danser, og andre sætter sig med mad. På Lunas tallerken ligger en rund kage med hul i midten. Den hedder en rosquilla.',
      'Madrid fejrer sin skytshelgen San Isidro den 15. maj. Mange mødes på engen, der hedder Pradera de San Isidro. Her kan Luna smage rosquillas og se folk danse chotis, en traditionel dans fra Madrid.',
      'På engen møder Luna både folk i hverdagstøj og folk i traditionelle dragter. Du kan høre ordene chulapo og chulapa om dem, der er klædt i gammel Madrid-stil. Festen samler en religiøs tradition, en tur i det grønne og byens egen musik og dans.'
    ],
    words:[['🌸','la flor','blomsten'],['🧺','la cesta','kurven'],['🍽️','el plato','tallerkenen'],['🍩','la rosquilla','ringkagen'],['🎶','la música','musikken']],
    lines:[['¡A bailar!','Lad os danse!'],['Quiero bailar.','Jeg vil gerne danse.'],['Quiero probar una rosquilla.','Jeg vil gerne smage en ringkage.'],['En la pradera podemos bailar o compartir una merienda.','På engen kan vi danse eller dele et lille måltid.']],
    tasks:['Rejs dig, og invitér Luna til at danse.','Fortæl din rejsemakker, at du vil danse.','Du står ved kageboden. Hvad vil du gerne smage?','Invitér en ven med på engen. Fortæl om to ting, I kan gøre der.'],
    quiz:[['Hvad kan Luna smage til San Isidro?','En ringformet kage','En figur af pap','En kongekrone'],['Hvilken beskrivelse passer til San Isidro i Madrid?','Byens skytshelgen fejres også med picnic og dans','Alle deltagere skal bære den samme dragt','Festen foregår kun inde i en kirke']]
  }
];
const interviews=[
 ['¿Cuándo podemos ver la cabalgata?','La tarde del cinco de enero podemos salir a ver a los Reyes Magos.','Om eftermiddagen den 5. januar kan vi gå ud for at se de hellige tre konger.'],
 ['¿De qué trata la canción?','La chirigota canta sobre las noticias del barrio.','Gruppen synger om nyheder fra kvarteret.'],
 ['¿Qué figura quieres guardar?','Me quedo con la figura pequeña porque me gustan sus colores.','Jeg vælger den lille figur, fordi jeg kan lide dens farver.'],
 ['¿Qué hacemos en la pradera?','Me gustaría probar una rosquilla y escuchar la música.','Jeg vil gerne smage en ringkage og lytte til musikken.']
];
