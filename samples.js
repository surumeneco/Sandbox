const demoCSS = ":host{display:block;min-width:0;--ink:#1b273f;--brand:#234cd3;--surface:#fff;--on:#fff;--tint:#ebf0ff;--dim:#697486;--line:#d7dfeb;--paper:#f7f8fb;--text:#26324a;--accent:#294bd5;--family:Georgia,\"Yu Mincho\",\"Hiragino Mincho ProN\",\"Noto Serif CJK JP\",serif}\n*{box-sizing:border-box}\nbutton,input,select{color:inherit;font:inherit;background:none;border:none;border-radius:0;padding:0;margin:0;line-height:1.4}\nbutton,select{cursor:pointer}button:disabled{cursor:default}\nbutton,select,input{touch-action:manipulation}\nbutton:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid var(--focus,#496bff);outline-offset:2px;z-index:2}\nsvg{flex:none;vertical-align:middle}\nh1,h2,h3,p{margin:0}\n.viewport{width:100%;position:relative;overflow-x:auto;overflow-y:hidden}\n.frame{position:relative;isolation:isolate;font-size:15px;line-height:1.6;color:var(--ink);background:var(--surface);text-align:left}\n.bar{position:relative;z-index:2}\n.h,.group,.button,.logo,.searchbar,.lang,.toggle,.panelTitle,.chap,.readingTools,.searchEntry,.inlineNav,.account,.note,.rail,.pill,.toolbar,.topic,.inner{display:flex;align-items:center}\n.h{gap:20px;padding:13px clamp(14px,2.5%,36px);min-height:77px;max-width:1440px;margin:auto;justify-content:flex-start}\n.h.compact{min-height:0;padding-block:8px}\n.spacer{flex:1}\n.group{gap:6px;min-width:0}\n.button,.logo,.searchbar,.toggle{gap:6px;white-space:nowrap;flex-shrink:0;font-weight:600;font-size:15px}\n.button,.logo{border:1px solid transparent;min-height:44px;justify-content:center;position:relative;border-radius:7px;padding:6px 13px}\n.logo{font-family:var(--family);font-weight:800;padding:0;letter-spacing:.07em;font-size:23px;gap:9px;line-height:1.25;flex:none;border:0}\n.emblem{color:var(--brand);display:inline-flex;align-items:center}\n.group[data-role=main]{gap:4px}\n.h>.logo+.group[data-role=main]{margin-left:2%}\n.button.ico{padding:0;width:44px}\n.button[aria-expanded=true]{background:var(--tint);color:var(--brand)}\n.button.exp .chev,.chev{display:inline-flex}\n.button[aria-expanded=true] .chev{transform:rotate(180deg)}\n.button[aria-current],.button.pressed{color:var(--brand);font-weight:730}\n.button.solid{color:var(--on);background:var(--brand);border-color:var(--brand);padding:8px 19px}\n.button.outline{border:1px solid currentColor;padding:7px 17px}\n.button.round,.searchbar.round{border-radius:50px}\n.button.subtle{background:var(--tint);color:var(--brand)}\n.button.lined[aria-current]:after{content:\"\";position:absolute;left:9px;right:9px;bottom:-3px;height:3px;background:currentColor;border-radius:3px}\n.button[aria-current].filled{background:var(--tint);color:var(--brand)}\n.sep{flex-shrink:0;height:21px;width:1px;background:var(--line);margin:0 5px}\n.spread{justify-content:space-between}\n.row2{min-height:51px;padding-block:3px;gap:6px}\n.zone{background:var(--brand);color:var(--on);--focus:#b7f9ff}\n.zone .button{font-size:14px;padding:6px 19px;border-radius:4px}\n.zone .button[aria-current]{background:white;color:var(--brand)}\n.navicons .button{flex-direction:column;position:relative;gap:3px;font-size:13px;font-weight:580;min-width:82px;padding:9px 12px;min-height:62px}\n.navicons .button[aria-current]{background:var(--tint)}\n.searchbar{border:1px solid var(--line);background:var(--paper);height:44px;flex:1;min-width:0;overflow:hidden;padding:0 13px;color:var(--text);font-size:14px;gap:9px;font-weight:480}\n.searchbar:focus-within,.searchEntry:focus-within{outline:2px solid var(--brand);outline-offset:2px}\n.searchbar input,.searchEntry input{width:100%;min-width:0;color:var(--text);font-size:16px;flex:1;background:none;font-weight:400}\ninput::placeholder{color:var(--dim);opacity:1}.searchbar input:focus,.searchEntry input:focus{outline:none}\n.searchbar.hasGo{padding-right:0}\n.searchbar select{height:35px;padding:0 4px 0 0;font-size:14px;border-right:1px solid var(--line);max-width:150px;font-weight:600}\n.searchbar select:focus-visible{outline-offset:-3px}\n.searchbar .button{border-radius:0;font-size:14px;align-self:stretch;padding:3px 20px;min-height:0}\n.searchbar .button:focus-visible{outline-offset:-4px;outline-color:var(--on)}\n.miniSearch{flex:0 1 290px;margin-left:auto}\nkbd{font:500 12px/1.6 Arial,sans-serif;letter-spacing:.025em;border:1px solid var(--line);border-radius:4px;color:var(--dim);padding:0 6px;background:white}\n.shortcut{padding:0 9px 0 14px;display:flex;min-width:210px;justify-content:flex-start;gap:10px;font-size:14px;color:var(--text);background:var(--paper);border-color:var(--line)}\n.shortcut kbd{margin-left:auto}\n.v2{--surface:#1c2540;--ink:#f8f9ff;--brand:#ffd490;--tint:#374361;--line:#56617b;--focus:#ffe49a}\n.v2 .h{padding-block:11px;justify-content:space-between}\n.v2 .logo{font-size:24px;letter-spacing:.1em}\n.v2 .navicons{margin:0}\n.v2 .button.outline{border-color:#8993ae}\n.v3{--brand:#0b6b66;--ink:#0d433f;--tint:#e7f5f2}\n.v3 .logo,.v9 .logo{color:var(--brand)}\n.v4{--brand:#b93621;--ink:#282424;--tint:#ffede8;--surface:#fffcf8}\n.v4 .logo,.v5 .logo,.v8 .logo,.v10 .logo,.v11 .logo,.v13 .logo{font-family:inherit;letter-spacing:-.02em}\n.v4 .logo{font-weight:850}.v4 .button.solid{border-radius:6px;gap:9px}\n.v5{--ink:#142c48;--brand:#25466c;--tint:#e7edf6}\n.v5 .button[aria-current]{border-radius:45px;border-color:currentColor}\n.v6{--brand:#83351c;--surface:#faf3e6;--ink:#542f21;--tint:#eedfca;--line:#c3a68f}\n.v6 .bar{border-block:4px double #b09a7891}\n.v6 .logo{letter-spacing:.15em}\n.v7{--surface:#142e31;--ink:#fbfbfb;--brand:#91e5c5;--on:#153734;--tint:#204c4f;--line:#547474;--focus:#b0fee2}\n.v8{--brand:#5834be;--tint:#e8e2fa;--ink:#28223f;--surface:#eae7f5}\n.v8 .bar{padding:12px 16px}\n.v8 .h{background:#fff;min-height:61px;padding:6px 12px;border-radius:40px;box-shadow:0 3px 10px #442e6720;gap:10px}\n.v8 .logo{font-size:20px}\n.v8 .h .button{border-radius:32px}\n.v9{--brand:#9d3c23;--tint:#fff2ea;--paper:#faf6f2;--line:#e5d7cd}\n.v9 .searchbar{height:48px}\n.v10{--brand:#1c4588;--ink:#123361;--line:#a5badb;--paper:#fff}\n.v10 .searchbar{border:2px solid var(--brand);border-radius:6px;height:46px}\n.v11{--ink:#202934;--brand:#1d43ab;--tint:#e8ecff}\n.v12{--ink:#164239;--brand:#106554;--tint:#deeee4;--line:#c2d4c8;--surface:#f3f9f5}\n.v12.dark{--ink:#eef8f0;--brand:#8aeac8;--surface:#12332f;--tint:#2f574a;--focus:#acfcdd}\n.v13{--brand:#633d91;--tint:#ede9f5;--ink:#382852}\n.mode{background:var(--tint);padding:4px;border-radius:10px;gap:0}\n.mode .button{min-height:36px;padding:5px 18px;font-size:14px}\n.mode .button.pressed{background:var(--brand);color:var(--on)}\n.v14 .h{gap:8px}.v14 .logo{font-size:20px;letter-spacing:0}\n.v14 .bread{gap:0;font-size:14px}.bread .button{font-size:14px;padding:5px 9px;font-weight:500}\n.v15{--ink:#4b3828;--brand:#7d4930;--surface:#fcf4e5;--tint:#ede0cc;--line:#d8c8ac}\n.v16{--ink:#f5f5fd;--brand:#e0e5ff;--surface:#2b3044;--tint:#404965;--focus:#cbe0ff}\n.chap{min-width:0;flex-direction:column;text-align:center;gap:1px;font-family:var(--family);font-size:17px;letter-spacing:.06em}\n.chap small{font:500 12px/1.4 system-ui;letter-spacing:.05em}\n.chap strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}\n.hiddenBar .h{min-height:0;padding:0}\n.hiddenBar .bar{height:0}\n.hiddenBar .return{position:absolute;top:9px;right:13px;border-radius:25px;background:#fff;color:#283550;box-shadow:0 2px 10px #17203929;font-size:13px;border:1px solid var(--line)}\n.shadow{box-shadow:0 1px 4px #111b380a}\n@media(hover:hover){\n .button:not(:disabled):hover,.logo:hover{box-shadow:inset 0 0 0 40px #7c8aab22}\n .logo:hover{box-shadow:none;opacity:.78}\n}\n.button:not(:disabled):active{transform:translateY(1px)}\n.stage{position:relative;background:var(--paper);color:var(--text);border-top:1px solid var(--line);height:310px;isolation:isolate;overflow:hidden;--focus:#2246cf}\n.stage.short{height:228px}.stage.deep{height:372px}\n.reading{overflow:auto;height:100%;padding:28px clamp(18px,4vw,48px) 60px;overscroll-behavior:contain}\n.reading:focus-visible{outline:2px solid var(--focus);outline-offset:-3px}\n.reading article{max-width:675px;margin-inline:auto;font-family:var(--family);line-height:2.1;letter-spacing:.045em}\n.reading h3{font-size:1.4em;margin:6px 0 18px;line-height:1.6}\n.reading p{margin:0 0 1em}\n.reading .kicker{font-family:system-ui,sans-serif;font-size:13px;letter-spacing:.04em;display:flex;gap:12px;align-items:center}\n.reading .kicker span+span:before{content:\"/\";margin-right:12px;opacity:.6}\n.reading .item{font-family:system-ui,sans-serif;font-size:15px;padding:13px 0;border-bottom:1px solid var(--line)}\n.shade{position:absolute;inset:0;background:#1e2f4a36}\n.panel{position:absolute;color:var(--text);max-height:100%;background:#fff;max-width:100%;width:266px;inset:0 0 auto auto;overflow:auto;overscroll-behavior:contain;box-shadow:0 6px 24px #14234420;border-radius:0 0 10px 10px;padding:10px 14px 15px;--focus:#244bd8;--line:#d7dfeb}\n.panel.left{left:0;right:auto}\n.panel.drawer{border-radius:0;bottom:0;width:min(87%,340px)}\n.panel.big{width:100%;padding-inline:clamp(12px,3%,44px);border-radius:0}\n.panel.find{width:min(560px,100%);padding:15px 18px;left:50%;transform:translateX(-50%)}\n.panel .button{justify-content:flex-start;text-align:left;min-height:39px;height:auto;white-space:normal;gap:10px;padding:6px 11px;font-size:14px;font-weight:510;line-height:1.5;color:inherit;border-radius:5px;overflow-wrap:anywhere}\n.panel .button:disabled{opacity:.6;text-decoration:line-through}\n.panel .button:not(.ico){width:100%}\n.panel .button[aria-current],.panel .pressed{font-weight:700;color:#183eaf;background:#e7edff}\n.panel h3{font-size:14px;color:#505f79;padding:4px 10px 7px}\n.panelTitle{justify-content:space-between;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--line)}\n.panelTitle strong{font-size:15px;letter-spacing:.01em;padding-left:10px}\n.panel .button.ico{width:38px;min-height:38px;justify-content:center;padding:2px}\n.bigList{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4%;padding-block:7px 10px}\n.bigList .part+.part{border-left:1px solid var(--line);padding-left:10%}\n.searchEntry{gap:8px;border:1px solid #b7c5dd;background:white;border-radius:8px;padding:10px 12px;margin:7px 3px 10px}\n.searchEntry select{font-size:14px;max-width:28%}\n.panel p{font-size:13px;line-height:1.7;margin:7px 10px}\n.panel .fontSizer{display:flex;align-items:center;justify-content:space-between;padding:7px}\n.panel .fontSizer .button{border:1px solid var(--line);width:42px;height:42px}\n.mobile .h{padding:8px 10px;gap:5px;min-height:60px}\n.mobile .h .button{padding:6px 9px;min-height:44px;gap:4px;font-size:14px}\n.mobile .button.ico{width:44px;padding:0}\n.mobile .logo{font-size:19px;gap:5px;letter-spacing:.025em}\n.mobile .logo svg{width:24px;height:24px}\n.mobile .group{gap:2px}\n.mobile .compact{min-height:0;padding-block:4px}\n.mobile .h>.logo+.group[data-role=main]{margin-left:0}\n.mobile .h.scroll{overflow-x:auto;overscroll-behavior-inline:contain;padding:4px 9px 7px;min-height:0;gap:1px;scrollbar-width:thin;scrollbar-color:#c3ccdd transparent}\n.mobile .scroll .button{padding-inline:10px}\n.mobile .h.navicons{width:100%;justify-content:space-evenly;gap:2px;min-height:0;padding:5px 7px}\n.mobile .navicons .button{flex:1;min-width:0;font-size:11px;gap:4px;padding:5px 0;min-height:53px}\n.mobile .zone .button{flex:auto;font-size:13px;padding-inline:6px}\n.mobile .zone .h{padding-block:4px;min-height:52px;gap:3px}\n.mobile .searchbar{max-width:none;height:44px;border-radius:7px;padding-inline:10px;gap:5px;margin:0}\n.mobile .searchbar.hasGo{padding-right:0}\n.mobile .searchbar input{font-size:16px;width:65px}\n.mobile .searchbar select{max-width:84px;font-size:13px}\n.mobile .h.searchrow{padding:1px 13px 11px;min-height:0}\n.mobile .shortcut{min-width:0;gap:5px}\n.mobile .h .sep{margin:0 2px}\n.mobile.v8 .bar{padding:9px}\n.mobile.v8 .h{padding:3px 5px;gap:3px;min-height:48px}\n.mobile.v8 .logo{font-size:16px}\n.mobile .mode .button{min-height:37px;padding-inline:12px}\n.mobile .h .chap{font-size:14px;letter-spacing:0;min-width:0;flex:1}\n.mobile .h .chap small{font-size:11px}\n.mobile .stage{height:342px}.mobile .stage.short{height:252px}.mobile .stage.deep{height:390px}\n.mobile .panel:not(.drawer){width:100%;left:0!important;transform:none;border-radius:0}\n.mobile .bigList{display:block;padding:0}\n.mobile .bigList .part+.part{border:0;border-top:1px solid var(--line);padding:10px 0 0;margin-top:8px}\n.mobile .panel .button{min-height:44px}\n.mobile .reading{padding:20px 19px 45px}\n.mobile .reading article{line-height:2}\n.mobile.hiddenBar .h{min-height:0;padding:0}\n.detail .stage{height:clamp(290px,54dvh,580px)}\n.project{--surface:#00bfff;--ink:#001c26;--brand:#005f7f;--tint:#00394c;--on:#fff;--focus:#002a33;--paper:#262626;--line:#666;--text:#fff;--active:#005f7f}\n.project .bar{border-bottom:2px solid var(--line)}\n.project .h{min-height:68px;padding:8px 16px;max-width:1260px;gap:12px}\n.project .logo{font:800 27px/1.2 system-ui,Arial,sans-serif;letter-spacing:-.025em}\n.project .button{font-weight:650;font-size:16px;padding:6px 8px;border-radius:0}\n.project .group{flex-wrap:wrap;gap:4px}\n.project .h>.logo+.group[data-role=main]{margin-left:0}\n.project .group[data-role=main]{flex:1}\n.project .acct{margin-left:auto;gap:5px}\n.project .button.outline{padding-inline:12px}\n.project .button.ico{width:44px;padding:0;background:var(--tint);color:#fff;border:1px solid transparent;border-radius:5px}\n.project .button.ico[aria-expanded=true]{background:var(--active);border-color:#fff}\n.project .button:disabled{text-decoration:line-through;font-weight:420;color:var(--ink);opacity:1}\n.project .sep{background:currentColor;opacity:.4;margin-inline:7px;height:24px}\n.project .toggle{font-size:14px;gap:6px;min-height:42px;cursor:pointer;white-space:normal}\n.toggle input{width:17px;height:17px;accent-color:#005f7f;flex-shrink:0}\n.project .button[aria-current]{color:inherit}\n.project .reading article{font-family:inherit}\n.project .stage{--focus:#7fe9ff}\n.project .panel{background:#262626;--focus:#7fe9ff;--line:#666;color:white}\n.project .shade{background:#0008}\n.project .panel h3{color:#7fe9ff}\n.project .panel .pressed{color:white;background:var(--active)}\n.project .panel .button{font-size:15px;font-weight:550;min-height:44px}\n.project .panel .button:disabled{color:white;opacity:.7}\n.project .panel .toggle{padding:6px 12px}\n.project .panel .split{border-top:1px solid var(--line);margin:10px 0;padding-top:10px}\n.project .panel .grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}\n.project .panel .grid .button{flex-direction:column;border:1px solid var(--line);gap:5px;min-height:67px;justify-content:center;text-align:center}\n.project .panel.drawer{width:min(90%,360px)}\n.project .searchEntry{color:#1b273f}\n.project .searchEntry input{color:#1b273f}\n.project .row2{min-height:54px;padding-block:4px;border-top:1px solid #005f7f;gap:8px}\n.project.v19 .h:first-child{min-height:55px;padding-block:5px}\n.project .iconGroup .button{flex-direction:column;gap:3px;padding:6px 12px;min-width:78px;font-size:14px}\n.project .button.solid[aria-current],.project .button.pill[aria-current],.project .button.tab[aria-current]{background:var(--active);color:white;border-color:#001c26}\n.project .button.pill[aria-current]{border-radius:32px}\n.project .button.tab[aria-current]{border-radius:8px 8px 0 0;border-bottom:3px solid white}\n.project .button.edge[aria-current]{border:2px solid currentColor;border-radius:5px}\n.project .button.line[aria-current]{box-shadow:inset 0 -4px currentColor}\n.project .button.barMark[aria-current]{box-shadow:inset 4px 0 currentColor;padding-left:13px}\n.project .button.dot[aria-current]{font-weight:800}\n.project .button.dot[aria-current]:before{content:\"\";width:7px;height:7px;border-radius:50%;background:currentColor;flex-shrink:0}\n.project .panel .button[aria-current]{color:#fff;font-weight:750;background:var(--active);border-color:white}\n.project .panel .button.line[aria-current],.project .panel .button.barMark[aria-current],.project .panel .button.dot[aria-current],.project .panel .button.edge[aria-current]{background:transparent}\n.project .panel .button.line[aria-current],.project .panel .button.dot[aria-current],.project .panel .button.barMark[aria-current]{border-color:transparent}\n.project.mobile .h{gap:6px;padding:8px 9px;min-height:62px}\n.project.mobile .logo{font-size:23px}\n.project.mobile .button.ico{width:44px;height:44px;min-height:44px}\n.project .stage.deep{height:440px}\n.project .stage.extended{height:520px}\n.detail .project .stage{height:clamp(325px,57dvh,600px)}\n.footnote{color:#515e75;background:#f5f7fc;font-size:12px;padding:6px 12px}\n.zoomBtn{position:absolute;inset:0;z-index:5;background:transparent;cursor:zoom-in;width:100%}\n.zoomBtn:focus-visible{outline-offset:-3px}\n@media(hover:hover){\n .project .button:not(:disabled):hover{background:#00394c;color:white;text-decoration:underline;text-underline-offset:4px}\n .panel .button:not(:disabled):hover{box-shadow:inset 0 0 0 50px #8696b32e}\n}\n@media(prefers-reduced-motion:no-preference){\n .opening .drawer{animation:inRight .16s ease-out}\n .opening .drawer.left{animation-name:inLeft}\n @keyframes inRight{from{transform:translateX(100%)}}\n @keyframes inLeft{from{transform:translateX(-100%)}}\n}\n.notice{position:absolute;z-index:5;bottom:4px;left:50%;max-width:95%;pointer-events:none;transform:translateX(-50%);background:#101d38;color:white;font-size:12px;padding:5px 10px;white-space:nowrap;border-radius:5px}\n.notice:empty{display:none}\n.project .button.solid[aria-current]{padding:6px 8px}\n.project .panel .button[aria-current]{padding:6px 11px}\n.project .panel .button.barMark[aria-current]{padding-left:15px}\n.project .panel .button.outline{margin-top:6px}\n.project .panel .button.pill[aria-current]{border-radius:26px}\n.mobile.v6 .h .button{font-size:13px;padding-inline:6px}\n.mobile.v12 .group{gap:0}\n.mobile.v12 .button.ico{width:40px}\n.mobile.v14 .bread .button{font-size:13px;padding-inline:4px}\n.mobile.v14 .h{gap:2px;padding-inline:5px}\n.mobile.v15 .group{gap:0}\n.mobile.v15 .group .button.ico{width:40px}\n.mobile.v16 .h .button{padding:6px 8px}\n.v10 .bar .button.solid[aria-expanded=true]{color:white;background:var(--brand)}\n.project .reading .button{background:#005f7f;color:white}\n.panel.drawer .panelTitle{padding:6px 0 10px}\n.project.mobile .panel.drawer .panelTitle{padding:6px 0 10px}\n.v6.mobile .h .button{padding:6px 9px}\n.v12.mobile .h .button.ico{padding:0}\n.mobile.v12 .h{gap:3px}\n.v1 .centerLogo{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:14px}\n.v1 .centerLogo .group:last-child{justify-content:flex-end;gap:3px}\n.v1 .centerLogo .button:not(.ico){padding-inline:10px}\n";
const demoWords={
 home:['ホーム','Home','home'],series:['シリーズ','Series','shelf'],story:['ストーリー','Stories','book'],setting:['設定集','Settings','atlas'],dict:['辞書','Dictionaries','dictionary'],time:['年表','Timeline','clock'],find:['検索','Search','search'],account:['ログイン','Sign in','user'],admin:['管理ホーム','Admin home','pen'],leave:['ログアウト','Sign out','user'],
 main:['メニュー','Menu','menu'],updates:['更新情報','Updates','bell'],locale:['言語を選択','Language','lang'],explore:['作品を探す','Explore','compass'],archive:['資料を見る','Reference','atlas'],all:['すべてのメニュー','All pages','menu'],author:['書く','Write','pen'],reader:['読む','Read','book'],shelf:['本棚','Library','shelf'],info:['お知らせ','News','bell'],profile:['マイページ','Profile','user'],works:['作品管理','My works','pen'],draft:['下書き','Drafts','book'],newWork:['新規作成','Create','plus'],more:['その他','More','dots'],back:['戻る','Back','left'],contents:['目次','Contents','list'],font:['文字サイズ','Font size','book'],bookmark:['しおり','Bookmark','mark'],focus:['集中表示','Focus','read'],trail:['現在地','Location','down'],theme:['表示テーマ','Theme','moon'],close:['閉じる','Close','x'],readings:['閲覧履歴','History','clock'],ch1:['第一章　遠い灯','Chapter 1','book'],ch2:['第二章　海図','Chapter 2','book'],ch3:['第三章　帰港','Chapter 3','book']
};
const domain=['story','setting','dict','time'],primary=['home','series',...domain];
const examples=[['story','遠い灯','第一章　遠い灯'],['story','海図','第二章　海図'],['setting','灯台守の鍵','北岬の灯台'],['dict','潮待ち','海の言葉'],['time','最初の航海','航海の記録'],['series','星を渡る海','全三章']];
const opening=['','series','shelf','find','author','all','explore','archive','main','find','find','find','locale','author','trail','font','focus'];
const boxResize=new ResizeObserver(entries=>{for(let e of entries)e.target.fit?.(e.contentRect.width)});

