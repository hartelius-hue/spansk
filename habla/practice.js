const lessons=[
[
['¿Qué tal?','¿Cómo estás hoy?','¿Cómo te ha ido el día y por qué?','Estoy bien.','Jeg har det godt.'],
['¿Sol o lluvia?','¿Qué tiempo hace hoy?','¿Cómo cambia tu día cuando llueve?','Hace sol.','Solen skinner.'],
['¿Pan o fruta?','¿Qué desayunas?','¿Qué has desayunado esta mañana?','Tomo pan.','Jeg spiser brød.'],
['¿Leer o jugar?','¿Qué haces después de clase?','¿Qué te gustaría hacer mañana después de clase?','Juego en el parque.','Jeg leger i parken.']],
[
['¿Agua o zumo?','¿Qué quieres tomar?','Estamos en una cafetería. ¿Qué te apetece pedir para merendar?','Un zumo, por favor.','En juice, tak.'],
['¿Pan o tarta?','¿Qué quieres comer?','¿Qué compartirías con tus amigos y por qué?','Quiero tarta.','Jeg vil gerne have kage.'],
['¿Uno o dos?','¿Cuántos vasos necesitas?','¿Cómo pedirías dos vasos más con educación?','Dos vasos, por favor.','To glas, tak.'],
['¿Algo más?','¿Quieres algo más?','¿Cómo pedirías la cuenta?','La cuenta, por favor.','Regningen, tak.']],
[
['¿Perro o gato?','¿Qué animal te gusta?','Si pudieras cuidar de un animal, ¿cuál elegirías y por qué?','Me gustan los perros.','Jeg kan lide hunde.'],
['¿Grande o pequeño?','¿Cómo es tu animal favorito?','¿Cómo lo describirías para que yo lo reconociera?','Es pequeño.','Det er lille.'],
['¿Corre o vuela?','¿Qué hace cuando juega?','¿Qué hizo ayer en el parque?','Corre mucho.','Det løber meget.'],
['¿Qué come?','¿Qué le gusta comer?','¿Cómo lo cuidarías durante las vacaciones?','Come pescado.','Det spiser fisk.']],
[
['¿Música o deporte?','¿Qué te gusta hacer?','¿Qué haces en tu tiempo libre y qué te gusta de esa actividad?','Me gusta bailar.','Jeg kan lide at danse.'],
['¿En casa o fuera?','¿Dónde lo haces?','¿Qué lugar elegirías para practicar y por qué?','En casa.','Derhjemme.'],
['¿Hoy o mañana?','¿Cuándo empezamos?','¿Qué plan propones para el sábado?','Mañana por la tarde.','I morgen eftermiddag.'],
['¿Con amigos?','¿Con quién te gusta jugar?','¿Cómo invitarías a un amigo a participar?','¿Quieres jugar conmigo?','Vil du lege med mig?']],
[
['¿Parque o plaza?','¿Qué quieres visitar en Sevilla?','Tenemos una tarde en Sevilla. ¿Adónde vamos primero y por qué?','Vamos a la plaza.','Vi går hen til pladsen.'],
['¿A pie o en bici?','¿Cómo vamos hasta allí?','¿Qué ventajas tiene ir en bici por la ciudad?','Vamos a pie.','Vi går til fods.'],
['¿A la derecha o a la izquierda?','¿Por dónde vamos ahora?','Nos hemos perdido. ¿Cómo preguntarías por el camino a la Giralda?','¿Dónde está la Giralda?','Hvor ligger Giralda?'],
['¿Qué ves?','¿Qué ves en la plaza?','¿Cómo describirías la plaza a alguien que no la conoce?','Veo flores.','Jeg ser blomster.']]
]
function correct(s){
 for(const [re,replacement] of [
 [/\b(?:yo )?gusto de\s+/i,'Me gusta '],[/\byo gusto\b/i,'Me gusta'],
 [/\b(?:yo )?soy (\d{1,2}|seis|siete|ocho|nueve|diez|once|doce) años/i,'Tengo $1 años'],
 [/\bsoy (cansad[oa]|bien|mal|triste|content[oa])\b/i,'Estoy $1'],
 [/\b(?:estoy|soy) (hambre|sed|sueño)\b/i,'Tengo $1'],
 [/\buna (helado|zumo|gato|perro|bocadillo)\b/i,'un $1'],
 [/\bun (naranja|manzana|pera|tarta)\b/i,'una $1'],
 [/\b(dos|tres|cuatro) (naranja|vaso|helado|perro|gato|manzana)\b/i,'$1 $2s'],
 [/\bme gusta (los|las) (perros|gatos|helados|naranjas|flores|animales|manzanas)\b/i,'Me gustan $1 $2'],
 [/\bme gustan (bailar|jugar|leer|comer|nadar|correr)\b/i,'Me gusta $1'],
 [/\bjugar (?:a el |el )?fútbol\b/i,'jugar al fútbol']
 ])if(re.test(s))return s.replace(re,replacement).replace(/^./,x=>x.toUpperCase())
 return ''
}
function guide(topic,level,who){
 let step=0,seen=new Set(),last
 function ask(prefix='',row=lessons[topic][step]){
  return last={line:prefix+row[level],hint:row[3]+' · '+row[4]}
 }
 return {first:()=>ask('¡Hola! Soy '+who+'. '),next(s){
  if(/no (entiendo|sé)|ayuda|repite|despacio/i.test(s))return {line:'Por ejemplo, «'+last.hint.split(' · ')[0]+'» ¿Y tú?',hint:last.hint}
  if(/adiós|hasta luego/i.test(s))return {line:'¡Hasta luego! Gracias por hablar conmigo.',hint:'Vi ses!',end:true}
  if(/c[oó]mo te llamas/i.test(s))return {...last,line:'Me llamo '+who+'. '+'¿'+last.line.split('¿').pop()}
  if(/cu[aá]nto (cuesta|es)/i.test(s))return ask('Son tres euros. ',lessons[1][3])
  if(/^hola[!. ]*$/i.test(s))return {...last,line:'¡Hola! ¿'+last.line.split('¿').pop()}
  if(/perros/i.test(s)&&!seen.has('dogs')&&!/no (me gusta|quiero|tengo)/i.test(s)){
   seen.add('dogs');topic=2;step=1
   return ask('', ['¿Perros grandes o pequeños?','¿Prefieres los perros grandes o los pequeños?','¿Qué tipo de perro prefieres y por qué?','Prefiero los pequeños.','Jeg foretrækker de små.'])
  }
  let intro=who==='Luna'?'Cuéntame un poco más. ':'¡Vamos a imaginar algo! '
  if(/y t[uú]\b|c[oó]mo est[aá]s/i.test(s))intro=(who==='Luna'?['Estoy muy bien. ','Yo quiero un zumo. ','Me encantan los gatos. ','Me gusta dibujar. ','Quiero ver la Giralda. ']:['Estoy contento. ','Yo quiero un helado. ','Me encantan los perros. ','Me gusta el fútbol. ','Quiero ir al río. '])[topic]
  for(const [re,t,i,prefix,custom] of [
   [/triste|\bmal\b|cansad/i,0,3,'Lo siento. Vamos despacio. '],
   [/\b(perros?|gatos?|conejos?|p[aá]jaros?)\b/i,2,1,'', ['¿De qué color es?','¿De qué color es el animal?','¿Cómo describirías su aspecto y su carácter?','Es de color marrón.','Det er brunt.']],
   [/helado/i,1,1,'',['¿Fresa o chocolate?','¿De qué sabor quieres el helado?','¿Qué dos sabores combinarías y por qué?','De fresa, por favor.','Med jordbær, tak.']],
   [/zumo|agua|leche/i,1,1,'Aquí tienes. '],
   [/f[uú]tbol|bailar|m[uú]sica|nadar|dibujar/i,3,1,''],
   [/plaza|giralda|parque/i,4,1,''],
   [/\bbien\b|feliz|genial/i,0,1,'¡Me alegro! ']
  ]){
   if(re.test(s)&&!seen.has(re.source)&&!/(?:no me gusta|no quiero|no tengo)/i.test(s)){
    seen.add(re.source);topic=t;step=i;return ask(prefix,custom)
   }
  }
  if(/no me gusta|no quiero/i.test(s))return ask('Vale. ',['¿Qué prefieres?','¿Qué te gusta más?','¿Qué alternativa propones y por qué?','Prefiero otra cosa.','Jeg foretrækker noget andet.'])
  if(++step===lessons[topic].length){step=0;topic=(topic+1)%lessons.length;intro='Cambiamos de tema. '}
  return ask(level===0?'':intro)
 }}
}
