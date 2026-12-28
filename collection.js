function trim(c) {
  const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data;
  let a = c.width, b = c.height, r = -1, t = -1;
  for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) {
    if (d[(y * c.width + i) * 4 + 3] > 12) { if (i < a) a = i; if (i > r) r = i; if (y < b) b = y; if (y > t) t = y; }
  }
  if (r < 0) return c;
  const o = document.createElement('canvas'); o.width = r - a + 1; o.height = t - b + 1;
  o.getContext('2d').drawImage(c, a, b, o.width, o.height, 0, 0, o.width, o.height);
  return o;
}
let rawImg = null;
function processLogo() {
  if (!rawImg) { st.logo = null; return; }
  const m = 900, s = Math.min(1, m / Math.max(rawImg.width, rawImg.height));
  const c = document.createElement('canvas'); c.width = Math.round(rawImg.width * s) || 600; c.height = Math.round(rawImg.height * s) || 600;
  const x = c.getContext('2d'); x.drawImage(rawImg, 0, 0, c.width, c.height);
  if ($('rmwhite').checked) {
    const id = x.getImageData(0, 0, c.width, c.height), d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const mn = Math.min(d[i], d[i + 1], d[i + 2]);
      if (mn > 238) d[i + 3] = 0; else if (mn > 215) d[i + 3] = Math.min(d[i + 3], Math.round((238 - mn) / 23 * 255));
    }
    x.putImageData(id, 0, 0);
  }
  st.logo = trim(c);
}
function tinted() {
  const L = st.logo, c = document.createElement('canvas'); c.width = L.width; c.height = L.height;
  const x = c.getContext('2d'); x.drawImage(L, 0, 0);
  if (st.method === 'full') return c;
  x.globalCompositeOperation = 'source-in';
  if (st.method === 'laser') {
    const g = x.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, '#e2e2de'); g.addColorStop(.5, '#b4b4b0'); g.addColorStop(1, '#d4d4d0');
    x.fillStyle = g;
  } else x.fillStyle = st.ink;
  x.fillRect(0, 0, c.width, c.height);
  return c;
}
const $=id=>document.getElementById(id);
const steel='Example only: 304 stainless steel liner and 201 outer shell. Confirm the available material combination for your chosen style with your quote.';
const variant=(id,size,colours,y,w,h,x=50)=>({id,size,colours:colours.split(' '),x,y,w,h});
const products=[
 ['Tapered coffee cup','Cups','Tapered shape with a compact profile.',[variant('01','500 ml','Teal Black Champagne White Burgundy',64,15,17)]],
 ['Loop bottle','Bottles',steel,[variant('03-550','550 ml','Rose-gold Silver Bronze Blue Black',59,12,35),variant('03-420','420 ml','Rose-gold Silver Bronze Blue Black',60,13,29)]],
 ['Faceted coffee tumbler','Cups','Double-wall construction with a PP lid and silicone seal. Preview shows the 510 ml body.', ['510 ml','380 ml'].map(size=>variant('p04',size,'Olive Slate Cream Pink Black',58,12,27))],
 ['Carry tumbler','Tumblers','Folding handle.',[variant('02b','900 ml','Pink Charcoal Sage Orange Teal Lilac',47,13,13),variant('02a','600 ml','Sky Raspberry White',47,14,10)]],
 ['Grip coffee cup','Cups','Textured grip. '+steel,[variant('04','500 ml','Black Olive Petrol Red Ivory',38,15,8)]],
 ['Slim carry flask','Bottles','Side loop on the lid. Ask about gift packaging.',[variant('07','500 ml','Green Steel Navy Black Peach',60,11,32,53)]],
 ['Flip-top travel cup','Cups','Wrist strap and flip lid.',[variant('06','500 ml','Pink Black Ivory-red Ivory',58,15,26,47)]],
 ['Strap flask','Bottles','Metallic finish with a wrist strap.',['800 ml','1,000 ml'].map(size=>variant('05',size,'Gold Brown Red-black Steel Blue-steel',60,13,30,46))],
 ['Table carafe','Carafes','Temperature display. Battery and shipping requirements checked before quotation.',[variant('08','1,000 ml','Red Black Cream Sage',63,18,24,44)]]
];
const path=(v,c='all')=>'img/range/'+v.id+'-'+c.toLowerCase()+'.webp';
const option=(name,i)=>new Option(name,i);
const setOptions=(el,items)=>el.replaceChildren(...items.map(option));
const title=c=>c.replace('-',' ');
const packs={
 '03-550':['72.5 × 36.5 × 27.5','15.2','25 × 6.9','7.3 × 7.15 × 25.8','250'],
 '03-420':[null,'12.9'],
 '04':['47.5 × 47.5 × 38','14.7','16.9 × 9.1 × 9.1','9.2 × 9.2 × 18','240'],
 '08':['89 × 29.5 × 47','19'],
 P04:['46.5 × 46.5 × 36.5','14.5'],
 P05:[null,'13.1']
};
const ref=v=>v.id==='p04'?(v.size==='380 ml'?'P05':'P04'):'LZ-'+v.id.toUpperCase();
const styleHash=v=>v.id==='01'?'#lz-01-reference':'#'+ref(v).toLowerCase()+'-'+v.size.replace(/\D/g,'');
const bodyNote=v=>ref(v)==='P05'?'510 ml cup shown for comparison.':'';
function buyerSummary(v){
 if(v.id==='01')return '<div><dt>Capacity</dt><dd>500 ml</dd></div><div><dt>Material</dt><dd>304 stainless steel liner / 201 outer shell</dd></div><div><dt>Design</dt><dd>Compact tapered profile</dd></div><div><dt>Packaging</dt><dd>Individual colour box</dd></div>';
 const rows=[['Capacity',v.size],['Stainless steel','Ask about 201 / 304 options'],['MOQ','100 pcs']];
 return rows.concat([['Branding','Laser engraving, screen or full-colour print']])
   .map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('');
}
function packing(v){
 if(v.id==='01')return '<dl><div><dt>Capacity</dt><dd>500 ml</dd></div><div><dt>Material</dt><dd>304 liner / 201 shell</dd></div><div><dt>Product size</dt><dd>15.1 × 8.9 cm</dd></div><div><dt>Unit weight</dt><dd>Approx. 199.87 g</dd></div><div><dt>Individual box</dt><dd>9.4 × 9.4 × 15.4 cm</dd></div><div><dt>Units per carton</dt><dd>50</dd></div><div><dt>Outer carton</dt><dd>49 × 49 × 33 cm</dd></div><div><dt>Gross per carton</dt><dd>12.515 kg</dd></div></dl>';
 const id=ref(v),pack=packs[v.id]||packs[id],rows=[];
 const row=(key,value)=>{if(value)rows.push('<div><dt>'+key+'</dt><dd>'+value+'</dd></div>')};
 row('Capacity',v.size);
 row('Minimum order','100 pcs with or without a custom logo. Mix any in-stock colours.');
 if(v.id==='05')row('Preview','Both capacities share the same colour preview.');
 if(pack){
 const [carton,gross,body,box,weight]=pack;
 if(v.id!=='08')row('Example only','304 liner / 201 shell');
 if(body)row('Product size',body+' cm');
 if(weight)row('Unit weight','Approx. '+weight+' g');
 if(box)row('Individual box',box+' cm');
 if(v.id==='08')row('Packaging','Individual printed box');
 row('Units per carton',v.id==='08'?20:50);
 if(carton)row('Outer carton',carton+' cm');
 row('Gross per carton','Approx. '+gross+' kg');
 }
 row('Custom materials','Choose liner and shell grades separately. We confirm the combination with your quote.');
 row('Preview colours',v.colours.map(title).join(', '));

 const note=pack?'Indicative figures for standard packing. Confirm colours and final carton measurements before booking freight.':'We’ll include unit weight, box dimensions and carton details in your quote for the selected style.';
 const alt=id==='P05'?'<aside><strong>Separate 380 ml option</strong><p>Ask for the 15.5 × 8.6 cm model. Example only: 304 liner and 201 shell. Other grades on request. Approx. 210 g each. Individual box 9.1 × 15.8 cm. Black, blue, white or pink.</p><p>50 per carton · 47.5 × 47.5 × 33.5 cm · approx. 13.1 kg gross. This option is not pictured.</p><a href="mailto:bao@logozee.com?subject=380%20ml%20alternative%20-%2015.5%20x%208.6%20cm">Enquire about this option ↗</a></aside>':'';
 return '<dl>'+rows.join('')+'</dl><p>'+note+'</p>'+alt;
}
const styleLinks=new Map();
const updateCard=[];
const cards=products.map(([name,category,info,variants],i)=>{
 const card=document.createElement('article');
 if(i===1)card.id='loop-bottle';
 if(i===0)card.id='lz-01-reference';
 card.innerHTML='<div class="product-image"><a class="photo" target="_blank" rel="noopener"><img loading="lazy" width="900" height="900"></a><a class="pill light try" href="#studio">Preview logo</a></div><h3>'+name+'</h3><div class="variants"></div><div class="choices"></div><dl class="buyer"></dl><div class="card-actions"><details class="trade"><summary>Specifications &amp; packing</summary><div class="packing"></div></details><button class="pill enquire">Get a quote</button></div>';
 const find=s=>card.querySelector(s);
 let pick=0,colour='all';
 const previewNote=document.createElement('small');
 find('.variants').append(previewNote);
 function display(){
   const v=variants[pick];
   previewNote.hidden=!bodyNote(v);
   previewNote.textContent=previewNote.hidden?'':'510 ml shown';
   find('.enquire').textContent=v.id==='01'?'Enquire about this style ↗':'Get a quote';
   if(variants.length===1)find('.variants span').textContent=colour==='all'?v.colours.length+' colours shown':title(colour);
   find('.buyer').innerHTML=buyerSummary(v);
    find('.buyer').hidden=!find('.buyer').innerHTML;
    find('.packing').innerHTML=packing(v);
    find('details').hidden=!find('.packing').innerHTML;
   find('img').src=find('.photo').href=path(v,colour);
   find('img').alt=[name,v.size,title(colour)].filter(Boolean).join(', ');
   find('.choices').replaceChildren();
   ['all',...v.colours].forEach(c=>{
     const b=document.createElement('button');
     b.title=c==='all'?'All colours':title(c);
     b.setAttribute('aria-label',b.title);
     b.setAttribute('aria-pressed',String(colour===c));
     if(c==='all')b.textContent='All';
     else b.innerHTML='<img loading="lazy" alt="" src="'+path(v,c)+'">';
     b.onclick=()=>{
       colour=c;display();selectProduct(i,pick,colour);
       find('.choices [aria-pressed=true]').focus({preventScroll:true});
     };
     find('.choices').append(b);
   });
   find('.variants').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===pick)));
 }
 updateCard[i]=(j,c)=>{
   if(pick===j&&colour===c)return;
   pick=j;colour=c;display();
   if(card.classList.contains('linked'))history.replaceState(null,'',styleHash(variants[j]));
 };
 variants.forEach((v,j)=>{
   const b=document.createElement(variants.length>1?'button':'span');b.textContent=v.size;
   b.onclick=()=>{
     pick=j;
     if(!v.colours.includes(colour))colour='all';
     display();
     selectProduct(i,pick,colour);
     if(card.classList.contains('linked'))history.replaceState(null,'',styleHash(v));
   };
   find('.variants').insertBefore(b,previewNote);
   styleLinks.set(styleHash(v),()=>{
     if(card.hidden){$('filters').firstElementChild.click();}
     if(pick!==j)colour='all';
     pick=j;detail.open=false;display();
     selectProduct(i,j,colour);
     card.classList.add('linked');
     card.scrollIntoView({block:'start'});
   });
 });
 if(i===0)styleLinks.set('#lz-01-500',styleLinks.get('#lz-01-reference'));
 const detail=find('details');
 detail.name='collection-specs';
 detail.append(Object.assign(document.createElement('button'),{className:'collapse',textContent:'Close details ↑',onclick:()=>{
   detail.open=false;
   find('summary').focus({preventScroll:true});
   find('summary').scrollIntoView({block:'center'});
 }}));
 find('.try').onclick=()=>{detail.open=false;selectProduct(i,pick,colour)};
 find('.enquire').onclick=()=>{detail.open=false;openQuote(i,pick,colour)};
 display();$('grid').append(card);return card;
});
const unifiedRefs=[{"ref":"EX-13","slug":"ex-13","name":"Two-tone lid bottle","group":"Bottles","capacities":[500],"labels":["EX-13 - Two-tone lid bottle (500 ml catalogue reference)"],"group_preview":"img/sourcing/ex-13-illustration.jpg","colours":[],"source_photo":"img/sourcing/ex-13-source.png","caption":"For exact colour and finish, request a sample."},{"ref":"EX-14","slug":"ex-14","name":"Side-handle tumbler","group":"Tumblers","capacities":[1200],"labels":["EX-14 - Side-handle tumbler (1200 ml catalogue reference)"],"group_preview":"img/sourcing/ex-14-illustration.jpg","colours":[],"source_photo":"img/sourcing/ex-14-source.png","caption":"For exact colour and finish, request a sample."},{"ref":"PL-07","slug":"pl-07","name":"Everyday carry bottle","group":"Plastic bottles","capacities":[780],"labels":["PL-07 - Everyday carry bottle (780 ml catalogue reference)"],"group_preview":"img/sourcing/pl-07-illustration.jpg","colours":[],"source_photo":"img/sourcing/pl-07-source.png","caption":"For exact colour and finish, request a sample."},{"ref":"PL-28","slug":"pl-28","name":"Time-marker bottle","group":"Plastic bottles","capacities":[550,750],"labels":["PL-28 - Time-marker bottle (requested 550 ml catalogue option)","PL-28 - Time-marker bottle (requested 750 ml catalogue option)"],"group_preview":"img/sourcing/pl-28-illustration.jpg","colours":[],"source_photo":"img/sourcing/pl-28-source.png","caption":"For exact colour and finish, request a sample."},{"ref":"SH-01","slug":"sh-01","name":"Handled shaker bottle","group":"Shakers","capacities":[600],"labels":["SH-01 - Handled shaker (600 ml catalogue reference)"],"group_preview":"img/sourcing/sh-01-illustration.jpg","colours":[],"source_photo":"img/sourcing/sh-01-source.png","caption":"For exact colour and finish, request a sample."},{"ref":"SH-02","slug":"sh-02","name":"Flip-top shaker bottle","group":"Shakers","capacities":[],"labels":["SH-02 - Flip-top shaker (capacity to confirm)"],"group_preview":"img/sourcing/sh-02-illustration.jpg","colours":[],"source_photo":"img/sourcing/sh-02-source.png","caption":"For exact colour and finish, request a sample."}];
// Original supplier catalogue specifications, not inferred from photos. No internal prices or IDs rendered.
const catalogueSpec={
 'EX-13':{material:'304 stainless steel liner / 201 outer shell',design:'Two-tone lid',packing:'Individual colour box',units:50,carton:'85 × 43.5 × 26 cm',gross:'18.03 kg',size:'23.4 × 8 cm',weight:'310 g'},
 'EX-14':{design:'Side handle and straw',packing:'Individual white box',units:25,carton:'77 × 57 × 30 cm',gross:'17 kg'},
 'PL-07':{material:'Polycarbonate (PC)',design:'Frosted finish',packing:'Individual OPP bag',units:60,carton:'45.5 × 38 × 48 cm',size:'7.3 × 23.7 cm',weight:'125 g'},
 'PL-28':{material:'Polycarbonate (PC)',design:'Time markers',packing:'Individual OPP bag',units:100,byCapacity:{550:{carton:'67 × 37 × 47 cm',weight:'80 g'},750:{carton:'77 × 39 × 47 cm',weight:'100 g'}}},
 'SH-01':{design:'Carry handle',packing:'Individual colour box',units:30,carton:'70 × 59.5 × 29.5 cm',gross:'20 kg'},
 'SH-02':{design:'Flip-top lid'}
};
const infoRows=rows=>rows.filter(([,value])=>value!==undefined&&value!==null&&value!=='').map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('');
const template=$('unified-ref-template').content.cloneNode(true);
$('grid').append(template);
for(const data of unifiedRefs){
 const card=$(data.slug), get=s=>card.querySelector(s);let colour='all',vi=0;
 function draw(){
  const picked=data.colours.find(c=>c.id===colour);
  const source=data.group_preview;
  const master=!!picked?.master_preview;
  const image=get('.photo img');image.src=get('.photo').href=source;
  image.alt=data.name;
  get('.variants').replaceChildren();
  if(data.capacities.length>1)data.capacities.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c+' ml';b.setAttribute('aria-pressed',String(vi===i));b.onclick=()=>{vi=i;draw()};get('.variants').append(b)});
  else if(data.capacities.length){let span=document.createElement('span');span.textContent=data.capacities[0]+' ml';get('.variants').append(span)}
  get('.choices').hidden=true;
  const capacity=data.capacities[vi],spec=catalogueSpec[data.ref],v={...spec,...(spec.byCapacity?.[capacity]||{})};
  // Show useful verified specifications consistently using original card hierarchy.
  get('.buyer').innerHTML=infoRows([['Capacity',capacity?capacity+' ml':null],['Material',v.material],['Design',v.design],['Packaging',v.packing]]);
  get('.buyer').hidden=!get('.buyer').innerHTML;
  const details=infoRows([['Capacity',capacity?capacity+' ml':null],['Material',v.material],['Product size',v.size],['Unit weight',v.weight],['Packaging',v.packing],['Individual box',v.box],['Units per carton',v.units],['Outer carton',v.carton],['Gross per carton',v.gross]]);
  get('.packing').innerHTML=details?'<dl>'+details+'</dl>':'';
  get('details').hidden=!details;
  get('.enquire').textContent='Get a quote';
  get('.enquire').dataset.reference=data.labels[vi];
 }
 get('details').name='collection-specs';draw();
 styleLinks.set('#'+data.slug,()=>{const group=[...$('filters').children].find(b=>b.textContent===data.group);(group||$('filters').firstElementChild).click();card.scrollIntoView({block:'start'})});
}
styleLinks.set('#shaker-references',()=>{[...$('filters').children].find(b=>b.textContent==='Shakers').click();$('range').scrollIntoView({block:'start'})});
styleLinks.set('#more-sourcing-references',()=>{$('filters').firstElementChild.click();$('ex-13').scrollIntoView({block:'start'})});

