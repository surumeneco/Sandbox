'use strict';
const $ = selector => document.querySelector(selector);
const arena = $('#arena'), dialog = $('dialog'), opponent = $('.opponent select');
const modes = document.querySelectorAll('[data-d]');
const mark = p => '<svg aria-hidden="true" class="symbol '+p+'"><use href="#'+p+'"/></svg>';
const rays = '<svg class="rays" aria-hidden="true" viewBox="0 0 24 32"><path d="M5 9l7-6M7 16h11M5 23l7 6"/></svg>';
const number = (n, axis) => Math.floor(n / 3 ** axis) % 3;

// Each cell is a base-three number with digits x, y, z and optionally w.
// Two endpoints form a line exactly when every coordinate has an integer midpoint.
function newGame(dim) {
  const board = Array(3 ** dim).fill(null);
  const lines = [];
  for (let a=0; a<board.length; a++) {
    for (let b=a+1; b<board.length; b++) {
      let straight = true;
      for (let k=0; k<dim; k++) {
        if ((number(a,k) + number(b,k)) % 2) { straight=false; break; }
      }
      if (straight) lines.push([a,(a+b)/2,b]);
    }
  }
  return {board, lines, moves:[], wins:[]};
}

let dim=3, cells=[], timer;
const games = {};
const game = () => games[dim+opponent.value] ??= newGame(dim);
const turn = () => game().moves.length%2 ? 'x' : 'o';
const ended = () => game().wins.length || game().moves.length===game().board.length;
const thinking = () => opponent.value==='cpu' && turn()==='x' && !ended();
const label = i => (dim===4 ? 'ABC'[number(i,3)]+'組、' : '')+
  '第'+(number(i,2)+1)+'層、'+(number(i,1)+1)+'行'+(number(i,0)+1)+'列';

const colors=['#12869b','#7561c8','#da752e'];
function stack(z) {
  let icon='<svg viewBox="0 0 36 36" aria-hidden="true">';
  for(let k=2;k>=0;k--) {
    icon+='<path transform="translate(0 '+(k*7)+')" fill="'+(k===z?(dim===3?colors[z]:'#ffda54'):'#fffefa')+'" d="M18 2 34 10 18 18 2 10Z"/>';
  }
  return icon+'</svg>';
}

function build() {
  clearTimeout(timer);
  $('main').classList.toggle('four',dim===4);
  $('#playerIcon').setAttribute('href',opponent.value==='cpu'?'#bot':'#people');
  modes.forEach(button=>button.setAttribute('aria-pressed',+button.dataset.d===dim));
  let html=dim===4?'<div></div>':'';
  for(let z=0;z<3;z++) html+='<div class="layer">'+stack(z)+'第'+(z+1)+'層</div>';
  for(let w=0;w<(dim===4?3:1);w++) {
    if(dim===4) html+='<div class="axis" style="--group:'+colors[w]+'"><svg aria-hidden="true"><use href="#cube"/></svg>'+'ABC'[w]+'組</div>';
    for(let z=0;z<3;z++) {
      html+='<div class="face">'+'<button class="cell"></button>'.repeat(9)+'</div>';
    }
  }
  arena.innerHTML=html+'<svg id="lines" aria-hidden="true"></svg>';
  cells=Array.from(arena.querySelectorAll('.cell'));
  cells.forEach((button,i)=>{
    button.onclick=()=>{ if(!thinking()) play(i); };
    button.onpointerenter=e=>{if(e.pointerType==='mouse') preview(i);};
    button.onpointerleave=clearPreview;
    button.onfocus=()=>{if(button.matches(':focus-visible'))preview(i);};
    button.onblur=clearPreview;
  });
  model.configure();
  render();
}

function clearPreview(){
  arena.querySelectorAll('.linked').forEach(c=>c.classList.remove('linked'));
  arena.querySelector('.ghost')?.remove();
  model.hover(null);
}

