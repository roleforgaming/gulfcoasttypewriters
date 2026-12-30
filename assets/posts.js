/* ---- Comics. List them in story order, the earliest event first. Previous and Next follow this order. ---- 
   slug: the folder name under /comics/ (lowercase, dashes, no spaces)
   date: YYYY-MM-DD, the day it was posted
   thumb: picture for the card on /comics/, for example "assets/my-post-1.jpg" (cropped from the top)
   featured: true to show it in "From the comic" on the front page (the 3 newest featured posts show) */
var POSTS=[
 {slug:"decor-only",date:"2026-12-24",title:"Decor Only",thumb:"assets/decor-only-1.jpg",summary:"A typewriter comic strip."},
 {slug:"skyriter",date:"2026-12-24",title:"Skyriter",thumb:"assets/skyriter-1.jpg",summary:"A typewriter comic strip."},
 {slug:"allclean",date:"2026-12-25",title:"allclean",thumb:"assets/allclean-1.jpg",summary:"A typewriter comic strip."},
 {slug:"for-writing",date:"2026-12-25",title:"For Writing",thumb:"assets/for-writing-thumb.jpg",summary:"A typewriter comic strip."},
 {slug:"to-the-return",date:"2026-12-25",title:"To the Return",thumb:"assets/to-the-return-1.jpg",summary:"A typewriter comic strip."},
 {slug:"shelf-space",date:"2026-12-30",title:"Shelf Space",thumb:"assets/shelf-space-1.jpg",summary:"A typewriter comic strip."},
 {slug:"so-about-that-kolibri",date:"2026-12-30",title:"So About That Kolibri",thumb:"assets/so-about-that-kolibri-1.jpg",summary:"A typewriter comic strip."},
];

/* ---- Rendering. No need to edit below this line. ---- */
(function(){
 function mk(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
 function fmt(d){return new Date(d+'T00:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})}
 /* opts: base (path to the /comics/ folder from this page), featuredOnly, max, thumbs (show pictures). Returns how many posts were drawn. */
 window.renderPosts=function(id,opts){
  var host=document.getElementById(id);if(!host)return 0;
  var list=POSTS.slice();
  if(opts.featuredOnly)list=list.filter(function(p){return p.featured}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
  if(opts.max)list=list.slice(0,opts.max);
  host.textContent='';
  list.forEach(function(p){
   var c=mk('article','post-card'),m=mk('p','meta'),t=mk('time',null,fmt(p.date));
   t.setAttribute('datetime',p.date);m.appendChild(t);
   var h=mk('h3'),a=mk('a',null,p.title);a.href=opts.base+p.slug+'/';h.appendChild(a);
   if(opts.thumbs){var i=mk('img','post-thumb');i.src=opts.base+'../'+(p.thumb||'assets/logo.png');i.alt='';if(!p.thumb)i.className='post-thumb logo';c.appendChild(i)}
   c.appendChild(m);c.appendChild(h);if(p.summary)c.appendChild(mk('p',null,p.summary));
   host.appendChild(c)});
  return list.length;
 };
 /* Previous and Next buttons at the bottom of a comic page. */
 window.renderPager=function(id){
  var host=document.getElementById(id);if(!host)return;
  var i=POSTS.map(function(p){return p.slug}).indexOf(host.getAttribute('data-slug'));if(i<0)return;
  [[POSTS[i-1],'prev','\u2190 Previous'],[POSTS[i+1],'next','Next \u2192']].forEach(function(x){
   if(!x[0])return;
   var a=mk('a','btn alt '+x[1],x[2]);a.href='../'+x[0].slug+'/';a.setAttribute('aria-label',x[2].replace(/[\u2190\u2192 ]/g,'')+' comic: '+x[0].title);
   host.appendChild(a)});
 };
})();
