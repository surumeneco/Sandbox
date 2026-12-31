'use strict';
const $=id=>document.getElementById(id);
const choices=(obj,val)=>Object.entries(obj).map(([k,name])=>`<option value="${k}" ${k===val?'selected':''}>${name}</option>`).join('');
const seg=(key,obj,val,label)=>`<div class="seg" role="group" aria-label="${label}">${Object.entries(obj).map(([k,name])=>`<button data-option="${key}" data-val="${k}" aria-pressed="${k===val}">${name}</button>`).join('')}</div>`;
const screenNames={compare:['比較','compare','ヘッダーメニューの比較','01 一列型と 03 二段型。上下の案を選び、同じ条件で配置と高さを比べられます。'],
  patterns:['8つの見本','gallery','一列型と二段型の見本','一列型はロゴの位置と余白、二段型は上下の役割の違いを比べられます。'],
  sources:['調査事例 '+examples.length+'件','book','ヘッダーの調査事例','公開ページのPC表示を確認し、上部の配置が一列型・二段型に当てはまる例を抽出しました。']};
const defaults={width:1280,lang:'ja',role:'guest',series:'yes',active:'story',mark:'auto',mode:'auto',size:'fit',privacy:false,book:'0'};
const groups={all:'すべて', '01':'01 一列型','03':'03 二段型'};
const zooms={fit:'全体表示',real:'原寸'};
const statStates=[['ja','guest','日本語・読者'],['ja','author','日本語・作者'],['en','guest','英語・読者'],['en','author','英語・作者']];
const reader=$('reader'),langMenu=$('language');
let s={...defaults},pair=['01-A','03-A'],page='compare',group='all',filter='',stats,chart;
let pendingWidth=0,dialogId='',zoom='fit',drawer=null,langOpener=null,returnButton=null,timer,readerPosition=0;
const menuIds=Object.fromEntries(ids.map(id=>[id,id+'　'+layouts[id][0]]));
const cardCode=id=>`<span class="code ${id.startsWith('03')?'two':''}">${id}</span>`;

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
  if(pair.join(',')!=='01-A,03-A')q.set('ids',pair.join(','));
  if(target==='patterns'&&group!=='all')q.set('group',group);
  if(target==='sources'&&filter)q.set('filter',filter);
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
  const old={'1':'01-A','3':'03-A','17':'01-B','18':'01-A','19':'03-A','20':'01-D'};
  const found=[...new Set((q.get('ids')||'').split(',').map(id=>old[id]||id).filter(id=>ids.includes(id)))];
  pair=found.length>=2?found.slice(0,2):['01-A','03-A'];
  group=Object.hasOwn(groups,q.get('group'))?q.get('group'):'all';
  const source=q.get('filter');
  filter=ids.includes(source)||['01','03'].includes(source)?source:'';
  s={width:clampWidth(q.get('width')),lang:val('lang',['ja','en']),role:val('role',['guest','author']),
    series:val('series',['yes','no']),active:val('active',[...primary,'find','admin']),mark:val('mark',Object.keys(activeNames)),
    mode:val('mode',['auto','raw']),size:val('size',Object.keys(zooms)),privacy:q.get('privacy')==='true',book:val('book',['0','1'])};
  cleanState();render();window.scrollTo(0,0);
  if(ids.includes(q.get('item'))&&page==='patterns')document.getElementById('card-'+q.get('item'))?.scrollIntoView({block:'center'});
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
  $('num').value=s.width;
  $('slider').value=s.width;
  $('device').innerHTML=ic(smallScreen(s.width)?'mobile':'pc',18);
  $('presets').innerHTML=presetList.map(([k,n])=>`<button data-preset="${k}" aria-pressed="${String(s.width)===k}">${n}</button>`).join('');
  $('sizing').innerHTML=seg('size',zooms,s.size,'見本の表示倍率');
  const setting=(k,label,obj)=>`<div class="setting switch"><span class="legend">${label}</span>${seg(k,obj,s[k],label)}</div>`;
  const select=(k,label,obj)=>`<label class="setting">${label}<select data-select="${k}">${choices(obj,s[k])}</select></label>`;
  $('options').innerHTML=setting('lang','言語',{ja:'日本語',en:'English'})+setting('role','利用者',{guest:'読者',author:'作者'})+
    select('series','シリーズ',{yes:'選択済み',no:'未選択'})+
    (smallScreen(s.width)?'':
    select('mark','現在地',activeNames)+select('mode','幅不足時',{auto:'二段へ切替',raw:'元の案を維持'}))+
    '<div class="phone-zoom">'+select('size','倍率',zooms)+'</div>';
}
function scale(node){
  if(!node||!node.isConnected||!node.clientWidth)return;
  const holder=node.firstElementChild,demo=holder.firstElementChild;
  const full=!!node.closest('dialog');
  const factor=(full?zoom:s.size)==='fit'?Math.min(1,node.clientWidth/s.width):1;
  const h=full?Math.max(180,node.clientHeight):node.classList.contains('reading')?465:demo.querySelector('.bar').offsetHeight*factor;
  holder.style.width=Math.ceil(demo.offsetWidth*factor)+'px';
  holder.style.height=Math.ceil(h)+'px';
  if(node.classList.contains('reading'))demo.style.height=h/factor+'px';
  if(holder.offsetWidth>node.clientWidth+1){node.tabIndex=0;node.setAttribute('aria-label','見本を横にスクロール')}else node.removeAttribute('tabindex');
  demo.style.transform='scale('+factor+')';
  const output=node.closest('.card')?.querySelector('.zoom-indicator');
  if(output)output.textContent=Math.round(factor*100)+'%';
  if(full&&$('scaleValue'))$('scaleValue').textContent=Math.round(factor*100)+'%';
}
const sizeObserver=new ResizeObserver(entries=>entries.forEach(e=>scale(e.target)));
const watch=root=>root.querySelectorAll('.window').forEach(node=>{scale(node);sizeObserver.observe(node)});
const unwatch=root=>root.querySelectorAll('.window').forEach(node=>sizeObserver.unobserve(node));
function metrics(id){
  const actual=resolve(id,s,stats), {need}=stats[id],missing=need-navArea(s.width);
  let info=`<span>必要幅 <b>${need}</b> px</span>`;
  if(missing>0){
    info=`<span class="warn">${missing} px 不足${id!==actual?' → '+actual:(stats[id].need>s.width?'・横スクロール':'・上限解除')}</span>`;
  }
  return `<div class="metrics">${info}<span>高さ <b>${stats[actual].height}</b> px</span><span class="zoom-indicator"></span></div>`;
}
function card(id,index=-1){
  const [title,mark,desc,cost]=layouts[id],switchable=index>=0;
  const actual=resolve(id,s,stats),changed=actual!==id;
  const [name,,summary]=layouts[actual];
  const names=Object.fromEntries(ids.map(x=>[x,x===id?layouts[x][0]:menuIds[x]]));
  const head=switchable?`<select aria-label="${index?'下':'上'}の案" data-index="${index}">${choices(names,id)}</select>`:`<h2 class="card-head">${title}</h2>`;
  const candidates=examples.filter(v=>v[2]===id);
  const ref=candidates.length>1?candidates[0][0]+' ほか'+(candidates.length-1)+'件':candidates[0][0];
  const marker=activeNames[s.mark==='auto'?mark:s.mark];
  return `<section id="card-${id}" class="card" aria-label="${id} ${title}">
    <div class="row-title"><div class="choice">${cardCode(id)}${head}</div>
    <div class="actions">${metrics(id)}<button class="command" data-read="${id}">${ic('expand',16)}読書画面</button></div></div>
    ${sample(id,s,stats)}
    <div class="card-foot"><p>${changed?'幅不足のため '+actual+'「'+name+'」を表示。':''}${summary}</p>
    <a class="ref" href="${route('sources',{filter:id})}">${ref}を参照 ${ic('right',14)}</a></div>
    ${switchable?'':`<div class="detail"><b>${marker}</b>${cost}<div class="type-links">
     ${[0,1].map(i=>`<a class="mini-link" href="${route('compare',{ids:replacePair(i,id).join(',')})}">比較の${i?'下':'上'}に置く ${ic('arrow',14)}</a>`).join('')}</div></div>`}
    </section>`;
}
function replacePair(index,id){
  const p=pair.slice();if(id===p[1-index])p.reverse();else p[index]=id;
  return p;
}
function chartTable(){
  const limit=navArea(s.width);
  const rows=ids.map(id=>`<tr>
    <th scope="row"><a href="${route('patterns',{item:id,group:'all'})}">${id}</a></th>
    ${chart.map((v,i)=>{
       const n=v[id].need,delta=limit-n;
       return `<td class="${delta<0?'warn':'ok'} ${statStates[i][0]===s.lang&&statStates[i][1]===s.role?'current':''}">${n} px${delta<0?'（不足 '+(-delta)+'）':''}</td>`;
    }).join('')}<td>${stats[id].height} px</td></tr>`).join('');
  return `<section class="matrix"><div class="matrix-head"><div><h2>どこまで一列に収まるか</h2>
    <p>画面幅 ${s.width} px で、内側に使える幅は最大 ${limit} px。表の数値は切替前の案の必要幅です。</p></div>
    <button class="mini-link" data-test="worst">英語の作者表示を試す ${ic('arrow',15)}</button></div>
    <div class="scroller" tabindex="0" aria-label="条件別の幅と高さ"><table class="sizes"><thead><tr><th scope="col">見本</th>
    ${statStates.map(([lang,role,name])=>`<th scope="col" class="${s.lang===lang&&s.role===role?'current':''}">${name}</th>`).join('')}<th scope="col">高さ</th>
    </tr></thead><tbody>${rows}</tbody></table></div>
    <p class="footnote">このブラウザーで、縮小前のラベル・余白・アイコンを含めて計測しています。二段型は長い方の段の幅です。内側の上限は 1260 px。フォントや表示環境により数値は変わります。</p></section>`;
}
function statement(){
  const [one,two]=pair.map(id=>resolve(id,s,stats));
  const diff=stats[two].height-stats[one].height;
  if(one===two)return 'この条件では上下とも '+one+' です。「幅不足時」を「元の案を維持」にすると切替前も比べられます。';
  if(pair.some(id=>stats[id].need>navArea(s.width))&&s.mode==='raw')return '内側の幅制限を外して表示中です。画面からはみ出す部分は見本内で横にスクロールできます。';
  const label=diff===0?'上下のヘッダーは同じ高さです。':`${diff>0?'上':'下'}の ${diff>0?one:two} は、本文を ${Math.abs(diff)} px 広く表示できます。`;
  return label+(s.size==='real'?'横スクロールは上下で連動します。':innerWidthPx()<701?'「倍率」で原寸にできます。':'各項目を押すと両方の現在地が切り替わります。');
}
function gallery(){
  const top=page==='compare'?`<p class="spec">${ic('rule',18)}<span>${statement()}</span></p><button class="mini-link" data-swap>上下を入れ替え</button>`:
    seg('group',groups,group,'配置で絞り込む')+`<a class="mini-link" href="${route('compare')}">${pair.join(' と ')} を比較 ${ic('arrow',15)}</a>`;
  const list=page==='compare'?pair.map((v,i)=>card(v,i)).join(''):`<div class="collection">${ids.filter(id=>group==='all'||id.startsWith(group)).map(id=>card(id)).join('')}</div>`;
  return `<div class="content-top">${top}</div>${list}
    <div class="note">${ic('info',16)}<span>読者は未ログイン、作者はログイン済みの想定です。シリーズ未選択時は作品内の4項目を取り消し線で示します。1100 px 以下では全案で共通のモバイル表示に切り替わります。</span></div>
    ${chartTable()}`;
}
function phone(){
  return `<div class="content-top"><p class="spec">${ic('mobile',18)}<span>1100 px 以下は全8案で共通です。左右のメニューを開閉できます。</span></p>
    <button data-preset="1101" class="mini-link">1101 px でPC表示に戻す ${ic('arrow',14)}</button></div>
    <section class="card"><div class="row-title"><h2 class="card-head">共通モバイル表示</h2><div class="actions"><div class="metrics">${s.width} px ・ 高さ 64 px <span class="zoom-indicator"></span></div><button data-read="${pair[0]}" class="command">${ic('expand',16)}読書画面</button></div></div>
    ${sample(pair[0],s,stats)}<div class="card-foot"><p>左は更新情報、右は主メニューです。開いた側のボタン、背景、Esc キーのいずれかで閉じます。</p></div></section>`;
}
function research(){
  const result=examples.filter(v=>v[2].startsWith(filter));
  const external=(url,txt)=>`<a class="case-link" href="${url}" rel="noopener noreferrer" target="_blank">${txt} ${ic('external',14)}</a>`;
  const switchView=(id)=>route('patterns',{item:id,group:'all',width:smallScreen(s.width)?1280:s.width,mode:'raw'});
  return `<div class="content-top">${seg('filter',{'':'すべて','01':'01 一列型','03':'03 二段型'},filter.slice(0,2),'形式')}
    <label class="setting">見本別 <select data-select="filter">${choices({'':'全ての案','01':'一列型の全案','03':'二段型の全案',...menuIds},filter)}</select></label></div>
    <section class="research">
    <div class="matrix-head"><h2>実際のサービス　${result.length} 件</h2><p>確認期間　2026.12.31 – 2027.01.01</p></div>
    <table class="sources"><thead><tr><th>サービス</th><th>PCで確認した配置</th><th>見本への応用</th><th>見本へ</th></tr></thead>
    <tbody>${result.map(([name,url,id,observation,use])=>`<tr><th scope="row">${external(url,name)}</th><td>${observation}</td><td>${use}</td><td><a aria-label="${id} の見本へ" href="${switchView(id)}">${cardCode(id)}</a></td></tr>`).join('')}</tbody></table>
    <p class="footnote">ロゴと主な操作が一列に並ぶものを 01、役割が異なる二つの帯を使うものを 03 としました。告知だけの帯は数えず、ナビゲーションに使う帯を対象にしています。見本は各サイトの配置の特徴をEternaliaに応用したものです。実際の表示は地域・ログイン状態・時期によって変わります。</p></section>
    <section class="block"><div class="matrix-head"><h2>設計の参考資料</h2><p>右側の説明は、この見本での使い方です。</p></div>
    ${guides.map(([org,title,url,note])=>`<div class="guide">${external(url,org+' / '+title)}<p>${note}</p></div>`).join('')}</section>
    <section class="block"><div class="matrix-head"><h2>比較条件のそろえ方</h2></div>
    <div class="copytext"><p>${external('https://github.com/surumeneco/Eternalia_Novel/blob/048e5838e5496f13b78d0cedd633064f57c2b699/apps/web/app/layouts/default.vue','Eternalia のヘッダー実装')} で使う項目・言語・基本配色に合わせ、配置と現在地の表示を変えています。PCの内側は最大 1260 px。ロゴの文字は 27.2 px、主要リンクは 16 px、各リンクの高さは 44 px 以上です。</p>
    <p>幅が足りない一列型は、同じアルファベットの二段型にまとめて切り替える試作です。画面幅 1100 px 以下では、左に更新情報、右に主メニューを置きます。どの条件でも本体の設定は変更しません。</p></div></section>`;
}

