'use strict';
const patterns=[
['テキストを一列に','主要な行き先を同じ重みで並べ、現在地に下線を引く。','行き先を見ながら、一度の操作で別の領域へ移れる。','項目名が長い場合や、ログイン後に操作が増える場合の横幅を確認する。ロゴを中央に置くと、左右の項目数の違いが目につきやすい。','カクヨム','サンデーうぇぶり'],
['アイコンとラベル','図記号と名前を上下に組み、メニューの幅をそろえる。','形を覚えたあとも、初めて見るときも手がかりがある。','似たアイコンを見分けられるか、文字の大きさと段の高さの両方を確認する。','エブリスタ','小説家になろう'],
['上下二段に分ける','検索やアカウントを上段に、コンテンツへの入口を下段に集める。','性質の違う操作が混ざらず、長い項目が入る余地ができる。','上部に固定すると本文が見える範囲が狭くなる。横長の画面でも確かめる。','小説家になろう','ブクログ'],
['主な操作を強調','一番使ってほしい操作だけを、塗りのあるボタンにする。','「書く」など、ページ移動とは役割の違う操作を探しやすい。','選択中のメニューと意味が混ざらないよう、強調する箇所を絞る。','野いちご','Medium'],
['主要リンクと「すべて」','よく使う入口を残し、全体を見たいときは一覧を開く。','行き先が多くても、優先したい移動は一度で済む。','「すべて」には常に見える項目も含める。「その他」には隠した項目だけを入れる。','デジタル庁','WIRED'],
['ドロップダウン','項目の下に、そのグループだけの短いリストを開く。','同じ目的の行き先にまとまりができ、元の画面も見える。','開くボタンと移動リンクの役割を分ける。Esc キーで閉じると、元のボタンへ戻れる。','Vue.js 日本語版','Open Library'],
['メガメニュー','まとまった面を開き、見出しごとに下層の行き先を並べる。','異なる目的の項目を一度に見渡せる。名前だけでは分からない場合に説明を添えられる。','項目が少ないと面積を持て余す。スマホでは縦のグループに組み直す。','デジタル庁','GitHub'],
['サイドメニュー','ヘッダーに開閉の入口を残し、画面端から一覧を出す。','本文の横幅を確保しやすい。左端のボタンで開閉を試せる。','閉じていると項目が見えない。最初から見せたい機能を外に残すか検討する。','Gmail','Vox'],
['検索欄を中心に','探したいものが決まっている人向けに、入力欄を広く取る。','ページを移る前に名前を入力できる。「灯台」や「海」で試せる。','何を探せるのかを明示する。名前が分からない人のために一覧への入口も残す。','ブクログ','ebookjapan'],
['検索対象を選ぶ','入力欄の隣で、検索する範囲を指定する。','同名の作品と用語があっても、目的に合わせて絞れる。対象を変えたときの候補を比較できる。','選択した範囲を見落とすと、存在する情報が見つからないことがある。','ブクログ','BOOK☆WALKER'],
['検索パネルを呼び出す','短い検索ボタンから、候補を選べるパネルを開く。','普段は入力欄の幅を抑え、検索時に広い面を使える。見本内にフォーカスを置いて Ctrl K または ⌘ K でも開ける。','ショートカットに頼らず、画面のボタンからも同じ操作ができるようにする。','Docker Docs','Hugging Face'],
['言語や表示設定を分離','共通設定を一方の端に寄せ、ページ移動との間に区切りを置く。','現在の言語やテーマを変えてもコンテンツの並びが変わらない。','アイコンの識別性と、長い翻訳に切り替えた後の幅を確認する。','Vue.js 日本語版','Cloudflare'],
['読む・書くで切り替える','目的を先に選び、その目的で使うメニューを表示する。','読者と作者に必要な行き先を別のまとまりとして見せられる。','モードが切り替わったことを伝える。役割をまたぐときは操作が増える。','ノベマ！','Royal Road'],
['現在地と階層を示す','シリーズと章の位置を上部に示し、親の階層へ戻れるようにする。','同じ名前の章が別の作品にもあるとき、開いている対象が分かる。','タイトルが長い場合の省略方法と、全体を確かめる手段が要る。','Notion','Confluence'],
['読書専用のツールバー','作品名と戻る操作に、目次、文字サイズ、しおりを添える。','読んでいる途中でも本文から離れずに設定を変えられる。','通常のメニューが減るため、どこに戻れるか示す。文字サイズは本文を開いて確認できる。','Libby','Google Play ブックス'],
['本文に集中する表示','読書中は道具を畳み、必要なときに呼び戻す。','操作を減らし、狭い画面でも本文の行数を確保しやすい。「集中表示」と復帰ボタンを試せる。','操作を消すと、戻し方が分からなくなる。見本では小さな復帰ボタンを残した。','楽天Kobo 電子書籍リーダー','Google ドキュメント'],
['現行に近い配置','左からブランド、主メニュー、認証、言語を並べる。','比較の基準。シリーズ未選択時は四領域を同じ位置で無効にする。','公開画面の構成を簡略化した見本。アプリ側のルート判定やサーバーとの通信は含まない。'],
['区切り線と下線','シリーズ内の四領域を区切り、選択中の項目に太い線を引く。','項目を増やさず、サイト全体の移動と作品内の移動を見分けられる。','横幅が足りないときに区切り線が行頭に残らないかを見る。スマホはグループの間に罫線を置く。'],
['上下二段のナビ','上段を共通操作、下段をシリーズと四領域に分ける。','作者用の操作が増えても、読むための入口を二段目に配置できる。','高さを使う。狭幅では右側の一覧を小見出しで分け、上部の高さは保つ。'],
['アイコンと文字の組み合わせ','四領域に図記号を添え、メニューを開いたときも同じ記号で示す。','字面に加えて形を手がかりにできる。狭幅では四領域を二列にして、短い移動で選べる。','似た記号を見分けられるか、英語に切り替えたときに読みやすいかを見る。']
];
const icons={
 info:'M12 8h.01M10.8 11.7H12V17M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0',
 pc:'M4 4h16q2 0 2 2v10H2V6q0-2 2-2M12 17v3M8 20h8',
 mobile:'M7 2h10q1 0 1 2v16q0 2-1 2H7q-1 0-1-2V4q0-2 1-2M11 19h2',
 plus:'M5 12h14M12 5v14',check:'m4 12 5 5L20 6',x:'m5 5 14 14M19 5 5 19',
 expand:'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5',external:'M14 4h6v6m0-6L10 14M10 5H4v15h15v-6',
 compare:'M3 4h7v16H3zM14 4h7v16h-7z',search:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0M15 15l6 6',
 down:'m6 9 6 6 6-6',right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',arrow:'M3 12h17m-6-6 6 6-6 6',
 book:'M12 6c-4-3-7-2-10-1v14c3-1 6-2 10 1 4-3 7-2 10-1V5c-3-1-6-2-10 1v14',
 shelf:'M3 4v16h4V4zM10 4v16M14 5l4-1 4 15-4 1z',
 leaf:'M12 21V8M12 10C6 10 3 7 3 2c5 0 9 3 9 8Zm0 5c0-6 4-10 9-10 0 6-3 10-9 10Z',
 atlas:'m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',
 dictionary:'M6 3h14v18H6q-3 0-3-3V6q0-3 3-3ZM4 18q0-2 3-2h12M9 12l2.5-6 2.5 6m-4-2h3',
 clock:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 6v6l4 2',
 home:'m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9',user:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 7 0 1 1 16 0',
 globe:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20Z',
 lang:'M2 5h12M8 2v3M12 5c-1 6-5 10-10 12M5 8c1 3 3 5 6 7M12 21l4.7-12 4.8 12M14 17h6',
 pen:'m4 15-1 6 6-1L21 8l-5-5Zm10-10 5 5M3 21h18',bell:'M4 17h16l-2-4V9a6 6 0 1 0-12 0v4zm6 3a2.2 2.2 0 0 0 4 0',
 menu:'M3 5h18M3 12h18M3 19h18',dots:'M4 12h.3m7.6 0h.3m7.6 0h.3',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',sun:'M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 mark:'M5 3h14v18l-7-5-7 5Z',list:'M3 5h.2M3 12h.2M3 19h.2M8 5h13M8 12h13M8 19h13',read:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M8 12h8',minus:'M5 12h14',
 compass:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M15.8 8.2l-2.6 5-5 2.6 2.6-5Z'
};
function ic(key,n=18,fill='none'){return `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${key==='dots'?3.6:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`}
const el=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=id=>id<=16?String(id).padStart(2,'0'):['基準','A','B','C'][id-17];
const pageFor=id=>id>=17?'eternalia':'patterns';
const related=id=>sources.filter(s=>s.types.includes(id));
const pages={patterns:'デザイン見本',sources:'サービス別',eternalia:'Eternalia',compare:'選んだ見本'};
const groups=['すべて','配置','開閉','検索・設定','目的・現在地'];
let page='patterns',category=0,device=matchMedia('(max-width:700px)').matches?'mobile':'pc',pins=[],detailDevice,detailId,filter={word:'',category:'',type:0,method:''};
const pref={layout:'start',guest:true,chosen:true,style:'auto',expand:false,side:'right'};
const methods={項目:'項目構成',画面:'画面確認',展開:'開閉確認',公式解説:'公式解説'};
const tabs=['patterns','sources','eternalia'];
const dialog=el('modal');
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
const pinBtn=on=>ic(on?'check':'plus',16)+'<span class="iconText">'+(on?'選択済み':'比較')+'</span>';
const matrix=()=>page==='eternalia'?range(17,20):page==='compare'?pins:category?range(category*4-3,category*4):range(1,16);
function control(name,val,options,css=''){
 return `<div class="switch ${css}" role="group" aria-label="${({category:'分類',device:'表示端末',side:'開くメニュー',guest:'閲覧者',chosen:'シリーズ',detailDevice:'拡大時の端末',expand:'メニュー表示'})[name]}">${options.map(([v,label])=>`<button data-opt="${name}" data-val="${v}" aria-pressed="${v===val}">${label}</button>`).join('')}</div>`;
}
function screenType(d= device,scope='device'){return control(scope,d,[['pc',ic('pc',16)+'PC'],['mobile',ic('mobile',16)+'スマホ']])}
function selectInput(id,items,value,label){return `<select aria-label="${label}" data-filter="${id}">${items.map(([v,title])=>`<option value="${v}" ${v===value?'selected':''}>${esc(title)}</option>`).join('')}</select>`}
function projectControls(){
 return `<div class="hflex">${control('guest',pref.guest,[[true,'未ログイン'],[false,'作者']])}${control('chosen',pref.chosen,[[true,'シリーズ選択済'],[false,'未選択']])}<label class="selectLabel">現在地${selectInput('style',[['auto','各案の標準'],['line','下線'],['solid','塗り'],['pill','丸い塗り'],['edge','囲み枠'],['tab','タブ'],['bar','左の線'],['dot','点と太字']],pref.style,'現在地の表現')}</label></div>`;
}
function toolbar(){
 let proj=page==='eternalia',mixed=page==='compare'&&pins.some(i=>i>16),html='';
 if(page==='sources'){
  html=`<div class="specimenTools dbform"><label class="searchbox">${ic('search')}<input id="query" type="search" aria-label="サービス名や特徴を検索" value="${esc(filter.word)}" placeholder="サービス名・特徴で検索"></label>
   ${selectInput('category',[['','全分野'],...Array.from(new Set(sources.map(s=>s.cat)),s=>[s,s])],filter.category,'分野')}
   ${selectInput('type',[[0,'全パターン'],...range(1,16).map(i=>[i,number(i)+' '+patterns[i-1][0]])],filter.type,'関連パターン')}
   ${selectInput('method',[['','全確認方法'],['visual','画面・開閉確認'],...Object.entries(methods)],filter.method,'確認方法')}
   <button class="flat reset" data-action="reset">条件を解除</button></div>`;
 }else{
  const categories=page==='patterns'?control('category',category,groups.map((t,i)=>[i,t]),'categories'):'';
  const side=proj&&device==='mobile'?control('side',pref.side,[['closed','閉じる'],['left','左を開く'],['right','右を開く']]):!proj?control('expand',pref.expand,[[false,'通常'],[true,'操作例']]):'';
  const sideOther=page==='compare'?'<button class="flat" data-action="clear">選択を解除</button>':'';
  html=`<div class="specimenTools">${categories}<div class="viewChoice">${screenType()}${side}</div>${sideOther}${proj?projectControls():''}</div>${mixed?projectControls():''}`;
 }
 el('tools').innerHTML=html;
}
function pinUI(){
 el('pinLink').hidden=page==='sources'||page==='compare';
 el('pinLink').classList.toggle('picked',pins.length>0);
 el('pinLink').innerHTML=`${ic('compare',18)}比較<b>${pins.length}</b>`;
 el('pinLink').setAttribute('aria-label',`比較する見本を表示。現在${pins.length}件`);
 document.querySelectorAll('[data-pin]').forEach(btn=>{
  const on=pins.includes(+btn.dataset.pin);btn.innerHTML=pinBtn(on);btn.setAttribute('aria-pressed',on);
  btn.setAttribute('aria-label',(on?'比較から外す':'比較に追加')+'　'+patterns[+btn.dataset.pin-1][0]);btn.title=btn.getAttribute('aria-label');
 });
 document.querySelector('.dock')?.remove();
 if(pins.length&&page!=='compare'&&!dialog.open){
  document.body.insertAdjacentHTML('beforeend',`<div class="dock"><button class="del" data-action="clear" aria-label="選択を解除">${ic('x')}</button><span>${pins.length} / 4 件</span><button class="go" data-action="goCompare">選んだ見本を見る ${ic('arrow',16)}</button></div>`);
 }
}
let timer;
function tell(s){const live=dialog.open&&el('limitNote')||el('live');live.textContent=s;clearTimeout(timer);timer=setTimeout(()=>{live.textContent=''},3200)}
function pick(id){
 if(pins.includes(id))pins=pins.filter(x=>x!==id);
 else if(pins.length<4)pins.push(id);else return tell('4件まで選べます。選択済みの見本を一つ外してください。');
 if(page==='compare'){history.replaceState(null,'',pinURL());render()}else pinUI()
}
function refs(id,full=false){
 const a=patterns[id-1],n=related(id).length;
 return id<17?`<button class="sourceLink" data-refs="${id}" aria-label="参考事例${n}件　${esc(a[0])}"><span class="muted">${a[4]}、${a[5]} など</span>${full?'参考事例を確認':'事例'} ${n}件 ${ic('right',14)}</button>`:'';
}
function layoutPicker(id){
 return id===1?`<label class="selectLabel alignment">配置${selectInput('layout',[['start','左揃え'],['apart','左右に分離'],['center','ロゴ中央']],pref.layout,'一列型の配置')}</label>`:'';
}
function setLayout(name){
 pref.layout=name;
 document.querySelectorAll('[data-filter=layout]').forEach(n=>n.value=name);
 el('row1')?.querySelector('.sample')?.realign?.();
 if(detailId===1)el('large')?.realign?.();
}
function sampleRow(id){
 let [name,desc]=patterns[id-1];
 return `<article class="row" id="row${id}"><div class="topline"><div class="rowTitle"><span class="id">${number(id)}</span><h2>${name}</h2></div>
  <div class="actions"><button class="openBtn" data-detail="${id}" aria-label="拡大して試す　${name}" title="拡大して試す">${ic('expand',17)}<span class="iconText">拡大</span></button><i></i><button class="pinBtn" data-pin="${id}"></button></div></div>
  <div class="sample" data-demo="${id}"></div><div class="brief">${layoutPicker(id)}<p>${device==='mobile'&&id===1?'下段を横にスクロールすると、すべての行き先が見えます。':desc}</p>${refs(id)}</div></article>`;
}
function sourceTable(){
 let q=filter.word.trim().toLowerCase().normalize('NFKC').split(/\s+/);
 let arr=sources.filter(s=>(!filter.category||s.cat===filter.category)&&(!filter.type||s.types.includes(filter.type))&&(!filter.method||(filter.method==='visual'?['画面','展開'].includes(s.method):filter.method===s.method))&&q.every(x=>[s.name,s.note,s.cat,s.extra?.note,...s.types.map(t=>patterns[t-1][0])].join(' ').normalize('NFKC').toLowerCase().includes(x)));
 let link=(s,str)=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(str)}${ic('external',14)}</a>`;
 el('body').innerHTML=`<div class="dbHead"><span role="status"><strong>${arr.length}</strong> / ${sources.length} 件</span><span>サービス名から出典を開けます</span></div>`+(arr.length?`<table aria-label="サービス別の調査結果"><thead><tr><th scope="col">サービス・分野</th><th scope="col">確認方法</th><th scope="col">上部メニューで着目した点</th><th scope="col">関連する見本</th></tr></thead><tbody>${arr.map(s=>`<tr><td>${link(s,s.name)}<small>${s.cat}</small></td><td><span class="method ${['展開','画面'].includes(s.method)?'strong':''}">${methods[s.method]}</span></td><td><p>${esc(s.note)}</p>${s.extra?`<p>${link(s.extra,'公式解説')}　${esc(s.extra.note)}</p>`:''}</td><td>${s.types.map(i=>`<button class="pillLink" data-detail="${i}" ${i===1?'data-placement="'+(s.name==='サンデーうぇぶり'?'center':s.name==='コミックDAYS'?'apart':'start')+'"':''}><b>${number(i)}</b>${patterns[i-1][0]}</button>`).join('')}</td></tr>`).join('')}</tbody></table>`:`<div class="empty"><p>この条件に合う事例はありません。</p><button class="boxbtn" data-action="reset">すべて表示</button></div>`);
}
function renderList(){
 const ids=matrix();
 let tips=page==='eternalia'?`<p class="tips"><strong>${device==='mobile'?'左は更新情報、右は主メニュー。':'現行は幅1,100pxを境にPCとスマホを切り替えます。'}</strong><span>ログイン状態は見本の中でだけ変わります。</span></p>`:'';
 el('body').innerHTML=tips+(ids.length?`<div class="list ${device==='mobile'?'deviceMobile':''}">${ids.map(sampleRow).join('')}</div>`:`<div class="empty"><p>各見本の右上にある「＋」で最大4件まで選べます。</p><a class="boxbtn" href="#patterns">見本を選ぶ</a><a class="inlineLink" href="#eternalia">Eternaliaの4案を見る</a></div>`);
 el('body').querySelectorAll('.sample').forEach(root=>mountDemo(root,+root.dataset.demo,device,false));
}
function render(){
 el('tabs').innerHTML=tabs.map((t,i)=>`<a href="#${t}"${t===page?' aria-current="page"':''}>${pages[t]}<span class="tabCount">${[16,sources.length,4][i]}</span></a>`).join('');
 const [title,desc]=({
  patterns:['ヘッダーメニュー見本帳',`${sources.length}件の事例から、16種類のメニューを「星環文庫」という架空のサイトで試せるようにしました。`],
  sources:['サービス別の調査表','9分野の公式ページやヘルプを調査しました。関連する見本は、各サービスで確認した特徴の一部を取り入れています。配置を実際に見た例は「画面・開閉確認」で絞れます。'],
  eternalia:['Eternaliaで比較','現行に近い配置と3つの案に、同じメニュー項目を当てはめました。現在地の示し方も切り替えられます。'],
  compare:['選んだ見本の比較','端末をまとめて切り替えて、表示される行き先や操作の違いを比べられます。']
 })[page];
 el('title').textContent=title;el('lead').textContent=desc;document.title=title+' | Sandbox';
 toolbar();if(page==='sources')sourceTable();else renderList();pinUI();sticky();
}
function sticky(){
 const n=document.querySelector('.site').offsetHeight;
 document.documentElement.style.setProperty('--nav',n+'px');
 document.documentElement.style.setProperty('--sticky',n+el('tools').offsetHeight+8+'px');
}
function pinURL(){return '#compare?ids='+pins.join(',')}
function navigate(url){if(location.hash===url)route();else location.hash=url}
function route(){
 if(dialog.open)dialog.close();
 let [p,query]=location.hash.slice(1).split('?'),params=new URLSearchParams(query);
 page=[...tabs,'compare'].includes(p)?p:'patterns';
 if(page==='compare'&&params.has('ids'))pins=[...new Set(params.get('ids').split(',').map(Number).filter(x=>Number.isInteger(x)&&x>=1&&x<=20))].slice(0,4);
 if(page==='sources'){let n=Number(params.get('pattern'));filter={word:'',type:n>=1&&n<=16&&Number.isInteger(n)?n:0,category:'',method:''}}
 if(page==='patterns')category=0;
 render(); window.scrollTo(0,0);
}
function showModal(html,narrow=false){
 dialog.className=narrow?'narrow':'';
 dialog.innerHTML=html;dialog.scrollTop=0;
 if(!dialog.open)dialog.showModal();
 dialog.querySelector('[data-action=close]').focus({preventScroll:true});
}
const closing=()=>`<button aria-label="閉じる" class="closeBtn" data-action="close">${ic('x',21)}</button>`;
function detail(id,d=device){
 detailId=id;detailDevice=d;
 let [name,desc,plus,minus]=patterns[id-1],items=page==='sources'?range(1,16):matrix(),n=items.indexOf(id),step=delta=>items[(n+delta+items.length)%items.length];
 showModal(`<div class="dialogTitle"><span class="id">${number(id)}</span><h2 id="modalTitle">${name}</h2>${closing()}</div><div class="detailArea">
 <div class="modalTools">${screenType(d,'detailDevice')}${items.length>1?`<div class="stepper"><button data-step="${step(-1)}" aria-label="前の見本">${ic('left',16)}</button><button data-step="${step(1)}" aria-label="次の見本">${ic('right',16)}</button></div>`:''}</div>
 <div class="sample ${d==='mobile'?'devicePhone':''}" id="large"></div>
 ${layoutPicker(id)}<div class="explain"><div><h3>使いどころ</h3><p>${plus}</p></div><div><h3>確認したい点</h3><p>${minus}</p></div></div>
 <p id="limitNote" class="hint" role="status"></p><div class="linksRow">${refs(id,true)}<button class="pinBtn" data-pin="${id}"></button></div></div>`);
 mountDemo(el('large'),id,d,true);pinUI();
}
function about(){
 const count=method=>sources.filter(s=>s.method===method).length;
 showModal(`<div class="dialogTitle"><h2 id="modalTitle">調査方法と見本の読み方</h2>${closing()}</div>
 <div class="prose"><p>2026年12月31日、9分野の150件を対象に、上部に見せる項目、まとめ方、検索や設定の扱い、閲覧中の操作を調べました。小説・読書と漫画・出版からは計45件を収録しています。</p>
 <h3>確認できた範囲</h3>
 <ul><li><b>画面確認 ${count("画面")}件・開閉確認 ${count("展開")}件</b>　PC幅のブラウザで画面や各リンクの表示位置を確認しました。デジタル庁とVue.jsはメニューを開いた状態も確認しました。</li>
 <li><b>項目構成 ${count("項目")}件</b>　公開ページの冒頭にあるリンク、ボタン、入力欄や項目のまとまりを読み取りました。表示位置、段数、色、実際の開き方までは判定していません。</li>
 <li><b>公式解説 ${count("公式解説")}件</b>　読書アプリやログイン後の動作は、提供元の説明に基づきます。別途、補足の解説がある行にはリンクを付けました。</li></ul>
 <p>独立したサービス・サイトを一件とし、同じサービスの補足資料は件数に含めていません。ログイン状態、言語、画面幅や更新時期で表示は変わります。関連する見本は一つの事例に複数付くことがあります。件数は普及率を示しません。</p>
 <h3>操作するには</h3><p>見本は比較用に構成し直した架空のUIです。アイコン、配色、スマホでの並べ直しは試作上の選択です。見出し右側の拡大ボタンで本文と一緒に試せます。検索や設定はこのページの中だけで動きます。</p>
 <p>「Eternalia」の基準は<a href="https://github.com/surumeneco/Eternalia_Novel/blob/048e5838e5496f13b78d0cedd633064f57c2b699/apps/web/app/layouts/default.vue" target="_blank" rel="noreferrer">公開リポジトリの閲覧用ヘッダー</a>を参考にしています。A〜Cは比較案です。作者側の機能や実データは含みません。</p>
 <h3>メニューの設計資料</h3><ul>
 <li>デジタル庁デザインシステムの<a href="https://design.digital.go.jp/dads/components/horizontal-menu/" target="_blank" rel="noreferrer">水平メニュー</a>、<a href="https://design.digital.go.jp/dads/components/mega-menu/" target="_blank" rel="noreferrer">メガメニュー</a>、<a href="https://design.digital.go.jp/dads/components/drawer/usage/" target="_blank" rel="noreferrer">ドロワー</a></li>
 <li><a href="https://designsystem.digital.gov/components/header/" target="_blank" rel="noreferrer">USWDS のヘッダー</a>と<a href="https://design-system.service.gov.uk/components/service-navigation/" target="_blank" rel="noreferrer">GOV.UK のサービスナビゲーション</a></li>
 <li><a href="https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/" target="_blank" rel="noreferrer">W3C WAI の開閉式ナビゲーション例</a></li>
 </ul></div>`,true);
}
function setup(){
 el('info').innerHTML=ic('info',17)+'<span>調査方法</span>';el('info').onclick=about;
 el('pinLink').onclick=()=>navigate(pinURL());el('up').onclick=()=>{window.scrollTo(0,0);el('main').focus({preventScroll:true})};
 window.addEventListener('hashchange',route);
 dialog.addEventListener('click',ev=>{if(ev.target===dialog){let r=dialog.getBoundingClientRect();if(ev.clientY<r.top||ev.clientY>r.bottom||ev.clientX<r.left||ev.clientX>r.right)dialog.close()}});
 dialog.addEventListener('close',()=>{if(!dialog.open){dialog.innerHTML='';if(page==='compare')renderList();pinUI()}});
 document.addEventListener('click',ev=>{
  let btn=ev.target.closest('button');if(!btn)return;
  let a=btn.dataset,act=a.action;
  if(act==='close'){dialog.close();return}
  if(act==='clear'){pins=[];if(page==='compare')navigate('#patterns');else pinUI();return}
  if(act==='goCompare'){navigate(pinURL());return}
  if(a.detail){if(a.placement)setLayout(a.placement);detail(+a.detail);return}
  if(a.step){detail(+a.step,detailDevice);return}
  if(a.refs){navigate('#sources?pattern='+a.refs);return}
  if(a.pin){pick(+a.pin);return}
  if(act==='reset'){navigate('#sources');return}
  if(a.opt){
   let val=a.val==='true'?true:a.val==='false'?false:a.val;
   if(a.opt==='detailDevice'){detail(detailId,val);dialog.querySelector(`[data-val="${val}"]`).focus({preventScroll:true});return}
   if(a.opt==='category')category=+val;else if(a.opt==='device')device=val;else pref[a.opt]=val;
   let near=[...document.querySelectorAll('.row')].find(r=>r.getBoundingClientRect().bottom>el('tools').getBoundingClientRect().bottom+36);
   let y=near?.getBoundingClientRect().top;
   toolbar();renderList();pinUI();sticky();
   el('tools').querySelector(`[data-opt="${a.opt}"][data-val="${a.val}"]`)?.focus({preventScroll:true});
   if(a.opt==='category')window.scrollTo(0,0);else if(near&&window.scrollY>120&&el(near.id))window.scrollBy(0,el(near.id).getBoundingClientRect().top-y);
  }
 });
 document.addEventListener('input',e=>{if(e.target.id==='query'){filter.word=e.target.value;sourceTable()}});
 document.addEventListener('change',e=>{
  let name=e.target.dataset.filter;if(!name)return;
  if(name==='layout'){setLayout(e.target.value);return}
  if(name==='style'){pref.style=e.target.value;renderList();pinUI();return}
  filter[name]=name==='type'?+e.target.value:e.target.value;
  if(name==='type')history.replaceState(null,'','#sources'+(filter.type?'?pattern='+filter.type:''));
  sourceTable()
 });
 new ResizeObserver(sticky).observe(document.querySelector('.site'));
 new ResizeObserver(sticky).observe(el('tools'));
 route();
}
window.addEventListener('DOMContentLoaded',setup);
