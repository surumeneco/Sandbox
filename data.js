'use strict';
// Keys are the finish, never the layout. The desktop placement is always 01-A.
const designs={
  A:{
    name:'しおり',headline:'上端から下げた濃紺のしおりに、現在地だけを白抜きで。',short:'しおり形の現在地',
    spec:'68px ／ 15px・500 ／ 現在地 700 ／ 字間 0.04em ／ ログインの角 4px',
    why:'本の見開きと、下端に切り込みを入れたしおりを一組にした。ホームと作品内の境には短い線を置き、右側のログインは細い枠に抑えた。',
    cost:'形だけでも現在地を判別できる。長い英語の項目を選ぶと濃紺の面積が増える。',refs:['jump','novelup','qiita']
  },
  B:{
    name:'アイコンと丸み',headline:'作品内の4項目に絵を添え、選んだ項目を丸く塗る。',short:'丸い選択面と線画',
    spec:'72px ／ 15px・600 ／ 現在地 700 ／ 線画 17px ／ 選択面の高さ 40px',
    why:'本・地図・辞書・時計の線画を、文字から6px離して並べた。ログインは輪郭だけにして、塗りのある現在地と区別した。',
    cost:'文字以外にも目印が増える。4つの絵が並ぶため、ほかの案より横幅を使う。',refs:['ichigo','digital','kaku']
  },
  C:{
    name:'細線と菱形',headline:'細い罫線の中央に小さな菱形。文字と余白を主役に。',short:'細い下線と菱形',
    spec:'60px ／ 15px・400 ／ 現在地 700 ／ 字間 0.06em ／ 下線 2px',
    why:'ブランド名の字間は広めにし、本文と同じ標準書体を使った。メニューの絵を省き、現在地には文字幅の罫線と菱形を付けた。',
    cost:'空色を保つ3案で最も低い。細い印は縮小表示で見落としやすいので原寸でも見比べたい。',refs:['kaku','novema','zenn','primer']
  },
  D:{
    name:'夜の航路',headline:'濃紺の帯に白い文字。現在地の下辺だけに空色を残す。',short:'濃紺に空色の下線',
    spec:'64px ／ 15px・500 ／ 現在地 700 ／ 下線 3px ／ ログインの角 4px',
    why:'暗い本文から視線を戻したときに、方位磁針と現在地だけが明るく見えるようにした。ホバーは紺色の面、フォーカスは水色の輪郭で示す。',
    cost:'本文と明るさが近くなる。ヘッダー全面を使ったブランドカラーの印象は弱まる。',refs:['zenn','dads','carbon']
  },
  E:{
    name:'白い索引',headline:'白地に淡い水色の見出し。ログインは角を立てた濃色ボタン。',short:'淡色の見出しと角形ボタン',
    spec:'72px ／ 16px・500 ／ 現在地 700 ／ 選択面の角 4px ／ 上罫 3px',
    why:'上端の空色でブランドを残し、現在地の淡い面に短い縦線を足した。タイトルとログインを濃色にして、左右の端をはっきりさせた。',
    cost:'細かい文字にも濃い色を使える。暗い読書面では白い帯の境界とログインが強く目に入る。',refs:['ndl','novema','qiita']
  },
  O:{
    name:'前回の見本',headline:'前回の01-Aの外観を比較用に再現。',short:'比較用の従来案',
    spec:'68px ／ 16px・650 ／ 下線 3px ／ 言語ボタン 44px',
    why:'ロゴの右にリンクを置き、現在地に太い下線、言語ボタンに濃色の四角を置いた。',
    cost:'比較条件をそろえるため、書体は端末の標準、図記号はBootstrap Iconsに統一。前回のスクリーンショットとは差がある。',refs:[]
  }
};
const ids=Object.keys(designs);
const previews=ids.filter(id=>id!=='O');
// Observed first-party PC pages. Miniatures show selected visual cues, not captured pixels.
const examples={
  kaku:['カクヨム','https://kakuyomu.jp/','マイページ','12.6px / 400','白に濃い小さな文字。ログインは文字だけで、新規登録だけが青い丸形。','強い塗りを一か所に絞る。'],
  novema:['ノベマ！','https://novema.jp/','読む・探す','約13px / 900','太い文字に短い細線。ログインは白文字で、黒に近い面の角は6px。','同じ小ささでも、太さと下線で存在感を変える。'],
  jump:['少年ジャンプ＋','https://shonenjumpplus.com/','連載一覧','15px / 700','赤い帯と白い文字。購読の白い丸形だけは文字と背景の色が逆転する。','色面を反転させ、帯の中に視線の行き先を作る。'],
  ichigo:['野いちご','https://www.no-ichigo.jp/','小説を探す','約14px / 400','通常の文字に小さな絵を添え、ピンクの登録ボタンは文字も大きい。','並びの中で絵だけを追っても探せるようにする。'],
  novelup:['ノベルアップ＋','https://novelup.plus/','ランキング','14px / 700','緑の帯に白い文字。ログインは透過、登録は角を6px丸めた白い面。','背景が鮮やかなときは、枠と塗りで操作の強弱を付ける。'],
  digital:['デジタル庁','https://www.digital.go.jp/','ホーム','14px / 800','現在地は細い黒の丸枠と太字。隣は400。マウスを重ねると淡い灰色の面と下線が付いた。','現在地とホバーを同時に見分けられる形にする。'],
  ndl:['国立国会図書館','https://www.ndl.go.jp/','ホーム','18px / 500','淡い水色の面と黒文字。角は4pxで、小さな丸みだけを残している。','淡い面を使い、差が小さい場合は線も添える。'],
  zenn:['Zenn','https://zenn.dev/','Trending','16px / 600','隣のTimelineも同じ太さ。濃い文字と文字幅に沿った下線を重ね、ログインは青い丸形。','補助線の長さを文字幅に合わせる。'],
  qiita:['Qiita','https://qiita.com/','Trend','14px / 600','現在地は太めの緑の下線。認証の2操作は同じ角丸8pxで枠と塗りを使い分ける。','選択の印と実行ボタンの形に別の役割を持たせる。']
};
const guides={
  dads:['デジタル庁 デザインシステム','https://design.digital.go.jp/dads/components/horizontal-menu/','水平メニューの例は現在地を青い文字と下罫で示す。デジタル庁サイト自体の丸枠とは別の表現。'],
  primer:['GitHub Primer','https://primer.style/product/components/underline-nav/guidelines/','UnderlineNavの下線で現在の項目を知らせる考え方を、文字幅に合わせた印に使用。'],
  carbon:['IBM Carbon','https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header/specifications','ヘッダーのリンクは選択中の下罫、ホバーの背景、フォーカスの枠、押下時の背景を分けて指定。']
};
