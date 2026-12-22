'use strict';
const $ = selector => document.querySelector(selector);
const arena = $('#arena'), dialog = $('dialog'), opponent = $('select');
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

function stack(z) {
  let icon='<svg viewBox="0 0 36 36" aria-hidden="true">';
  for(let k=2;k>=0;k--) {
    icon+='<path transform="translate(0 '+(k*7)+')" fill="'+(k===z?'#ffda54':'#fffefa')+'" d="M18 2 34 10 18 18 2 10Z"/>';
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
    if(dim===4) html+='<div class="axis"><svg aria-hidden="true"><use href="#cube"/></svg>'+'ABC'[w]+'組</div>';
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
  render();
}

function clearPreview(){
  arena.querySelectorAll('.linked').forEach(c=>c.classList.remove('linked'));
  arena.querySelector('.ghost')?.remove();
}

function preview(i) {
  clearPreview();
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
build();
new ResizeObserver(drawLines).observe(arena);