document.addEventListener('click',e=>{
 for(const d of document.querySelectorAll('#grid details[open]')){
   if(!d.contains(e.target))d.open=false;
 }
});
const watch=new IntersectionObserver(entries=>{
 for(const entry of entries){
   const d=entry.target;
   if(d.open&&!entry.isIntersecting&&(!d.contains(document.activeElement)||!document.activeElement.matches(":focus-visible")))d.open=false;
 }
});
for(const d of document.querySelectorAll('#grid details'))watch.observe(d);
const normalizeSearch=value=>value.toLowerCase().replace(/[^a-z0-9]+/g,'');
const sourcingCards=[...document.querySelectorAll('[data-sourcing]')];
let activeGroup='All';
function refreshCollection(){
 let standardCount=0,referenceCount=0;
 cards.forEach((card,j)=>{
  card.hidden=activeGroup!=='All'&&products[j][1]!==activeGroup;
  if(!card.hidden)standardCount++;
 });
 sourcingCards.forEach(card=>{
  card.hidden=activeGroup!=='All'&&card.dataset.group!==activeGroup;
  if(!card.hidden)referenceCount++;
 });
 $('collectionCount').textContent=(standardCount+referenceCount)+' of '+(products.length+sourcingCards.length)+' styles shown';
}
['All',...new Set([...products.map(p=>p[1]),...unifiedRefs.map(r=>r.group)])].forEach((group,i)=>{
 const b=document.createElement('button');b.textContent=group;b.setAttribute('aria-pressed',String(!i));
 b.onclick=()=>{activeGroup=group;
 for(const btn of $('filters').children)btn.setAttribute('aria-pressed',String(btn===b));
 refreshCollection()};
 $('filters').append(b);
});
refreshCollection();