function mountDemo(host,id,deviceName,full){
const root=host.attachShadow({mode:'open'}),m=deviceName==='mobile',project=id>=17;
 const defaultPanel=!full&&project&&page==='eternalia'&&m?({closed:'',left:'updates',right:'main'})[pref.side]:'';
 const isExample=!full&&page!=='eternalia'&&pref.expand;
 const first=isExample?(project?(m?'main':'locale'):opening[id]):defaultPanel;
 let lang=0,loggedIn=project&&!pref.guest,chosen=!project||pref.chosen,privateOn=false,
  active=chosen?'story':'series',panel='',previous='',chapter='ch1',writer=false,dark=false,marked=false,concentrate=false,size=17,what='',scope='all',feedback='',scaled=false;
 const L=(ja,en)=>lang?en:ja;
 const label=key=>demoWords[key]?.[lang]||key;
 const iconFor=(k,size=20)=>ic(demoWords[k]?.[2]||k,size);
 const privateSwitch=()=>`<label class="toggle"><input type="checkbox" role="switch" ${privateOn?'checked':''}>${L('未公開・非公開も表示','Include unpublished and private')}</label>`;
 const navStyle=()=>pref.style==='auto'?['solid','line','tab','solid'][id-17]:pref.style==='bar'?'barMark':pref.style;
 const edge=k=>['main','updates'].includes(k);
 const hasMenu=k=>['main','updates','locale','find','explore','archive','all','more','contents','font','trail'].includes(k);
 const button=(k,content,cls='',a11y='',other='')=>{
  const disabled=!chosen&&domain.includes(k),current=k===active;
  const expanded=hasMenu(k)?`aria-expanded="${panel===k}"${panel===k?' aria-controls="morePanel"':''}`:'';
  const cls2=project&&current?navStyle():'';
  return `<button data-k="${k}" class="button ${cls} ${cls2}" ${expanded} ${current?'aria-current="page"':''} ${disabled?'disabled':''} ${a11y?`aria-label="${esc(a11y)}" title="${esc(a11y)}"`:''} ${other}>${content}</button>`;
 };
 const action=(k,cls='')=>button(k,label(k),cls);
 const nav=(ks,cls='',withIcon=false)=>ks.map(k=>button(k,(withIcon?iconFor(k,20):'')+label(k),cls)).join('');
 const iconBtn=(k,icon='',a11y='',cls='')=>button(k,ic(icon||demoWords[k][2],21),'ico '+cls,a11y||label(k));
 const drawerOpener=(k='main')=>iconBtn(k,panel===k?'x':'menu',label(k)+L(panel===k?'を閉じる':'を開く',panel===k?' close':' open'),'drawerKey');
 const group=(inside,cls='',role='')=>`<div class="group ${cls}"${role?' data-role="'+role+'"':''}>${inside}</div>`;
 const row=(inside,cls='')=>`<div class="h ${cls}">${inside}</div>`;
 const sep='<span class="sep" aria-hidden="true"></span>',gap='<span class="spacer"></span>';
 const primaryRow=(keys=primary,cls='lined',icon=false)=>group(nav(keys,cls,icon),'','main');
 const down=()=>`<span class="chev">${ic('down',15)}</span>`;
 const menu=(k,content=label(k))=>button(k,content+down(),'exp');
 const sign=(style='',short=m)=>short?iconBtn(loggedIn?'leave':'account','user',label(loggedIn?'leave':'account'),style):action(loggedIn?'leave':'account',style);
 const glass=()=>iconBtn('find');
 const emblem=()=>{
  const logo=(id===1||id===3||id===15)?'<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="currentColor"><path d="m2 7 12 4v17L2 23zm28 0-12 4v17l12-5z"/><path d="m16 1 1.9 4.1L22 7l-4.1 1.8L16 13l-1.8-4.2L10 7l4.2-1.9z"/></svg>':
  id===2?'<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="currentColor"><path d="M16 2A14 14 0 1 0 30 19 13.2 13.2 0 0 1 16 2Z"/><path d="m23 2 1.6 4.3L29 8l-4.4 1.5L23 14l-1.8-4.5L17 8l4.2-1.7z"/></svg>':
  ic(({4:'mark',5:'compass',6:'leaf',7:'atlas',8:'shelf',9:'book',10:'shelf',11:'dictionary',12:'leaf',13:'pen',14:'book'})[id]||'book',27,id===4?'currentColor':'none');
  return `<button data-k="home" class="logo">${project?'Eternalia':`<span class="emblem">${logo}</span>${L('星環文庫','Seikan')}`}</button>`;
 };
 const field=search=>`<input aria-label="${L('検索語','Query')}" type="search" enterkeyhint="search" placeholder="${search}" value="${esc(what)}" autocomplete="off">`;
 const selectScope=()=>`<select aria-label="検索する対象">${['all',...domain].map(x=>`<option value="${x}"${x===scope?' selected':''}>${x==='all'?'すべて':label(x)}</option>`).join('')}</select>`;
 const barSearch=(kind='')=>`<div class="searchbar ${kind}">${id===10?selectScope():ic('search',20)}${field(id===10?'キーワード':m?'作品や用語を探す':'作品名・登場人物・用語を検索')}${id===10?action('find','solid'):''}</div>`;
 const groupedEntry=()=>group(menu('explore',m?'作品':label('explore'))+menu('archive',m?'資料':label('archive'))+(m?'':action('shelf')));
 const toggler=k=>button(k,(m?'':iconFor(k,16))+label(k),writer===(k==='author')?'pressed':'','',`aria-pressed="${writer===(k==='author')}"`);
 const readerButtons=(toc=true)=>group((toc?iconBtn('contents'):'')+button('font','<span style="font-family:Georgia,serif;font-size:20px">A<span style="font-size:14px">a</span></span>','ico',label('font'))+button('bookmark',ic('mark',21,marked?'currentColor':'none'),'ico',marked?'しおりを外す':'しおりを挟む',`aria-pressed="${marked}"`));
 const eGroup=(keys,showIcon=false)=>group(nav(keys,'',showIcon),showIcon?'iconGroup':'');
function makeBar(){
  const brand=emblem();
  if(project){
   let locale=iconBtn('locale','lang',L('言語を選択・日本語','Language · English'));
   if(m)return row(drawerOpener('updates')+brand+gap+locale+drawerOpener());
   const account=loggedIn?action('admin')+privateSwitch()+action('leave','outline'):action('account');
   if(id===17)return row(brand+group(nav([...primary,'find'])+account,'','main')+locale);
   if(id===19)return row(brand+action('home')+gap+action('find')+sep+account+locale)+row(action('series')+sep+nav(domain),'row2');
   return row(brand+group(action('home')+action('series')+sep+eGroup(domain,id===20)+sep+action('find'),'','main')+group(account,'acct')+locale);
  }
  const hMenu=drawerOpener(),activeSearch=m?glass():barSearch('miniSearch'),member=sign('outline round',false);
  const crumb=`<div class="chap"><strong>星を渡る海</strong><small>${label(chapter)}</small></div>`;
  switch(id){
   case 1:{
    const center=pref.layout==='center',apart=pref.layout==='apart';
    if(m){
     const top=center?row(hMenu+brand+glass(),'spread'):row(brand+(apart?gap:'')+glass()+(apart?'':gap)+hMenu);
     return top+row(nav(primary,'lined'),'scroll');
    }
    if(center)return row(primaryRow(primary.slice(0,3))+brand+group(nav(primary.slice(3),'lined')+glass()+sep+member),'centerLogo');
    return row(brand+(apart?gap:'')+primaryRow()+(apart?'':gap)+group(glass()+sep+member));
   }
   case 2:return m?row(brand+gap+sign()+hMenu,'compact')+row(nav(['find','shelf','info','profile'],'',true),'navicons'):row(brand+group(nav(['find','shelf','story','setting','info','profile'],'',true),'navicons')+member);
   case 3:return row(brand+gap+activeSearch+group(sign()+(!m?iconBtn('locale'):hMenu)),'compact')+`<div class="zone">${row(nav(m?['series','story','setting','more']:primary,'',!m),'row2')}</div>`;
   case 4:return row(brand+gap+(m?'':primaryRow(['series','story','shelf','readings'],'filled'))+group((m?'':glass()+sign())+button('author',ic('pen',17)+'書く','solid')+(m?hMenu:'')));
   case 5:return row(brand+gap+(m?'':primaryRow(['home','series','story','shelf'],'')+sep)+group((m?'':glass())+button('all',ic(panel==='all'?'x':'menu',20)+(panel==='all'?'閉じる':m?'すべて':'すべてのメニュー'))));
   case 6:return row(brand+gap+groupedEntry()+(m?'':gap+group(glass()+sep+sign())));
   case 7:return row(brand+gap+group(menu('archive','資料を探す')+(m?'':nav(['series','story','readings'])))+(!m?gap+group(glass()+sign('solid')):hMenu));
   case 8:return row(hMenu+brand+(m?'':sep+action('series')+ic('right',14)+action('story'))+gap+group(glass()+sign('subtle round',true)));
   case 9:return m?row(brand+gap+iconBtn('shelf')+sign()+hMenu)+row(barSearch('round'),'searchrow'):row(brand+barSearch('round')+group(nav(['shelf','readings'],'',true)+sep+sign()));
   case 10:return m?row(brand+gap+sign()+hMenu)+row(barSearch('hasGo'),'searchrow'):row(brand+barSearch('hasGo')+group(menu('explore')+sign()));
   case 11:return row(brand+gap+(m?'':primaryRow(['series','story','setting','dict'],'filled')+sep)+button('find',ic('search',18)+'検索'+(m?'':'<kbd>Ctrl K</kbd>'),'shortcut')+(m?hMenu:sign('',true)));
   case 12:return row(brand+gap+(!m?primaryRow(['story','setting','dict','time'],'lined')+sep:'')+group(button('locale',ic('globe',17)+(m?L('JA','EN'):L('日本語','English'))+down(),'exp',label('locale'))+iconBtn('theme',dark?'sun':'moon',dark?L('明るくする','Light theme'):L('暗くする','Dark theme'))+(m?hMenu:'')));
   case 13:{let links=nav(writer?['works','draft','newWork']:['series','story','shelf'],'lined');
    return row(brand+(m?gap:'')+group(toggler('reader')+toggler('author'),'mode')+(!m?group(links)+gap+sign('',true):''))+(m?row(links,'scroll'):'')}
   case 14:return row((m?drawerOpener():brand+sep)+group((m?'':action('series')+ic('right',15))+button('trail','星を渡る海'+down())+ic('right',15)+button('contents',m?label(chapter).split('　')[0]:label(chapter)),'bread')+gap+(m?glass():group(glass()+sep+sign())));
   case 15:return row(button('back',ic('left',18)+(m?'':'本棚へ'),m?'ico':'','本棚へ')+gap+crumb+gap+readerButtons());
   case 16:return concentrate?row(button('focus',ic('menu',18)+'メニューを表示','return')):row(iconBtn('contents')+crumb+gap+(!m?readerButtons(false):'')+button('focus',ic('read',18)+'集中表示','outline round'));
  }
 }
function reader(){
  const story=chapter==='ch1'?['灯台の明かりがひとつ、海の向こうで瞬いた。','港を出て七日目の夕暮れだった。古い海図のどこにも、この先に島があるとは書かれていない。','「ここから先は、星を頼りに行くんだよ」','船長はそう言って、使い古した方位磁針を静かに閉じた。','水平線の上に、またひとつ明かりがともった。海の上にも夜空と同じ星座が浮かんでいる。','帆が風を受ける音だけがした。']:chapter==='ch2'?['古い海図を甲板いっぱいに広げた。','ずっと染みだと思っていた小さな点が、夕べ見た明かりと同じ順に並んでいる。']:['湾を囲む丘は、朝もやに隠れていた。','長い航海の終わりを告げたのは、鳥の声だった。'];
  const items={home:['星を渡る海','夜明けの航路'],series:['星を渡る海　／　全三章','夜明けの航路　／　全六章'],setting:['北岬の灯台','灯台守の鍵','港町の地図'],dict:['潮待ち　［名詞］','星渡り　［名詞］'],time:['王歴 312 年　最初の航海','王歴 315 年　帰港'],readings:['第一章　遠い灯','港町の地図'],shelf:['星を渡る海　第一章まで読了'],works:['星を渡る海','夜明けの航路'],draft:['第四章　出航前夜'],author:['新しい作品を書く','下書きから再開'],profile:['本棚','閲覧履歴'],info:['第三章を公開しました'],admin:['シリーズ管理','メモ管理'],newWork:['新しい作品のタイトル']};
  const title=active==='story'?label(chapter):label(active);
  return `<div class="reading"${panel?' inert':''} tabindex="0" aria-label="本文の見本"><article style="font-size:${size}px">
  <div class="kicker"><span>${chosen?'星を渡る海':L('シリーズ未選択','No series selected')}</span><span>${label(active)}</span></div>
  <h3>${title}</h3>${active==='story'?story.map(t=>`<p>　${t}</p>`).join(''):(items[active]||[]).map(s=>`<div class="item">${s}</div>`).join('')}
  ${!chosen&&active==='series'?button('choose',L('「星を渡る海」を選択','Select a series'),'solid'):''}</article></div>`;
 }
 function matches(){
  const q=what.trim().toLowerCase(),list=examples.map((item,i)=>[item,i]).filter(([item])=>(scope==='all'||item[0]===scope)&&(!q||item.join(' ').toLowerCase().includes(q)||label(item[0]).includes(q)));
  return list.length?list.map(([[k,t],i])=>button('hit'+i,iconFor(k,18)+esc(t)+gap+`<small>${label(k)}</small>`)).join(''):`<p>${L('該当なし。「海」や「灯台」で試せます。','No results. Try 海 or 灯台.')}</p>`;
 }
 function contents(){
  const sec=(heading,keys)=>`<div class="part"><h3>${heading}</h3>${nav(keys)}</div>`;
  const close=iconBtn('close','x',label('close'));
  const title=(s)=>`<div class="panelTitle"><strong>${s}</strong>${edge(panel)?'':close}</div>`;
  const major=panel==='all'||(id===7&&panel==='archive');
  if(major)return title(panel==='all'?'すべてのメニュー':'資料を探す')+'<div class="bigList">'+sec('読む・探す',['home','series','story','find'])+sec('世界を知る',['setting','dict','time'])+sec('自分のページ',['shelf','readings',loggedIn?'leave':'account'])+'</div>';
  if(panel==='main'&&project){
   const extra=loggedIn?action('admin')+privateSwitch()+action('leave','outline'):action('account');
   const split=x=>`<div class="split">${x}</div>`;
   const sub=s=>id===19?`<h3>${s}</h3>`:'';
   if(id===17)return title(label('main'))+nav(primary)+action('find')+extra;
   if(id===19)return title(label('main'))+sub(L('共通','General'))+nav(['home','find'])+split(sub(L('作品と資料','Series & reference'))+nav(['series',...domain]))+split(sub(L('アカウント','Account'))+extra);
   return title(label('main'))+nav(['home','series'])+split(id===20?`<div class="grid">${nav(domain,'',true)}</div>`:nav(domain))+split(action('find')+extra);
  }
  if(panel==='main')return title(label(panel))+nav([...primary,'find',loggedIn?'leave':'account'],'',true);
  if(panel==='updates')return title(label(panel))+button('ch3','第三章　帰港')+button('setting','設定集　北岬の灯台')+button('dict','辞書　潮待ち')+button('time','年表　最初の航海');
  if(panel==='explore')return title(label(panel))+nav(['series','story','readings'],'',true);
  if(panel==='archive')return title(label(panel))+nav(['setting','dict','time'],'',true);
  if(panel==='more')return title(label(panel))+nav(['dict','time','readings']);
  if(panel==='trail')return title('現在地')+nav(['home','series'])+button('story','星を渡る海')+action(chapter,'pressed');
  if(panel==='locale')return title(label(panel))+['日本語','English'].map((v,n)=>button('lang'+n,v+gap+(lang===n?ic('check'):''),lang===n?'pressed':'','',`aria-pressed="${lang===n}"`)).join('');
  if(panel==='contents')return title('目次')+['ch1','ch2','ch3'].map(k=>action(k,k===chapter?'pressed':'')).join('');
  if(panel==='font')return title('文字サイズ')+`<div class="fontSizer">${iconBtn('smaller','minus','小さくする')}<strong>${size}px</strong>${iconBtn('bigger','plus','大きくする')}</div><p style="font-size:${size}px">海の向こうで灯が瞬いた。</p>`;
  if(panel==='find'){
   const inline=!!root.querySelector('.bar input[type=search]');
   return title((inline?L('検索候補','Suggestions'):L('検索','Search'))+(chosen&&project?'　星を渡る海':''))+(inline?'':`<div class="searchEntry">${ic('search',18)}${field(L('作品や用語を検索','Search'))}</div>`)+`<div class="results" aria-live="polite">${matches()}</div>`;
  }
  return '';
 }
 function panelClasses(){
  if(edge(panel))return 'drawer '+(panel==='updates'||id===8||id===14?'left':'right');
  if(panel==='find')return 'find';
  if(panel==='all'||(id===7&&panel==='archive'))return 'big';
  return '';
 }
 function stage(){
  const long=project&&panel==='main',h=long?(loggedIn?'extended':'deep'):edge(panel)||panel==='find'||m&&panel==='all'?'deep':panel==='all'||id===7?'':'short';
  return `<section class="stage ${h}">${reader()}${panel?`<div class="shade" data-k="close"></div><section class="panel ${panelClasses()}" id="morePanel" aria-label="${label(panel)}">${contents()}</section>`:''}</section>`;
 }
 function align(){
  const pane=root.querySelector('.panel'),trigger=root.querySelector('.bar [aria-expanded=true]'),frame=root.querySelector('.frame');
  if(!pane||!trigger||m||panelClasses())return;
  let x=0,src=trigger;
  while(src&&src!==frame){x+=src.offsetLeft;src=src.offsetParent}
  pane.style.left=Math.max(0,Math.min(x,frame.clientWidth-pane.offsetWidth))+'px';
 }
let msgTimer,manual=false;
 if(first==='focus')concentrate=true;
 else if(first==='author'&&id===13){writer=true;active='works'}
 else if(hasMenu(first)){panel=first;previous=first}
 else if(first)active=first;
 const $=sel=>root.querySelector(sel);
 function note(str){
  const target=$('.notice');if(!target)return;
  target.textContent=str;clearTimeout(msgTimer);msgTimer=setTimeout(()=>{if(target.isConnected)target.textContent=''},2300);
 }
 let suppressSearch=false;
 function focusItem(key){
  const item=$('.bar [data-k="'+key+'"]')||$('.panel [data-k="'+key+'"]')||$('.bar input[type=search]')||$('.bar button:not(:disabled)');
  if(!item)return;suppressSearch=true;item.focus({preventScroll:true});suppressSearch=false;
  if(item.closest('.scroll'))item.scrollIntoView({block:'nearest',inline:'nearest'});
 }
 function draw(focus='',opening=false){
  root.innerHTML=`<style>${demoCSS}</style>
   <div class="viewport ${full?'detail':''}"><section class="frame v${id} ${m?'mobile':''} ${project?'project':''} ${dark?'dark':''} ${concentrate?'hiddenBar':''} ${opening?'opening':''}" lang="${lang?'en':'ja'}" aria-label="${patterns[id-1][0]}">
   <nav class="bar" aria-label="${patterns[id-1][0]}">${makeBar()}</nav><div class="under"></div></section></div><div class="notice" role="status"></div>`;
  if(full||panel||concentrate||feedback) $('.under').innerHTML=stage();
  if(edge(panel)&&project){
   root.querySelectorAll('.bar button:not(.drawerKey)').forEach(b=>b.inert=true);
  }
  host.fit(host.clientWidth);
  if(!scaled){
   if(opening){
    const wanted=panel==='find'?$('input[type=search]'):$('.panel button:not(.ico):not(:disabled)')||$('.panel button');
    wanted?.focus({preventScroll:true});
    if(wanted&&wanted.closest('.panel'))wanted.closest('.panel').scrollTop=0;
   }else if(focus)focusItem(focus);
  }
 }
 function refreshSearch(){
  if(panel!=='find'){
   previous='find';panel='find';manual=true;
   $('.under').innerHTML=stage();
   const b=$('.bar [data-k="find"]');if(b)b.setAttribute('aria-expanded','true');
  }else if($('.results'))$('.results').innerHTML=matches();
 }
 function close(restore=true){
  const last=previous;panel='';manual=false;feedback='';draw(restore?last:'');
 }
 function perform(k,fromPart=false){
  if(k==='close'){close();return}
  if(hasMenu(k)){
   if(panel===k&&!(k==='find'&&$('.bar input[type=search]'))){close();return}
   if(!fromPart||!previous)previous=k;
   panel=k;manual=true;draw('',true);return;
  }
  let focus=panel?previous:k,n='';
  if(k==='smaller'||k==='bigger'){
   size=Math.max(13,Math.min(26,size+(k==='smaller'?-1:1)));
   draw(k);return;
  }
  panel='';manual=false;feedback='';

  if(k.startsWith('lang')){lang=Number(k.slice(-1));focus='locale'}
  else if(k==='theme'){dark=!dark}
  else if(k==='account'||k==='leave'){
   loggedIn=k==='account';privateOn=false;focus=fromPart?'main':loggedIn?'leave':'account';
   n=loggedIn?L('ログイン後の表示例です','Showing the signed-in example'):L('未ログインの表示例です','Showing the guest example');
   if(!loggedIn&&active==='admin')active='home';
  }else if(k==='bookmark'){marked=!marked;n=marked?'しおりを挟みました':'しおりを外しました'}
  else if(k==='focus'){concentrate=!concentrate;active='story'}
  else if(id===13&&(k==='reader'||k==='author')){writer=k==='author';active=writer?'works':'story'}
  else{
   if(k==='back')k='shelf';
   if(k.startsWith('hit')){
    const hit=examples[Number(k.slice(3))];k=hit[0];if(k==='story')chapter=hit[1]==='海図'?'ch2':'ch1';
    what=hit[1];
   }
   if(k==='choose'){chosen=true;k='story'}
   if(k.startsWith('ch')){chapter=k;k='story'}
   if(domain.includes(k))chosen=true;
   if(k==='home'&&writer)writer=false;
   active=k;n=label(k)+'　'+L('表示例','Preview');
   if(!full&&(!$('.bar [data-k="'+k+'"]')||!chosen||k==='home'||k==='author'))feedback='content';
  }
  draw(focus);if(n)note(n);
 }
 function fit(w){
  if(!w||!$('.frame'))return;
  const frame=$('.frame'),view=$('.viewport'),min=project?1366:1120;
  const wide=w/min<.65&&!m;
  const zoom=m?Math.min(1,w/295):full&&wide?1:Math.min(1,w/min);
  frame.style.width=(m?Math.max(w,295):Math.max(w,min))+'px';
  frame.style.zoom=String(zoom);
  scaled=wide&&!full;
  frame.inert=scaled;
  if(scaled&&!$('.zoomBtn'))view.insertAdjacentHTML('beforeend',`<button class="zoomBtn" aria-label="${patterns[id-1][0]}のPC表示を拡大する"></button>`);
  if(!scaled)$('.zoomBtn')?.remove();
  if(wide&&full&&!$('.footnote'))view.insertAdjacentHTML('beforebegin','<div class="footnote">PC幅の見本です。左右にスクロールできます。</div>');
  if((!wide||!full)&&$('.footnote'))$('.footnote').remove();
  align();
 }
 host.fit=fit;boxResize.observe(host);
 if(id===1)host.realign=()=>draw();
 root.addEventListener('click',e=>{
  if(e.target.closest('.zoomBtn')){detail(id,'pc');return}
  if(e.target.type==='search'&&panel!=='find')refreshSearch();
  const target=e.target.closest('[data-k]');
  if(target&&!target.disabled)perform(target.dataset.k,!!target.closest('.panel'));
 });
 root.addEventListener('input',e=>{
  if(e.target.type==='search'){what=e.target.value;refreshSearch()}
  if(e.target.tagName==='SELECT'){scope=e.target.value;refreshSearch()}
  if(e.target.type==='checkbox'){privateOn=e.target.checked;note(privateOn?L('非公開を含めた表示例','Private items included'):L('公開分のみの表示例','Published items only'))}
 });
 root.addEventListener('focusin',e=>{
  if(e.target.type==='search'&&panel!=='find'&&!suppressSearch)refreshSearch();
 });
 root.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='Escape'&&(panel||concentrate||feedback)){
   e.preventDefault();e.stopPropagation();if(panel||feedback)close();else perform('focus');
  }
  if(id===11&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(panel!=='find')perform('find')}
  if(e.key==='Enter'&&e.target.type==='search'){
   e.preventDefault();const btn=$('.results button');if(btn)perform(btn.dataset.k,true);else refreshSearch()
  }
  if(e.key==='Tab'&&edge(panel)&&manual){
   const nodes=Array.from(root.querySelectorAll('.bar .drawerKey,.panel button:enabled,.panel input:enabled'));
   if(e.shiftKey&&root.activeElement===nodes[0]){e.preventDefault();nodes.at(-1)?.focus()}
   if(!e.shiftKey&&root.activeElement===nodes.at(-1)){e.preventDefault();nodes[0]?.focus()}
  }
 });
 host.dismiss=()=>{if(manual&&panel)close(false)};
 draw();
}

document.addEventListener('click',e=>{
 const path=e.composedPath();
 for(const host of document.querySelectorAll('.sample'))if(!path.includes(host))host.dismiss?.()
});
const removed=new MutationObserver(recs=>{for(const r of recs)for(const n of r.removedNodes){
 if(n.nodeType===1){if(n.matches('.sample'))boxResize.unobserve(n);n.querySelectorAll('.sample').forEach(x=>boxResize.unobserve(x))}
}});
removed.observe(document.body,{childList:true,subtree:true});
