(() => {
'use strict';
const $=id=>document.getElementById(id), all=(s,root=document)=>[...root.querySelectorAll(s)];
const icons={star:'<path d="m12 2.5 3 6.1 6.7 1-4.9 4.7 1.2 6.7-6-3.2L6 21l1.2-6.7-4.9-4.7 6.7-1z"/>',bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2 5.4-5.4 2 2-5.4z"/>',library:'<path d="M4 5v15M9 5v15M15 5l5 14"/>',search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',plus:'<path d="M12 4v16M4 12h16"/>',heart:'<path d="M20.8 9.4c0 4.3-8.8 10-8.8 10s-8.8-5.7-8.8-10a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',upload:'<path d="M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4"/>',queue:'<path d="M4 6h12M4 10h12M4 14h7M16 14v7l5-3.5z"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',shuffle:'<path d="M3 6h3c4 0 8 12 12 12h3m-4-4 4 4-4 4M3 18h3c4 0 8-12 12-12h3m-4-4 4 4-4 4"/>',skipBack:'<path d="M5 5v14"/><path fill="currentColor" d="m19 5-12 7 12 7z"/>',skipForward:'<path d="M19 5v14"/><path fill="currentColor" d="m5 5 12 7-12 7z"/>',play:'<path fill="currentColor" d="m8 4 13 8-13 8z"/>',pause:'<path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/>',repeat:'<path d="M4 12V7h15m-4-4 4 4-4 4M20 12v5H5m4-4-4 4 4 4"/>',listPlus:'<path d="M4 6h16M4 11h16M4 16h8M18 14v6m-3-3h6"/>',volume:'<path d="M4 9v6h4l5 4V5L8 9zM16 9c2 2 2 4 0 6m3-9c4 4 4 8 0 12"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6m0-6-5 6"/>',panel:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M15 5v14"/>',music:'<path d="M9 18V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="15" rx="3" ry="2"/>',spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',check:'<path d="m5 12 5 5L20 7"/>',trash:'<path d="M4 7h16m-12 0V4h8v3M6 7l1 14h10l1-14M10 10v7m4-7v7"/>',edit:'<path d="m4 20 4-1L20 7l-3-3L5 16zM14 7l3 3"/>',headphones:'<path d="M4 14v-3a8 8 0 0 1 16 0v3M4 13h4v7H6a2 2 0 0 1-2-2zm16 0h-4v7h2a2 2 0 0 0 2-2z"/>'};
function icon(name){return '<svg viewBox="0 0 24 24" data-name="'+name+'" aria-hidden="true">'+(icons[name]||icons.music)+'</svg>'}
function fillIcons(root=document){all('[data-icon]',root).forEach(el=>{el.innerHTML=icon(el.dataset.icon)})}
const catalog=[
{id:'violet-hour',title:'Violet Hour',artist:'Aural Studio',mood:'Chill',art:0,dur:45},
{id:'dreams-tonight',title:'Dreams Tonight',artist:'Aural Studio',mood:'Pop',art:3,dur:46},
{id:'starlight-drive',title:'Starlight Drive',artist:'Neon Coast',mood:'Electronic',art:2,dur:43},
{id:'soft-focus',title:'Soft Focus',artist:'Blue Lantern',mood:'Focus',art:7,dur:51},
{id:'golden-rooftop',title:'Golden Rooftop',artist:'Neon Coast',mood:'Pop',art:4,dur:49},
{id:'night-motion',title:'Night Motion',artist:'Neon Coast',mood:'Workout',art:5,dur:39},
{id:'moonwater',title:'Moonwater',artist:'Blue Lantern',mood:'Sleep',art:6,dur:56},
{id:'cloud-nine',title:'Cloud Nine',artist:'Aural Studio',mood:'Chill',art:1,dur:50},
{id:'violet-forest',title:'Violet Forest',artist:'Blue Lantern',mood:'Focus',art:8,dur:48}
].map(t=>({...t,src:'audio/'+t.id+'.mp3'}));
const moods=[{name:'Chill',art:1,desc:'Slow down and relax'},{name:'Pop',art:0,desc:'Feel-good sounds'},{name:'Electronic',art:2,desc:'Electric energy'},{name:'Workout',art:5,desc:'Get moving'},{name:'Focus',art:7,desc:'Find your flow'},{name:'Sleep',art:6,desc:'Drift away'}];
function get(key,fallback){try{return JSON.parse(localStorage.getItem('soundwave-'+key))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem('soundwave-'+key,JSON.stringify(value))}catch{}}
let ratings=get('ratings',{}),downloads=new Map();
let imports=[],liked=new Set(get('liked',[])),playlists=get('playlists',[]),history=get('history',[]),username=get('name','Jordan'),current='dreams-tonight',queue=['starlight-drive','violet-hour','golden-rooftop','cloud-nine'],played=[],view='home',mood='All',search='',shuffle=false,repeat=false,toastTimer;
const audio=$('audio');audio.volume=Number(get('volume',.7));$('volume').value=Math.round(audio.volume*100);
const esc=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const tracks=()=>[...catalog,...imports],find=id=>tracks().find(t=>t.id===id),art=t=>'art-'+(t?.art??'local');
function format(seconds){if(!Number.isFinite(seconds))return '0:00';return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2500)}
function btn(iconName,attrs='',label=''){return '<button class="iconbtn" '+attrs+' aria-label="'+esc(label||iconName)+'" data-icon="'+iconName+'"></button>'}
function artElement(t,extra=''){return '<div class="art '+art(t)+' '+extra+'"></div>'}
function row(t,i){return '<div class="track-row '+(t.id===current?'current':'')+'" data-track="'+t.id+'" tabindex="0" role="button" aria-label="Play '+esc(t.title)+'"><span class="track-index">'+String(i+1).padStart(2,'0')+'</span>'+artElement(t)+'<span class="track-name"><strong>'+esc(t.title)+'</strong><small>'+esc(t.artist)+'</small></span><span class="track-mood">'+esc(t.mood)+'</span><span class="track-time">'+format(t.dur)+'</span>'+btn('heart','data-like="'+t.id+'"','Like '+t.title)+btn('more','data-menu="'+t.id+'"','Options for '+t.title)+'</div>'}
function list(ts){return '<div class="tracklist">'+ts.map(row).join('')+'</div>'}
function card(t){return '<div class="music-card" data-track="'+t.id+'" tabindex="0" role="button" aria-label="Play '+esc(t.title)+'"><div class="art '+art(t)+'"><button class="circle-play" data-play-track="'+t.id+'" aria-label="Play '+esc(t.title)+'" data-icon="play"></button></div><h3>'+esc(t.title)+'</h3><p>'+esc(t.artist)+'</p></div>'}
function cards(ts){return '<div class="cards">'+ts.map(card).join('')+'</div>'}
function section(title,body,more=''){return '<section class="section"><div class="section-head"><h2>'+title+'</h2>'+(more?'<button class="textbtn" data-view="'+more+'">See all</button>':'')+'</div>'+body+'</section>'}
function empty(title,desc,action='',label=''){return '<div class="empty"><span data-icon="music"></span><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p>'+(action?'<button class="secondary" data-action="'+action+'">'+esc(label)+'</button>':'')+'</div>'}
function moodGrid(){return '<div class="mood-grid">'+moods.map(m=>'<button class="mood-card" data-mood="'+m.name+'"><div class="art art-'+m.art+'"></div><strong>'+m.name+'</strong><small>'+m.desc+'</small></button>').join('')+'</div>'}
function title(head,desc){return '<h1 class="page-title">'+head+'</h1><p class="page-subtitle">'+desc+'</p>'}
function collectionCard(name,desc,ic,target,cover=''){return '<button class="collection-box" data-view="'+esc(target)+'"><span class="collection-icon '+cover+'" data-icon="'+ic+'"></span><span><strong>'+esc(name)+'</strong><small>'+esc(desc)+'</small></span></button>'}
function activeTracks(ids){return ids.map(find).filter(Boolean)}
function render(){
  let html='',ts=tracks();
  if(view==='home'){
    const recent=activeTracks(history).slice(0,4),recentDisplay=recent.length?recent:[catalog[1],catalog[0],catalog[2],catalog[7]];
    html='<div class="greeting"><h1>Good '+(new Date().getHours()<12?'morning':new Date().getHours()<17?'afternoon':'evening')+', '+esc(username)+'</h1><p>Find your rhythm. Discover something new.</p></div><div class="hero"><div class="hero-cover art art-0"></div><div class="hero-content"><div class="kicker"><span data-icon="spark"></span> Mood of the day</div><h2>Good vibes<br>only.</h2><p>Curated sounds for your best moments. Let the world fade away.</p><button class="primary" data-play-mood="Chill"><span data-icon="play"></span> Play mix</button></div></div>'+
      section(recent.length?'Recently played':'Start listening',cards(recentDisplay),'recent')+
      section('Recommended for you',list([catalog[4],catalog[5],catalog[3],catalog[6]]),'explore')+
      section('Made for every mood',moodGrid(),'explore')+
      '<p class="notice">Original SoundWave demos · Import your own audio to grow your collection.</p>';
  } else if(view==='explore'){
    let filt=mood==='All'?ts:ts.filter(t=>t.mood===mood);
    html=title('Explore','Discover your next favorite sound.')+'<div class="tabs">'+['All',...moods.map(m=>m.name)].map(m=>'<button class="pill '+(m===mood?'on':'')+'" data-mood="'+m+'">'+m+'</button>').join('')+'</div>'+section(mood==='All'?'Trending now':mood+' mix',filt.length?list(filt):empty('No songs yet','Try another mood.'))+section('Browse moods',moodGrid());
  } else if(view==='search'){
    const q=search.trim().toLowerCase();let found=ts.filter(t=>[t.title,t.artist,t.mood].join(' ').toLowerCase().includes(q));
    html=title('Search',q?'Results for “'+esc(search)+'”':'Search your music collection by title, artist or mood.')+(q?(found.length?list(found):empty('No results found','Try another search or import a song.','import','Import music')):section('Browse all',moodGrid())+section('All songs',list(ts)));
  } else if(view==='library'){
    html=title('Your library','All the sounds that are uniquely yours.')+'<div class="library-actions"><button class="primary" data-action="import"><span data-icon="upload"></span> Import music</button><button class="secondary" data-action="newPlaylist"><span data-icon="plus"></span> New playlist</button></div><div class="collection-grid">'+collectionCard('Liked songs',liked.size+' songs','heart','liked','heart-cover')+collectionCard('Recently played',history.length+' songs','clock','recent','recent-cover')+playlists.map(p=>collectionCard(p.name,p.ids.length+' songs','music','playlist:'+p.id)).join('')+'</div>'+section('Imported music',imports.length?list(imports):empty('Make it yours','Import an MP3, WAV or other supported audio file to listen here.','import','Choose audio files'))+section('Original demos',list(catalog));
  } else if(view==='liked'){
    let li=ts.filter(t=>liked.has(t.id));html=title('Liked songs',li.length+' songs in your favorites.')+(li.length?'<div class="library-actions"><button class="primary" data-play-set="liked"><span data-icon="play"></span> Play all</button></div>'+list(li):empty('Your favorites start here','Tap a heart beside any song to save it.','explore','Explore music'));
  } else if(view==='recent'){
    let li=activeTracks(history);html=title('Recently played','Pick up right where you left off.')+(li.length?list(li):empty('Nothing played yet','Start listening to build your history.','explore','Explore music'));
  } else if(view.startsWith('playlist:')){
    const p=playlists.find(p=>'playlist:'+p.id===view);if(!p){go('library');return}
    const li=activeTracks(p.ids);html=title(esc(p.name),li.length+' songs · Your playlist')+'<div class="library-actions"><button class="primary" data-play-set="'+esc(view)+'" '+(!li.length?'disabled':'')+'><span data-icon="play"></span> Play all</button><button class="secondary" data-action="renamePlaylist"><span data-icon="edit"></span> Rename</button><button class="secondary" data-action="deletePlaylist"><span data-icon="trash"></span> Delete</button></div>'+(li.length?list(li):empty('Your mix is waiting','Use a song’s options menu to add it here.','explore','Browse songs'));
  }
  $('view').innerHTML=html;fillIcons($('view'));updateLikes();updateCurrentRows();
}
function renderSidebar(){
  $('likeCount').textContent=liked.size+' songs';
  $('playlistSide').innerHTML=playlists.map(p=>'<button class="collection" data-view="playlist:'+p.id+'"><span class="collection-icon" data-icon="music"></span><span><strong>'+esc(p.name)+'</strong><small>'+p.ids.length+' songs</small></span></button>').join('');fillIcons($('playlistSide'));
}
function go(newView,{scroll=true}={}){
  view=newView;if(newView==='search')$('searchInput').focus({preventScroll:true});
  all('.navbtn[data-view]').forEach(b=>b.classList.toggle('selected',b.dataset.view===view||(view.startsWith('playlist:')&&b.dataset.view==='library')));
  render();if(scroll){$('main').scrollTop=0;if(window.innerWidth<=680)window.scrollTo({top:0,behavior:'instant'})}
}
function queueRender(){const items=activeTracks(queue);$('queueList').innerHTML=items.map(t=>'<div class="queue-item" data-track="'+t.id+'" tabindex="0" role="button">'+artElement(t)+'<span class="track-name"><strong>'+esc(t.title)+'</strong><small>'+esc(t.artist)+'</small></span>'+btn('x','data-remove-queue="'+t.id+'"','Remove from queue')+'</div>').join('')||'<p class="notice">Your queue is empty. Select a track to add music.</p>';fillIcons($('queueList'))}
function setArtwork(el,t){[...el.classList].filter(x=>x.startsWith('art-')).forEach(x=>el.classList.remove(x));el.classList.add(art(t))}
function updateCurrent(){
  const t=find(current);if(!t)return;
  $('nowTitle').textContent=$('barTitle').textContent=t.title;$('nowArtist').textContent=$('barArtist').textContent=t.artist;
  setArtwork($('nowArt'),t);setArtwork($('barArt'),t);$('nowArt').querySelector('.quality').textContent=t.src.startsWith('blob:')?'LOCAL AUDIO':'ORIGINAL AUDIO';
  updateLikes();updateCurrentRows();queueRender();updateLiquid();
}
function updateCurrentRows(){all('[data-track]').forEach(el=>el.classList.toggle('current',el.dataset.track===current))}
function updateLikes(){all('[data-like]').forEach(b=>{const active=liked.has(b.dataset.like);b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});all('[data-action="like"],#nowLike').forEach(b=>{b.classList.toggle('active',liked.has(current));b.setAttribute('aria-pressed',String(liked.has(current)))})}
function like(id){if(liked.has(id)){liked.delete(id);toast('Removed from liked songs')}else{liked.add(id);toast('Added to liked songs')}save('liked',[...liked]);renderSidebar();if(view==='liked')render();else updateLikes();updateLiquid()}
function record(id){history=[id,...history.filter(x=>x!==id)].slice(0,80);save('history',history)}
function setSource(id){const t=find(id);if(!t)return false;current=id;audio.src=t.src;audio.load();updateCurrent();progress();return true}
async function play(){try{await audio.play()}catch(e){toast('Audio could not start. Tap Play to try again.');syncPlay()}}
function selectTrack(id,context=null){if(!find(id))return;if(context){queue=context.map(x=>typeof x==='string'?x:x.id).filter(x=>x!==id);played=[]}else{queue=queue.filter(x=>x!==id);if(current!==id)played.push(current);if(!queue.length)queue=tracks().map(t=>t.id).filter(x=>x!==id)}if(current!==id||!audio.getAttribute('src'))setSource(id);queueRender();play()}
function toggle(){if(audio.paused)play();else audio.pause()}
function next(){let id;if(queue.length){const index=shuffle?Math.floor(Math.random()*queue.length):0;id=queue.splice(index,1)[0]}else{const t=tracks();let i=t.findIndex(x=>x.id===current);id=t[(i+1)%t.length]?.id}if(id){played.push(current);setSource(id);play()}}
function previous(){if(audio.currentTime>3){audio.currentTime=0;return}const t=tracks();let id=played.pop()||t[(t.findIndex(x=>x.id===current)-1+t.length)%t.length]?.id;if(id){queue=[current,...queue.filter(x=>x!==current&&x!==id)];setSource(id);play()}}
function syncPlay(){const isPlaying=!audio.paused&&!audio.ended;document.body.classList.toggle('playing',isPlaying);all('[data-action="play"]').forEach(b=>{b.innerHTML=icon(isPlaying?'pause':'play');b.setAttribute('aria-label',isPlaying?'Pause':'Play')});if(isPlaying)record(current)}
function range(el,value,max=1000){el.value=value;el.style.setProperty('--fill',Math.min(100,Math.max(0,value/max*100))+'%')}
function progress(){const t=find(current),dur=Number.isFinite(audio.duration)?audio.duration:t?.dur||0,now=audio.currentTime||0,val=dur?now/dur*1000:0;$('time').textContent=$('panelTime').textContent=format(now);$('duration').textContent=$('panelDuration').textContent=format(dur);range($('seek'),val);range($('panelSeek'),val)}
function togglePanel(show){const mobile=innerWidth<=1010;if(mobile){const open=show??!document.body.classList.contains('panel-open');document.body.classList.toggle('panel-open',open)}else{const open=show??document.body.classList.contains('panel-hidden');document.body.classList.toggle('panel-hidden',!open)}}
function mute(){audio.muted=!audio.muted;all('[data-action="mute"]').forEach(b=>{b.innerHTML=icon(audio.muted?'mute':'volume');b.setAttribute('aria-pressed',String(audio.muted))})}
// The optical glass interactions are independent of playback controls.
const rateBox=$('liquidRating'),rateButtons=all('[data-rate]',rateBox);
let previewRating=0,dragRate=false,rateMoved=false,rateStartX=0;
function drawRating(n,preview=false){
  const num=Number(n)||0;
  rateBox.style.setProperty('--lens-x',((Math.max(1,num)-.5)*20)+'%');
  rateBox.style.setProperty('--rating-on',num?1:0);
  rateButtons.forEach((b,i)=>{b.classList.toggle('rated',i<num);b.classList.toggle('hot',i===num-1);b.setAttribute('aria-pressed',String((ratings[current]||0)===i+1))});
  $('ratingValue').textContent=num?num+' / 5'+(preview?' · preview':''):'Not rated';
}
function rate(n){n=Math.max(1,Math.min(5,Number(n)));ratings[current]=n;save('ratings',ratings);drawRating(n);toast('Rating saved · '+n+'/5')}
function ratingAt(e){const r=rateBox.getBoundingClientRect();return Math.max(1,Math.min(5,Math.floor((e.clientX-r.left)/r.width*5)+1))}
rateButtons.forEach((b,i)=>{b.addEventListener('click',()=>rate(i+1));b.addEventListener('focus',()=>drawRating(i+1,true));b.addEventListener('blur',()=>drawRating(ratings[current]||0));});
rateBox.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||dragRate){if(dragRate&&Math.abs(e.clientX-rateStartX)>7)rateMoved=true;previewRating=ratingAt(e);drawRating(previewRating,true)}});
rateBox.addEventListener('pointerleave',()=>{if(!dragRate)drawRating(ratings[current]||0)});
rateBox.addEventListener('pointerdown',e=>{dragRate=true;rateMoved=false;rateStartX=e.clientX;previewRating=ratingAt(e);drawRating(previewRating,true)});
window.addEventListener('pointerup',e=>{if(dragRate){dragRate=false;if(rateMoved&&previewRating)rate(previewRating);previewRating=0}});
window.addEventListener('pointercancel',()=>{dragRate=false;previewRating=0;drawRating(ratings[current]||0)});
function updateLiquid(){
  drawRating(ratings[current]||0);
  const yes=liked.has(current),mag=$('magneticSave');mag.classList.toggle('saved',yes);mag.setAttribute('aria-pressed',String(yes));$('saveLabel').textContent=yes?'Saved':'Save song';$('saveTag').classList.toggle('visible',yes);
  refreshDownload();
}
$('magneticSave').addEventListener('click',()=>{
  const el=$('magneticSave');el.classList.remove('magnetic-pulse');void el.offsetWidth;el.classList.add('magnetic-pulse');like(current);
});
function readableSize(n){return n>=1024*1024?(n/1024/1024).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function refreshDownload(){
  const state=downloads.get(current),el=$('liveDownload');let phase=state?.phase||'idle';
  el.dataset.phase=phase;el.style.setProperty('--download-progress',(state?.pct||0)+'%');el.disabled=phase==='fetching';
  $('downloadOrb').innerHTML=icon(phase==='ready'?'check':'download');
  $('downloadLabel').textContent=phase==='fetching'?(state.total?Math.round(state.pct)+'% · '+readableSize(state.loaded):'Preparing audio…'):phase==='ready'?'Ready · '+readableSize(state.loaded):phase==='error'?'Retry download':'Download audio';
  $('downloadStatus').textContent=phase==='ready'?'File prepared; check your browser downloads.':phase==='error'?'Could not download. Tap to retry.':'';
}
async function downloadTrack(id){
  const t=find(id);if(!t)return;const existing=downloads.get(id);
  if(existing?.phase==='fetching')return;
  if(existing?.phase==='ready'&&existing.blob){triggerDownload(t,existing.blob);return}
  const started=performance.now(),state={phase:'fetching',pct:0,loaded:0,total:0};downloads.set(id,state);refreshDownload();togglePanel(true);
  try{
    const response=await fetch(t.src);if(!response.ok)throw Error('Audio unavailable');
    state.total=Number(response.headers.get('content-length')||0);
    let blob;
    if(response.body&&response.body.getReader){const reader=response.body.getReader(),chunks=[];while(true){const {done,value}=await reader.read();if(done)break;chunks.push(value);state.loaded+=value.byteLength;state.pct=state.total?Math.min(99,state.loaded/state.total*100):0;if(current===id)refreshDownload()}blob=new Blob(chunks,{type:response.headers.get('content-type')||'audio/mpeg'})}
    else{blob=await response.blob();state.loaded=blob.size}
    state.loaded=blob.size;state.blob=blob;state.pct=100;if(current===id)refreshDownload();await new Promise(resolve=>setTimeout(resolve,Math.max(0,480-(performance.now()-started))));state.phase='ready';if(current===id)refreshDownload();
    triggerDownload(t,blob);toast('Audio ready · '+readableSize(blob.size));
  }catch(error){state.phase='error';if(current===id)refreshDownload();toast('Audio download failed. Please retry.')}
}
function triggerDownload(t,blob){const url=URL.createObjectURL(blob),a=document.createElement('a');let ext=t.file?.name?.split('.').pop()||'mp3';a.href=url;a.download=t.title.replace(/[\/:*?"<>|]/g,'_')+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
$('liveDownload').addEventListener('click',()=>downloadTrack(current));
function splitConfirm(title,desc,actionText,confirm){
  openModal(modalHead(title)+'<p class="modal-desc">'+esc(desc)+'</p><div class="split-shell" id="splitShell"><div class="split-bridge" aria-hidden="true"></div><div class="split-choices"><button class="optical split-cancel" data-action="closeModal">Cancel</button><button class="optical split-confirm" id="splitConfirm">'+esc(actionText)+'</button></div><div class="optical split-success"><span data-icon="check"></span> Done</div></div>');
  const el=$('splitShell');requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('separated')));
  $('splitConfirm').addEventListener('click',()=>{confirm();el.classList.remove('separated');el.classList.add('complete');setTimeout(closeModal,650)},{once:true});
}
function openModal(html){$('modalContent').innerHTML=html;fillIcons($('modalContent'));if(!$('modal').open)$('modal').showModal()}
function modalHead(t){return '<div class="modal-head"><h2>'+esc(t)+'</h2><button class="iconbtn" data-action="closeModal" aria-label="Close" data-icon="x"></button></div>'}
function closeModal(){if($('modal').open)$('modal').close()}
function newPlaylist(addId=null){openModal(modalHead('Create a playlist')+'<form id="playlistForm"><input class="modal-input" name="name" placeholder="Playlist name" maxlength="55" required autofocus><div class="modal-actions" style="margin-top:15px"><button type="button" class="secondary" data-action="closeModal">Cancel</button><button type="submit" class="primary">Create</button></div></form>');$('playlistForm').onsubmit=e=>{e.preventDefault();let name=e.target.elements.name.value.trim();if(!name)return;let p={id:crypto.randomUUID?.()||Date.now().toString(),name,ids:addId?[addId]:[]};playlists.push(p);save('playlists',playlists);closeModal();renderSidebar();if(!addId)go('playlist:'+p.id);else toast('Added to '+p.name)}}
function addToPlaylist(id){if(!find(id))return;openModal(modalHead('Add to playlist')+'<div class="modal-list"><button class="modal-option" data-new-playlist="'+id+'"><span data-icon="plus"></span> Create a new playlist</button>'+playlists.map(p=>'<button class="modal-option" data-add-to="'+p.id+'" data-song="'+id+'"><span data-icon="music"></span>'+esc(p.name)+(p.ids.includes(id)?' · Added':'')+'</button>').join('')+'</div>')}
function options(id){const t=find(id);if(!t)return;const playlist=view.startsWith('playlist:')?playlists.find(p=>'playlist:'+p.id===view):null;openModal(modalHead(t.title)+'<p class="modal-desc">'+esc(t.artist)+'</p><div class="modal-list"><button class="modal-option" data-action="playModal" data-song="'+id+'"><span data-icon="play"></span>Play now</button><button class="modal-option" data-download="'+id+'"><span data-icon="download"></span>Download audio</button><button class="modal-option" data-queue="'+id+'"><span data-icon="queue"></span>Add to queue</button><button class="modal-option" data-add-playlist="'+id+'"><span data-icon="listPlus"></span>Add to playlist</button><button class="modal-option" data-like-modal="'+id+'"><span data-icon="heart"></span>'+(liked.has(id)?'Remove from liked songs':'Like song')+'</button>'+(playlist?'<button class="modal-option danger" data-remove-playlist="'+playlist.id+'" data-song="'+id+'"><span data-icon="trash"></span>Remove from this playlist</button>':'')+'</div>')}
function playlistEdit(del=false){const p=playlists.find(x=>'playlist:'+x.id===view);if(!p)return;if(del){splitConfirm('Delete playlist?','This removes the playlist, not your audio files.','Delete',()=>{playlists=playlists.filter(x=>x.id!==p.id);save('playlists',playlists);renderSidebar();go('library');toast('Playlist deleted')});return}openModal(modalHead(del?'Delete playlist?':'Rename playlist')+(del?'<p class="modal-desc">This removes the playlist, not your audio files.</p><div class="modal-actions"><button class="secondary" data-action="closeModal">Cancel</button><button class="primary" data-confirm-delete="'+p.id+'">Delete</button></div>':'<form id="renameForm"><input class="modal-input" name="name" maxlength="55" value="'+esc(p.name)+'" required><div class="modal-actions" style="margin-top:15px"><button class="primary" type="submit">Save</button></div></form>'));if(!del)$('renameForm').onsubmit=e=>{e.preventDefault();const name=e.target.elements.name.value.trim();if(name){p.name=name;save('playlists',playlists);closeModal();renderSidebar();render();toast('Playlist renamed')}}}
function profile(){openModal(modalHead('Your profile')+'<p class="modal-desc">Personalize your SoundWave experience. Your data stays on this device.</p><form id="profileForm"><input class="modal-input" name="name" value="'+esc(username)+'" maxlength="35" required><div class="modal-actions" style="margin-top:15px"><button class="primary" type="submit">Save name</button></div></form>');$('profileForm').onsubmit=e=>{e.preventDefault();username=e.target.elements.name.value.trim()||'Listener';save('name',username);$('profileBtn').textContent=username[0].toUpperCase();render();closeModal()}}
function dbOpen(){return new Promise((resolve,reject)=>{const req=indexedDB.open('soundwave-library',1);req.onupgradeneeded=()=>req.result.createObjectStore('songs',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function loadImports(){try{const db=await dbOpen(),tx=db.transaction('songs','readonly'),req=tx.objectStore('songs').getAll();req.onsuccess=()=>{imports=req.result.map(r=>({...r,src:URL.createObjectURL(r.file)}));render();renderSidebar()};tx.oncomplete=()=>db.close()}catch{}}
async function importFiles(files){if(!files.length)return;let added=0;for(const file of files){if(!file.type.startsWith('audio/')&&!/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(file.name))continue;const record={id:'local-'+(crypto.randomUUID?.()||Date.now()+'-'+Math.random()),title:file.name.replace(/\.[^.]+$/,''),artist:'Local audio',mood:'Imported',art:'local',dur:0,file};let t={...record,src:URL.createObjectURL(file)};imports.push(t);const probe=new Audio();probe.preload='metadata';probe.onloadedmetadata=()=>{t.dur=record.dur=Number.isFinite(probe.duration)?probe.duration:0;render();try{storeImport(record)}catch{}};probe.src=t.src;try{await storeImport(record)}catch{}added++}if(added){go('library');toast(added+' song'+(added>1?'s':'')+' imported')}else toast('No supported audio files selected')}
async function storeImport(record){try{const db=await dbOpen();await new Promise((resolve,reject)=>{const tx=db.transaction('songs','readwrite');tx.objectStore('songs').put(record);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});db.close()}catch{}}
document.addEventListener('click',e=>{
const b=e.target.closest('button,a,[data-track]');if(!b)return;const d=b.dataset;
if(d.view!==undefined){e.preventDefault();if(d.view==='explore')mood='All';if(d.view!=='search'){$('searchInput').value='';search=''}go(d.view);return}
if(d.like!==undefined){e.stopPropagation();like(d.like);return}
if(d.menu!==undefined){options(d.menu);return}
if(d.playTrack!==undefined){selectTrack(d.playTrack);return}
if(d.mood!==undefined){mood=d.mood;go('explore');return}
if(d.playMood!==undefined){const li=tracks().filter(t=>t.mood===d.playMood);if(li.length)selectTrack(li[0].id,li);return}
if(d.playSet!==undefined){let li=d.playSet==='liked'?tracks().filter(t=>liked.has(t.id)):activeTracks(playlists.find(p=>'playlist:'+p.id===d.playSet)?.ids||[]);if(li.length)selectTrack(li[0].id,li);return}
if(d.removeQueue!==undefined){queue=queue.filter(x=>x!==d.removeQueue);queueRender();return}
if(d.download!==undefined){closeModal();downloadTrack(d.download);return}
if(d.queue!==undefined){queue.push(d.queue);queueRender();closeModal();toast('Added to queue');return}
if(d.addPlaylist!==undefined){addToPlaylist(d.addPlaylist);return}
if(d.newPlaylist!==undefined){newPlaylist(d.newPlaylist);return}
if(d.addTo!==undefined){let p=playlists.find(p=>p.id===d.addTo);if(p&&!p.ids.includes(d.song)){p.ids.push(d.song);save('playlists',playlists);renderSidebar();render();toast('Added to '+p.name)}else toast('Already in playlist');closeModal();return}
if(d.removePlaylist!==undefined){let p=playlists.find(p=>p.id===d.removePlaylist);if(p){p.ids=p.ids.filter(x=>x!==d.song);save('playlists',playlists);renderSidebar();render();toast('Removed from playlist')}closeModal();return}
if(d.likeModal!==undefined){like(d.likeModal);closeModal();return}
if(d.confirmDelete!==undefined){playlists=playlists.filter(p=>p.id!==d.confirmDelete);save('playlists',playlists);closeModal();renderSidebar();go('library');toast('Playlist deleted');return}
if(d.action!==undefined){switch(d.action){case'play':toggle();break;case'next':next();break;case'previous':previous();break;case'like':like(current);break;case'shuffle':shuffle=!shuffle;all('[data-action="shuffle"]').forEach(b=>{b.classList.toggle('active',shuffle);b.setAttribute('aria-pressed',shuffle)});toast(shuffle?'Shuffle on':'Shuffle off');break;case'repeat':repeat=!repeat;audio.loop=repeat;all('[data-action="repeat"]').forEach(b=>{b.classList.toggle('active',repeat);b.setAttribute('aria-pressed',repeat)});toast(repeat?'Repeat track on':'Repeat off');break;case'mute':mute();break;case'addPlaylist':addToPlaylist(current);break;case'import':$('audioFiles').click();break;case'newPlaylist':newPlaylist();break;case'closeModal':closeModal();break;case'playModal':selectTrack(d.song);closeModal();break;case'renamePlaylist':playlistEdit();break;case'deletePlaylist':playlistEdit(true);break;case'explore':go('explore');break}return}
if(d.track!==undefined){selectTrack(d.track);return}
});
$('searchInput').addEventListener('input',e=>{search=e.target.value;if(view!=='search')go('search',{scroll:false});else render()});
$('createPlaylist').onclick=()=>newPlaylist();$('importBtn').onclick=()=>$('audioFiles').click();$('audioFiles').onchange=e=>{importFiles([...e.target.files]);e.target.value=''};
$('nowLike').onclick=()=>like(current);$('nowMenu').onclick=()=>options(current);$('clearQueue').onclick=()=>{if(!queue.length){toast('Queue is already empty');return}splitConfirm('Clear queue?','Remove all upcoming songs from your listening queue.','Clear',()=>{queue=[];queueRender();toast('Queue cleared')})};$('queueBtn').onclick=()=>togglePanel(true);$('expandPlayer').onclick=()=>togglePanel(true);$('expandDesktop').onclick=()=>togglePanel();$('closePanel').onclick=()=>togglePanel(false);$('profileBtn').onclick=profile;
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))closeModal()});
audio.addEventListener('timeupdate',progress);audio.addEventListener('loadedmetadata',()=>{let t=find(current);if(t&&Number.isFinite(audio.duration))t.dur=audio.duration;progress()});audio.addEventListener('play',syncPlay);audio.addEventListener('pause',syncPlay);audio.addEventListener('ended',()=>{syncPlay();if(!repeat)next()});audio.addEventListener('error',()=>{if(audio.getAttribute('src'))toast('This audio file could not be loaded.')});
for(const id of ['seek','panelSeek'])$(id).addEventListener('input',e=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(e.target.value)/1000*audio.duration;progress()});$('volume').addEventListener('input',e=>{audio.volume=Number(e.target.value)/100;audio.muted=false;save('volume',audio.volume);range($('volume'),e.target.value,100);all('[data-action="mute"]').forEach(b=>b.innerHTML=icon('volume'))});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();go('search');$('searchInput').focus();return}if(e.target.matches('input,textarea,button,a')||e.target.isContentEditable||$('modal').open)return;if(e.code==='Space'){e.preventDefault();toggle()}else if(e.key==='ArrowRight'&&audio.duration)audio.currentTime=Math.min(audio.duration,audio.currentTime+5);else if(e.key==='ArrowLeft')audio.currentTime=Math.max(0,audio.currentTime-5);else if(e.key==='Enter'&&e.target.dataset.track)selectTrack(e.target.dataset.track)});
for(let i=0;i<45;i++){const el=document.createElement('i');el.style.setProperty('--h',5+Math.floor(Math.random()*20)+'px');el.style.setProperty('--d',(-Math.random()*1.2)+'s');$('wave').append(el)}
$('profileBtn').textContent=username[0]?.toUpperCase()||'J';fillIcons();range($('volume'),audio.volume*100,100);renderSidebar();setSource(current);render();loadImports();
})();
