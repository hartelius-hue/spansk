const siteRoot = new URL('.',document.currentScript.src);
const ageTracks = ['Peg og lyt','Lyt og find','Leg med sætninger','På egen hånd'];
const navigation = document.querySelector('header nav');
navigation.setAttribute('aria-label','Hovedmenu');
navigation.id='siteMenu';
navigation.replaceChildren();
for(const [title,path] of [['Rejsen','./'],['Billedkort','kort/'],['Fester','fiesta/'],['Sevilla-kort','sevilla/'],['Sevilla i 3D','sevilla-3d/'],['Mit rejsepas','#rejsepas'],['Mød Luna','#luna'],['Til voksne','#voksne']]){
  const a=document.createElement('a');a.textContent=title;a.className='cardsLink';a.href=new URL(path,siteRoot);
  navigation.append(a);
}
const menuButton=document.createElement('button');
menuButton.className='menuButton';menuButton.textContent='Menu';menuButton.setAttribute('aria-controls','siteMenu');
function expandMenu(open){menuButton.setAttribute('aria-expanded',String(open));navigation.classList.toggle('expanded',open)}
menuButton.onclick=()=>expandMenu(!navigation.classList.contains('expanded'));
navigation.before(menuButton);expandMenu(false);navigation.addEventListener('click',e=>{if(e.target.closest('a'))expandMenu(false)});
function instructionButton(key,label='Hør opgaven',beforePlay){
  const button=document.createElement('button');button.type='button';button.className='listenHelp';button.textContent='🔊 '+label;
  button.onclick=()=>{beforePlay?.();LunaLyd.play(new URL('vejledning/'+key+'.mp3',siteRoot).href,1,()=>{button.textContent='🔊 Prøv at lytte igen'})};
  return button;
}