const compactUses=matchMedia('(max-width:720px)');
function layoutUses(){
 document.querySelectorAll('.uses h3').forEach((heading,i)=>{
  const description=heading.nextElementSibling;
  const label=heading.textContent;
  description.hidden=compactUses.matches;
  if(!compactUses.matches){heading.textContent=label;return}
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.textContent=label;
  description.id='use-description-'+i;
  toggle.setAttribute('aria-controls',description.id);
  toggle.setAttribute('aria-expanded','false');
  toggle.onclick=()=>{
   description.hidden=!description.hidden;
   toggle.setAttribute('aria-expanded',String(!description.hidden));
  };
  heading.replaceChildren(toggle);
 });
}
compactUses.addEventListener('change',layoutUses);
layoutUses();
document.querySelectorAll('[data-use]').forEach(link=>link.onclick=()=>{
 $('purpose').value=link.dataset.use;
 
 Array.from($('filters').children).find(b=>b.textContent===link.dataset.group).click();
});
const st={logo:null},photo=new Image(),sample=new Image();
let v,colour;
setOptions($('model'),products.map(p=>p[0]));
function selectProduct(i,j=0,c='all'){
 const [name,,info,variants]=products[i];v=variants[j];
 $('model').value=i;setOptions($('variant'),variants.map(x=>x.size));$('variant').value=j;
 $('variant').disabled=variants.length===1;
 // Index 0 is a sample only. Even the first swatch must be an explicit choice.
 setOptions($('colour'),['Undecided',...v.colours.map(title)]);
 $('colour').value=v.colours.indexOf(c)+1;
 $('variant').parentElement.hidden=variants.length===1;
 changeColour();
}
function changeColour(){
 colour=v.colours[+$('colour').value-1]??'all';
 const shown=colour==='all'?v.colours[0]:colour;
 photo.src=path(v,shown);
 const label=colour==='all'?title(shown)+' preview':title(colour);
 $('selectedStyle').textContent=[products[$('model').value][0],v.size,label].filter(Boolean).join(' · ');
  $('caption').textContent=$('selectedStyle').textContent+(bodyNote(v)?' · 510 ml shown':'');
 $('previewNote').textContent=bodyNote(v);
 $('previewNote').hidden=!bodyNote(v);
 updateCard[+$('model').value]?.(+$('variant').value,colour);
 render();
}
function render(){
 const ctx=$('main').getContext('2d'),side=1254;
 ctx.clearRect(0,0,side,side);
 if(!photo.naturalWidth||!photo.complete)return;
 ctx.drawImage(photo,0,0,side,side);
 st.method=$('method').value;st.ink=$('ink').value;
 $('inkwrap').hidden=st.method!=='screen';
 if(!st.logo)return;
 const art=tinted(),vertical=$('rot').value==='90';
 const scale=side*$('size').value/10000*Math.min((vertical?v.h:v.w)/art.width,(vertical?v.w:v.h)/art.height);
 const w=art.width*scale,h=art.height*scale;
 const y=v.y-Number($('pos').value)/200*(v.h-(vertical?w:h)*100/side);
 ctx.save();ctx.translate(v.x*side/100,y*side/100);
 if(vertical)ctx.rotate(-Math.PI/2);ctx.drawImage(art,-w/2,-h/2,w,h);ctx.restore();
}
$('studioQuote').onclick=()=>openQuote(+$('model').value,+$('variant').value,colour,true);
$('model').onchange=()=>selectProduct(+$('model').value);
$('variant').onchange=()=>selectProduct(+$('model').value,+$('variant').value,colour);
$('colour').onchange=changeColour;
for(const id of ['method','rot','size','pos','ink'])$(id).oninput=render;
function refresh(){processLogo();render()}
$('rmwhite').onchange=refresh;
$('upload').onclick=()=>$('file').click();
$('file').onchange=()=>{
 const file=$('file').files[0];if(!file)return;
 const img=new Image(),url=URL.createObjectURL(file);
 img.onload=()=>{URL.revokeObjectURL(url);rawImg=img;refresh();$('status').textContent='Local preview · '+file.name};
 img.onerror=()=>{URL.revokeObjectURL(url);$('status').textContent='Unable to open this file. Please try a PNG.'};
 img.src=url;
};
$('reset').onclick=()=>{rawImg=sample;$('file').value='';$('status').textContent='Logozee sample artwork';refresh()};
$('dl').onclick=()=>{
 if(!photo.complete||!photo.naturalWidth)return;
 const out=document.createElement('canvas');out.width=out.height=1254;
 const ctx=out.getContext('2d');ctx.drawImage($('main'),0,0);
 ctx.font='22px Arial';ctx.fillStyle='#555';ctx.fillText('Logozee · Digital preview · '+$('caption').textContent,30,1220);
 const a=document.createElement('a');a.download='Logozee-'+styleHash(v).slice(1)+'-'+(colour==='all'?'preview':colour)+'.png';a.href=out.toDataURL();a.click();
};
photo.onload=render;sample.onload=()=>{if(!rawImg){rawImg=sample;refresh()}};sample.src='img/logo.svg';
selectProduct(0);
function followStyleLink(){
 for(const card of cards)card.classList.remove('linked');
 if(location.hash==='#loop-bottle'&&cards[1].hidden){
   $('filters').firstElementChild.click();
   cards[1].scrollIntoView({block:'start'});
 }
 styleLinks.get(location.hash.toLowerCase())?.();
}
window.addEventListener('hashchange',followStyleLink);
followStyleLink();
// Legacy search links safely resolve exact known catalogue references or fall back to All.
function followLegacySearch(){
 const query=new URLSearchParams(location.search).get('search');
 if(!query||location.hash&&location.hash!=='#range')return;
 const normalized=normalizeSearch(query);
 const standard=products.flatMap(p=>p[3]).find(v=>normalizeSearch(ref(v))===normalized);
 const sourcing=unifiedRefs.find(r=>normalizeSearch(r.ref)===normalized);
 if(standard)styleLinks.get(styleHash(standard))?.();
 else if(sourcing)styleLinks.get('#'+sourcing.slug)?.();
 else {$('filters').firstElementChild.click();$('range').scrollIntoView({block:'start'})}
}
followLegacySearch();