function preview(i) {
  clearPreview();
  model.hover(i);
  if(ended() || thinking() || game().board[i]) return;
  for (let j=i%9; j<cells.length; j+=9) {
    if(j!==i && !game().board[j] && (dim===3 || number(j,3)===number(i,3) || number(j,2)===number(i,2)))
      cells[j].classList.add('linked');
  }
  cells[i].innerHTML=mark(turn()).replace('symbol','symbol ghost');
}

function drawLines() {
  const rect=arena.getBoundingClientRect();
  $('#lines').innerHTML=game().wins.map(line=>{
    const points=line.map(i=>{
      const r=cells[i].getBoundingClientRect();
      return [r.left+r.width/2-rect.left,r.top+r.height/2-rect.top].join(',');
    });
    return '<polyline points="'+points.join(' ')+'"/>';
  }).join('');
}

function render(animate=false) {
  clearTimeout(timer);
  const {board,moves,wins}=game();
  const last=moves.at(-1), winner=wins.length ? board[last] : null;
  const player=winner||turn();
  const cpu=thinking(), done=ended();
  const status=winner?'の勝ち！':done?'引き分け':cpu?'が思考中…':'の番です';
  $('.status').innerHTML=rays+(done&&!winner?'':'<span aria-label="'+(player==='o'?'マル':'バツ')+'">'+mark(player)+'</span>')+status+rays;
  $('#hint').textContent=winner?(wins.length>1?wins.length+'本の列が同時に揃いました！':'3つ一直線に揃いました！'):
    done?'すべてのマスが埋まりました':dim===3?'層をまたいでも、一直線に3つで勝ち！':'層や組をまたいでも、一直線に3つで勝ち！';
  $('#undo').disabled=!moves.length;
  $('#reset').classList.toggle('again',!!done);
  $('#reset span').textContent=done?'もう一度':'リセット';
  $('#reset').setAttribute('aria-label',$('#reset span').textContent);
  arena.classList.toggle('locked',!!(done||cpu));
  cells.forEach((c,i)=>{
    const won=wins.some(line=>line.includes(i));
    c.className='cell'+(won?' win':winner?' lost':i===last?' last':'');
    c.innerHTML=board[i]?mark(board[i]):'';
    if(i===last && animate) c.firstChild.classList.add('pop');
    c.setAttribute('aria-label',label(i)+'、'+(board[i]==='o'?'マル':board[i]?'バツ':'空き')+(won?'、勝利ライン':''));
    c.setAttribute('aria-disabled',!!(board[i]||done||cpu));
    c.tabIndex=board[i]||done||cpu?-1:0;
  });
  drawLines();
  model.update();
  if(cpu) timer=setTimeout(()=>play(cpuMove()),460);
}

function play(i) {
  const g=game();
  if(ended()||g.board[i]) return;
  const p=turn();
  g.board[i]=p;
  g.moves.push(i);
  g.wins=g.lines.filter(line=>line.every(n=>g.board[n]===p));
  render(true);
}

function cpuMove() {
  const {board,lines}=game();
  const scores=board.map(p=>p?-Infinity:Math.random()*3);
  for(const line of lines) {
    const free=line.filter(i=>!board[i]);
    if(free.length===1) {
      if(line.every(i=>board[i]!=='o')) return free[0];
      if(line.every(i=>board[i]!=='x')) scores[free[0]]+=100;
    }
    if(free.length===2 && line.some(i=>board[i]==='x')) free.forEach(i=>scores[i]+=1);
  }
  return scores.indexOf(Math.max(...scores));
}

