'use strict';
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

Object.assign(icons,{
 copy:'M8 8h12v13H8zM4 16V3h12',reset:'M4 5v6h6M4 11a8 8 0 1 1 2 6',
 gallery:'M3 4h18v6H3zM3 14h18v6H3z',rule:'M3 6h18v12H3zM7 6v5m5-5v3m5-3v5',
 columns:'M3 3h18v18H3zM3 9h18M3 15h18M10 9v12',sliders:'M3 7h5m4 0h9M8 5h4v4H8zM3 17h10m4 0h4m-8-2h4v4h-4z'
});
const labels={
 home:['ホーム','Home','home'],series:['シリーズ','Series','shelf'],story:['ストーリー','Stories','book'],
 setting:['設定集','Worldbuilding','atlas'],dict:['辞書','Dictionary','dictionary'],time:['年表','Timeline','clock'],
 find:['検索','Search','search'],account:['ログイン','Sign in','user'],admin:['管理ホーム','Administration','pen'],
 leave:['ログアウト','Sign out','user'],privacy:['未公開・非公開も表示','Include unpublished and private'],
 main:['メニュー','Main menu'],updates:['更新情報メニュー','Recent updates menu'],locale:['表示言語を選択','Choose interface language']
};
const domain=['story','setting','dict','time'], site=['home','series'], primary=[...site,...domain];
const L=(s,ja,en)=>s.lang==='ja'?ja:en;
const label=(s,key)=>L(s,...labels[key]);
const esc=str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const smallScreen=w=>w<=1100;
const navArea=w=>Math.min(1260,w);
const gapFor=w=>Math.min(19.2,Math.max(6.4,w/100));
const artStyle=(s,w)=>`--space:${gapFor(w)}px;--sample-width:${w}px`;

