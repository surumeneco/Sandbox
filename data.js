'use strict';
const variants = [
  {
    code:'C0',name:'現行',sub:'上下に12pxの余白',
    cue:'現行のPC版では、68pxのヘッダー中央に高さ44pxのリンクが並びます。',
    trade:'ホバー中の濃い面と枠が、上下の青い余白で囲まれます。',
    style:['濃い面と1pxの枠','3pxの外枠と3pxの間隔','内側に2pxの枠']
  },
  {
    code:'F1',name:'淡い帯',sub:'文字と菱形の色を保つ',
    cue:'上から下までを一色で明るくし、文字と現在地の印は濃い色のまま残します。',
    trade:'隣へ移るたびに文字が反転しないので、項目を順に追いやすい案です。',
    style:['水色の帯','帯の外周に濃い2pxの線','水色を一段濃く']
  },
  {
    code:'F2',name:'白抜き',sub:'現行の配色を全高に広げる',
    cue:'現行の濃い青を上端と下端まで広げ、文字と菱形を白く反転します。',
    trade:'境界がはっきりするぶん、長い項目では濃い青の面積が大きくなります。',
    style:['濃い青に白文字','濃い面に明るい2pxの線','さらに濃い青']
  },
  {
    code:'F3',name:'縦の罫線',sub:'左右の線で区切る',
    cue:'少し暗い青の両端に細い縦線を引きます。上下はヘッダーの端にそろえます。',
    trade:'移動先の幅が読み取りやすく、フォーカス時にだけ上下の線がつながります。区切り線に近い項目では線が増えます。',
    style:['左右に1pxの罫線','四辺を2pxで囲む','両端を太くして面を濃く']
  },
  {
    code:'F4',name:'斜めの帯',sub:'菱形に合わせて境界を傾ける',
    cue:'上端から下端へ斜めに色を通して、現在地の菱形と形を合わせます。',
    trade:'帯と外枠を同じ角度に傾けました。押せる範囲は他案と同じ長方形なので、上下の隅では帯の境界と少しずれます。',
    style:['斜めの明るい帯','帯に沿う2pxの外枠','帯を長方形に広げて着色']
  }
];
const services = [
  ['野いちご','https://www.no-ichigo.jp/','小説を探す','文字色を保ったまま、ホバーで下線が現れる。','現在地','下線の位置は細線と菱形に使い、ホバーは上から下まで背景で示す。'],
  ['Zenn','https://zenn.dev/','Timeline','ホバーで文字が濃くなる。隣の Trending の下線はそのまま残る。','F1','隣を指したときも現在地の印を残し、明るさの変化を項目全体に広げた。'],
  ['カクヨム','https://kakuyomu.jp/','小説を探す','ホバーでは目立つ面の変化がなく、Tabで1pxの点線が現れた。','F3','線の使い方を参考に、両端の罫線と外周のフォーカス枠を区別した。']
];
const systems = [
  ['IBM Carbon','https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications','UI shell header','ホバーと押下の背景はヘッダーの上下端まで届く。フォーカスは白い枠、現在地は下端の青い線で示す。','F1・F2','幅は項目ごとに、色が変わる高さはヘッダーにそろえた。現在地の印は文字の下に残した。','状態の図','https://cdn.carbondesignsystem.com/cxp-prod-payload-cms/header-style-6.png'],
  ['GitHub Primer','https://primer.style/product/components/underline-nav/guidelines/','UnderlineNav','現在地は太字と下線。ホバーできる環境で淡い面を出し、キーボード操作時に枠を出す。','F1','淡い面と現在地の印を使い分ける。面はナビゲーション全体の高さに合わせた。','実装','https://github.com/primer/react/blob/main/packages/react/src/internal/components/UnderlineTabbedInterface.module.css#L55-L154'],
  ['USWDS','https://designsystem.digital.gov/components/header/','Basic header','広い画面の基本ヘッダーでは、現在地とホバーに同じ下端の線が使われる。','F3','下の印を現在地専用にするため、ホバー時には縦の線を用いた。','実装','https://github.com/uswds/uswds/blob/develop/packages/usa-header/src/styles/_usa-header.scss#L163-L170'],
  ['デジタル庁','https://design.digital.go.jp/dads/foundations/link-text/','リンクテキスト','ホバーで下線が太くなり、フォーカスには黄色い面と黒い輪郭が加わる。','全案','フォーカスは面と輪郭を併用し、色は既存の sky と flow にそろえた。','状態の図','https://design.digital.go.jp/dads/images/foundations/link-text/link_text_states.png'],
  ['GOV.UK','https://design-system.service.gov.uk/get-started/focus-states/','Focus states','テキストリンクのフォーカスに、黄色い面と太い黒の下線を組み合わせる。','F2','濃い青の上では輪郭を明るくして、白い菱形とフォーカスの両方が見えるようにした。','状態の図','https://design-system.service.gov.uk/get-started/focus-states/link-focus.png']
];
const guidance = [
  ['W3C · 2.4.7 Focus Visible（AA）','https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html','キーボードで移った先が常に分かるよう、ホバーや押下が重なっても外枠を残す。'],
  ['W3C · 1.4.11 Non-text Contrast（AA）','https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html','状態を識別するのに必要な印は、隣り合う色とのコントラストを確認する。'],
  ['W3C · 2.4.13 Focus Appearance（AAA）','https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html','2 CSS px幅の外周に相当する面積と、変化する同じ位置の画素の3対1以上の差を参考にした。'],
  ['MDN · :focus-visible','https://developer.mozilla.org/ja/docs/Web/CSS/Reference/Selectors/:focus-visible','見本の実操作では、ブラウザーがフォーカスを示す必要があると判断したときに枠が出る。'],
  ['MDN · :hover','https://developer.mozilla.org/ja/docs/Web/CSS/Reference/Selectors/:hover','タッチでホバーが残らないよう、実操作ではポインターの種類を判別。指でも比較できるよう状態の固定を用意した。']
];
const navItems = {
  home:['ホーム','Home'], series:['シリーズ','Series'], story:['ストーリー','Story'],
  settings:['設定集','Settings'], dict:['辞書','Dictionary'], timeline:['年表','Timeline'],
  search:['検索','Search'], login:['ログイン','Log in']
};
const phaseNames = {free:'通常',h:'ホバー',f:'フォーカス',p:'押下',hf:'ホバー＋フォーカス',hfp:'ホバー＋枠＋押下'};
