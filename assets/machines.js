/* ---- Machines for sale. Add a listing by adding an object here. ----
   slug: lowercase, dashes, no spaces. It is the folder name of the listing page: /for-sale/<slug>/
   photos: file paths in /assets, first one is the thumbnail. Leave [] until you have photos.
   Adding a listing also needs its page: for-sale/<slug>/index.html (see README.md). */
var MACHINES=[
 {slug:"adler-universal-39",name:"Adler Universal 39 (1965)",short:"Adler Universal 39",price:"$125",
  desc:"Serial 8107744. Cleaned and repaired: the carriage, escapement and ribbon lifter all work. Every key and function works except the tab button. Comes with the original cover (small tear at one corner), a printed copy of the manual and a new bichrome silk ribbon.",
  priceLine:"$125",ship:"Local pickup only.",
  photos:["assets/adler-39-1.jpg","assets/adler-39-2.jpg","assets/adler-39-3.jpg","assets/adler-39-4.jpg","assets/adler-39-5.jpg"]},
 {slug:"olympia-monica",name:"Olympia Monica",short:"Olympia Monica",price:"",
  desc:"Custom cream and blue. Pica type, QWERTZ keyboard. More information coming soon.",
  priceLine:"",ship:"",photos:[]},
 {slug:"hermes-3000",name:"Hermes 3000, 2nd generation",short:"Hermes 3000",price:"",
  desc:"Techno. Pica type. More information coming soon.",
  priceLine:"",ship:"",photos:[]},
 {slug:"olympia-sg3-n",name:"Olympia SG3-N",short:"Olympia SG3-N",price:"",
  desc:"Elite type. More information coming soon.",
  priceLine:"",ship:"",photos:[]}
];

/* ---- Sold. When a machine sells, move its object here from MACHINES and set price to "" (sold prices are not shown).
   Keep its slug and its listing page, so an old shared link says "Sold" instead of showing an error. ---- */
var SOLD=[
 {name:"Molle No. 3 (1921)",short:"Molle No. 3",price:"",desc:"",photos:[]},
 {name:"Custom Midnight Blue Pica Olympia SM3",short:"Olympia SM3",price:"",desc:"",photos:[]},
 {name:"1964 SCM Musicwriter",short:"SCM Musicwriter",price:"",desc:"",photos:[]}
];

/* ---- Rendering. No need to edit below this line. ---- */
var SITE='https://gulfcoasttypewriters.com';
var $=function(i){return document.getElementById(i)};
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}

(function(){
 var PREV='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
 var NEXT='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';

 /* Photo carousel: arrows, counter, swipe, arrow keys and a thumbnail row. */
 function gallery(m,o){
  var n=m.photos.length,i=0,g=el('div','gallery'),stage=el('div','stage');
  g.appendChild(stage);
  if(!n){stage.appendChild(el('div','main-photo',o.sold?'Sold':'Photos coming soon'));return g}
  var img=el('img','main-photo');stage.appendChild(img);
  var count,thumbs=[],strip;
  function show(k){
   i=(k+n)%n;
   img.src=o.base+m.photos[i];img.alt=m.name+', photo '+(i+1)+' of '+n;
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

 function details(m,o){
  var d=el('div','details');
  d.appendChild(el(o.level||'h3','name',m.name));
  if(m.desc)d.appendChild(el('p',null,m.desc));
  if(o.sold){if(m.price)d.appendChild(el('p','price','Sold for '+m.price));return d}
  if(m.priceLine)d.appendChild(el('p','price',m.priceLine));
  if(m.ship)d.appendChild(el('p',null,m.ship));
  var row=el('div','actions'),a=el('a','btn','Inquire about this machine');
  a.href=o.inquireHref;if(o.onInquire)a.onclick=o.onInquire;
  row.appendChild(a);
  var note=el('div','note');note.setAttribute('role','status');
  if(m.slug){
   var s=el('button','btn alt','Share listing');s.type='button';
   s.onclick=function(){share(m,note)};row.appendChild(s)}
  d.appendChild(row);d.appendChild(note);
  return d;
 }

 /* o: sold, base (path to the site root from this page), level (heading tag), inquireHref, onInquire */
 window.renderMachine=function(host,m,o){
  host.textContent='';
  host.appendChild(gallery(m,o));host.appendChild(details(m,o));
 };

 /* The listing page at /for-sale/<slug>/ holds <main data-slug="..."> with an empty #listing-machine. */
 function renderListing(){
  var host=$('listing-machine'),slug=host.getAttribute('data-slug'),base='../../';
  function find(list){return list.filter(function(x){return x.slug===slug})[0]}
  var m=find(MACHINES),s=find(SOLD);
  if(m)return renderMachine(host,m,{base:base,level:'h1',inquireHref:base+'?machine='+encodeURIComponent(slug)+'#contact'});
  if(s)return renderMachine(host,s,{sold:true,base:base,level:'h1'});
  host.textContent='';
  var d=el('div','details');d.appendChild(el('h1','name','This listing is gone'));
  d.appendChild(el('p',null,'That machine is no longer listed. Here is what is on the bench now.'));
  var a=el('a','btn','See the machines for sale');a.href=base+'#sale';d.appendChild(a);host.appendChild(d);
 }
 if($('listing-machine'))renderListing();
})();
