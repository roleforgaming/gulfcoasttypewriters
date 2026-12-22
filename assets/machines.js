/* ---- Machines. One list, one template. Every machine is the same kind of object. ----
   To move a machine to another section, change its status. Nothing else.
     status: "sale"        shows under For sale (Inquire and Share buttons)
             "bench"       shows under On the bench (Inquire button)
             "sold"        shows under Sold (no buttons, no price)
             "collection"  shows under My collection (no buttons)
   Template fields. Leave a field out, or "", and it is not shown.
     brand, model, year   build the name, like "Adler Universal 39 (1965)"
     short                optional. Thumbnail name if "brand model" is too long.
     description          a short plain note shown under the name
     serial, typeface, keyboard, finish
     condition            what works and what does not
     service              what I have done to it
     quirks               what a buyer should know
     includes             what comes with it
     tdb                  full https:// link to its Typewriter Database page
     specimen             photo of a line typed on the machine, like "assets/adler-39-type.jpg"
     photos               file paths in /assets. The first one is the thumbnail. [] until there are photos.
     destination          bench machines only. "sale" shows "Planned for sale". "collection" shows "Planned for my collection".
                          Leave it out if undecided. When the machine moves sections, change its status and remove this.
     inquire              false hides the Inquire button, for a customer's machine. Leave it out otherwise.
   For sale only: price (thumbnail), priceLine, ship. Sold prices are not shown.
   slug: lowercase, dashes. It is the folder name of the listing page /for-sale/<slug>/.
   Anything with a listing page needs a slug. Keep the slug and the page when a machine sells or moves,
   so old shared links still work. See README.md. */
var MACHINES=[
 {status:"sale",slug:"adler-universal-39",brand:"Adler",model:"Universal 39",year:"1965",serial:"8107744",
  condition:"Every key and function works except the tab button. The carriage, escapement and ribbon lifter all work.",
  service:"Cleaned and repaired.",
  quirks:"The tab button does not work. The cover has a small tear at one corner.",
  includes:"The original cover, a printed copy of the manual and a new bichrome silk ribbon.",
  price:"$75",priceLine:"$75",ship:"Local pickup or shipping. The carriage is removable and can be shipped separately.",
  photos:["assets/adler-39-1.jpg","assets/adler-39-2.jpg","assets/adler-39-3.jpg","assets/adler-39-4.jpg","assets/adler-39-5.jpg"]},
 {status:"sale",slug:"olympia-monica",brand:"Olympia",model:"Monica",typeface:"Pica",keyboard:"QWERTZ",finish:"Custom cream and midnight blue",
  description:"Basket shift.",
  service:"Cleaned and repainted.",
  quirks:"The red Olympia emblem is missing.",
  includes:"No case.",
  price:"$125",priceLine:"$125",
  specimen:"assets/olympia-monica-type.jpg",
  photos:["assets/olympia-monica-1.jpg","assets/olympia-monica-2.jpg","assets/olympia-monica-3.jpg"]},
 {status:"sale",slug:"hermes-3000",brand:"Hermes",model:"3000, 2nd generation",short:"Hermes 3000",typeface:"Techno pica",specimen:"assets/hermes-3000-type.jpg",photos:["assets/hermes-3000-1.jpg"]},
 {status:"sale",slug:"olympia-sg3-n",brand:"Olympia",model:"SG3-N",typeface:"Elite",photos:["assets/olympia-sg3-n-1.jpg"]},
 {status:"bench",brand:"Remington",model:"Noiseless Model Seven",year:"1947",photos:["assets/remington-noiseless-7-1.jpg","assets/remington-noiseless-7-2.jpg","assets/remington-noiseless-7-3.jpg"]},
 {status:"bench",brand:"Royal",model:"Quiet De Luxe",photos:["assets/royal-quiet-de-luxe-1.jpg"]},
 {status:"bench",brand:"Royal",model:"Model O",description:"On the bench for a cleanup and assessment. I have not decided whether it will go up for sale or into my collection.",photos:["assets/royal-model-o-1.jpg"]},
 {status:"bench",brand:"Facit",model:"1620",inquire:false,description:"A repair job for a customer. On the bench for a carriage repair and assessment.",photos:["assets/facit-1620-1.jpg"]},
 {status:"bench",brand:"Underwood",model:"Finger-Flite Champion",
  description:"On the bench for a deep clean.",condition:"Needs no repairs.",
  photos:["assets/underwood-champion-1.jpg","assets/underwood-champion-2.jpg","assets/underwood-champion-3.jpg","assets/underwood-champion-4.jpg","assets/underwood-champion-5.jpg","assets/underwood-champion-6.jpg","assets/underwood-champion-7.jpg","assets/underwood-champion-8.jpg","assets/underwood-champion-9.jpg","assets/underwood-champion-10.jpg"]},
 {status:"collection",brand:"Smith-Corona",model:"Silent-Super",photos:["assets/smith-corona-silent-super-1.jpg"]},
 {status:"sold",brand:"Optima",model:"Humber 88",typeface:"Elite, 12 characters per inch",specimen:"assets/optima-humber-88-type.jpg",photos:["assets/optima-humber-88-1.jpg","assets/optima-humber-88-2.jpg","assets/optima-humber-88-3.jpg","assets/optima-humber-88-4.jpg","assets/optima-humber-88-5.jpg","assets/optima-humber-88-6.jpg","assets/optima-humber-88-7.jpg","assets/optima-humber-88-8.jpg","assets/optima-humber-88-9.jpg","assets/optima-humber-88-10.jpg","assets/optima-humber-88-11.jpg","assets/optima-humber-88-12.jpg"]},
 {status:"sold",brand:"Molle",model:"No. 3",year:"1921",specimen:"assets/molle-no-3-type.jpg",photos:["assets/molle-no-3-2.jpg","assets/molle-no-3-3.jpg","assets/molle-no-3-1.jpg","assets/molle-no-3-4.jpg","assets/molle-no-3-5.jpg","assets/molle-no-3-6.jpg","assets/molle-no-3-7.jpg"]},
 {status:"sold",brand:"Olympia",model:"SM3",typeface:"Pica",finish:"Custom midnight blue",specimen:"assets/olympia-sm3-type.jpg",photos:["assets/olympia-sm3-1.jpg","assets/olympia-sm3-2.jpg","assets/olympia-sm3-3.jpg","assets/olympia-sm3-4.jpg","assets/olympia-sm3-5.jpg","assets/olympia-sm3-6.jpg"]},
 {status:"sold",brand:"SCM",model:"Musicwriter",year:"1964",specimen:"assets/scm-musicwriter-type.jpg",photos:["assets/scm-musicwriter-1.jpg","assets/scm-musicwriter-2.jpg","assets/scm-musicwriter-3.jpg","assets/scm-musicwriter-4.jpg","assets/scm-musicwriter-5.jpg","assets/scm-musicwriter-6.jpg","assets/scm-musicwriter-7.jpg"]}
];

