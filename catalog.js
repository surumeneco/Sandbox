'use strict';
const $=selector=>document.querySelector(selector);
const root=$('#main');
const pages={compare:'全案比較',preview:'操作プレビュー',research:'調査ノート'};
const ids={compare:'grid',preview:'mouse2',research:'book'};
const mobileTargets={nav:'メニュー',aside:'更新情報',globe:'言語切替'};
const targets={...Object.fromEntries(Object.entries(navItems).map(([k,t])=>[k,t[0]])),globe:'言語切替'};
const names={plan:'デザイン',size:'表示幅',target:'状態を付ける項目',phase:'操作状態'};
const initial={plan:1,size:'pc',target:'settings',phase:'h',current:'story',expanded:false,both:true,en:false};
let s;
function restore(){
  const [part,param]=location.hash.slice(1).split('?');
  const q=new URLSearchParams(param);
  const read=(name,map)=>Object.hasOwn(map,q.get(name))?q.get(name):initial[name];
  s={page:Object.hasOwn(pages,part)?part:'compare',
    plan:/^[0-4]$/.test(q.get('plan'))?Number(q.get('plan')):1,
    size:q.get('size')==='phone'?'phone':'pc',
    phase:read('phase',phaseNames), current:read('current',navItems),
    expanded:q.get('expanded')==='1'&&q.get('target')==='globe',both:q.get('both')!=='0',en:q.get('en')==='1'};
  s.target=read('target',s.size==='pc'?targets:mobileTargets);
  if(s.size==='phone'&&!Object.hasOwn(mobileTargets,s.target))s.target='nav';
}
function link(page,delta={}) {
  const args={...s,...delta},query=new URLSearchParams();
  for(const key of Object.keys(initial)){
    const value=args[key];
    if(value!==initial[key])query.set(key,typeof value==='boolean'?Number(value):value);
  }
  return '#'+page+(query.size?'?'+query:'');
}
function syncLocation(){
  history.replaceState(null,'',link(s.page));
  $('#views').innerHTML=Object.entries(pages).map(([k,t])=>
    `<a href="${link(k)}" ${k===s.page?'aria-current="page"':''}>${ic(ids[k],16)}${t}</a>`).join('');
  document.title=`${pages[s.page]} · ヘッダーの操作状態 | Eternalia Sandbox`;
}
function breakLabel(t) {
  const [first,...rest]=t.split('＋');
  const second=rest.join('＋');
  return second?`${first}<span>＋${second}</span>`:first;
}
function segment(key,choices) {
  return `<div role="group" class="seg ${key}" aria-label="${names[key]}">${Object.entries(choices).map(([id,t])=>
    `<button data-key="${key}" data-value="${id}" aria-pressed="${id===String(s[key])}">${Array.isArray(t)?ic(t[1],17)+t[0]:key==='phase'?`<span>${breakLabel(t)}</span>`:t}</button>`).join('')}</div>`;
}
function head(title,desc,extra='') {
  return `<div class="lead"><div><div class="kicker"><span></span>01-A　/　C　細線と菱形</div>
    <h1>${title}</h1><p>${desc}</p></div>${extra}</div>`;
}
function targetControl(){
  const options=s.size==='phone'?mobileTargets:targets;
  return `<div class="field"><label for="pin">対象</label><select id="pin">${Object.entries(options).map(([k,t])=>`<option value="${k}" ${s.target===k?'selected':''}>${t}</option>`).join('')}</select></div>`;
}
function sizeControl(){
  return segment('size',{pc:['PC','display'],phone:['スマホ','phone']});
}
function checkControl(){
  if(s.target==='globe')return `<label class="check expand"><input type="checkbox" id="expand" ${s.expanded?'checked':''}>展開中</label>`;
  if(s.size==='phone')return '';
  return `<label class="check"><input type="checkbox" id="together" ${s.current===s.target?'checked':''}>現在地に重ねる</label>`;
}
function compare() {
  const phone=s.size==='phone';
  return head('ヘッダー全高を使う4案','項目を選ぶと、すべての案に同じ状態を表示します。',sizeControl())+
    `<div class="toolbar">${targetControl()}${segment('phase',phaseNames)}${checkControl()}</div>
    <div class="examples ${phone?'handsets':'bars'}">
      ${[1,2,3,4,0].map(n=>comparisonRow(n)).join('')}
    </div>
    <p class="footnote">${ic('hand-index-thumb',17)}${phone?'左右のメニューと言語切替が対象です。各案の「操作する」から、開いた状態も確認できます。':'上端から下端までポインターを動かすと、色が変わる範囲を確認できます。各案の「操作する」で本文と一緒に試せます。'}</p>
    <div class="rec"><div><h2>上下の余白が印象をどう変えるか</h2>
    <p>F2と現行は同じ濃い青です。F2では上下各12pxの余白も色が変わり、端まで押せます。ヘッダーと本文の境界はそのままです。</p></div>
    <a class="solid" href="${link('preview',{plan:2,phase:'h',both:true})}">F2と現行を比較 ${ic('arrow-right',17)}</a></div>`;
}
function comparisonRow(n){
  const v=variants[n], phone=s.size==='phone', lang=Number(s.en);
  const piece=id=>control(id,{lang,pick:true,current:s.current===id});
  return `<section class="row">
    <div class="rowhead">
      <h2><span class="code">${v.code}</span>${v.name}</h2>
      <span class="explain">${v.sub}</span>${n===1&&!phone?`<span class="pan-hint">${ic("arrows-expand",13)} 横スクロール</span>`:''}
      <a href="${link('preview',{plan:n})}" aria-label="${v.code} ${v.name}を操作する">操作する ${ic('arrow-right',15)}</a>
    </div>
    <div class="viewport">
      <div class="stage sample v${n} ${phone?'phone':'pc'}" lang="${s.en?'en':'ja'}" role="group" aria-label="${v.code} ${v.name}の対象を選択">
        <div class="sky"><div class="rail">
          ${phone?piece('aside'):''}
          <span class="brand">Eternalia</span>
          ${phone?'':`<div class="links">${navLinks(lang,null,true)}</div>`}
          <div class="langwrap">${piece('globe')}</div>
          ${phone?piece('nav'):''}
        </div></div>
      </div>
    </div>
  </section>`;
}
function paintRows(target=s.target,phase=s.phase) {
  document.querySelectorAll('.examples .item').forEach(el=>{
    const id=el.dataset.id;
    el.classList.remove('h','p','f');
    el.classList.toggle('opened',id==='globe'&&s.expanded);
    el.setAttribute('aria-pressed',String(id===s.target));
    if(id===target&&phase!=='free')el.classList.add(...phase);
  });
}
function selectTarget(id){
  const coupled=s.target===s.current;
  const changes={target:id,expanded:false};
  if(coupled&&Object.hasOwn(navItems,id))changes.current=id;
  return changes;
}
function compareControls(){
  const examples=$('.examples');
  const reset=()=>paintRows();
  examples.addEventListener('pointerover',e=>{
    const el=e.target.closest('.item');
    if(!el||e.pointerType==='touch')return;
    paintRows(el.dataset.id,s.phase==='free'?'h':s.phase);
  });
  examples.addEventListener('pointerout',e=>{
    const el=e.target.closest('.item');
    if(el&&!el.contains(e.relatedTarget))reset();
  });
  examples.addEventListener('pointerdown',e=>{
    const el=e.target.closest('.item');
    if(el)paintRows(el.dataset.id,'p');
  });
  examples.addEventListener('pointercancel',reset);
  examples.addEventListener('pointerup',reset);
  examples.addEventListener('focusin',e=>{
    if(e.target.matches('.item:focus-visible'))paintRows(null,'free');
  });
  examples.addEventListener('focusout',reset);
  examples.addEventListener('click',e=>{
    const el=e.target.closest('.item');
    if(!el)return;
    const index=[...examples.querySelectorAll('.stage')].indexOf(el.closest('.stage'));
    const offset=el.closest('.viewport').scrollLeft;
    const keyboard=e.detail===0;
    const id=el.dataset.id;
    change({...selectTarget(id),phase:s.phase==='free'?'h':s.phase},null);
    document.querySelectorAll('.examples .viewport').forEach(p=>p.scrollLeft=offset);
    if(keyboard)document.querySelectorAll(`.examples .item[data-id="${id}"]`)[index]?.focus({preventScroll:true});
  });
  paintRows();
}
function alignPanes(){
  const panes=Array.from(document.querySelectorAll('.pc'),stage=>stage.parentElement);
  if(!panes.length)return;
  const offset=()=>{
    const el=panes[0].querySelector(`.rail [data-id="${s.target}"]`);
    if(!el)return;
    alignStage(el.closest('.stage'));
    panes.slice(1).forEach(p=>p.scrollLeft=panes[0].scrollLeft);
  };
  offset();
  panes.forEach(pane=>pane.addEventListener('scroll',()=>{
    if(!pane.isConnected)return;
    for(const other of panes){
      if(other!==pane&&Math.abs(other.scrollLeft-pane.scrollLeft)>1)other.scrollLeft=pane.scrollLeft;
    }
  },{passive:true}));
}
function preview(){
  const n=s.plan, v=variants[n], phone=s.size==='phone';
  const options=Object.fromEntries(variants.map((item,i)=>[i,`<b>${item.code}</b> ${item.name}`]));
  const paired=s.both&&n!==0;
  return head('操作プレビュー','リンクを押すと現在地が変わります。Tabで移動できます。',
      sizeControl())+
    `<div class="panel">
      ${segment('plan',options)}
      <div class="options">
        ${targetControl()}
        ${segment('phase',phaseNames)}
        ${checkControl()}
        <label class="check"><input type="checkbox" id="both" ${s.both?'checked':''} ${n===0?'disabled':''}>現行と並べる</label>
        <button id="reset" aria-label="表示を初期状態に戻す" title="表示を初期状態に戻す">${ic('arrow-counterclockwise',17)}</button>
      </div>
    </div>
    <div class="hint"><div id="pin-note"></div>
      <span class="scrollhint" ${phone?'hidden':''}>${ic('arrows-expand',16)}PCの見本は横にスクロールできます</span></div>
    <div class="plays ${phone?'mini':'wide'} ${paired?'paired':''}">
      ${example(n,'a')+ (paired?example(0,'b'):'')}
    </div>
    <div class="observations"><div><h2>${v.code}　${v.name}</h2><p>${phone?(n?'左右のメニューボタンと言語切替の背景が上下端まで変わります。':'現行のボタンの周りには青い余白があります。'):v.cue+v.trade}</p>
      <a class="text-link-out" href="${link('research')}">調査ノートを読む ${ic('arrow-right',16)}</a></div>
      <dl>${v.style.map((t,i)=>`<div><dt>${['ホバー','フォーカス','押下'][i]}</dt><dd>${t}</dd></div>`).join('')}</dl>
    </div>
    <p class="footnote">操作中は状態の固定を一時解除します。言語切替は両方の見本に反映されます。Escで開いたメニューを閉じられます。</p>`;
}
function updateHint(){
  const together=$('#together');
  if(together)together.checked=s.current===s.target;
  const target=s.size==='pc'?targets[s.target]:mobileTargets[s.target];
  const desc=s.phase==='free'?'固定なし':`${target}　${phaseNames[s.phase]}`;
  $('#pin-note').innerHTML=`${ic('compass',16)}<span>現在地　<strong>${navItems[s.current][Number(s.en)]}</strong></span><span>${s.phase==='free'?'':'固定　'}${desc}</span>`;
}
function outbound(name,url) {
  return `<a class="text-link-out" href="${url}" target="_blank" rel="noopener noreferrer">${name} ${ic('arrow-up-right',13)}</a>`;
}
function siteDetail(index,label) {
  return `<div class="detail d${index}" aria-label="${label} の状態変化">${['通常','ホバー','フォーカス'].map((state,i)=>`<div><small>${state}</small><span><span class="observed o${i}">${label}</span></span></div>`).join('')}</div>`;
}
function sourceTable(list){
  return `<div class="sources">${list.map(([name,url,label,observation,code,idea,more,src],index)=>`<article>
    <div><h3>${outbound(name,url)}</h3><small>${label}</small>${more?outbound(more,src):''}</div>
    <div>${list===services?siteDetail(index,label):''}<p>${observation}</p></div><div><b>${code}</b><p>${idea}</p></div></article>`).join('')}</div>`;
}
function research(){
  return head('調査ノート','国内サービス3件とデザインシステム5件で、どの場所に、どれだけの色や線を足すかを見比べました。',
      `<a class="solid" href="${link('compare')}">比較表を見る ${ic('arrow-right',16)}</a>`)+
    `<div class="insights">${[['現在地','細線と菱形','下の印はずっと残す','free',true],['ホバー','全高の帯','項目の上下端まで明るくする','h'],['フォーカス','外周の線','現在地に重ねても印を残す','hf',true]].map(([key,t,lead,phase,current])=>
      `<div><div class="sample strip v1 full-strip">${control('settings',{current,phase,still:true})}</div><h2>${key}　<span>${t}</span></h2><p>${lead}</p></div>`).join('')}
    </div>
    <section class="notes"><h2>上端から下端まで使う理由</h2>
    <p>IBM Carbonのヘッダーは高さ48pxで、公式の${outbound('状態の図','https://cdn.carbondesignsystem.com/cxp-prod-payload-cms/header-style-6.png')}ではホバーの背景とフォーカスの枠が上端から下端まで届いています。Eternaliaでは既存の68pxに同じ考え方を当てはめました。</p>
    <p>F1〜F4では上下の12pxも押せる範囲に含めました。隣り合う文字リンクの間の余白は左右の項目に分け、ポインターを横に動かしても面が途切れないようにしています。現在地の細線と菱形は文字の近くに置いたままです。</p></section>
    <section class="notes"><h2>国内サービスでの見え方</h2>
    <p>各サイトの公開HTMLとスタイルシートを取得し、Chromiumの幅1,680pxで通常時、ホバー、押下、Tab移動を比較しました。JavaScriptは無効で、画像とWebフォントを省いた再現です。図は各リンクで観察した文字や線の変化を抜き出した模式図です。</p>
    ${sourceTable(services)}</section>
    <section class="notes"><h2>公式の見本と実装から取り入れたこと</h2>
    <p>ヘッダーとタブの見本に加え、文字リンクのフォーカス表現も参照しました。F番号の横には、各案に取り入れた点を記しました。</p>
    ${sourceTable(systems)}</section>
    <section class="notes"><h2>色と操作範囲</h2><p>ヘッダーは sky、フォーカスは flow の既存色を使いました。F1には明るい面向けの操作色を使い、F3では sky.dark.180 と sky.dark.170 を使った背景を試しています。数字はフォーカスの外枠と隣の背景色から計算したコントラスト比です。</p>
    <div class="tones"><div class="sample strip v1">${control('settings',{current:true,phase:'f',still:true})}<div><b>7.18 : 1</b><small>flow.dark.40 ／ sky.origin</small></div></div>
    <div class="sample strip v1 dark">${control('settings',{phase:'f',still:true})}<div><b>10.81 : 1</b><small>flow.light.100 ／ void.30</small></div></div></div>
    <p>新案はPCのリンクとアイコンの操作範囲を高さ44pxからヘッダー全高の68pxに広げています。下端の2pxの境界線は含めません。画面幅1,100px以下では左右のメニューボタンを使い、開いたパネル内では暗い面用の外枠を使います。比較はデザイン検討用で、WCAG適合の判定は行っていません。</p></section>
    <section class="notes"><h2>確認に使った基準</h2><div class="sources guidance">${guidance.map(([name,url,t])=>`<article><h3>${outbound(name,url)}</h3><p>${t}</p></article>`).join('')}</div></section>`;
}
function render(){
  syncLocation();
  root.innerHTML=({compare,preview,research})[s.page]();
  if(s.page==='compare')compareControls();
  if(s.page==='preview') {
    refreshCurrent();
    document.querySelectorAll('.stage').forEach(wire);
    updateHint();
    if(s.expanded)document.querySelectorAll('.stage').forEach(stage=>openLayer(stage,stage.querySelector('[data-id="globe"]'),true));
  }
  alignPanes();
}
function change(delta,focus){
  Object.assign(s,delta);
  const top=window.scrollY;
  render();
  window.scrollTo(0,top);
  if(focus)$(focus)?.focus({preventScroll:true});
}
root.addEventListener('click',e=>{
  const el=e.target.closest('[data-key]');
  if(el){
    const {key,value}=el.dataset;
    const delta={[key]:key==='plan'?Number(value):value};
    if(key==='size'&&s.size!==value&&s.target!=='globe')delta.target=value==='pc'?'settings':'nav';
    change(delta,`[data-key="${key}"][data-value="${value}"]`);
  }
  if(e.target.closest('#reset'))change({...initial,plan:s.plan,size:s.size,target:s.size==='pc'?'settings':'nav'},'#reset');
});
root.addEventListener('change',e=>{
  if(e.target.id==='pin')change(selectTarget(e.target.value),'#pin');
  if(e.target.id==='together')change({current:e.target.checked?s.target:(s.target==='story'?'settings':'story')},'#together');
  if(e.target.id==='expand')change({expanded:e.target.checked},'#expand');
  if(e.target.id==='both')change({both:e.target.checked},'#both');
});
document.addEventListener('pointerdown',e=>{
  if(e.target.closest('.panel,.lead,#share,.mast'))return;
  if(s.expanded&&e.target.closest('.langwrap'))return;
  document.querySelectorAll('.stage[data-open]').forEach(stage=>{
    if(!stage.contains(e.target)||(stage.dataset.open==='globe'&&!e.target.closest('.langwrap')))closeLayer(stage);
  });
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&s.expanded&&!e.defaultPrevented)closeLayer($('.stage[data-simulated]'),true);
});
window.addEventListener('resize',()=>{
  const stage=$('.stage.pc');
  if(!stage)return;
  alignStage(stage);
  document.querySelectorAll('.stage.pc').forEach(el=>el.parentElement.scrollLeft=stage.parentElement.scrollLeft);
});
$('#skip').addEventListener('click',e=>{e.preventDefault(); root.focus();});
$('#share').innerHTML=ic('link-45deg',21)+'<span>リンクをコピー</span>';
let timer;
$('#share').addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(location.href);
    $('#notice').textContent='リンクをコピーしました';
    clearTimeout(timer);
    timer=setTimeout(()=>$('#notice').textContent='',2300);
  }catch{
    $('dialog input').value=location.href;
    $('dialog').showModal();
    $('dialog input').select();
  }
});
window.addEventListener('hashchange',()=>{
  restore();render(); window.scrollTo(0,0); root.focus({preventScroll:true});
});
restore();
render();
