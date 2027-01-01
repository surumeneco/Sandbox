'use strict';
const variants = [
  {
    name:'現行', sub:'濃い面と枠',
    cue:'ホバーで白抜きにし、フォーカスは外側の太い線で囲みます。',
    trade:'両方が重なると内外の枠が並び、現在地の細い線が埋もれやすくなります。',
    style:['濃い面＋1px枠','3px・間隔3px','内側に2pxの枠']
  },
  {
    name:'淡い面', sub:'文字色を保つ',
    cue:'ホバーで水色の面を敷き、キーボードで移った先だけ細い外枠を付けます。',
    trade:'白黒が反転しないため、隣の項目を横切っても視線が菱形に戻りやすい案です。小さいアイコンでは外周の枠も残ります。',
    style:['淡い面を全面に','2px・間隔2px','面を沈めて内枠']
  },
  {
    name:'上の一線', sub:'上下で役割を分ける',
    cue:'ホバーで文字の上に短い線を出し、キーボードの枠は上辺を太くします。',
    trade:'現在地は下、操作の予告は上に分かれます。文字から離れた細い変化は見落とすことがあります。',
    style:['上辺の短い線','2px・上辺のみ太線','上の線を広げて着色']
  },
  {
    name:'対角の飾り', sub:'両隅で示す',
    cue:'ホバーで左上と右下にかぎ形の印を置き、フォーカスの枠は四隅を斜めに切ります。',
    trade:'菱形と斜めの輪郭が呼応します。枠のある言語ボタンでは線が多く見えやすい案です。',
    style:['対角にかぎ形','角を落とした2px枠','かぎ形を伸ばして着色']
  },
  {
    name:'小さな反転', sub:'文字の周りだけ濃く',
    cue:'ホバーで文字の周囲だけを濃く塗り、フォーカスは近い位置の外枠で示します。',
    trade:'濃い色の面積を抑えながら、文字を強く目立たせます。現在地の印は青地に残します。',
    style:['文字の周りを反転','2px・間隔1px','濃い面を少し広げる']
  },
  {
    name:'マーカー', sub:'文字の下半分に色',
    cue:'ホバーで文字の下半分に淡い帯を敷き、フォーカスで面全体を明るくして囲みます。',
    trade:'輪郭と明るさの両方でTabの移動を追えます。現在地と重なった時は文字の下に印が集まります。',
    style:['文字に重なる帯','明るい面＋2px枠','帯を上へ広げる']
  }
];

const services = [
  ['野いちご','https://www.no-ichigo.jp/','小説を探す','文字色を保ったまま、ホバーで下線が現れる。','C2','下には現在地の印があるので、ホバーの線を上へ移した。'],
  ['Zenn','https://zenn.dev/','Timeline','ホバーで文字が濃くなる。隣の Trending の下線はそのまま残る。','C1','文字と菱形の色を固定し、面だけ明るくした。'],
  ['カクヨム','https://kakuyomu.jp/','小説を探す','ホバーでは目立つ面の変化がなく、Tabで1pxの点線が現れた。','C3','面を塗らずに操作の予告を見せる。小さい線を見失わないよう、Tabでは外周も囲んだ。']
];
const systems = [
  ['IBM Carbon','https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications','UI shell header','濃いヘッダーで、ホバーと押下は面の明るさ、フォーカスは白い枠、現在地は下の青い線。','C1・C4','面、外枠、下の印に役割を分け、C4では反転する範囲を狭めた。','状態の図','https://cdn.carbondesignsystem.com/cxp-prod-payload-cms/header-style-6.png'],
  ['GitHub Primer','https://primer.style/product/components/underline-nav/guidelines/','UnderlineNav','現在地は太字と下線。実装ではホバーできる環境で淡い面を出し、キーボード操作時に枠を出す。','C1','面と下線を分ける考えを採用。枠はEternaliaの方針に沿って外側に置いた。','実装','https://github.com/primer/react/blob/main/packages/react/src/internal/components/UnderlineTabbedInterface.module.css#L55-L154'],
  ['USWDS','https://designsystem.digital.gov/components/header/','Basic header','広い画面の基本ヘッダーでは、現在地とホバーに同じ下端の線が使われる。','C2','同じ線でも、上下に振り分けると現在地と移動候補の関係を読み分けられる。','実装','https://github.com/uswds/uswds/blob/develop/packages/usa-header/src/styles/_usa-header.scss#L163-L170'],
  ['デジタル庁','https://design.digital.go.jp/dads/foundations/link-text/','リンクテキスト','ホバーで下線が太くなり、フォーカスには黄色い面と黒い輪郭が加わる。','C3・C5','状態ごとに線の形や面積を変える。色は既存の sky と flow にそろえた。','状態の図','https://design.digital.go.jp/dads/images/foundations/link-text/link_text_states.png'],
  ['GOV.UK','https://design-system.service.gov.uk/get-started/focus-states/','Focus states','テキストリンクのフォーカスに、黄色い面と太い黒の下線を組み合わせる。','C5','明暗の境界を作る考えを取り入れ、下線の代わりに一周する枠を使った。','状態の図','https://design-system.service.gov.uk/get-started/focus-states/link-focus.png']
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
const phaseNames = {free:'実際に操作',h:'ホバー',f:'フォーカス',p:'押下',hf:'ホバー＋フォーカス',hfp:'すべて重ねる'};