/* ---- Rendering. No need to edit below this line. ---- */
var SITE='https://gulfcoasttypewriters.com';
var $=function(i){return document.getElementById(i)};
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
MACHINES.forEach(function(m){
 m.name=m.brand+' '+m.model+(m.year?' ('+m.year+')':'');
 m.short=m.short||m.brand+' '+m.model;
 m.photos=m.photos||[];
});
function machinesWith(status){return MACHINES.filter(function(m){return m.status===status})}

(function(){
 var PREV='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
 var NEXT='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';

 var CLOSE='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

 /* Full-size photo pop-up. A native dialog: Esc closes it, focus stays inside and goes back to the photo afterward.
    Arrow keys, the arrow buttons and swipe move between photos. Clicking the dark area closes it. */
 function lightbox(m,o,start,onClose){
  var n=m.photos.length,i=start,dlg=el('dialog','lightbox'),stage=el('div','lb-stage'),img=el('img');
  dlg.setAttribute('aria-label','Photos of '+m.name);
  stage.appendChild(img);dlg.appendChild(stage);
  var count=n>1?el('span','count lb-count'):null;
  function show(k){
   i=(k+n)%n;img.src=o.base+m.photos[i];img.alt=m.name+', photo '+(i+1)+' of '+n;
   if(count)count.textContent=(i+1)+' / '+n;
   if(n>1)[i+1,i-1].forEach(function(j){new Image().src=o.base+m.photos[(j+n)%n]});
  }
  var x=el('button','arrow lb-x');x.type='button';x.setAttribute('aria-label','Close photo');x.innerHTML=CLOSE;x.onclick=function(){dlg.close()};
  stage.appendChild(x);
  if(n>1){
   var pb=el('button','arrow lb-prev');pb.type='button';pb.setAttribute('aria-label','Previous photo');pb.innerHTML=PREV;pb.onclick=function(){show(i-1)};
   var nb=el('button','arrow lb-next');nb.type='button';nb.setAttribute('aria-label','Next photo');nb.innerHTML=NEXT;nb.onclick=function(){show(i+1)};
   stage.appendChild(pb);stage.appendChild(nb);stage.appendChild(count);
   dlg.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){e.preventDefault();show(i-1)}
    else if(e.key==='ArrowRight'){e.preventDefault();show(i+1)}});
   var x0=null;
   stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
   stage.addEventListener('touchend',function(e){
    if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;
    if(Math.abs(dx)>40)show(i+(dx<0?1:-1))},{passive:true});
  }
  dlg.addEventListener('click',function(e){if(e.target===dlg||e.target===stage)dlg.close()});
  dlg.addEventListener('close',function(){dlg.remove();if(onClose)onClose(i)});
  document.body.appendChild(dlg);show(i);dlg.showModal();
 }

 /* Photo carousel: arrows, counter, swipe, arrow keys and a thumbnail row. Click a photo to enlarge it. */
 function gallery(m,o){
  var n=m.photos.length,i=0,g=el('div','gallery'),stage=el('div','stage');
  g.appendChild(stage);
  if(!n){stage.appendChild(el('div','main-photo',m.status==='sold'?'Sold':'Photos coming soon'));return g}
  var img=el('img','main-photo zoom');stage.appendChild(img);
  img.tabIndex=0;img.setAttribute('role','button');
  img.onclick=function(){lightbox(m,o,i,function(k){show(k)})};
  img.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();img.onclick()}};
  var count,thumbs=[],strip;
  function show(k){
   i=(k+n)%n;
   img.src=o.base+m.photos[i];img.alt=m.name+', photo '+(i+1)+' of '+n;
   img.setAttribute('aria-label','Enlarge photo '+(i+1)+' of '+n+' of '+m.name);
   if(n<2)return;
   count.textContent=(i+1)+' / '+n;
   thumbs.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});
   var b=thumbs[i];strip.scrollLeft=b.offsetLeft-(strip.clientWidth-b.offsetWidth)/2;
   [i+1,i-1].forEach(function(j){new Image().src=o.base+m.photos[(j+n)%n]});
  }
  if(n>1){
   stage.setAttribute('role','group');stage.setAttribute('aria-roledescription','carousel');stage.setAttribute('aria-label','Photos of '+m.name);
   var pb=el('button','arrow go prev');pb.type='button';pb.setAttribute('aria-label','Previous photo');pb.innerHTML=PREV;pb.onclick=function(){show(i-1)};
   var nb=el('button','arrow go next');nb.type='button';nb.setAttribute('aria-label','Next photo');nb.innerHTML=NEXT;nb.onclick=function(){show(i+1)};
   count=el('span','count');count.setAttribute('aria-live','polite');
   stage.appendChild(pb);stage.appendChild(nb);stage.appendChild(count);
   strip=el('div','gthumbs');
   m.photos.forEach(function(s,j){
    var b=el('button');b.type='button';b.setAttribute('aria-label','Show photo '+(j+1));
    var im=el('img');im.src=o.base+s;im.alt='';im.loading='lazy';b.appendChild(im);
    b.onclick=function(){show(j)};thumbs.push(b);strip.appendChild(b)});
   g.appendChild(strip);
   g.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){e.preventDefault();show(i-1)}
    else if(e.key==='ArrowRight'){e.preventDefault();show(i+1)}});
   var x0=null;
   stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
   stage.addEventListener('touchend',function(e){
    if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;
    if(Math.abs(dx)>40)show(i+(dx<0?1:-1))},{passive:true});
  }
  show(0);
  return g;
 }

 /* Share: the phone share sheet on phones and tablets, otherwise copy the listing link. */
 function share(m,note){
  var url=SITE+'/for-sale/'+m.slug+'/';
  function manual(){
   note.textContent='';
   var f=el('input');f.type='text';f.readOnly=true;f.value=url;f.setAttribute('aria-label','Link to this listing');
   note.appendChild(el('span',null,'Copy this link:'));note.appendChild(f);f.focus();f.select()}
  function copy(){
   if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(function(){note.textContent='Link copied: '+url},manual)}
   else manual()}
  if(navigator.share&&window.matchMedia&&matchMedia('(pointer:coarse)').matches){
   navigator.share({title:m.name+' | Gulf Coast Typewriters',url:url}).catch(function(e){if(!e||e.name!=='AbortError')copy()});
   return}
  copy();
 }

 /* The same rows in the same order for every machine. A row with no value is left out. */
 var DEST={sale:'Planned for sale',collection:'Planned for my collection'};
 var ROWS=[['serial','Serial'],['typeface','Typeface'],['keyboard','Keyboard'],['finish','Finish'],
  ['condition','Condition'],['service','Service history'],['quirks','Quirks'],['includes','Comes with']];

 function details(m,o){
  var d=el('div','details');
  d.appendChild(el(o.level||'h3','name',m.name));
  if(m.status==='bench'&&DEST[m.destination])d.appendChild(el('p','dest',DEST[m.destination]));
  if(m.description)d.appendChild(el('p',null,m.description));
  var dl=el('dl','specs'),any=false;
  ROWS.forEach(function(r){
   if(!m[r[0]])return;
   dl.appendChild(el('dt',null,r[1]));dl.appendChild(el('dd',null,m[r[0]]));any=true});
  if(/^https:\/\//.test(m.tdb||'')){
   var dd=el('dd'),a=el('a',null,'See this model on Typewriter Database');a.href=m.tdb;a.target='_blank';a.rel='noopener';
   dd.appendChild(a);dl.appendChild(el('dt',null,'Typewriter Database'));dl.appendChild(dd);any=true}
  if(any)d.appendChild(dl);
  /* A machine for sale or on the bench with no condition, service or quirks yet says so. */
  if((m.status==='sale'||m.status==='bench')&&!m.description&&!m.condition&&!m.service&&!m.quirks)d.appendChild(el('p',null,'Coming soon.'));

  if(m.specimen){
   var fig=el('figure','specimen'),im=el('img');im.src=o.base+m.specimen;im.alt='Type specimen from the '+m.name+': a line typed on the machine';im.loading='lazy';
   fig.appendChild(im);fig.appendChild(el('figcaption',null,'Type specimen'));d.appendChild(fig)}
  if(m.status==='sold')return d;
  if(m.status==='collection'||m.inquire===false)return d;
  if(m.status==='sale'){
   d.appendChild(el('p','price',m.priceLine||'Coming soon'));
   if(m.ship)d.appendChild(el('p',null,m.ship))}
  var row=el('div','actions'),b=el('a','btn','Inquire about this machine');
  b.href=o.inquireHref;if(o.onInquire)b.onclick=o.onInquire;
  row.appendChild(b);
  var note=el('div','note');note.setAttribute('role','status');
  if(m.status==='sale'&&m.slug){
   var s=el('button','btn alt','Share listing');s.type='button';
   s.onclick=function(){share(m,note)};row.appendChild(s)}
  d.appendChild(row);d.appendChild(note);
  return d;
 }

 /* o: base (path to the site root from this page), level (heading tag), inquireHref, onInquire */
 window.renderMachine=function(host,m,o){
  host.textContent='';
  host.appendChild(gallery(m,o));host.appendChild(details(m,o));
 };

 /* The listing page at /for-sale/<slug>/ holds <main data-slug="..."> with an empty #listing-machine. */
 function renderListing(){
  var host=$('listing-machine'),slug=host.getAttribute('data-slug'),base='../../';
  var m=MACHINES.filter(function(x){return x.slug===slug})[0];
  if(m){
   /* Point "All machines" and the nav at the section this machine is in now. */
   var sec=base+'#'+m.status;
   var back=document.querySelector('.back');if(back)back.href=sec;
   var cur=document.querySelector('nav a[aria-current]');if(cur)cur.removeAttribute('aria-current');
   var here=document.querySelector('nav a[href$="#'+m.status+'"]');if(here)here.setAttribute('aria-current','page');
   return renderMachine(host,m,{base:base,level:'h1',inquireHref:base+'?machine='+encodeURIComponent(slug)+'#contact'});
  }
  host.textContent='';
  var d=el('div','details');d.appendChild(el('h1','name','This listing is gone'));
  d.appendChild(el('p',null,'That machine is no longer listed. Here is what is for sale now.'));
  var a=el('a','btn','See the machines for sale');a.href=base+'#sale';d.appendChild(a);host.appendChild(d);
 }
 if($('listing-machine'))renderListing();
})();