function parts(s) {
  const link=(k,withIcon=false,cls='')=>{
    const disabled=s.series==='no'&&domain.includes(k);
    return `<button data-act="${k}" class="item ${cls}" ${s.active===k?'aria-current="page"':''} ${disabled?'disabled':''}>${withIcon?ic(labels[k][2],19):''}<span>${label(s,k)}</span></button>`;
  };
  const group=(body,cls='')=>`<div class="group ${cls}">${body}</div>`;
  const links=(ks,withIcon=false)=>ks.map(k=>link(k,withIcon)).join('');
  const brand='<button data-act="home" class="brand">Eternalia</button>';
  const divider='<i class="separator" aria-hidden="true"></i>';
  const switcher=`<label class="private"><input type="checkbox" data-private ${s.privacy?'checked':''}>${label(s,'privacy')}</label>`;
  const auth=s.role==='author'?link('admin')+switcher+link('leave',false,'entry'):link('account',true,'entry');
  const tool=(k,icon)=>`<button data-act="${k}" class="tool" aria-label="${label(s,k)}" title="${label(s,k)}" aria-expanded="false">${ic(icon,22)}</button>`;
  const locale=tool('locale','lang');
  const find=link('find',true);
  const tools=group(auth+locale,'tools');
  return {link,links,brand,group,divider,auth,tool,locale,find,tools};
}
function bar(id,s) {
  const {link,links,brand,group,divider,auth,tool,locale,find,tools}=parts(s);
  const band=(body,kind='')=>`<div class="band ${kind}"><div class="bar-row">${body}</div></div>`;
  const nav=group(links(site)+divider+links(domain),'nav');
  const right=group(find+divider+auth+locale,'tools push');
  let html;
  switch(id){
    case '01-A':html=band(brand+nav+right);break;
    case '01-B':html=band(brand+group(links(primary)+find,'push nav')+divider+tools);break;
    case '01-C':html=band(group(links(site)+find+divider+auth)+brand+group(links(domain)+divider+locale,'end'),'center');break;
    case '01-D':html=band(brand+group(links(primary)+find,'spread nav')+tools);break;
    case '03-A':html=band(brand+link('home')+right,'short')+
      band(link('series',true)+divider+group(links(domain,true),'even'),'sub subtle');break;
    case '03-B':html=band(brand+right,'short')+band(group(links(primary),'spaced'),'sub paper');break;
    case '03-C':html=band(group(auth+locale,'tools push'),'sub ocean')+band(brand+nav+group(find,'push'),'short');break;
    case '03-D':html=band(brand+group(links(site))+right,'short')+band(group(links(domain),'even'),'sub night');break;
    default:html=band(tool('updates','menu')+brand+group(locale+tool('main','menu'),'push'),'mobile');
  }
  const mark=id==='mobile'?'line':s.mark==='auto'?layouts[id][1]:s.mark;
  return `<div class="bar mark-${mark}" data-bar="${id}">${html}</div>`;
}
// The hidden samples use the very same type, icons, padding and spacing as the visible ones.
function measure(states,w){
  const box=document.getElementById('measure');
  box.innerHTML=states.map(s=>`<div class="demo" lang="${s.lang}" style="${artStyle(s,w)}">${ids.map(id=>bar(id,s)).join('')}</div>`).join('');
  const result=Array.from(box.children,node=>Object.fromEntries(Array.from(node.children,h=>{
    const rows=Array.from(h.querySelectorAll('.bar-row'),r=>r.getBoundingClientRect().width);
    return [h.dataset.bar,{need:Math.ceil(Math.max(...rows)),height:h.offsetHeight}];
  })));
  box.replaceChildren();
  return result;
}
function resolve(id,s,stats) {
  if(smallScreen(s.width))return 'mobile';
  if(id.startsWith('01')&&stats[id].need>navArea(s.width)&&s.mode==='auto')return id.replace('01','03');
  return id;
}
function bodyText(s) {
  const text=(ja,en)=>L(s,ja,en);
  const other=s.book==='1';
  const debut=text('星を渡る海','A Sea of Stars'),sequel=text('夜明けの航路','The Dawn Passage');
  const seriesTitle=other?sequel:debut;
  const pages={
    home:[text('シリーズを選ぶ','Choose a series'),[debut,sequel]],
    series:[label(s,'series'),[debut,sequel]],
    story:[other?text('第一章　風の音','Chapter I　The Wind'):text('第一章　遠い灯','Chapter I　A Distant Light'),[]],
    setting:[label(s,'setting'),[text('北岬の灯台','North Cape Lighthouse'),text('灯台守の鍵','The Keeper’s Key'),text('港町の地図','Map of the Port')]],
    dict:[label(s,'dict'),[text('潮待ち　［名詞］　潮の満ち引きを待つこと。','Tidewatch [noun] Waiting for the tide.'),text('星渡り　［名詞］　星を目印に海を渡ること。','Starcrossing [noun] Sailing by starlight.')]],
    time:[label(s,'time'),[text('王暦312年　最初の航海','Year 312　First voyage'),text('王暦315年　帰港','Year 315　Return to port')]],
    admin:[label(s,'admin'),[text('管理中のシリーズ','Series in progress'),seriesTitle]],
    find:[label(s,'find'),[]]
  };
  const passage=other?[
    text('夜明け前、港の鐘が三度鳴った。','Before dawn, the harbor bell rang three times.'),
    text('石段を駆け下りると、桟橋には誰もいなかった。すでに一本の綱だけが船をつないでいる。','I ran down to the empty pier. A single rope still held the boat.'),
    text('「急げ。次の風は明日まで吹かないぞ」','“Hurry, there will be no more wind until tomorrow.”'),
    text('声の主を探して見上げた空に、真っ白な帆がひるがえった。','I looked up and a white sail unfolded against the sky.'),
    text('船に乗り移ると同時に、桟橋から綱が外れた。','As I stepped aboard, the rope slipped free of the pier.'),
    text('朝日が水平線を照らす。町はもう遠く、足元の水だけが金色に光っていた。','The sun crested the horizon and the water turned to gold.')
  ]:[
    text('灯台の明かりがひとつ、海の向こうで瞬いた。','A single light blinked on the far side of the sea.'),
    text('港を出て七日目の夕暮れだった。古い海図のどこにも、この先に島があるとは書かれていない。','It was our seventh evening at sea. The old chart showed no land ahead.'),
    text('「ここから先は、星を頼りに行くんだよ」','“From here on, we sail by the stars.”'),
    text('船長はそう言って、使い古した方位磁針を静かに閉じた。','The captain closed the worn compass with a soft click.'),
    text('水平線の上に、またひとつ明かりがともった。海の上にも夜空と同じ星座が浮かんでいる。','Another light appeared at the horizon. A familiar constellation floated on the surface of the water.'),
    text('風を受けた帆が、頭の上で大きく鳴った。','The sail billowed above our heads.'),
    text('「海の星は、空の星と少しずつずれていく。帰り道をなくさないように、よく見ておくといい」','“The stars in the water drift away from the ones in the sky. Watch them closely if you want to find your way home.”'),
    text('船尾に回り、遠ざかる灯に目を凝らした。','I went aft and watched the fading lights.'),
    text('さっきまで光のなかった小さな波間で、青い星が生まれたばかりのように揺れていた。','A blue star swayed in the wake, like a new spark in a cold hearth.'),
    text('懐から手帳を取り出して、七つの点を打った。','I took my notebook out and drew seven dots.'),
    text('最後の点が乾くころ、遠くの灯台が二度、続けて海を照らした。','As the last dot dried, the distant lighthouse flashed twice.'),
    text('振り向いた船長が小さくうなずいた。','The captain turned and nodded.')
  ];
  const [title,items]=pages[s.active];
  const category=domain.includes(s.active)?seriesTitle+'　/　'+label(s,s.active):'Eternalia';
  const row=(a,i)=>['home','series'].includes(s.active)?`<button data-act="choose" data-book="${i}">${a} ${ic('right')}</button>`:`<p>${a}</p>`;
  const query=text('キーワード','Keyword');
  const search=s.active==='find'?`<label class="query">${ic('search')}<input type="search" placeholder="${query}" aria-label="${query}"></label><div class="results">${domain.map(k=>`<button data-act="${k}" ${s.series==='no'?'disabled':''}>${label(s,k)}　/　${pages[k][1][0]||pages[k][0]}</button>`).join('')}<small hidden>${text('該当なし','No matches')}</small></div>`:'';
  const hint=s.series==='no'?`<button data-act="choose">${text('「星を渡る海」を選択','Select A Sea of Stars')} ${ic('right')}</button>`:'';
  const sub=s.privacy&&s.role==='author'?`<p class="draft">${text('未公開　第二章　風の岬','Unpublished　Chapter II　Cape of Wind')}</p>`:'';
  return `<article><small>${category}</small><h3>${title}</h3>${search}${items.map(row).join('')}${s.active==='story'?passage.map(t=>`<p>${t}</p>`).join(''):''}${sub}${s.active==='find'?hint:''}</article>`;
}
function sample(id,s,stats,reader=false) {
  const actual=resolve(id,s,stats),mobile=actual==='mobile';
  const width=s.width;
  const contentW=mobile?width:Math.max(width,stats[actual].need);
  const story=mobile||reader;
  return `<div class="window ${story?'reading':''} ${mobile?'phone':''}" data-id="${id}" data-actual="${actual}">
    <div class="holder"><div class="demo" lang="${s.lang}" style="${artStyle(s,width)};--row-max:${mobile?1260:Math.max(1260,stats[actual].need)}px;width:${contentW}px">
    ${bar(actual,s)}
    ${story?`<div class="book" tabindex="0" aria-label="${L(s,'本文の見本','Sample content')}">${bodyText(s)}</div>`:''}
    </div></div></div>`;
}
function drawerContent(key,s) {
  const {link,links,auth}=parts(s);
  const title=key==='main'?label(s,'main'):L(s,'更新情報','Recent updates');
  const changes=[
    ['story','第一章　遠い灯','Chapter I　A Distant Light'],['setting','北岬の灯台','North Cape Lighthouse'],
    ['dict','潮待ち','Tidewatch'],['time','最初の航海','First voyage']
  ];
  const updates=changes.map(([k,ja,en])=>`<button class="change" data-act="${k}" ${s.series==='no'?'disabled':''}><small>${label(s,k)}</small>${L(s,ja,en)}</button>`).join('');
  return `<div class="shade"><div class="drawer ${key}" role="region" aria-label="${title}"><strong>${title}</strong>
    ${key==='main'?links(site,true)+'<hr>'+links(domain,true)+'<hr>'+link('find',true)+'<hr>'+auth:
    (s.series==='no'?`<button class="item" data-act="choose">${L(s,'シリーズを選択','Select series')}</button>`:updates)}
    </div></div>`;
}
