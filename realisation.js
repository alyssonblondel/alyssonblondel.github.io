// Remplit la page d'une réalisation avec les infos de a-remplir.js.
{
const infos=(window.INFOS||{})[document.body.dataset.id]||{};
const $=id=>document.getElementById(id),txt=v=>typeof v==='string'?v.trim():'';
const web=v=>/^https?:\/\//i.test(v)?v:'https://'+v;
const titre=document.querySelector('h1').textContent;

// Textes : une ligne vide sépare deux paragraphes, un tiret en début de ligne fait une liste.
const bloc=x=>{
  const lignes=x.split('\n').map(l=>l.trim()).filter(Boolean),liste=lignes.length&&lignes.every(l=>/^[-*•]\s/.test(l));
  const el=document.createElement(liste?'ul':'p');
  if(!liste){el.textContent=lignes.join(' ');return el}
  el.className='liste';
  el.append(...lignes.map(l=>{const li=document.createElement('li');li.textContent=l.replace(/^[-*•]\s+/,'');return li}));
  return el;
};
for(const cle of ['contexte','objectifs','sommaire','role','resultat']){
  const t=txt(infos[cle]);
  if(!t)continue;
  $(cle).querySelector('div').replaceChildren(...t.split(/\n\s*\n/).map(bloc));
  $(cle).hidden=false;
}

// Outils : séparés par des virgules.
const outils=txt(infos.outils).split(',').map(x=>x.trim()).filter(Boolean);
if(outils.length){
  const ul=document.createElement('ul');ul.className='puces';
  ul.append(...outils.map(x=>{const li=document.createElement('li');li.textContent=x;return li}));
  $('outils').querySelector('div').replaceChildren(ul);$('outils').hidden=false;
}

if(txt(infos.lien)){
  const a=document.createElement('a');a.className='btn';a.href=web(txt(infos.lien));a.textContent='Voir le projet en ligne';
  $('lien').replaceChildren(a);$('lien').hidden=false;
}

// Image principale : le dessin reste en place si le fichier est introuvable.
if(txt(infos.image)){
  const img=new Image();img.alt=titre;
  img.onload=()=>$('visuel').replaceChildren(img);
  img.src=encodeURI(txt(infos.image));
}

// Autres images : un clic les ouvre en grand.
const noms=(Array.isArray(infos.images)?infos.images:[]).map(txt).filter(Boolean);
noms.forEach((nom,i)=>{
  const a=document.createElement('a'),img=new Image();
  a.href=encodeURI(nom);img.alt=titre+', image '+(i+1);
  img.onload=()=>{$('galerie').hidden=false};
  img.onerror=()=>a.remove();
  img.src=a.href;a.append(img);$('galerie').querySelector('.photos').append(a);
});
}
