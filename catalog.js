'use strict';
const $=selector=>document.querySelector(selector);
const root=$('#main');
const pages={compare:'比較表',preview:'操作プレビュー',research:'調査ノート'};
const ids={compare:'grid',preview:'mouse2',research:'book'};
const types={settings:['文字リンク','fonts'],search:['検索','search'],globe:['言語切替','globe']};
const mobileTargets={nav:'メニュー',aside:'更新情報',globe:'言語切替'};
const targets={settings:'設定集',story:'ストーリー',search:'検索',globe:'言語切替'};
const names={plan:'デザイン',subject:'部品',size:'表示幅',target:'状態を付ける項目',phase:'操作状態',group:'表示する列'};
const initial={plan:1,subject:'settings',size:'pc',target:'settings',phase:'h',current:'story',group:'simple',expanded:false,both:true,en:false};
let s;
function restore(){
  const [part,param]=location.hash.slice(1).split('?');
  const q=new URLSearchParams(param);
  const read=(name,map)=>Object.hasOwn(map,q.get(name))?q.get(name):initial[name];
  s={page:Object.hasOwn(pages,part)?part:'compare',
    plan:/^[0-5]$/.test(q.get('plan'))?Number(q.get('plan')):1,
    subject:read('subject',types),group:read('group',{simple:1,combo:1}),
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
  const [first,second]=t.split('＋');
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
function tryLink(n,phase='h',current=false) {
  const target=s.subject;
  return link('preview',{plan:n,target,size:'pc',phase,expanded:current&&target==='globe',current:current&&target!=='globe'?target:'story',en:false});
}
function compare() {
  const action=s.subject==='globe';
  const state=action?'展開中':'現在地';
  const states=[
    ['通常','free'],['ホバー','h'],['フォーカス','f'],['押下','p'],
    ['ホバー＋フォーカス','hf'],[state+'＋ホバー','h',true],[state+'＋フォーカス','f',true]
  ];
  const heading=states.map(([t],j)=>`<div class="col col${j}">${breakLabel(t)}</div>`).join('');
  return head('ヘッダーの操作状態','見本を選ぶと、ヘッダー全体で試せます。',
    segment('subject',types))+
    `<div class="narrow">${segment('group',{simple:'ホバー・フォーカス・押下',combo:'状態の重なり'})}</div>
    <div class="sheet ${s.group}">
      <div class="matrix ruler"><div class="legend">デザイン <small>6 種</small></div><div class="columns">${heading}</div></div>
      ${variants.map((v,n)=>`<section class="matrix">
        <h2><a href="${tryLink(n)}" class="rowlink">
          <span class="code">C${n}</span><span>${v.name}${n===1?'<em>推奨</em>':''}<small>${v.sub}</small></span>
          <span class="go"><span>試す</span>${ic('chevron-right',14)}</span>
        </a></h2>
        <div class="columns strip sample v${n}">${states.map(([title,phase,current],j)=>{
          const dest=tryLink(n,phase,current);
          return `<a class="col col${j}" aria-label="C${n} ${v.name}・${types[s.subject][0]}・${title}を試す" href="${dest}">
            <span aria-hidden="true" class="mobile-label">${breakLabel(title)}</span>
            ${control(s.subject,{current,still:true,phase})}
          </a>`;
        }).join('')}</div>
      </section>`).join('')}
    </div>
    <div class="footnote">${ic('hand-index-thumb',17)}<span>押下はマウスのボタンを押している間の表示です。${action?'「展開中」は言語メニューを開いたボタンです。':'細線と菱形は、今いるページを示します。'}</span></div>
    <div class="rec"><div><h2>最初に試すなら、C1「淡い面」</h2>
      <p>黒い文字と菱形を残し、ホバーは水色、フォーカスは外枠に分けました。線だけで軽く見せたい場合はC2、白抜きを残すならC4も比較できます。</p></div>
      <a class="solid" href="${link('preview',{plan:1,size:'pc',subject:s.subject,target:s.subject,current:action?'story':s.subject,expanded:action,both:true,phase:'hf',en:false})}">C1と現行を比較 ${ic('arrow-right',17)}</a></div>`;
}
function preview(){
  const n=s.plan, v=variants[n], phone=s.size==='phone';
  const options=Object.fromEntries(variants.map((item,i)=>[i,`<b>C${i}</b> ${item.name}`]));
  const paired=s.both&&n!==0;
  return head('操作プレビュー','マウスやTabの操作中は、状態の固定を一時解除します。',
      segment('size',{pc:['PC','display'],phone:['スマホ','phone']}))+
    `<div class="panel">
      ${segment('plan',options)}
      <div class="options">
        <div class="field"><label for="pin">対象</label><select id="pin">${Object.entries(phone?mobileTargets:targets).map(([k,t])=>`<option value="${k}" ${s.target===k?'selected':''}>${t}</option>`).join('')}</select></div>
        ${segment('phase',phaseNames)}
        ${s.target==='globe'?`<label class="check expand"><input type="checkbox" id="expand" ${s.expanded?'checked':''}>展開中</label>`:''}
        <label class="check"><input type="checkbox" id="both" ${s.both?'checked':''} ${n===0?'disabled':''}>現行と並べる</label>
        <button id="reset" aria-label="表示を初期状態に戻す" title="表示を初期状態に戻す">${ic('arrow-counterclockwise',17)}</button>
      </div>
    </div>
    <div class="hint"><div id="pin-note"></div>
      <span class="scrollhint" ${phone?'hidden':''}>${ic('arrows-expand',16)}PCの見本は横にスクロールできます</span></div>
    <div class="plays ${phone?'mini':'wide'} ${paired?'paired':''}">
      ${example(n,'a')+ (paired?example(0,'b'):'')}
    </div>
    <div class="observations"><div><h2>C${n}　${v.name}</h2><p>${v.cue}${v.trade}</p>
      <a class="text-link-out" href="${link('research')}">調査ノートを読む ${ic('arrow-right',16)}</a></div>
      <dl>${v.style.map((t,i)=>`<div><dt>${['ホバー','フォーカス','押下'][i]}</dt><dd>${t}</dd></div>`).join('')}</dl>
    </div>
    <p class="footnote">読者用ヘッダーの見本です。リンクを押すと見本内の現在地が移ります。言語切替は両方の見本に反映されます。Escで開いたメニューを閉じられます。</p>`;
}
function updateHint(){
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
    `<div class="insights">${[['現在地','細線と菱形','下の印はずっと残す','free',true],['ホバー','内側の面','移動先が分かる程度に明るく','h'],['フォーカス','外側の輪郭','現在地と重なっても一周見える','hf',true]].map(([key,t,lead,phase,current])=>
      `<div><div class="sample strip v1">${control('settings',{current,phase,still:true})}</div><h2>${key}　<span>${t}</span></h2><p>${lead}</p></div>`).join('')}
    </div>
    <section class="notes"><h2>国内サービスでの見え方</h2>
    <p>各サイトの公開HTMLとスタイルシートを取得し、Chromiumの幅1,680pxで通常時、ホバー、押下、Tab移動を比較しました。JavaScriptは無効で、画像とWebフォントを省いた再現です。図は各リンクで観察した文字や線の変化を抜き出した模式図です。</p>
    ${sourceTable(services)}</section>
    <section class="notes"><h2>公式の見本と実装から取り入れたこと</h2>
    <p>ヘッダーとタブの見本に加え、文字リンクのフォーカス表現も参照しました。C番号の横には、Eternalia向けの変更点を記しました。</p>
    ${sourceTable(systems)}</section>
    <section class="notes"><h2>色と操作範囲</h2><p>ヘッダーは sky、フォーカスは flow の既存色を使いました。C1のホバーと押下には明るい面向けの操作色を試しています。数字はフォーカスの外枠と隣の背景色から計算したコントラスト比です。</p>
    <div class="tones"><div class="sample strip v1">${control('settings',{current:true,phase:'f',still:true})}<div><b>7.18 : 1</b><small>flow.dark.40 ／ sky.origin</small></div></div>
    <div class="sample strip v1 dark">${control('settings',{phase:'f',still:true})}<div><b>10.81 : 1</b><small>flow.light.100 ／ void.30</small></div></div></div>
    <p>PCのリンク高とアイコンの一辺は44px以上を保ち、見た目だけ切り替えます。画面幅1,100px以下では左右のメニューボタンを使い、開いたパネル内では暗い面用の外枠を使います。比較はデザイン検討用で、WCAG適合の判定は行っていません。</p></section>
    <section class="notes"><h2>確認に使った基準</h2><div class="sources guidance">${guidance.map(([name,url,t])=>`<article><h3>${outbound(name,url)}</h3><p>${t}</p></article>`).join('')}</div></section>`;
}
function render(){
  syncLocation();
  root.innerHTML=({compare,preview,research})[s.page]();
  if(s.page==='preview') {
    refreshCurrent();
    document.querySelectorAll('.stage').forEach(wire);
    updateHint();
    const panes=document.querySelectorAll('.wide .viewport');
    if(panes.length===2)panes.forEach((pane,i)=>pane.addEventListener('scroll',()=>{
      const twin=panes[1-i];
      if(Math.abs(twin.scrollLeft-pane.scrollLeft)>1)twin.scrollLeft=pane.scrollLeft;
    },{passive:true}));
    if(s.expanded)document.querySelectorAll('.stage').forEach(stage=>openLayer(stage,stage.querySelector('[data-id="globe"]'),true));
  }
}
function change(delta,focus){
  Object.assign(s,delta);
  const top=window.scrollY;
  render();
  window.scrollTo(0,top);
  $(focus)?.focus({preventScroll:true});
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
  if(e.target.id==='pin')change({target:e.target.value,expanded:false},'#pin');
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
  document.querySelectorAll('.stage.pc').forEach(alignStage);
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