function paintContent(){
  unwatch($('content'));
  if(page==='sources')$('content').innerHTML=research();
  else {
    if(!smallScreen(s.width)){
      const key=[s.width,s.series,s.mark,s.active,s.privacy].join('-');
      if(!chart||chart.key!==key){
        chart=measure(statStates.map(([lang,role])=>({...s,lang,role})),s.width);
        chart.key=key;
      }
      stats=chart[statStates.findIndex(([lang,role])=>lang===s.lang&&role===s.role)];
    }
    $('content').innerHTML=smallScreen(s.width)?phone():gallery();
    watch($('content'));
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
  const mid=smallScreen(s.width);
  const frame=sample(dialogId,s,stats,true);
  if(!onlyWindow){
    reader.innerHTML=`<div class="reader-head"><h2 id="readerTitle">読書画面</h2>
      ${mid?'<span class="metric">共通モバイル</span>':`<select aria-label="読書画面の案" id="readerSelect">${choices(menuIds,dialogId)}</select>`}
      <button class="quiet" data-close>${ic('x',18)}閉じる</button>
      </div><div class="reader-controls">
      <label><span id="sizeValue">${s.width} px</span><input type="range" id="readerWidth" aria-label="読書画面の幅" min="320" max="1920" value="${s.width}"></label>
      <span id="summary"></span><div class="spec"><span id="scaleValue"></span>${seg('zoom',zooms,zoom,'読書画面の倍率')}</div></div>${frame}`;
  }else reader.querySelector('.window').outerHTML=frame;
  const actual=resolve(dialogId,s,stats);
  $('summary').textContent=mid?'左に更新情報・右にメニュー':(actual===dialogId?dialogId:dialogId+' → '+actual)+'　高さ '+stats[actual].height+' px';
  $('sizeValue').textContent=s.width+' px';
  watch(reader);reader.querySelector('.book').scrollTop=readerPosition;
}
function showReader(id){
  dialogId=id;zoom=s.size;readerPosition=0;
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
  render(false);
  const next=(reader.open?reader:$('content')).querySelector('.window[data-id="'+id+'"]');
  if(next){
    next.scrollLeft=oldScroll;
    const target=next.querySelector('.query input')||next.querySelector('[data-act="'+restore+'"]')||next.querySelector('[data-act="'+(s.role==='author'?'admin':'account')+'"]')||next.querySelector('.brand');
    focusTarget(target);
  }
}
function setWidth(value){
  const w=clampWidth(value);if(w===s.width){$('num').value=w;return}
  const changed=smallScreen(w)!==smallScreen(s.width);
  s.width=w;closeLang(false);closeDrawer(false);paintContent();
  if(changed)controls();
  else{
    $('num').value=w;$('slider').value=w;
    document.querySelectorAll('#presets button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.preset===String(w))));
  }
  if(reader.open){
    if(changed){
      if(smallScreen(w)){
        $('readerSelect').outerHTML='<span id="readerMobile" class="metric">共通モバイル</span>';
      }else{
        reader.querySelector('.reader-head .metric').outerHTML=`<select aria-label="読書画面の案" id="readerSelect">${choices(menuIds,dialogId)}</select>`;
      }
    }
    drawReader(true);
  }
  syncURL();
}
function chooseOption(k,val){
  if(reader.open)readerPosition=reader.querySelector('.book')?.scrollTop||0;
  if(k==='group')group=val;
  else if(k==='filter')filter=val;
  else if(k==='zoom')zoom=val;
  else {
    s[k]=val;
    if(k==='series'){s.active=val==='yes'?'story':'series';s.book='0'}
  }
  render(false);
  const owner=reader.open?reader:document;
  if(k==='size'&&document.querySelector('.phone-zoom')?.offsetWidth){focusTarget(document.querySelector('[data-select="size"]'));return}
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
  if(d.test){s.role='author';s.lang='en';render(false);$('controls').scrollIntoView({block:'start'});return}
  if(btn.id==='copy')return copyUrl();
  if(btn.id==='reset'){s={...defaults};pair=['01-A','03-A'];filter='';group='all';render(false);notice('表示条件を初期値に戻しました')}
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
  if(page!=='compare'||s.size!=='real'||!v.matches?.('#content .window'))return;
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
readURL();
if(document.fonts)document.fonts.ready.then(()=>{chart=null;if(page!=='sources')render(false)});