const quickItems=products.flatMap(([name,,,variants],i)=>variants.map((variant,j)=>({i,j,variant,name:[name,variant.size].filter(Boolean).join(' · ')})));
setOptions($('which'),['Help me choose',...quickItems.map(x=>x.name)]);
let selection='',selectionMode=false,referenceMode=false;
function describe(item,c='all'){
 selection=item?item.name+' · '+(c==='all'?'Colour undecided':title(c))+' · '+ref(item.variant):'Drinkware recommendations';
 $('item').textContent=item?item.name+' · '+(c==='all'?'Colour undecided':title(c)):'Drinkware recommendations';
 $('units').min=100;
 $('units').placeholder='100';
 $('limit').textContent='100 pcs per style, with or without a logo. For mixed stock colours, list quantities by colour below.';
}
let artwork='';
function openQuote(i,j,c,studio=false){
 const chosen=quickItems.find(x=>x.i===i&&x.j===j);
 if(chosen?.variant.id==='01'){
  openSelection(lz01ReferenceLabel);
  if(c&&c!=='all')$('selectionPreference').value=displayStyle(lz01ReferenceLabel)+'; colour preference: '+title(c);
  if(studio)artwork='Requested finish: '+$('method').selectedOptions[0].textContent+($('method').value==='screen'?' '+$('ink').value:'')+' · '+$('rot').selectedOptions[0].textContent;
  return;
 }
 if(referenceMode)$('selectionPreference').value='';
 selectionMode=false;referenceMode=false;
 $('selectionBrief').hidden=true;
 $('quoteExtras').hidden=false;
 $('draftHint').textContent='Review your draft before sending. Attach any saved preview in your email or WhatsApp.';
 $('notes').placeholder='Quantities by colour, logo, packaging or delivery date';
 $('request-title').textContent='Request a quote';
 artwork=studio?'Finish: '+$('method').selectedOptions[0].textContent+($('method').value==='screen'?' '+$('ink').value:'')+' · '+$('rot').selectedOptions[0].textContent:'';
 const item=quickItems.find(x=>x.i===i&&x.j===j);
 $('choose').hidden=!!item;
 $('which').selectedIndex=quickItems.indexOf(item)+1;
 describe(item,c);
 $('copied').textContent='';
 $('request').showModal();
}
$('quick').onclick=()=>openQuote();
const lz01ReferenceLabel='LZ-01 - Tapered coffee cup (500 ml catalogue reference)';
let selectedReference='';
const displayStyle=label=>label.replace(/^[A-Z]+-[\dA-Z]+ - /,'').replace(/ \(capacity to confirm\)/,'').replace(/ \((?:requested )?(\d+ ml) catalogue (?:option|reference)\)/,' · $1');
const approvedReferenceLabels=new Set([lz01ReferenceLabel,...unifiedRefs.flatMap(r=>r.labels)]);
function openSelection(reference){
 const wasReference=referenceMode;
 referenceMode=typeof reference==='string'&&approvedReferenceLabels.has(reference);
  selectedReference=referenceMode?reference:'';
 selectionMode=true;
 artwork='';
 selection='Extended drinkware catalogue';
 $('request-title').textContent=referenceMode?'Enquire about this style':'Request extended catalogue';
  $('item').textContent=referenceMode?displayStyle(reference):'Tell us what you are sourcing. We will use your brief to identify relevant styles.';
 $('choose').hidden=true;
 $('selectionBrief').hidden=false;
 $('quoteExtras').hidden=true;
 $('draftHint').textContent='Review your draft before sending.';
 if(referenceMode)$('selectionPreference').value=displayStyle(reference);
 else if(wasReference)$('selectionPreference').value='';
 $('units').min=referenceMode?1:100;
 $('units').placeholder=referenceMode?'e.g. 300':'100';
 $('limit').textContent=referenceMode?'Enter your estimated quantity. Minimum order, exact specifications and availability are confirmed individually.':'Standard range: MOQ from 100 pcs per style. We confirm availability and specifications with you.';
 $('notes').placeholder='Target price, logo, packaging, deadline or any specific requirements';
 $('copied').textContent='';
 if(!$('request').open)$('request').showModal();
}
for(const b of document.querySelectorAll('[data-reference]'))b.onclick=()=>{openSelection(b.dataset.reference);const c=b.closest('[data-sourcing]')?.dataset.colourLabel;if(c&&c!=='All reference colours')$('selectionPreference').value+='; colour reference: '+c};
$('which').onchange=()=>{const item=quickItems[$('which').selectedIndex-1];if(item?.variant.id==='01')openSelection(lz01ReferenceLabel);else describe(item)};
$('dismiss').onclick=()=>$('request').close();
const channelTag=(()=>{
  const source=new URLSearchParams(location.search).get('utm_source');
  if(['outreach','partner','social','google'].includes(source))return source;
  try{return /^(?:www\.)?google\.(?:com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/i.test(document.referrer?new URL(document.referrer).hostname:'')?'google-referral':'unattributed'}
  catch{return 'unattributed'}
})();
function draft(e){
 if(!$('units').reportValidity()){e.preventDefault();return}
 const message=[referenceMode?'Hello Logozee, I am interested in this style:':selectionMode?'Hello Logozee, please send your extended drinkware catalogue.':'Hello Logozee, please send a quote for:',selectionMode?'':selection,artwork,
 selectionMode&&$('selectionPreference').value.trim()&&'Preferred style: '+$('selectionPreference').value.trim(),
  referenceMode&&selectedReference&&'Style ID: '+selectedReference.split(' - ')[0],
 selectionMode&&$('selectionContext').value&&'Buying context: '+$('selectionContext').value,
 !selectionMode&&$('liner').value&&'Inner liner: '+$('liner').value,!selectionMode&&$('shell').value&&'Outer shell: '+$('shell').value,
 $('units').value?'Quantity: '+$('units').value:(referenceMode?'Quantity: undecided':'Quantity: undecided (minimum 100 pcs)'),
 $('where').value.trim()&&'Destination: '+$('where').value.trim(),
 !selectionMode&&$('purpose').value&&'Purpose: '+$('purpose').value,$('notes').value.trim(),
 selectionMode?'Please recommend relevant options and confirm availability.':'Please include packing details and lead time.',
  'Ref: HOME / '+channelTag].filter(Boolean).join('\n');
 const a=e.currentTarget;
 if(a.id==='copy'){
   const fallback=()=>{$('copied').textContent=message};
   if(!navigator.clipboard)return fallback();
   navigator.clipboard.writeText(message).then(()=>{$('copied').textContent='Enquiry copied.'},fallback);
 }else a.href=(a.id==='chat'?'https://wa.me/8618820182440?text=':'mailto:bao@logozee.com?subject='+encodeURIComponent(referenceMode?'Product enquiry · '+displayStyle(selectedReference):selectionMode?'Extended drinkware catalogue request':'Quote request · '+selection)+'&body=')+encodeURIComponent(message);
}
$('copy').onclick=$('chat').onclick=$('email').onclick=draft;
const contactToggle=$('contactToggle');
function showHelp(open){
 $('helpPanel').hidden=!open;
 contactToggle.setAttribute('aria-expanded',String(open));
 if(open)$('hideHelp').focus({preventScroll:true});
}
contactToggle.onclick=()=>showHelp($('helpPanel').hidden);
$('hideHelp').onclick=()=>{showHelp(false);contactToggle.focus({preventScroll:true})};
$('helpQuote').onclick=()=>{showHelp(false);contactToggle.focus({preventScroll:true});openQuote()};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('helpPanel').hidden)$('hideHelp').click();
});
document.addEventListener('click',e=>{
 if(!$('help').contains(e.target))showHelp(false);
});
function avoidControls(){
 if(!$('helpPanel').hidden||$('request').open)return;
 const help=$('help');
 const y=innerHeight-parseFloat(getComputedStyle(help).bottom)-contactToggle.offsetHeight/2;
 const x=help.offsetLeft+contactToggle.offsetWidth/2;
 const blocked=[x,x+contactToggle.offsetWidth/2-4].some(px=>[-18,0,18].some(d=>document.elementsFromPoint(px,y+d).some(el=>
   !help.contains(el)&&el.closest('button,summary,select,input,textarea,label,a:not(.photo),footer,h1,h2,h3,p,dl,.variants,.choices'))));
 help.style.visibility=blocked?'hidden':'visible';
}
window.addEventListener('scroll',avoidControls,{passive:true});
window.addEventListener('resize',avoidControls);
$('request').addEventListener('close',avoidControls);
avoidControls();

