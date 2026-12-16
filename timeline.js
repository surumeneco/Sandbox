'use strict';
const $ = selector => document.querySelector(selector);
const input = $('#base'), list = $('#popup'), region = $('.scroll');
const names = ['星見暦','航海暦','王都暦','森守暦','珊瑚暦','島嶼暦','双月暦','千鳥暦','風読暦','山麓暦','北辰暦','灯台暦'];
const epochs = [0,36,72,-24,10,84,15,2,-61,51,90,110];
const years = [92,110,113,126];
const entries = [
 ['彗星の帰還','西海図の完成','港の開設','','白い礁の発見','','双月の蝕','','北風の記録','峠の開通','観測所の開設',''],
 ['冬至の観測','船団の出航','海路の整備','森の道標','','島の測量','夜間航行の開始','渡り鳥の調査','','峡谷の架橋','北極星の測量','灯台の初点灯'],
 ['新星の記録','','水路橋の竣工','石碑の建立','珊瑚の移植','定期船の就航','','湾内の調査','風向計の完成','','冬の航路開通','海霧の夜'],
 ['潮汐表の改訂','大陸への航海','市場の移転','','外洋への航路','海図の刊行','海上の祭典','','島風の観測','山道の整備','','岬の開港']
];
let base = 0, cursor = 0, ids = [], proposed = true, expanded = false;
const tell = value => { $('#status').textContent = value; };
function guide(){
  tell(proposed ? '修正案では、移動した候補やリンクが見える位置まで自動でスクロールします。' :
    '修正前です。候補の末尾や、左へ戻るときのリンクが隠れることがあります。');
}
function link(label, detail, id) {
  const a = document.createElement('a');
  a.textContent = label; a.href = '#' + id;
  a.addEventListener('click', e => {
    e.preventDefault();
    $('#detail').textContent = label;
    $('#description').textContent = detail();
    $('dialog').showModal();
  });
  return a;
}
for (const [n,name] of names.entries()) {
  const th = document.createElement('th'); th.scope = 'col';
  th.append(link(name, () => name+'の0年は、'+names[base]+'の'+(epochs[n]-epochs[base])+'年です。', 'era-'+n));
  $('thead tr').append(th);
}
for (const [i,year] of years.entries()){
  const tr = $('tbody').insertRow(), th = document.createElement('th');
  th.scope='row'; tr.append(th);
  entries[i].forEach((name,n)=>{
    const cell = tr.insertCell();
    if(!name) return;
    const num = document.createElement('small'); num.textContent = year-epochs[n]+'年';
    cell.append(num,link(name,()=> names[n]+(year-epochs[n])+'年。'+names[base]+'では'+(year-epochs[base])+'年にあたります。','event-'+i+'-'+n));
  });
}
function render(){
  $('#current').textContent = '確定した基準　'+names[base];
  document.querySelectorAll('tbody th').forEach((th,i)=>{
    const name=document.createElement('small'); name.textContent=names[base];
    th.replaceChildren(name,years[i]-epochs[base]+'年');
  });
  input.value = names[base];
}
function place(){
  if(!expanded||!proposed)return;
  const box=input.getBoundingClientRect(), edge=8;
  const view=window.visualViewport, y=view?.offsetTop||0, h=view?.height||innerHeight;
  const up=box.top-y-edge, down=y+h-box.bottom-edge;
  const above=down<220 && up>down, room=Math.max(0,above?up:down);
  const width=Math.min(innerWidth-2*edge,Math.max(box.width,216));
  Object.assign(list.style,{left:Math.max(edge,Math.min(innerWidth-edge-width,box.left))+'px',width:width+'px',
    visibility:box.bottom<y||box.top>y+h?'hidden':'visible',
    top:above?'auto':box.bottom+'px',bottom:above?(innerHeight-box.top)+'px':'auto',
    maxHeight:'min(16rem,'+room+'px)'});
}
function expose(option){
  const el=option.getBoundingClientRect(), start=list.getBoundingClientRect().top+list.clientTop;
  const adjustment=el.height>list.clientHeight ? el.top-start+(el.height-list.clientHeight)/2 :
    el.top<start ? el.top-start : Math.max(0,el.bottom-start-list.clientHeight);
  if(adjustment)list.scrollBy({top:adjustment,behavior:'instant'});
}
function reposition(event){
  if(event.target===list||!proposed||!expanded)return;
  place();
  if(ids.length)expose(list.children[cursor]);
}
function paint(){
  const option=list.children[cursor];
  for(const child of list.children) child.classList.toggle('active',child===option&&!!ids.length);
  if(!ids.length){input.removeAttribute('aria-activedescendant');return;}
  input.setAttribute('aria-activedescendant',option.id);
  if(proposed) expose(option);
  tell('候補　'+names[ids[cursor]]+'（'+(cursor+1)+' / '+ids.length+'）　確定した基準　'+names[base]);
}
function populate(typed){
  ids=names.map((_,i)=>i).filter(i=>names[i].includes(input.value.trim()));
  cursor=typed?0:Math.max(0,ids.indexOf(base));
  list.replaceChildren();
  list.setAttribute('role',ids.length?'listbox':'status');
  list.setAttribute('aria-label',ids.length?'表示基準':'検索結果');
  input.setAttribute('aria-expanded',String(!!ids.length));
  input.setAttribute('aria-controls',list.id);
  for(const id of ids){
    const el=document.createElement('div');el.id='option-'+id; el.setAttribute('role','option');
    el.setAttribute('aria-selected',String(id===base)); el.textContent=names[id];
    el.addEventListener('click',()=>commit(id)); list.append(el);
  }
  if(!ids.length){
    const el=document.createElement('div'); el.id='empty';el.textContent='該当する暦はありません。'; list.append(el);
    tell('検索結果は0件です。確定した基準は'+names[base]+'のままです。');
  }
  list.hidden=false;
  if(proposed&&typeof list.showPopover==='function'&&!list.matches(':popover-open')){
    list.setAttribute('popover','manual'); list.showPopover();
  }
  place(); paint();
}
function openList(){
  if(expanded)return;
  expanded=true;input.value='';populate(false);
}
function closeList(){
  if(!expanded)return;
  expanded=false;
  if(list.hasAttribute('popover')){list.hidePopover();list.removeAttribute('popover');}
  list.hidden=true;list.removeAttribute('style');list.replaceChildren();
  input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');input.removeAttribute('aria-controls');
  input.value=names[base];tell('基準は'+names[base]+'のままです。');
}
function commit(id){base=id;closeList();render();tell('表示基準を'+names[base]+'に確定しました。左端の年数を換算しました。');}
list.addEventListener('mousedown',e=>e.preventDefault());
input.addEventListener('focus',openList);
input.addEventListener('click',openList);
input.addEventListener('blur',closeList);
input.addEventListener('input',()=>{expanded=true;populate(true);});
input.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    if(!expanded){openList();return;}
    if(ids.length){cursor=(cursor+(e.key==='ArrowDown'?1:-1)+ids.length)%ids.length;paint();}
  }else if(e.key==='Enter'&&expanded&&ids.length){e.preventDefault();commit(ids[cursor]);}
  else if(e.key==='Escape'){e.preventDefault();closeList();}
});
window.addEventListener('scroll',reposition,{capture:true,passive:true});
window.addEventListener('resize',reposition);
window.visualViewport?.addEventListener('resize',reposition);
window.visualViewport?.addEventListener('scroll',reposition);
region.addEventListener('focusin',e=>{
  const a=e.target.closest('a'); if(!a)return;
  tell('選択中のリンク　'+a.textContent+'　　Enterで詳細を開けます。');
  if(!proposed)return;
  requestAnimationFrame(()=>{
    if(document.activeElement!==a)return;
    a.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    const edge=a.closest('tr').firstElementChild.getBoundingClientRect().right;
    const offset=a.getBoundingClientRect().left-edge-4;
    if(offset<0)region.scrollBy({left:offset,behavior:'instant'});
  });
});
function mode(next){
  closeList(); proposed=next;
  document.body.classList.toggle('old',!next);
  $('#new').setAttribute('aria-pressed',String(next));$('#old').setAttribute('aria-pressed',String(!next));
  region.scrollLeft=0;guide();
}
$('#old').onclick=()=>mode(false);
$('#new').onclick=()=>mode(true);
$('#reset').onclick=()=>{base=0;render();mode(proposed);};
$('#tryBase').onclick=()=>{input.focus();input.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});openList();cursor=ids.length-1;place();paint();};
$('#tryLink').onclick=()=>$('thead th:last-child a').focus();
render();guide();
