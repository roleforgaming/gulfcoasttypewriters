/* ---- Blog posts. Add a post by adding an object at the top of this list. ----
   slug: the folder name under /blog/ (lowercase, dashes, no spaces)
   date: YYYY-MM-DD, newest date shows first
   thumb: picture for the card on /blog/, for example "assets/my-post-1.jpg" (cropped from the top)
   featured: true to show it in "From the blog" on the front page (the 3 newest featured posts show) */
var POSTS=[
 {slug:"skyriter",date:"2026-12-24",title:"Skyriter",thumb:"assets/skyriter-1.jpg",summary:"A typewriter comic strip."},
 {slug:"decor-only",date:"2026-12-24",title:"Decor Only",thumb:"assets/decor-only-1.jpg",summary:"A typewriter comic strip."},
];

/* ---- Rendering. No need to edit below this line. ---- */
(function(){
 function mk(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
 function fmt(d){return new Date(d+'T00:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})}
 /* opts: base (path to the /blog/ folder from this page), featuredOnly, max, thumbs (show pictures). Returns how many posts were drawn. */
 window.renderPosts=function(id,opts){
  var host=document.getElementById(id);if(!host)return 0;
  var list=POSTS.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
  if(opts.featuredOnly)list=list.filter(function(p){return p.featured});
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
})();
