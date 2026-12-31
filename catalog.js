'use strict';
const $=id=>document.getElementById(id);
const choices=(obj,val)=>Object.entries(obj).map(([k,name])=>`<option value="${k}" ${k===val?'selected':''}>${name}</option>`).join('');
const seg=(key,obj,val,label)=>`<div class="seg" role="group" aria-label="${label}">${Object.entries(obj).map(([k,name])=>`<button data-option="${key}" data-val="${k}" aria-pressed="${k===val}">${name}</button>`).join('')}</div>`;
const screenNames={
  compare:['見本一覧','gallery','ヘッダーのデザイン','配置を01-Aに固定した5案です。メニューを選ぶと、全案の現在地が変わります。'],
  pair:['2案を比較','compare','本文と見比べる','2つの見本に同じ内容を表示します。前回の01-Aも選べます。'],
  sources:['調査ノート','note','ヘッダーの見た目を比べる','小説・漫画、公共機関、技術メディアの9サイトと、3つのデザインシステムを調査しました。']
};
const defaults={width:1280,lang:'ja',role:'guest',series:'yes',active:'story',state:'idle',size:'fit',privacy:false,book:'0'};
const zooms={fit:'全体',real:'原寸'};
const modes={idle:'通常',hover:'ホバー',focus:'フォーカス',press:'押下'};
const reader=$('reader'),langMenu=$('language');
let s={...defaults},pair=['A','D'],page='compare',stats;
let pendingWidth=0,dialogId='',zoom='fit',drawer=null,langOpener=null,returnButton=null,timer,readerPosition=0;
const menuIds=Object.fromEntries(ids.map(id=>[id,(id==='O'?'':id+'　')+designs[id].name]));
const presetList=[['390','390'],['1100','1100'],['1101','1101'],['1280','1280'],['1440','1440'],['device','端末幅']];
const notice=message=>{clearTimeout(timer);$('status').textContent=message;timer=setTimeout(()=>$('status').textContent='',2800)};
function clampWidth(n){return Math.max(320,Math.min(1920,Math.round(Number(n)||1280)))}
function cleanState(){
  if(s.series==='no'&&domain.includes(s.active))s.active='series';
  if(s.role==='guest'){
    s.privacy=false;
    if(s.active==='admin')s.active='home';
  }
}
function route(target=page,params={}){
  const q=new URLSearchParams();
  for(const k in defaults)if(s[k]!==defaults[k])q.set(k,s[k]);
  if(pair.join(',')!=='A,D')q.set('ids',pair.join(','));
  for(const [k,v] of Object.entries(params))if(v)q.set(k,v);else q.delete(k);
  return '#'+target+(q.toString()?'?'+q.toString().replaceAll('%2C',','):'');
}
function syncURL(){
  if(location.hash!==route())history.replaceState(null,'',route());
  document.querySelectorAll('[data-page]').forEach(a=>a.href=route(a.dataset.page));
}
function readURL(){
  if(reader.open)reader.close();
  const [dest,data]=location.hash.slice(1).split('?');
  page=Object.hasOwn(screenNames,dest)?dest:'compare';
  const q=new URLSearchParams(data||'');
  const val=(k,values)=>values.includes(q.get(k))?q.get(k):defaults[k];
  const found=[...new Set((q.get('ids')||'').split(',').filter(id=>ids.includes(id)))];
  pair=found.length>=2?found.slice(0,2):['A','D'];
  s={width:clampWidth(q.get('width')),lang:val('lang',['ja','en']),role:val('role',['guest','author']),
    series:val('series',['yes','no']),active:val('active',[...primary,'find','admin']),state:val('state',Object.keys(modes)),
    size:val('size',Object.keys(zooms)),privacy:q.get('privacy')==='true',book:val('book',['0','1'])};
  cleanState();render();window.scrollTo(0,0);
  if(ids.includes(q.get('item'))&&page==='compare')document.getElementById('card-'+q.get('item'))?.scrollIntoView({block:'center'});
}
function header(){
  $('tabs').innerHTML=Object.entries(screenNames).map(([p,[title,icon]])=>`<a href="${route(p)}" data-page="${p}" ${p===page?'aria-current="page"':''}>${ic(icon,17)}${title}</a>`).join('');
  $('title').textContent=screenNames[page][2];
  $('lead').textContent=screenNames[page][3];
  $('controls').hidden=page==='sources';
  $('reset').hidden=page==='sources';
  document.title=screenNames[page][2]+' ｜ Eternalia Sandbox';
}
function controls(){
  const mobile=smallScreen(s.width);
  $('num').value=$('slider').value=s.width;
  $('currentWidth').textContent=s.width+'px';
  $('device').innerHTML=ic(mobile?'mobile':'pc',18);
  $('presets').innerHTML=presetList.map(([k,n])=>`<button data-preset="${k}" aria-pressed="${String(s.width)===k}">${n}</button>`).join('');
  $('sizing').innerHTML=seg('size',zooms,s.size,'見本の表示倍率');
  $('interaction').innerHTML=mobile?'<button data-preset="1280" class="quiet">PCの01-Aに戻す</button>':
    `<span class="legend">${ic('motion',15)}${label(s,probe(s))}</span>${seg('state',modes,s.state,'操作状態の見本')}`;
  const setting=(k,name,obj)=>`<div class="setting"><span class="legend">${name}</span>${seg(k,obj,s[k],name)}</div>`;
  const select=(k,name,obj)=>`<label class="setting">${name}<select data-select="${k}">${choices(obj,s[k])}</select></label>`;
  $('options').innerHTML=setting('lang','言語',{ja:'日本語',en:'English'})+setting('role','利用者',{guest:'読者',author:'作者'})+
    select('series','シリーズ',{yes:'選択済み',no:'未選択'})+
    select('active','現在地',Object.fromEntries([...primary,'find',...(s.role==='author'?['admin']:[])].filter(k=>s.series==='yes'||!domain.includes(k)).map(k=>[k,label(s,k)])));
}
// A narrow gallery always includes a legible slice of the same desktop row.
function scale(node){
  if(!node||!node.isConnected||!node.clientWidth)return;
  const holder=node.firstElementChild,demo=holder.firstElementChild;
  const full=!!node.closest('dialog'),mobile=smallScreen(s.width);
  const miniature=node.closest('.card')?.querySelector('.miniature');
  const double=!!miniature&&node.clientWidth<875&&s.size==='fit';
  const fit=(full?zoom:s.size)==='fit'&&!double;
  const factor=fit?Math.min(1,node.clientWidth/demo.offsetWidth,s.width/demo.offsetWidth):1;
  const h=full?Math.max(180,node.clientHeight):mobile?420:demo.querySelector('.bar').offsetHeight*factor+(node.classList.contains('reading')?172:0);
  holder.style.width=Math.ceil(demo.offsetWidth*factor)+'px';
  holder.style.height=Math.ceil(h)+'px';
  if(node.classList.contains('reading'))demo.style.height=h/factor+'px';
  const wide=holder.offsetWidth>node.clientWidth+1;
  if(wide){node.tabIndex=0;node.setAttribute('aria-label','原寸の見本。横にスクロールできます')}else node.removeAttribute('tabindex');
  demo.style.transform='scale('+factor+')';
  if(miniature){
    miniature.hidden=!double;
    if(double){
      const mini=miniature.firstElementChild,ratio=miniature.clientWidth/demo.offsetWidth;
      mini.style.transform='scale('+ratio+')';
      miniature.style.height=Math.ceil(mini.offsetHeight*ratio)+'px';
    }
  }
  const book=demo.querySelector('.book');
  if(book){
    book.style.width=wide?node.clientWidth+'px':'';
    book.classList.toggle('slice',wide);
  }
  if(wide&&!mobile&&node.dataset.initial!==String(node.clientWidth)){
    const main=demo.querySelector('.item[aria-current]')||demo.querySelector('.nav .item');
    const offset=el=>el.getBoundingClientRect().left-demo.getBoundingClientRect().left;
    const first=demo.querySelector('[data-act="story"]'),last=demo.querySelector('[data-act="time"]');
    const groupWidth=offset(last)+last.offsetWidth-offset(first);
    let start=offset(main)-(node.clientWidth-main.offsetWidth)*.4;
    if(domain.includes(s.active)){
      if(groupWidth+6<node.clientWidth&&groupWidth>node.clientWidth*.72)start=offset(first)-(node.clientWidth-groupWidth)/2;
      else if(groupWidth+6>=node.clientWidth){
        start=offset(first)-10;
        if(offset(main)+main.offsetWidth-start>node.clientWidth-4)start=offset(last)+last.offsetWidth-node.clientWidth+10;
      }
    }
    node.scrollLeft=Math.max(0,Math.round(start));
    node.dataset.initial=String(node.clientWidth);
  }
  pinText(node);
  if(full&&$('scaleValue'))$('scaleValue').textContent=Math.round(factor*100)+'%';
}
function pinText(node){
  const book=node.querySelector('.book');
  if(book)book.style.marginLeft=book.classList.contains('slice')?node.scrollLeft+'px':'';
}
const sizeObserver=new ResizeObserver(entries=>entries.forEach(e=>scale(e.target)));
const watch=root=>root.querySelectorAll('.window').forEach(node=>{scale(node);sizeObserver.observe(node)});
const unwatch=root=>root.querySelectorAll('.window').forEach(node=>sizeObserver.unobserve(node));
function replacePair(index,id){
  const p=pair.slice();if(id===p[1-index])p.reverse();else p[index]=id;
  return p;
}
// WCAG relative luminance of the actual two colors in each pair.
function contrast(a,b){
  const y=hex=>hex.slice(1).match(/../g).reduce((sum,channel,i)=>{
    const v=parseInt(channel,16)/255;
    return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4));
  },0);
  const values=[y(a),y(b)];
  return ((Math.max(...values)+.05)/(Math.min(...values)+.05)).toFixed(2);
}
function colorPairs(id){
  const barNode=$('card-'+id).querySelector('.window .bar');
  const style=getComputedStyle(barNode);
  const color=key=>{
    const hex=style.getPropertyValue('--'+key).trim().toUpperCase();
    return hex.length===4?hex.replace(/[0-9A-F]/g,c=>c+c):hex;
  };
  const pairs=[['通常','surface','text']];
  if(!smallScreen(s.width)){
    const current={A:['current-bg','current-fg'],B:['current-bg','current-fg'],C:['surface','text'],D:['surface','current-fg'],E:['current-bg','text'],O:['surface','text']};
    pairs.push(['現在地',...current[id]],['ホバー','over','over-ink'],['押下','press','press-ink']);
  }
  return pairs.map(([name,back,ink])=>{
    const bg=color(back),fg=color(ink);
    return `<span><b style="background:${bg};color:${fg}">${name}</b>${bg} ／ ${fg}　${contrast(bg,fg)}:1</span>`;
  }).join('');
}
const siteLink=k=>{
  const [title,url]=(examples[k]||guides[k]);
  return `<a class="external" href="${url}" target="_blank" rel="noopener noreferrer">${title} ${ic('out',12)}</a>`;
};
function notes(id){
  const d=designs[id];
  return `<div class="notes"><div class="palette"><h3>${smallScreen(s.width)?'ヘッダー':'メニューの文字'}の配色　<span>背景 ／ 文字　コントラスト比</span></h3><div data-colors="${id}"></div></div><div><h3>デザインの狙い</h3><p>${d.why}</p></div><div><h3>見比べるポイント</h3><p>${d.cost}</p></div>
    <div><h3>標準幅での指定</h3><p>${d.spec}</p></div>${d.refs.length?`<div><h3>参考にした表現</h3><div class="links">${d.refs.map(siteLink).join('')}</div></div>`:''}</div>`;
}
function card(id,index=-1){
  const d=designs[id],mobile=smallScreen(s.width),metric=stats[id];
  const mini=mobile?'':`<div class="miniature" aria-hidden="true" inert hidden><div class="demo" lang="${s.lang}" style="${artStyle(s,s.width)};--row-max:${Math.max(1260,metric.need)}px;width:${Math.max(s.width,metric.need)}px">${bar(id,s,metric.density)}</div></div>`;
  const label=index<0?`<h2><span class="letter">${id}</span>${d.name}</h2>`:
    `<select data-index="${index}" aria-label="${index?'下':'上'}の案">${choices(menuIds,id)}</select>`;
  const badge=id==='O'?'比較用':['D','E'].includes(id)?'配色変更':'空色を維持';
  return `<section class="card" id="card-${id}" data-style="${id}">
    <div class="row-title">${label}<span class="tag">${badge}</span>
      <span class="one-liner">${d.headline}</span>
      <div class="row-actions"><button class="note-btn" data-info="${id}" aria-expanded="false" aria-controls="notes-${id}">設計意図 ${ic('down',12)}</button>
      <button class="read-btn" data-read="${id}">${ic('open',14)}読書画面</button></div>
    </div>
    <div class="stage">${mini}${sample(id,s,stats)}</div>
    ${metric.need>s.width?`<p class="warn">この条件では一列に ${metric.need}px 必要です。${s.size==='fit'?'全体を縮小して表示します。':'右へスクロールできます。'}</p>`:''}
    <div id="notes-${id}" hidden>${notes(id)}</div>
  </section>`;
}
function gallery(){
  const compared=page==='pair',mobile=smallScreen(s.width);
  const info=mobile?'1100px以下は左右のメニューを開いて確認できます。':
    `<span class="small-tip">${ic('swipe',14)}${s.size==='fit'?'上は全体、下は原寸。横にスワイプできます。':'原寸で左右にスワイプできます。'}</span>`;
  const top=compared?`<div class="pairbar"><span>${mobile?'モバイル表示':'同じ本文で比較'}</span><button data-swap class="quiet">${ic('switch',14)}上下を入れ替え</button></div>`:'';
  return `<div class="gallery ${compared?'duo':''}"><div class="tips">${info}${s.series==='no'?'<span>取り消し線の4項目はシリーズ選択後に利用できます。</span>':''}</div>
    ${top}${(compared?pair:previews).map((id,i)=>card(id,compared?i:-1)).join('')}
    <div class="after"><p>${mobile?'左右のメニューは共通です。':'A～Cは既定の空色。DとEはヘッダーの背景も変える試案です。'}<br>見本の書体は端末の標準、アイコンはBootstrap Iconsを使用しています。</p>
    <a class="next-page" href="${route(compared?'compare':'pair')}">${compared?'全案を見る':'2案を本文と比較'} ${ic('arrow',16)}</a></div></div>`;
}
function research(){
  const rows=Object.entries(examples).map(([key,[,,word,metric,observed,interpret]])=>{
    const related=previews.filter(i=>designs[i].refs.includes(key));
    const samples=related.map(id=>`<a class="letter" aria-label="${id}案の見本" href="${route('compare',{item:id,width:1280})}">${id}</a>`).join('');
    const detail=key==='digital'?'<span>一般の方</span>':key==='zenn'?'<small>Timeline</small>':key==='kaku'?'<b>新規登録</b>':key==='novema'?'<b>ログイン</b>':key==='novelup'?'<b>新規登録</b>':key==='jump'?'<b>購読</b>':key==='qiita'?'<b>Login</b>':'';
    return `<tr><th scope="row">${siteLink(key)}<div class="swatch ${key}" aria-hidden="true"><strong>${key==='ichigo'?ic('search',14):''}${word}</strong>${detail}</div><small>${word}　${metric}</small></th>
      <td>${observed}</td><td><p>${interpret}</p><div class="related">${samples}</div></td></tr>`;
  }).join('');
  return `<section class="research"><div class="method"><b>見た目の観察と実測</b><p>公開トップのPC表示を確認し、対象リンクの文字サイズと太さをブラウザーの計算値から採取。数値はCSS pxとfont-weightです。図は比較した特徴だけを描いた模式図で、文字や色、間隔は一部簡略化しています。</p></div>
    <table><thead><tr><th scope="col">参照先と文字の指定</th><th scope="col">実際の画面で見えた違い</th><th scope="col">今回の案への応用</th></tr></thead><tbody>${rows}</tbody></table>
    <h2>操作状態の設計に使った資料</h2>${Object.entries(guides).map(([key,g])=>`<div class="guide">${siteLink(key)}<p>${g[2]}</p></div>`).join('')}
    <p class="method">各社の色や書体をそのまま当てはめず、Eternaliaの配色と端末の標準書体で試作しました。しおりの切り込みや菱形は今回の提案です。</p>
    <a class="next-page" href="${route('compare')}">見本一覧に戻る ${ic('arrow',15)}</a></section>`;
}
function paintContent(){
  const content=$('content');
  const open=[...content.querySelectorAll('[data-info][aria-expanded="true"]')].map(x=>x.dataset.info);
  unwatch(content);
  if(page==='sources')content.innerHTML=research();
  else{
    stats=measure(s);
    content.innerHTML=gallery();
    for(const row of content.querySelectorAll('[data-colors]'))row.innerHTML=colorPairs(row.dataset.colors);
    for(const id of open){
      const btn=content.querySelector('[data-info="'+id+'"]');
      if(btn){btn.setAttribute('aria-expanded','true');$(btn.getAttribute('aria-controls')).hidden=false}
    }
    watch(content);
  }
}
function render(complete=true){
  closeLang(false);closeDrawer(false);
  cleanState();
  if(complete)header();
  if(page!=='sources')controls();
  paintContent();syncURL();
  if(reader.open)drawReader();
}
function focusTarget(node){if(node&&!node.disabled)node.focus({preventScroll:true})}
function drawReader(onlyWindow=false){
  closeLang(false);closeDrawer(false);
  unwatch(reader);

  const frame=sample(dialogId,s,stats,true);
  if(!onlyWindow){
    reader.innerHTML=`<div class="reader-head"><h2 id="readerTitle">読書画面</h2>
      <select aria-label="読書画面の案" id="readerSelect">${choices(menuIds,dialogId)}</select>
      <button class="quiet" data-close>${ic('x',18)}閉じる</button>
      </div><div class="reader-controls">
      <label><span id="sizeValue">${s.width} px</span><input type="range" id="readerWidth" aria-label="読書画面の幅" min="320" max="1920" value="${s.width}"></label>
      <span id="summary"></span><div class="spec"><span id="scaleValue"></span>${seg('zoom',zooms,zoom,'読書画面の倍率')}</div></div>${frame}`;
  }else reader.querySelector('.window').outerHTML=frame;
  $('summary').textContent=smallScreen(s.width)?'左右のメニュー':'高さ '+stats[dialogId].height+' px';
  $('sizeValue').textContent=s.width+' px';
  watch(reader);reader.querySelector('.book').scrollTop=readerPosition;
}
function showReader(id){
  dialogId=id;zoom=innerWidthPx()<875&&!smallScreen(s.width)?'real':s.size;readerPosition=0;
  closeDrawer(false);closeLang(false);
  returnButton=document.querySelector('[data-read="'+id+'"]');
  reader.showModal();drawReader();focusTarget(reader.querySelector('[data-close]'));
}
reader.addEventListener('close',()=>{
  closeLang(false);closeDrawer(false);unwatch(reader);reader.replaceChildren();
  focusTarget(document.querySelector('[data-read="'+dialogId+'"]')||returnButton||document.querySelector('[data-read]'));
});
reader.addEventListener('cancel',e=>{
  if(!langMenu.hidden||drawer){e.preventDefault();if(!langMenu.hidden)closeLang();else closeDrawer()}
});
function closeLang(restore=true){
  if(langMenu.hidden)return;
  langMenu.hidden=true;langMenu.replaceChildren();
  langOpener?.setAttribute('aria-expanded','false');
  if(restore)focusTarget(langOpener);langOpener=null;
  document.body.append(langMenu);
}
function openLang(btn){
  const replace=langOpener===btn;
  closeLang(false);closeDrawer(false);
  if(replace)return;
  langOpener=btn;
  (reader.open?reader:document.body).append(langMenu);
  langMenu.hidden=false;
  langMenu.innerHTML=`<button data-lang="ja" lang="ja" aria-pressed="${s.lang==='ja'}">日本語 ${s.lang==='ja'?ic('check'):''}</button>
    <button data-lang="en" lang="en" aria-pressed="${s.lang==='en'}">English ${s.lang==='en'?ic('check'):''}</button>`;
  btn.setAttribute('aria-expanded','true');
  const r=btn.getBoundingClientRect(),w=langMenu.offsetWidth,h=langMenu.offsetHeight;
  langMenu.style.left=Math.min(innerWidthPx()-w-8,Math.max(8,r.right-w))+'px';
  langMenu.style.top=Math.max(8,r.bottom+h+8<=window.innerHeight?r.bottom+4:r.top-h-4)+'px';
  focusTarget(langMenu.querySelector('[aria-pressed=true]'));
}
function innerWidthPx(){return document.documentElement.clientWidth}
function closeDrawer(restore=true){
  if(!drawer)return;
  const {demo,opener}=drawer;
  demo.querySelector('.shade')?.remove();
  demo.querySelector('.book').inert=false;
  opener.innerHTML=ic('menu',22);opener.setAttribute('aria-expanded','false');
  const txt=label(s,opener.dataset.act);
  opener.setAttribute('aria-label',txt);opener.title=txt;
  drawer=null;if(restore)focusTarget(opener);
}
function toggleDrawer(btn){
  const key=btn.dataset.act,demo=btn.closest('.demo'),same=drawer?.opener===btn;
  closeDrawer(false);closeLang(false);
  if(same)return;
  drawer={opener:btn,demo};
  btn.innerHTML=ic('x',22);btn.setAttribute('aria-expanded','true');
  const text=L(s,label(s,key)+'を閉じる','Close '+label(s,key));
  btn.setAttribute('aria-label',text);btn.title=text;
  demo.querySelector('.book').inert=true;
  demo.insertAdjacentHTML('beforeend',drawerContent(key,s));
  focusTarget(demo.querySelector('.drawer button:enabled')||btn);
}
function act(btn){
  const key=btn.dataset.act;
  if(key==='main'||key==='updates')return toggleDrawer(btn);
  if(key==='locale')return openLang(btn);
  const node=btn.closest('.window'),id=node.dataset.id;
  const restore=drawer?drawer.opener.dataset.act:key;
  if(key==='choose'){s.series='yes';s.active='story';s.book=btn.dataset.book||'0'}
  else if(key==='account')s.role='author';
  else if(key==='leave')s.role='guest';
  else if([...primary,'find','admin'].includes(key))s.active=key;
  readerPosition=0;
  const oldScroll=node.scrollLeft;
  const oldPositions=new Map([...document.querySelectorAll('#content .window')].map(el=>[el.dataset.id,el.scrollLeft]));
  render(false);
  if(!reader.open&&s.size==='real')document.querySelectorAll('#content .window').forEach(el=>el.scrollLeft=oldPositions.get(el.dataset.id)||0);
  const next=(reader.open?reader:$('content')).querySelector('.window[data-id="'+id+'"]');
  if(next){
    if((reader.open?zoom:s.size)==='real')next.scrollLeft=oldScroll;
    pinText(next);
    const target=next.querySelector('.query input')||next.querySelector('[data-act="'+restore+'"]')||next.querySelector('[data-act="'+(s.role==='author'?'admin':'account')+'"]')||next.querySelector('.brand');
    focusTarget(target);
  }
}
function setWidth(value){
  const w=clampWidth(value);if(w===s.width){$('num').value=w;return}
  const changed=smallScreen(w)!==smallScreen(s.width);$('currentWidth').textContent=w+'px';
  s.width=w;closeLang(false);closeDrawer(false);paintContent();
  if(changed)controls();
  else{
    $('num').value=w;$('slider').value=w;
    document.querySelectorAll('#presets button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.preset===String(w))));
  }
  if(reader.open){
    drawReader(true);
  }
  syncURL();
}
function chooseOption(k,val){
  if(reader.open)readerPosition=reader.querySelector('.book')?.scrollTop||0;
  if(k==='zoom')zoom=val;
  else {
    s[k]=val;
    if(k==='series'){s.active=val==='yes'?'story':'series';s.book='0'}
  }
  render(false);
  const owner=reader.open?reader:document;
  focusTarget(owner.querySelector('[data-option="'+k+'"][data-val="'+val+'"]')||owner.querySelector('[data-select="'+k+'"]'));
}
async function copyUrl(){
  try{
    await navigator.clipboard.writeText(location.href);
    notice('比較条件を含むリンクをコピーしました');
  }catch{window.prompt('このリンクをコピーしてください',location.href)}
}
document.addEventListener('click',e=>{
  const target=e.target;
  if(target===reader){reader.close();return}
  if(target.classList.contains('shade')){closeDrawer();return}
  const btn=target.closest('button');
  if(!btn||btn.disabled)return;
  const d=btn.dataset;
  if(d.act)return act(btn);
  if(d.option)return chooseOption(d.option,d.val);
  if(d.lang){
    const id=langOpener.closest('.window').dataset.id;
    closeLang(false);chooseOption('lang',d.lang);
    focusTarget((reader.open?reader:document).querySelector('[data-id="'+id+'"] [data-act="locale"]'));return;
  }
  if(d.preset){setWidth(d.preset==='device'?innerWidthPx():d.preset);focusTarget(document.querySelector('#presets [data-preset="'+d.preset+'"]'));return}
  if(d.read)return showReader(d.read);
  if('close'in d){reader.close();return}
  if('swap'in d){pair.reverse();render(false);focusTarget(document.querySelector('[data-swap]'));return}
  if(d.info||btn.id==='tune'){
    const panel=$(btn.getAttribute('aria-controls'));
    panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));return;
  }
  if(btn.id==='copy')return copyUrl();
  if(btn.id==='reset'){s={...defaults};pair=['A','D'];render(false);notice('表示条件を初期値に戻しました')}
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='num')return setWidth(el.value);
  if(el.id==='readerSelect'){
    readerPosition=reader.querySelector('.book').scrollTop;dialogId=el.value;drawReader(true);return;
  }
  if(el.dataset.select)return chooseOption(el.dataset.select,el.value);
  if(el.dataset.index!==undefined){
    pair=replacePair(Number(el.dataset.index),el.value);render(false);
    focusTarget(document.querySelector('[data-index="'+el.dataset.index+'"]'));return;
  }
  if(el.matches('[data-private]')){
    s.privacy=el.checked;
    document.querySelectorAll('[data-private]').forEach(x=>x.checked=s.privacy);
    document.querySelectorAll('.book').forEach(b=>{const y=b.scrollTop;b.innerHTML=bodyText(s);b.scrollTop=y});
    syncURL();
  }
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='slider'||el.id==='readerWidth'){
    if(!pendingWidth)pendingWidth=requestAnimationFrame(()=>{pendingWidth=0;if(el.isConnected)setWidth(el.value)});
  }
  if(el.closest('.query')){
    const results=el.closest('article').querySelector('.results');
    let found=0;
    for(const btn of results.querySelectorAll('button')){
      btn.hidden=!btn.textContent.toLowerCase().includes(el.value.toLowerCase().trim());if(!btn.hidden)found++;
    }
    results.querySelector('small').hidden=found>0;
  }
});
document.addEventListener('keydown',e=>{
  if(e.target.id==='num'&&e.key==='Enter'){setWidth(e.target.value);e.target.select();return}
  if(e.key==='Escape'){
    if(!langMenu.hidden){e.preventDefault();closeLang();return}
    if(drawer){e.preventDefault();closeDrawer();return}
  }
  if(!langMenu.hidden&&['ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();focusTarget(langMenu.querySelector('button:not(:focus)'));return;
  }
  if(e.key==='Tab'&&drawer){
    const keys=[drawer.opener,...drawer.demo.querySelectorAll('.drawer button:enabled,.drawer input')];
    const i=keys.indexOf(document.activeElement);
    if(i===keys.length-1&&!e.shiftKey||i===0&&e.shiftKey){e.preventDefault();keys[e.shiftKey?keys.length-1:0].focus()}
    else if(i===0||i===1&&e.shiftKey){e.preventDefault();keys[i===0?1:0].focus()}
  }
});
document.addEventListener('pointerdown',e=>{
  if(!langMenu.hidden&&!langMenu.contains(e.target)&&!langOpener.contains(e.target))closeLang(false);
  if(drawer&&!drawer.demo.contains(e.target))closeDrawer(false);
},true);
document.addEventListener('focusin',e=>{
  if(!langMenu.hidden&&!langMenu.contains(e.target)&&!langOpener.contains(e.target))closeLang(false);
});
document.addEventListener('scroll',e=>{
  if(!langMenu.hidden&&!langMenu.contains(e.target))closeLang(false);
  const v=e.target;
  if(v.matches?.('.window'))pinText(v);
  if(page!=='pair'||s.size!=='real'||!v.matches?.('#content .window'))return;
  const other=Array.from($('content').querySelectorAll('.window')).find(node=>node!==v);
  if(!other)return;
  const overflow=v.scrollWidth-v.clientWidth;
  if(overflow<=0)return;
  const x=Math.round(v.scrollLeft/overflow*(other.scrollWidth-other.clientWidth));
  if(Math.abs(other.scrollLeft-x)>1)other.scrollLeft=x;
},true);
document.querySelector('.skip').addEventListener('click',e=>{
  e.preventDefault();$('content').focus();$('content').scrollIntoView({block:'start'});
});
window.addEventListener('resize',()=>{closeLang(false);document.querySelectorAll('.window').forEach(scale)});
window.addEventListener('hashchange',readURL);
$('reset').insertAdjacentHTML('afterbegin',ic('reset',15));
$('copy').insertAdjacentHTML('afterbegin',ic('copy',16));
$('tune').insertAdjacentHTML('afterbegin',ic('tune',15));
readURL();
if(document.fonts)document.fonts.ready.then(()=>{if(page!=='sources')render(false)});