$('#undo').onclick=()=>{
  const g=game();
  do { g.board[g.moves.pop()]=null; } while(opponent.value==='cpu' && turn()==='x');
  g.wins=[];
  render();
};
$('#reset').onclick=()=>{games[dim+opponent.value]=newGame(dim);render();};
modes.forEach(button=>button.onclick=()=>{dim=+button.dataset.d;build();});
opponent.onchange=build;
$('#help').onclick=()=>{
  const four=dim===4;
  $('#modelHelp').textContent=four?'超立方体の境界には、立方体が8つあります。これが「胞」です。初期の向きでは、外側がA組の胞、内側がC組の胞で、B組は中間の断面です。4次元回転で、横の方向と組の方向が入れ替わっていきます。':'初期の向きでは、上から順に第1層、第2層、第3層です。点をタップすると、対応するマスを確認できます。';
  $('#rule').textContent=four?'横に並ぶ3層が1組です。A・B・Cの3組をまたいでも、同じ位置や等間隔の斜めに並べば勝ちです。':
    '3枚の盤は、重なった層を広げたものです。層をまたいで同じ位置に置いたり、1マスずつずらして斜めに揃えたりできます。';
  $('.mini').innerHTML=Array.from({length:four?9:3},(_,i)=>{
    const active=!four||i%4===0;
    let face='<div class="face'+(active?'':' muted')+'">';
    for(let j=0;j<9;j++) face+=active&&j===i%3*4?'<span class="filled">'+mark('o')+'</span>':'<span></span>';
    return face+'</div>';
  }).join('');
  $('#example').textContent=four?'図の例では、A組の第1層の左上、B組の第2層の中央、C組の第3層の右下で揃います。':
    '図の例では、第1層の左上、第2層の中央、第3層の右下で揃います。';
  dialog.showModal();
};
dialog.querySelectorAll('button').forEach(b=>b.onclick=()=>dialog.close());
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
};
// The view uses the same base-three coordinates and winning lines as the board.
const model = (()=>{
  const canvas=$('#space'), ctx=canvas.getContext('2d'), panel=$('#model');
  const slice=$('#slice'), spin=$('#xw'), zoom=$('#zoom'), expand=$('#expand');
  const ink='#242c39';
  const views={};
  let view,points=[],hovered=null,picked=null,drag=null,frame;
  function home(){
    Object.assign(view,{yaw:dim===3?-.48:-.37,pitch:dim===3?.31:.36,angle:0});
    spin.value=0;
    schedule();
  }
  function configure(){
    const four=dim===4;
    panel.classList.toggle('hyper',four);
    $('#modelTitle').textContent=four?'超立方体':'立方体';
    if(!views[dim]) { view=views[dim]={slice:''}; home(); }
    view=views[dim];
    slice.innerHTML='<option value="">全体</option>'+(four?
      '<optgroup label="8つの胞"><option value="30">A組の胞</option><option value="32">C組の胞</option>'+
      '<option value="00">左の胞</option><option value="02">右の胞</option>'+
      '<option value="10">奥の胞</option><option value="12">手前の胞</option>'+
      '<option value="20">第1層の胞</option><option value="22">第3層の胞</option></optgroup>'+
      '<optgroup label="中央断面"><option value="31">B組の断面</option></optgroup>':
      [0,1,2].map(i=>'<option value="2'+i+'">第'+(i+1)+'層</option>').join(''));
    slice.value=view.slice;
    spin.value=view.angle;
    drag=null;
  }
  function included(i){
    return !view.slice || number(i,+view.slice[0])===+view.slice[1];
  }
  function sync(){
    cells.forEach((c,i)=>{
      c.classList.toggle('outside',!included(i));
      c.classList.toggle('locate',i===picked);
    });
    schedule();
  }
  function schedule(){
    if(!frame) frame=requestAnimationFrame(draw);
  }
  function rotate(x,y,r){
    return [x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
  }
  function project(i) {
    let x=number(i,0)-1,y=number(i,1)-1,z=number(i,2)-1,w=number(i,3)-1;
    if(dim===4){
      [x,w]=rotate(x,w,view.angle*Math.PI/180);
      // Off-axis perspective keeps the three central points separately visible.
      const f=1/(1+.43*w);
      x=(x+.32*w)*f; y=(y-.17*w)*f; z=(z+.16*w)*f;
    }
    [x,y]=rotate(x,y,view.yaw);
    [y,z]=rotate(y,z,view.pitch);
    const scale=1/(1-y/13);
    return {i,x:x*scale,y:z*scale,depth:y,scale};
  }
  function path(ids,color,width,fill,alpha=1,dashed=false){
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.beginPath();
    ids.forEach((i,k)=>{
      const p=points[i];
      if(k===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
    });
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill();}
    if(color){
      if(dashed)ctx.setLineDash([4,5]);
      ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
    }
    ctx.restore();
  }
  function circle(x,y,r,fill,stroke,width=1){
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
  }
  function planes(u){
    const reverse=Math.cos(view.pitch)<0;
    for(let l=0;l<3;l++){
      const z=reverse?l:2-l, a=z*9, c=colors[z];
      const q=[a,a+2,a+8,a+6],active=included(a);
      path(q,null,0,'#ffffff',active?.65:.08);
      path(q,null,0,c,active?.15:.03);
      for(let k=0;k<3;k++){
        path([a+k,a+k+6],c,(k===1?1.3:2.25)*u,null,active?.9:.19);
        path([a+3*k,a+3*k+2],c,(k===1?1.3:2.25)*u,null,active?.9:.19);
      }
    }
    for(let i=0;i<9;i++) path([i,i+18],ink,1.35*u,null,view.slice?.15:.46,true);
  }
  function hypercube(u){
    const axis=view.slice? +view.slice[0]:3;
    const free=[0,1,2,3].filter(k=>k!==axis).map(k=>3**k);
    const step=3**axis;
    // Three parallel cubes. A fixed extreme coordinate defines one of the eight cells.
    for(const level of [0,1,2]){
      const base=level*step,c=axis===3?colors[level]:ink,active=included(base);
      const [a,b,d]=free;
      for(const offset of [0,2*d]){
        const s=base+offset;
        path([s,s+2*a,s+2*a+2*b,s+2*b],null,0,c,active?(view.slice?.12:.045):.01);
      }
      for(let j=0;j<3;j++){
        const [h,v]=free.filter((_,k)=>k!==j);
        for(let m=0;m<3;m++) for(let n=0;n<3;n++){
          const i=base+m*h+n*v,edge=m!==1&&n!==1;
          path([i,i+2*free[j]],c,(edge?2.1:1)*u,null,
            !active?.085:edge?(!view.slice&&level===1?.58:.96):view.slice?.50:.16);
        }
      }
    }
    for(const {i} of points){
      if(number(i,axis)!==0)continue;
      if(free.every(k=>Math.floor(i/k)%3!==1))
        path([i,i+2*step],ink,1.65*u,null,view.slice?.17:.74);
    }
  }
  function draw(){
    frame=null;
    const w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(3,window.devicePixelRatio||1);
    if(!w||!h)return;
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,w,h);ctx.lineJoin='round';ctx.lineCap='round';
    const {board,wins,moves}=game(), four=dim===4;
    points=board.map((_,i)=>project(i));
    const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
    const u=Math.min(1.6,Math.max(.76,Math.min(w,h)/340));
    const fit=Math.min((w-44*u)/(right-left),(h-45*u)/(bottom-top));
    points.forEach(p=>{
      p.x=w/2+(p.x-(left+right)/2)*fit;
      p.y=h/2+(p.y-(top+bottom)/2)*fit;
    });
    const target=hovered??picked??(wins.length?null:moves.at(-1));
    const focus=hovered??picked;
    const axis=four?3:2;
    if(four)hypercube(u);else planes(u);
    for(const line of wins){
      path(line,ink,8*u,null,.91);
      path(line,'#ffda54',4.5*u,null);
    }
    function priority(p){
      return p.i===target?6:wins.some(line=>line.includes(p.i))?5:board[p.i]?4:included(p.i)?2:1;
    }
    const ordered=[...points].sort((a,b)=>priority(a)-priority(b)||a.depth-b.depth);
    for(const {i,x,y,scale} of ordered){
      const c=colors[number(i,axis)],on=included(i),selected=i===target;
      const won=wins.some(line=>line.includes(i)),player=board[i];
      const r=(four?(view.slice?4.6:3.6):6.6)*u*scale;
      if(!player&&!selected){
        ctx.globalAlpha=on?1:.17;
        circle(x,y,r,'#fffefa',c,1.65*u);
        ctx.globalAlpha=1;
        continue;
      }
      const size=(four?10:13)*u;
      if(selected||won)circle(x,y,size+3*u,'#ffda54',ink,1.2*u);
      circle(x,y,size,'#fffefa',ink,1.3*u);
      if(!player){circle(x,y,size*.55,c);continue;}
      const paint=player==='o'?'#f3543e':'#2885df';
      if(player==='o')circle(x,y,size*.53,null,paint,size*.26);
      else {
        const t=size*.41;
        ctx.beginPath();ctx.moveTo(x-t,y-t);ctx.lineTo(x+t,y+t);
        ctx.moveTo(x+t,y-t);ctx.lineTo(x-t,y+t);
        ctx.strokeStyle=paint;ctx.lineWidth=size*.27;ctx.stroke();
      }
    }
    $('#guide').textContent=focus!=null?label(focus).replaceAll('、',' · '):'ドラッグで回転 · 点をタップで位置を確認';
    $('#spin output').textContent=view.angle+'°';
    canvas.setAttribute('aria-label',(four?'超立方体':'立方体')+'。矢印キーで回転。'+
      (moves.length?'直前の手は'+label(moves.at(-1)):'空の盤面'));
  }
  function hit(e){
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    let best=null,d=e.pointerType==='mouse'?11:18;
    for(const p of points){
      if(!included(p.i)) continue;
      const dist=Math.hypot(x-p.x,y-p.y);
      if(dist<d){d=dist;best=p.i;}
    }
    return best;
  }
  canvas.onpointerdown=e=>{
    if(drag||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:view.yaw,pitch:view.pitch,moved:false};
  };
  canvas.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved && Math.hypot(dx,dy)<5)return;
    drag.moved=true;
    view.yaw=drag.yaw-dx*.012;
    view.pitch=drag.pitch+dy*.012;
    schedule();
  };
  canvas.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    if(!drag.moved){
      const i=hit(e);
      picked=picked===i?null:i;
      sync();
    }
    drag=null;
  };
  canvas.onlostpointercapture=()=>{drag=null;};
  canvas.onkeydown=e=>{
    if(e.key==='Home')home();
    else if(e.key==='ArrowLeft')view.yaw+=.14;
    else if(e.key==='ArrowRight')view.yaw-=.14;
    else if(e.key==='ArrowUp')view.pitch-=.14;
    else if(e.key==='ArrowDown')view.pitch+=.14;
    else return;
    e.preventDefault();schedule();
  };
  slice.onchange=()=>{view.slice=slice.value;picked=null;sync();};
  spin.oninput=()=>{view.angle=+spin.value;schedule();};
  $('#home').onclick=()=>{picked=null;home();sync();};
  function movePanel(big){
    (big?zoom:$('#dock')).append(panel);
    expand.title=big?'閉じる':'拡大';
    expand.setAttribute('aria-label',expand.title);
    expand.querySelector('svg').innerHTML=big?'<path d="m5 5 14 14M5 19 19 5"/>':'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>';
    schedule();
  }
  expand.onclick=()=>{
    if(zoom.open){zoom.close();return;}
    movePanel(true);zoom.showModal();expand.focus({preventScroll:true});
  };
  zoom.onclose=()=>{movePanel(false);expand.focus({preventScroll:true});};
  zoom.onclick=e=>{if(e.target===zoom)zoom.close();};
  new ResizeObserver(schedule).observe(canvas);
  return {configure,update(){picked=hovered=null;sync();},hover(i){hovered=i;schedule();}};
})();
build();
new ResizeObserver(drawLines).observe(arena);
