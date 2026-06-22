import { useState } from "react";

// ===== くすみカラー韓国っぽいパレット =====
const C = {
  bg: "#FAF7F4",          // 温かいオフホワイト
  card: "#FFFFFF",
  pink: "#D4849A",        // くすみローズ
  rose: "#E8B4B8",        // ライトくすみピンク
  beige: "#E8DDD4",       // ウォームベージュ
  mocha: "#B8977E",       // モカブラウン
  sage: "#9BAF9B",        // セージグリーン
  lavender: "#B8A9C9",    // ラベンダー
  cream: "#F5EFE6",       // クリーム
  text: "#3D3535",        // ウォームブラック
  sub: "#9E8E8E",         // くすみグレー
  border: "#EDE5DE",      // ボーダー
  warn: "#C9956A",        // テラコッタ（警告）
  danger: "#C47B7B",      // くすみレッド（超過）
};

// ===== パーソナルコーチコメント =====
// 3分の2はディスり、3分の1は豆知識・応援
const COACH_TIPS = [
  "ちょっといい話をしてやる。筋肉は脂肪より重いから、運動始めた直後は体重が増えることもある。でも見た目は絶対変わってくる。数字だけ見て諦めるなよ。",
  "睡眠が足りないと、食欲を増やすホルモンが出まくる。夜更かしが太る原因になってるかもしれないぞ。保育士試験の勉強中だからって睡眠は削るな。",
  "ゆっくりよく噛んで食べると、同じ量でも満腹感が全然違う。娘ちゃんと食事しながらでも意識できるぞ。",
  "白米を完全にやめる必要はない。量を少し減らして、その分タンパク質を足す。サラダチキンでも卵でもいい。",
  "産後のお腹周りは、普通の腹筋より『ドローイン』が効く。息を吐きながらお腹をへこませるだけ。YouTubeの筋トレ前後にできるぞ。",
  "体重は毎朝同じ時間に計れ。起きてトイレに行ったあとが一番正確だ。夜に計ると食事や水分で数値がブレる。",
  "間食したくなったら、まず水を一杯飲め。それだけで収まることが意外と多い。騙されたと思ってやってみろ。",
  "体重が1ヶ月で1kg減れば、それは十分なペースだ。焦って急激に減らそうとするほど続かなくなる。",
  "タンパク質は消化するだけでカロリーを使う。肉・魚・卵・豆腐を毎食意識して入れるだけで代謝が変わってくるぞ。",
  "夕食を娘ちゃんと同じにするなら、食べる順番を変えろ。野菜→タンパク質→白米の順で食べると血糖値の上がり方が全然違う。",
  "外食が多い日は、丼より定食を選べ。定食の方が自然と品数が増えて栄養バランスが取れる。値段もそんなに変わらないぞ。",
  "お酒を飲む日は、おつまみをタンパク質中心にしてみろ。枝豆、刺身、豆腐。それだけで翌日の体重が全然違う。",
  "食事の色が偏ってるときは栄養も偏ってる。茶色・白ばかりなら赤か緑を1品足すだけでいい。トマトでも小松菜でも。",
];

function getCoachComment(profile, wDiff) {
  // 30%の確率で豆知識を出す
  const showTip = Math.random() < 0.3;
  if (showTip) return { type:"tip", msg: COACH_TIPS[Math.floor(Math.random() * COACH_TIPS.length)] };

  // それ以外はパーソナルディスり or 体重コメント
  const roasts = [];
  if (wDiff !== null) {
    if (wDiff > 0) roasts.push(
      "また増えた。何食ったんだよ昨日。正直に言え。",
      "増量ペース、完全にお相撲さんじゃん。",
      "右肩上がりは株だけにしとけって言ったよな。",
      "体重計が悲鳴あげてんぞ。",
      "これ成長じゃなくて膨張な。勘違いすんな。",
    );
    else if (wDiff < 0) roasts.push(
      "おっ、少しだけやる気出たか。少しだけな。",
      "減った。でもこれ水分じゃないよな。",
      "その調子。ただし3日坊主でオチをつけるなよ。",
      "前より少しマシ。少しだけ。ちょっとだけ。",
      "減ったじゃん。なんで今まで出来なかったの。",
    );
    else roasts.push(
      "変化ゼロ。つまり何もしてないってこと。",
      "現状維持は努力放棄。辞書に載せとけ。",
      "横ばいを現状維持とか言い訳するなよ。",
    );
  }

  if (profile?.lazy) roasts.push(
    "どうせ3日で飽きるんだろ。証明してみろ。",
    "継続が苦手なのはわかってる。だから毎日ここを開け。",
    "怠け癖、今日こそ直せ。今日だけでいい。",
    "続かないのはわかってる。でも今日だけはやれ。それだけでいい。",
  );
  if (profile?.noExercise) roasts.push(
    "YouTubeの3分筋トレ、今日やったか。歯磨きより短いぞ。",
    "3分だけでいい。それすらやらないなら話にならない。",
    "筋トレ苦手でも3分は動けるだろ。言い訳禁止。",
    "今日の筋トレ、もう終わったか。終わってないなら今すぐやれ。",
  );
  if (profile?.kidsFood) roasts.push(
    "娘ちゃんと同じ量の白米、食べてないよな。娘は育ち盛りだぞ。",
    "子どもと同じご飯、量は半分にしろ。娘は減量中じゃない。",
    "夕飯、娘ちゃんに合わせて白米大盛りにしてないか。",
  );
  if (profile?.belly) roasts.push(
    "産後のお腹、そのままにする気か。",
    "お腹周り、気になってるんだろ。なら動け。",
  );
  if (profile?.eatOut) roasts.push(
    "今日も外食かテイクアウトか。自分で作れとは言わないけど、せめてメニューは選べ。",
    "外食は悪くない。でも何も考えずに頼むな。サラダか何か足せ。",
    "テイクアウトのカロリー、ちゃんと記録したか。見て見ぬふりしてないよな。",
    "外食多いなら、せめて食べる順番だけ意識しろ。野菜から食え。",
  );
  if (profile?.drinks) roasts.push(
    "お酒飲んだ日、食欲もセットで爆発してないか。飲んだあとのラーメンが一番の敵だぞ。",
    "アルコールは空カロリーだからな。飲んだ分、食事で調整しろ。",
    "お酒自体よりも、飲みながら食べるおつまみが問題だったりする。気をつけろ。",
    "今日お酒飲む予定があるなら、昼は少し抑えておけ。",
  );
  if (profile?.unbalanced) roasts.push(
    "同じものばかり食ってないか。偏りが出ると栄養が足りなくなって、逆に食欲が止まらなくなるぞ。",
    "食事の偏り、体が足りない栄養を求めて間食に走る原因になってる可能性あるぞ。",
    "今日の食事、色がちゃんとあったか。茶色いものばかりになってないか確認しろ。",
  );
  if (roasts.length === 0) roasts.push(
    "今日もちゃんとやれ。",
    "記録してるだけえらい。でも記録だけじゃ痩せないぞ。",
    "今日を無駄にするな。",
  );
  return { type:"roast", msg: roasts[Math.floor(Math.random() * roasts.length)] };
}

const ROAST = {
  weightUp: [
    "また増えた。何食ったんだよ昨日。正直に言え。",
    "増量ペース、完全にお相撲さんじゃん。",
    "右肩上がりは株だけにしとけって言ったよな？",
    "体重計が悲鳴あげてんぞ。",
    "これ成長じゃなくて膨張な。勘違いすんな。",
    "昨日食ったもの全部ここに来てるぞ。証拠隠滅不可能。",
    "体重増やす才能はピカイチだな。方向性が逆だけど。",
  ],
  weightSame: [
    "変化ゼロ。つまり何もしてないってこと。",
    "現状維持＝努力放棄。辞書に載せとけ。",
    "横ばいを「現状維持」とか言い訳するなよ。",
    "体重計に同情する。毎日同じ数字見せられて。",
  ],
  weightDown: [
    "おっ、少しだけやる気出たか。少しだけな。",
    "減った。でもこれ水分じゃないよな？",
    "その調子。ただし3日坊主でオチをつけるなよ。",
    "前より少しマシ。少しだけ。ちょっとだけ。",
    "減ったじゃん。なんで今まで出来なかったの？",
  ],
  weightFirst: [
    "よく記録する気になったな。現実を直視できたことは褒めてやる。",
    "第一歩は踏み出した。続けられるかどうかだ。どうせ続かないとか思ってないよな？",
  ],
  snack: [
    "間食？意志の力、どこ置いてきた？",
    "また食ってる。胃袋に支配されてる人間。",
    "その間食、本当に必要だった？答えはNoだよな。",
    "口が寂しいなら水飲め。カロリーゼロだぞ。",
    "また間食。もはや意地でも食うスタイル。",
  ],
  calOver: [
    "オーバーカロリー確定。今夜走れ。雨でも走れ。",
    "食いすぎ。シンプルに食いすぎ。反省しろ。",
    "今日の超過分、明日の体に全部請求されるから覚悟しろ。",
    "食欲と意志力、どっちが強いか結果が出たな。",
  ],
  calWarn: [
    "そろそろ危険ゾーン。手が止まらんのか？止めろ。",
    "あと一口で予算崩壊。その一口が命取りだぞ。",
    "ここで止めるか、ここで諦めるか。人間性が試されてる。",
  ],
  calOk: [
    "今日はまあ合格点。明日も同じくらいやれ。どうせできないだろうけど。",
    "悪くない。悪くはないが浮かれるな。",
    "そのくらいを毎日続けろ。「今日だけ」が積み重なって今の体になってんだから。",
    "ギリギリセーフ。ギリギリな。",
  ],
  recorded: [
    "記録したな。でも記録するだけじゃ痩せないから勘違いすんな。",
    "向き合えたのは偉い。それだけな。",
    "逃げなかったのは評価する。続けられたらもっと評価する。",
  ],
  noInput: [
    "数字も入れずに何したいんだ。現実から逃げんな。",
    "体重を計るのが怖いのか？怖くてもやれ。",
  ],
  highCalMeal: [
    "それ一食で何カロリーだと思ってんの。",
    "そんなもん食って痩せると思ってんのか。",
    "カロリー爆弾を自ら抱えに行くスタイル。",
  ],
  favAdded: [
    "お気に入りに追加したな。次はちゃんと使えよ。",
    "保存完了。でも結局また別のもん食うんでしょ。",
  ],
  favUsed: [
    "お気に入りから追加。えらい。効率化は正しい。",
    "ワンタップで追加。その分運動しろよ。",
  ],
  favDeleted: [
    "削除完了。ダイエット中に食うもんじゃなかったな。",
  ],
  rice: [
    "白米食べたな。娘ちゃんと同じ量じゃないよな？",
    "白米は敵じゃないけど、量が問題なんだよ。",
    "白米、半膳にできなかったのか。",
  ],
};

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function getRoastWeight(diff, isFirst) {
  if (isFirst) return rand(ROAST.weightFirst);
  if (diff > 0) return rand(ROAST.weightUp);
  if (diff < 0) return rand(ROAST.weightDown);
  return rand(ROAST.weightSame);
}
function getRoastCal(pct) {
  if (pct > 100) return rand(ROAST.calOver);
  if (pct > 80) return rand(ROAST.calWarn);
  return rand(ROAST.calOk);
}

const MEAL_CATS = [
  { label: "朝食", emoji: "🌅", color: C.mocha },
  { label: "昼食", emoji: "☀️", color: C.warn },
  { label: "夕食", emoji: "🌙", color: C.lavender },
  { label: "間食", emoji: "🍩", color: C.pink },
];
const SAMPLE_MEALS = [
  { name: "おにぎり", cal: 180 }, { name: "サラダチキン", cal: 120 },
  { name: "味噌汁", cal: 40 },   { name: "バナナ", cal: 90 },
  { name: "カフェラテ", cal: 130 }, { name: "チョコレート", cal: 160 },
  { name: "ラーメン", cal: 500 }, { name: "唐揚げ定食", cal: 750 },
];
const NAV = [
  { label: "ホーム", emoji: "🏠" }, { label: "記録", emoji: "⚖️" },
  { label: "食事", emoji: "🍽️" }, { label: "グラフ", emoji: "📊" },
  { label: "設定", emoji: "⚙️" },
];
const CONCERN_OPTIONS = [
  { key: "belly", label: "お腹周り", emoji: "🫃" },
  { key: "legs",  label: "太もも・脚", emoji: "🦵" },
  { key: "arms",  label: "二の腕", emoji: "💪" },
  { key: "face",  label: "顔まわり", emoji: "😮" },
  { key: "back",  label: "背中", emoji: "🔙" },
];

function today() { return new Date().toISOString().slice(0, 10); }
function fmtDate(d) { const dt = new Date(d); return `${dt.getMonth()+1}/${dt.getDate()}`; }

// ===== セットアップ =====
function SetupScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({
    name: "", height: "", currentWeight: "", goalWeight: "",
    lazy: false, noExercise: false, kidsFood: false,
    eatOut: false, drinks: false, unbalanced: false,
    concerns: [], goalCal: 1800,
  });
  const toggle = (key) => setProfile(p => ({ ...p, [key]: !p[key] }));
  const toggleConcern = (key) => setProfile(p => ({
    ...p, concerns: p.concerns.includes(key) ? p.concerns.filter(c=>c!==key) : [...p.concerns, key],
  }));

  const steps = [
    <div key="0" style={{ textAlign:"center", padding:"32px 0 16px" }}>
      <div style={{ fontSize:52, marginBottom:20 }}>🌸</div>
      <div style={{ fontSize:26, fontWeight:800, color:C.text, letterSpacing:-0.5, marginBottom:10 }}>Sparta Diet</div>
      <div style={{ fontSize:14, color:C.sub, marginBottom:36, lineHeight:1.9 }}>
        優しくはしないよ。<br />でも本気で痩せたいなら<br />ここから始めよう。
      </div>
      <button onClick={() => setStep(1)} style={primaryBtn()}>はじめる →</button>
    </div>,

    <div key="1">
      <SHeader step={1} total={4} title="まず名前を教えろ" />
      <KInput label="ニックネーム" val={profile.name} set={v=>setProfile(p=>({...p,name:v}))} ph="例：なっぺ" txt />
      <SBtns onBack={()=>setStep(0)} onNext={()=>{ if(!profile.name){alert("名前くらい入れろ。");return;} setStep(2); }} />
    </div>,

    <div key="2">
      <SHeader step={2} total={4} title="体のスペックを教えろ" />
      <KInput label="身長 (cm)" val={profile.height} set={v=>setProfile(p=>({...p,height:v}))} ph="158" />
      <KInput label="現在の体重 (kg)" val={profile.currentWeight} set={v=>setProfile(p=>({...p,currentWeight:v}))} ph="58.0" />
      <KInput label="目標体重 (kg)" val={profile.goalWeight} set={v=>setProfile(p=>({...p,goalWeight:v}))} ph="52.0" />
      <KInput label="1日の目標カロリー (kcal)" val={profile.goalCal} set={v=>setProfile(p=>({...p,goalCal:parseInt(v)||1800}))} ph="1800" />
      <div style={{ fontSize:11, color:C.sub, marginTop:-6, marginBottom:16 }}>わからない場合は 1800 でOK</div>
      <SBtns onBack={()=>setStep(1)} onNext={()=>{ if(!profile.height||!profile.currentWeight||!profile.goalWeight){alert("全部入れろ。");return;} setStep(3); }} />
    </div>,

    <div key="3">
      <SHeader step={3} total={4} title="正直に答えろ" />
      <div style={{ fontSize:12, color:C.sub, marginBottom:16, lineHeight:1.7 }}>コーチがあなたに合ったディスり方をするために必要です。</div>
      {[
        { key:"lazy",       emoji:"😴", label:"ダイエットが続いたことがない（怠けやすい）" },
        { key:"noExercise", emoji:"🏃", label:"筋トレ苦手（YouTube見ながら3〜5分ならできる）" },
        { key:"kidsFood",   emoji:"👧", label:"子どもと同じご飯になりやすい（白米多め）" },
        { key:"eatOut",     emoji:"🍱", label:"外食・テイクアウトが多い" },
        { key:"drinks",     emoji:"🍺", label:"お酒を飲むことがある" },
        { key:"unbalanced", emoji:"🥗", label:"食事の偏りが出やすい" },
      ].map(item => (
        <button key={item.key} onClick={()=>toggle(item.key)} style={{
          width:"100%", padding:"14px 16px", borderRadius:14, border:"none",
          marginBottom:10, cursor:"pointer", textAlign:"left",
          display:"flex", alignItems:"center", gap:12,
          background: profile[item.key] ? C.rose+"55" : C.cream,
          outline: profile[item.key] ? `2px solid ${C.pink}` : "2px solid transparent",
          transition:"all 0.2s",
        }}>
          <span style={{ fontSize:22 }}>{item.emoji}</span>
          <span style={{ fontSize:13, fontWeight:600, color:C.text, flex:1 }}>{item.label}</span>
          <span style={{ fontSize:18 }}>{profile[item.key] ? "✅" : "⬜"}</span>
        </button>
      ))}
      <SBtns onBack={()=>setStep(2)} onNext={()=>setStep(4)} />
    </div>,

    <div key="4">
      <SHeader step={4} total={4} title="気になる部位は？" />
      <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:28 }}>
        {CONCERN_OPTIONS.map(opt => (
          <button key={opt.key} onClick={()=>toggleConcern(opt.key)} style={{
            padding:"10px 16px", borderRadius:24, border:"none", cursor:"pointer",
            display:"flex", alignItems:"center", gap:6,
            background: profile.concerns.includes(opt.key) ? C.pink : C.cream,
            color: profile.concerns.includes(opt.key) ? "#fff" : C.sub,
            fontWeight:600, fontSize:13, transition:"all 0.2s",
          }}>
            <span>{opt.emoji}</span>{opt.label}
          </button>
        ))}
      </div>
      <button onClick={()=>onComplete(profile)} style={primaryBtn()}>スタート 🌸</button>
      <button onClick={()=>setStep(3)} style={{ width:"100%", padding:10, marginTop:8, border:"none", background:"none", color:C.sub, fontSize:13, cursor:"pointer" }}>← 戻る</button>
    </div>,
  ];

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Helvetica Neue',sans-serif" }}>
      <div style={{ background:`linear-gradient(160deg, ${C.rose}, ${C.beige})`, padding:"32px 20px 48px" }}>
        <div style={{ fontSize:12, color:"rgba(61,53,53,0.6)", letterSpacing:2, fontWeight:600 }}>SPARTA DIET</div>
      </div>
      <div style={{ padding:"0 20px", marginTop:-24 }}>
        <div style={{ background:C.card, borderRadius:24, padding:28, boxShadow:`0 8px 40px rgba(180,140,130,0.15)` }}>
          {steps[step] || steps[0]}
        </div>
      </div>
    </div>
  );
}

function SHeader({ step, total, title }) {
  return (
    <div style={{ marginBottom:24 }}>
      <div style={{ display:"flex", gap:5, marginBottom:16 }}>
        {Array.from({length:total}).map((_,i) => (
          <div key={i} style={{ height:3, flex:1, borderRadius:3, background: i < step ? C.pink : C.border, transition:"background 0.3s" }} />
        ))}
      </div>
      <div style={{ fontSize:11, color:C.sub, letterSpacing:1.5, marginBottom:6 }}>STEP {step} / {total}</div>
      <div style={{ fontSize:20, fontWeight:800, color:C.text, letterSpacing:-0.3 }}>{title}</div>
    </div>
  );
}
function SBtns({ onBack, onNext }) {
  return (
    <div style={{ display:"flex", gap:10, marginTop:16 }}>
      <button onClick={onBack} style={{ flex:1, padding:13, borderRadius:12, border:`1.5px solid ${C.border}`, background:C.card, color:C.sub, fontWeight:600, cursor:"pointer", fontSize:14 }}>← 戻る</button>
      <button onClick={onNext} style={{ flex:2, padding:13, borderRadius:12, border:"none", background:C.pink, color:"#fff", fontWeight:700, cursor:"pointer", fontSize:14 }}>次へ →</button>
    </div>
  );
}

// ===== メインアプリ =====
export default function App() {
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState(0);
  const [toast, setToast] = useState({ show:false, msg:"", color:C.pink });
  const [records, setRecords] = useState([
    { date:"2026-06-10", weight:58.2, fat:25.1 },
    { date:"2026-06-11", weight:57.8, fat:24.8 },
    { date:"2026-06-12", weight:57.5, fat:24.6 },
    { date:"2026-06-13", weight:57.9, fat:24.9 },
    { date:"2026-06-14", weight:57.3, fat:24.4 },
    { date:"2026-06-15", weight:57.0, fat:24.2 },
  ]);
  const [meals, setMeals] = useState([
    { id:1, date:today(), category:"朝食", name:"おにぎり", cal:180 },
    { id:2, date:today(), category:"朝食", name:"カフェラテ", cal:130 },
    { id:3, date:today(), category:"昼食", name:"サラダチキン", cal:120 },
  ]);
  const [favorites, setFavorites] = useState([
    { id:1, name:"おにぎり", cal:180, category:"朝食" },
    { id:2, name:"サラダチキン", cal:120, category:"昼食" },
    { id:3, name:"味噌汁", cal:40, category:"朝食" },
  ]);
  const [wIn, setWIn] = useState("");
  const [fIn, setFIn] = useState("");
  const [showFatInput, setShowFatInput] = useState(false);
  const [mealForm, setMealForm] = useState({ category:"朝食", name:"", cal:"" });
  const [showForm, setShowForm] = useState(false);
  const [showFavTab, setShowFavTab] = useState(false);
  const [activeDate] = useState(today());
  const [ytLinks, setYtLinks] = useState([
    { id:1, title:"3分 腹筋トレーニング", url:"https://www.youtube.com/results?search_query=3%E5%88%86+%E8%85%B9%E7%AD%8B" },
  ]);
  const [showYtForm, setShowYtForm] = useState(false);
  const [ytForm, setYtForm] = useState({ title:"", url:"" });

  if (!profile) {
    return <SetupScreen onComplete={p => {
      setProfile(p);
      if (p.currentWeight) setRecords(r => [...r, { date:today(), weight:parseFloat(p.currentWeight), fat:null }]);
    }} />;
  }

  const goalW = parseFloat(profile.goalWeight) || 55;
  const goalCal = profile.goalCal || 1800;
  const latest = records[records.length - 1];
  const prev = records.length >= 2 ? records[records.length - 2] : null;
  const wDiff = prev ? parseFloat((latest.weight - prev.weight).toFixed(1)) : null;
  const todayMeals = meals.filter(m => m.date === activeDate);
  const calTotal = todayMeals.reduce((s,m) => s+m.cal, 0);
  const calPct = (calTotal / goalCal) * 100;
  const calColor = calPct > 100 ? C.danger : calPct > 80 ? C.warn : C.sage;

  function pop(msg, color=C.pink) {
    setToast({ show:true, msg, color });
    setTimeout(() => setToast(t => ({ ...t, show:false })), 4500);
  }

  function addRecord() {
    if (!wIn) { pop(rand(ROAST.noInput), C.warn); return; }
    const w = parseFloat(wIn);
    setRecords(r => [...r.filter(x=>x.date!==today()), { date:today(), weight:w, fat:fIn?parseFloat(fIn):null }].sort((a,b)=>a.date.localeCompare(b.date)));
    const diff = prev ? parseFloat((w - latest.weight).toFixed(1)) : null;
    pop(getRoastWeight(diff, false) + "　" + rand(ROAST.recorded));
    setWIn(""); setFIn("");
  }

  function addMeal(name, cal, category) {
    const c = category || mealForm.category, n = name || mealForm.name, kcal = cal || parseInt(mealForm.cal);
    if (!n || !kcal) { pop("名前とカロリー、両方入れろ。", C.warn); return; }
    setMeals(m => [...m, { id:Date.now(), date:activeDate, category:c, name:n, cal:kcal }]);
    const newPct = ((calTotal + kcal) / goalCal) * 100;
    const isRice = n.includes("白米")||n.includes("ご飯")||n.includes("ライス");
    const msg = isRice && profile.kidsFood ? rand(ROAST.rice)
      : c==="間食" ? rand(ROAST.snack)
      : kcal>=600 ? rand(ROAST.highCalMeal)+" "+getRoastCal(newPct)
      : getRoastCal(newPct);
    pop(msg, calPct>80 ? C.warn : C.lavender);
    setMealForm({ category:"朝食", name:"", cal:"" });
    setShowForm(false);
  }

  function addFromFav(fav) {
    setMeals(m => [...m, { id:Date.now(), date:activeDate, category:fav.category, name:fav.name, cal:fav.cal }]);
    pop(rand(ROAST.favUsed)+"　"+getRoastCal(((calTotal+fav.cal)/goalCal)*100), C.sage);
  }

  function addToFav() {
    const n=mealForm.name, kcal=parseInt(mealForm.cal);
    if (!n||!kcal) { pop("お気に入りに追加する前に名前とカロリーを入れろ。", C.warn); return; }
    if (favorites.find(f=>f.name===n)) { pop("それもう登録してある。ちゃんと見ろ。", C.warn); return; }
    setFavorites(f => [...f, { id:Date.now(), name:n, cal:kcal, category:mealForm.category }]);
    pop(rand(ROAST.favAdded), C.sage);
  }

  function Sparkline({ data, color, valueKey }) {
    const vals = data.map(d=>d[valueKey]).filter(Boolean);
    if (vals.length < 2) return <div style={{color:C.sub,fontSize:12,padding:"20px 0",textAlign:"center"}}>データが少ない</div>;
    const mn=Math.min(...vals), mx=Math.max(...vals), rng=mx-mn||1;
    const W=280, H=60;
    const pts = data.filter(d=>d[valueKey]).map((d,i,arr) => ({
      x:(i/(arr.length-1))*W,
      y:H-((d[valueKey]-mn)/rng)*(H-14)-7,
    }));
    return (
      <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} style={{overflow:"visible"}}>
        <defs>
          <linearGradient id={`g${valueKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18"/>
            <stop offset="100%" stopColor={color} stopOpacity="0"/>
          </linearGradient>
        </defs>
        <polygon points={`0,${H} ${pts.map(p=>`${p.x},${p.y}`).join(" ")} ${W},${H}`} fill={`url(#g${valueKey})`} stroke="none"/>
        <polyline points={pts.map(p=>`${p.x},${p.y}`).join(" ")} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {pts.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill={C.card} stroke={color} strokeWidth="2"/>)}
      </svg>
    );
  }


  const coachComment = getCoachComment(profile, wDiff);

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Helvetica Neue',sans-serif", paddingBottom:88 }}>
      <style>{`
        @keyframes slideDown{from{transform:translateY(-100%);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes fadeOut{0%,75%{opacity:1}100%{opacity:0}}
      `}</style>

      {/* トースト */}
      {toast.show && (
        <div style={{
          position:"fixed", top:0, left:0, right:0, zIndex:999,
          background:toast.color, padding:"16px 20px",
          animation:"slideDown 0.25s ease, fadeOut 0.4s 4.1s forwards",
          boxShadow:`0 4px 20px ${toast.color}66`,
        }}>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.7)", letterSpacing:2, fontWeight:700, marginBottom:3 }}>COACH</div>
          <div style={{ fontSize:13, fontWeight:600, color:"#fff", lineHeight:1.6 }}>{toast.msg}</div>
        </div>
      )}

      {/* ヘッダー */}
      <div style={{ background:`linear-gradient(160deg, ${C.rose}, ${C.beige})`, padding:"22px 22px 32px" }}>
        <div style={{ fontSize:10, color:`${C.text}66`, letterSpacing:2, fontWeight:700, marginBottom:4 }}>
          SPARTA DIET {profile.name ? `· ${profile.name}` : ""}
        </div>
        <div style={{ fontSize:22, fontWeight:800, color:C.text, letterSpacing:-0.5 }}>
          {["Today","記録","食事","グラフ","設定"][tab]}
        </div>
        {tab===0 && (
          <div style={{
            marginTop:12,
            background: coachComment.type==="tip" ? `${C.sage}22` : `rgba(61,53,53,0.06)`,
            borderRadius:12, padding:"12px 14px",
            borderLeft: coachComment.type==="tip" ? `3px solid ${C.sage}` : `3px solid ${C.rose}`,
          }}>
            <div style={{ fontSize:10, color: coachComment.type==="tip" ? C.sage : C.pink, fontWeight:700, letterSpacing:1.2, marginBottom:5 }}>
              {coachComment.type==="tip" ? "💡 今日の豆知識" : "💬 コーチより"}
            </div>
            <div style={{ fontSize:13, color:C.text, lineHeight:1.75, fontWeight:500 }}>
              {coachComment.msg}
            </div>
          </div>
        )}
      </div>

      <div style={{ padding:"0 16px", marginTop:-16 }}>

        {/* ===== ホーム ===== */}
        {tab===0 && (
          <div>
            {/* 体重カード */}
            <KCard style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div>
                  <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:6 }}>WEIGHT</div>
                  <div style={{ fontSize:42, fontWeight:800, color:C.text, letterSpacing:-1, lineHeight:1 }}>
                    {latest?.weight ?? "--"}
                    <span style={{ fontSize:16, color:C.sub, fontWeight:500, marginLeft:3 }}>kg</span>
                  </div>
                  {wDiff!==null && (
                    <div style={{ fontSize:12, marginTop:6, color: wDiff>0?C.danger:wDiff<0?C.sage:C.sub, fontWeight:600 }}>
                      {wDiff>0?"▲":wDiff<0?"▼":"━"} {Math.abs(wDiff)}kg
                      <span style={{ color:C.sub, marginLeft:6, fontWeight:400 }}>
                        {wDiff>0?"増えてる":"えらい、少しだけ"}
                      </span>
                    </div>
                  )}
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:10, color:C.sub, letterSpacing:1, marginBottom:6 }}>GOAL</div>
                  <div style={{ fontSize:22, fontWeight:700, color:C.pink }}>{goalW}kg</div>
                  <div style={{ fontSize:11, color:C.sub, marginTop:4 }}>
                    あと <span style={{ fontWeight:700, color:C.text }}>{latest?(latest.weight-goalW).toFixed(1):"--"}kg</span>
                  </div>
                </div>
              </div>
            </KCard>

            {/* カロリーカード */}
            <KCard style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600 }}>TODAY'S CALORIES</div>
                <div style={{ fontSize:11, fontWeight:700, color:calColor, background:`${calColor}18`, padding:"3px 10px", borderRadius:20 }}>
                  {calPct>100?"OVER":calPct>80?"WARNING":"OK"}
                </div>
              </div>
              <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:10 }}>
                <span style={{ fontSize:34, fontWeight:800, color:C.text, letterSpacing:-1 }}>{calTotal}</span>
                <span style={{ fontSize:13, color:C.sub }}>/ {goalCal} kcal</span>
              </div>
              <div style={{ background:C.border, borderRadius:20, height:8, overflow:"hidden", marginBottom:8 }}>
                <div style={{ height:"100%", width:`${Math.min(calPct,100)}%`, borderRadius:20, background:calColor, transition:"width 0.5s ease" }}/>
              </div>
              <div style={{ fontSize:11, color:C.sub, lineHeight:1.6 }}>
                {getRoastCal(calPct)}
              </div>
            </KCard>

            {/* お気に入りクイック追加 */}
            {favorites.length>0 && (
              <KCard style={{ marginBottom:12 }}>
                <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:10 }}>FAVORITES</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                  {favorites.map(f => (
                    <button key={f.id} onClick={()=>addFromFav(f)} style={{
                      padding:"7px 14px", borderRadius:20, border:`1px solid ${C.border}`,
                      background:C.cream, cursor:"pointer",
                      display:"flex", alignItems:"center", gap:6,
                    }}>
                      <span style={{ fontSize:12, fontWeight:600, color:C.text }}>{f.name}</span>
                      <span style={{ fontSize:10, color:C.sub }}>{f.cal}kcal</span>
                    </button>
                  ))}
                </div>
              </KCard>
            )}

            {/* 筋トレ動画 */}
            <KCard style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600 }}>TODAY'S WORKOUT</div>
                <button onClick={()=>setShowYtForm(v=>!v)} style={{
                  border:"none", background:C.cream, borderRadius:8,
                  padding:"4px 12px", fontSize:11, fontWeight:700, color:C.mocha, cursor:"pointer",
                }}>＋ 追加</button>
              </div>
              {showYtForm && (
                <div style={{ background:C.cream, borderRadius:14, padding:14, marginBottom:12, border:`1px solid ${C.border}` }}>
                  <KInput label="動画タイトル" val={ytForm.title} set={v=>setYtForm(f=>({...f,title:v}))} ph="例：3分 腹筋トレーニング" txt />
                  <KInput label="YouTube URL" val={ytForm.url} set={v=>setYtForm(f=>({...f,url:v}))} ph="https://www.youtube.com/watch?v=..." txt />
                  <div style={{ display:"flex", gap:8 }}>
                    <button onClick={()=>{setShowYtForm(false);setYtForm({title:"",url:""}); }} style={{
                      flex:1, padding:"9px", borderRadius:10, border:`1px solid ${C.border}`,
                      background:C.card, color:C.sub, fontWeight:600, cursor:"pointer", fontSize:12,
                    }}>キャンセル</button>
                    <button onClick={()=>{
                      if(!ytForm.title||!ytForm.url){pop("タイトルとURLを入れろ。",C.warn);return;}
                      setYtLinks(l=>[...l,{id:Date.now(),...ytForm}]);
                      setYtForm({title:"",url:""});
                      setShowYtForm(false);
                      pop("登録した。ちゃんと使えよ。",C.sage);
                    }} style={{
                      flex:2, padding:"9px", borderRadius:10, border:"none",
                      background:C.mocha, color:"#fff", fontWeight:700, cursor:"pointer", fontSize:12,
                    }}>登録する</button>
                  </div>
                </div>
              )}
              {ytLinks.length===0 ? (
                <div style={{ textAlign:"center", color:C.sub, fontSize:12, padding:"8px 0" }}>動画がまだない。＋から追加しろ。</div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {ytLinks.map(yt => (
                    <div key={yt.id} style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <a href={yt.url} target="_blank" rel="noreferrer" style={{
                        flex:1, display:"flex", alignItems:"center", gap:10,
                        padding:"11px 14px", borderRadius:12,
                        background:C.cream, border:`1px solid ${C.border}`,
                        textDecoration:"none",
                      }}>
                        <span style={{ fontSize:18 }}>▶️</span>
                        <span style={{ fontSize:13, fontWeight:600, color:C.text }}>{yt.title}</span>
                      </a>
                      <button onClick={()=>{setYtLinks(l=>l.filter(x=>x.id!==yt.id));pop("削除した。別の動画探せよ。",C.sub);}} style={{
                        border:"none", background:"none", color:C.sub, cursor:"pointer", fontSize:16,
                      }}>✕</button>
                    </div>
                  ))}
                </div>
              )}
              {ytLinks.length>0 && profile?.noExercise && (
                <div style={{ fontSize:11, color:C.sub, marginTop:10, lineHeight:1.6 }}>
                  3分だけでいい。それすらやらないなら話にならない。
                </div>
              )}
            </KCard>

            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setTab(1)} style={secBtn(C.pink)}>⚖️ 体重を記録</button>
              <button onClick={()=>{setTab(2);setShowForm(true);setShowFavTab(false);}} style={secBtn(C.mocha)}>🍽️ 食事を追加</button>
            </div>
          </div>
        )}

        {/* ===== 体重記録 ===== */}
        {tab===1 && (
          <div>
            <KCard style={{ marginBottom:14 }}>
              <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:16 }}>RECORD TODAY</div>
              <KInput label="体重 (kg)  ← これだけでもOK" val={wIn} set={setWIn} ph="57.5" />
              <button onClick={()=>setShowFatInput(v=>!v)} style={{
                width:"100%", padding:"9px 12px", marginBottom:showFatInput?10:16,
                borderRadius:10, border:`1px dashed ${C.border}`,
                background:showFatInput?C.cream:"transparent",
                color:C.sub, fontWeight:600, fontSize:12, cursor:"pointer", textAlign:"left",
              }}>
                {showFatInput?"▲ 体脂肪率を入力しない":"▼ 体脂肪率も入力する（体組成計がある日だけでOK）"}
              </button>
              {showFatInput && (
                <div style={{ marginBottom:14 }}>
                  <KInput label="体脂肪率 (%)" val={fIn} set={setFIn} ph="24.0" />
                  <div style={{ fontSize:11, color:C.sub, marginTop:-6 }}>💡 ジムや薬局の体組成計でOK。毎日じゃなくていい。</div>
                </div>
              )}
              <button onClick={addRecord} style={primaryBtn()}>記録する</button>
            </KCard>

            <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:10, paddingLeft:4 }}>HISTORY</div>
            {[...records].reverse().map((r,i) => {
              const p2 = [...records].reverse()[i+1];
              const d2 = p2 ? parseFloat((r.weight-p2.weight).toFixed(1)) : null;
              return (
                <div key={r.date} style={{
                  background:C.card, borderRadius:16, padding:"14px 18px", marginBottom:8,
                  boxShadow: i===0 ? `0 4px 20px ${C.rose}55` : "0 2px 8px rgba(180,140,130,0.08)",
                  borderLeft:`3px solid ${i===0?C.pink:C.border}`,
                  display:"flex", justifyContent:"space-between", alignItems:"center",
                }}>
                  <div>
                    <div style={{ fontSize:10, color:C.sub, marginBottom:4 }}>{r.date}</div>
                    <div style={{ fontSize:22, fontWeight:800, color:C.text }}>{r.weight}<span style={{ fontSize:12, color:C.sub }}>kg</span></div>
                    {d2!==null && (
                      <div style={{ fontSize:11, fontWeight:600, color:d2>0?C.danger:d2<0?C.sage:C.sub, marginTop:2 }}>
                        {d2>0?"▲":d2<0?"▼":"━"} {Math.abs(d2)}kg
                        <span style={{ color:C.sub, fontSize:10, marginLeft:6 }}>
                          {d2>0?"増えてる":"えらい、少しだけ"}
                        </span>
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign:"right" }}>
                    {r.fat && <div style={{ fontSize:12, color:C.lavender, fontWeight:600 }}>{r.fat}%</div>}
                    {i===0 && <div style={{ fontSize:9, color:C.pink, fontWeight:700, letterSpacing:1 }}>LATEST</div>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ===== 食事 ===== */}
        {tab===2 && (
          <div>
            {/* カロリーバー */}
            <KCard style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600 }}>CALORIES</span>
                <span style={{ fontSize:13, fontWeight:700, color:calColor }}>{calTotal} / {goalCal} kcal</span>
              </div>
              <div style={{ background:C.border, borderRadius:20, height:8, overflow:"hidden", marginBottom:6 }}>
                <div style={{ height:"100%", width:`${Math.min(calPct,100)}%`, borderRadius:20, background:calColor, transition:"width 0.4s" }}/>
              </div>
              {calPct>100 && <div style={{ fontSize:11, color:C.danger, fontWeight:700 }}>🚨 {calTotal-goalCal}kcal オーバー</div>}
            </KCard>

            {/* タブ */}
            <div style={{ display:"flex", gap:8, marginBottom:14 }}>
              <button onClick={()=>{setShowFavTab(false);setShowForm(true);}} style={{
                flex:1, padding:"10px", borderRadius:12, border:`1.5px solid ${!showFavTab?C.pink:C.border}`,
                background:!showFavTab?C.pink:C.card, color:!showFavTab?"#fff":C.sub, fontWeight:700, fontSize:12, cursor:"pointer",
              }}>＋ 新しく追加</button>
              <button onClick={()=>{setShowFavTab(true);setShowForm(false);}} style={{
                flex:1, padding:"10px", borderRadius:12, border:`1.5px solid ${showFavTab?C.mocha:C.border}`,
                background:showFavTab?C.mocha:C.card, color:showFavTab?"#fff":C.sub, fontWeight:700, fontSize:12, cursor:"pointer",
              }}>⭐ お気に入り</button>
            </div>

            {/* お気に入りリスト */}
            {showFavTab && (
              favorites.length===0
                ? <div style={{ textAlign:"center", color:C.sub, padding:40, fontSize:13 }}>お気に入りがまだない。<br />食事の⭐ボタンから登録しろ。</div>
                : favorites.map(f => {
                  const cat = MEAL_CATS.find(c=>c.label===f.category)||MEAL_CATS[0];
                  return (
                    <div key={f.id} style={{
                      background:C.card, borderRadius:14, padding:"12px 16px", marginBottom:8,
                      boxShadow:"0 2px 10px rgba(180,140,130,0.1)",
                      display:"flex", justifyContent:"space-between", alignItems:"center",
                      borderLeft:`3px solid ${cat.color}`,
                    }}>
                      <div>
                        <div style={{ fontSize:10, color:cat.color, fontWeight:700, marginBottom:2 }}>{cat.emoji} {f.category}</div>
                        <div style={{ fontSize:15, fontWeight:700, color:C.text }}>{f.name}</div>
                        <div style={{ fontSize:12, color:C.sub }}>{f.cal} kcal</div>
                      </div>
                      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                        <button onClick={()=>addFromFav(f)} style={{
                          padding:"8px 16px", borderRadius:10, border:"none", cursor:"pointer",
                          background:C.pink, color:"#fff", fontWeight:700, fontSize:12,
                        }}>追加</button>
                        <button onClick={()=>{setFavorites(f2=>f2.filter(x=>x.id!==f.id));pop(rand(ROAST.favDeleted),C.sub);}} style={{
                          border:"none", background:"none", color:C.sub, cursor:"pointer", fontSize:16,
                        }}>🗑</button>
                      </div>
                    </div>
                  );
                })
            )}

            {/* 入力フォーム */}
            {showForm && !showFavTab && (
              <KCard style={{ marginBottom:14 }}>
                <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:16 }}>ADD MEAL</div>
                <div style={{ display:"flex", gap:7, marginBottom:14, flexWrap:"wrap" }}>
                  {MEAL_CATS.map(c => (
                    <button key={c.label} onClick={()=>setMealForm({...mealForm,category:c.label})} style={{
                      padding:"6px 14px", borderRadius:20,
                      border:`1.5px solid ${mealForm.category===c.label?c.color:C.border}`,
                      background:mealForm.category===c.label?`${c.color}22`:C.card,
                      color:mealForm.category===c.label?c.color:C.sub,
                      fontWeight:700, fontSize:12, cursor:"pointer",
                    }}>{c.emoji} {c.label}</button>
                  ))}
                </div>
                <KInput label="食事名" val={mealForm.name} set={v=>setMealForm({...mealForm,name:v})} ph="例：ラーメン" txt />
                <KInput label="カロリー (kcal)" val={mealForm.cal} set={v=>setMealForm({...mealForm,cal:v})} ph="500" />
                <div style={{ fontSize:10, color:C.sub, letterSpacing:1, marginBottom:8 }}>QUICK SELECT</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:14 }}>
                  {SAMPLE_MEALS.map(s => (
                    <button key={s.name} onClick={()=>setMealForm({...mealForm,name:s.name,cal:s.cal})} style={{
                      padding:"5px 12px", borderRadius:16, border:`1px solid ${C.border}`,
                      background:C.cream, fontSize:11, cursor:"pointer", color:C.text, fontWeight:500,
                    }}>{s.name} ({s.cal})</button>
                  ))}
                </div>
                <div style={{ display:"flex", gap:8, marginBottom:10 }}>
                  <button onClick={()=>setShowForm(false)} style={{
                    flex:1, padding:11, borderRadius:11, border:`1px solid ${C.border}`,
                    background:C.card, color:C.sub, fontWeight:600, cursor:"pointer", fontSize:13,
                  }}>キャンセル</button>
                  <button onClick={()=>addMeal()} style={{
                    flex:2, padding:11, borderRadius:11, border:"none",
                    background:C.pink, color:"#fff", fontWeight:700, cursor:"pointer", fontSize:13,
                  }}>追加する</button>
                </div>
                <button onClick={addToFav} style={{
                  width:"100%", padding:"9px", borderRadius:10, border:`1px dashed ${C.border}`,
                  background:"transparent", color:C.sub, fontWeight:600, fontSize:12, cursor:"pointer",
                }}>⭐ お気に入りに登録する</button>
              </KCard>
            )}

            {/* 今日の食事一覧 */}
            {!showFavTab && (
              <div>
                {MEAL_CATS.map(cat => {
                  const cm = todayMeals.filter(m=>m.category===cat.label);
                  if (!cm.length) return null;
                  return (
                    <div key={cat.label} style={{ marginBottom:16 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8, paddingLeft:2 }}>
                        <span style={{ fontSize:12, fontWeight:700, color:cat.color }}>{cat.emoji} {cat.label}</span>
                        <span style={{ fontSize:12, fontWeight:700, color:cat.color }}>{cm.reduce((s,m)=>s+m.cal,0)} kcal</span>
                      </div>
                      {cm.map(m => (
                        <div key={m.id} style={{
                          background:C.card, borderRadius:13, padding:"11px 15px", marginBottom:6,
                          boxShadow:"0 2px 8px rgba(180,140,130,0.08)",
                          display:"flex", justifyContent:"space-between", alignItems:"center",
                          borderLeft:`3px solid ${cat.color}`,
                        }}>
                          <span style={{ fontSize:14, fontWeight:600, color:C.text }}>{m.name}</span>
                          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                            <span style={{ fontSize:13, fontWeight:700, color:cat.color }}>{m.cal} kcal</span>
                            <button onClick={()=>{
                              if(favorites.find(f=>f.name===m.name)){pop("それもう登録してある。",C.sub);return;}
                              setFavorites(f=>[...f,{id:Date.now(),name:m.name,cal:m.cal,category:m.category}]);
                              pop(rand(ROAST.favAdded),C.sage);
                            }} style={{ border:"none", background:"none", cursor:"pointer", fontSize:15, opacity:favorites.find(f=>f.name===m.name)?1:0.3 }}>⭐</button>
                            <button onClick={()=>setMeals(mx=>mx.filter(x=>x.id!==m.id))} style={{ border:"none", background:"none", color:C.sub, cursor:"pointer", fontSize:15 }}>✕</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
                {todayMeals.length===0&&!showForm && (
                  <div style={{ textAlign:"center", color:C.sub, padding:40, fontSize:13 }}>
                    記録がない。食ってないのか、記録が怖いのか。
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ===== グラフ ===== */}
        {tab===3 && (
          <div>
            <KCard style={{ marginBottom:12 }}>
              <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:14 }}>WEIGHT TREND</div>
              <Sparkline data={records} color={C.pink} valueKey="weight"/>
              <div style={{ display:"flex", justifyContent:"space-between", marginTop:10 }}>
                {records.map(r => (
                  <div key={r.date} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:9, color:C.sub }}>{fmtDate(r.date)}</div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.text }}>{r.weight}</div>
                  </div>
                ))}
              </div>
            </KCard>
            {records.some(r=>r.fat) && (
              <KCard style={{ marginBottom:12 }}>
                <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:14 }}>BODY FAT TREND</div>
                <Sparkline data={records.filter(r=>r.fat)} color={C.lavender} valueKey="fat"/>
              </KCard>
            )}
            <KCard>
              <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:14 }}>SUMMARY</div>
              {[
                { label:"最新体重", val:`${latest?.weight}kg`, c:C.pink },
                { label:"スタート", val:`${records[0]?.weight}kg`, c:C.sub },
                { label:"変化量",   val:`${(latest?.weight-records[0]?.weight).toFixed(1)}kg`, c:(latest?.weight-records[0]?.weight)<0?C.sage:C.danger },
                { label:"目標まで", val:`${(latest?.weight-goalW).toFixed(1)}kg`, c:C.mocha },
              ].map(row => (
                <div key={row.label} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:`1px solid ${C.border}` }}>
                  <span style={{ fontSize:13, color:C.sub }}>{row.label}</span>
                  <span style={{ fontSize:14, fontWeight:700, color:row.c }}>{row.val}</span>
                </div>
              ))}
              <div style={{ marginTop:12, fontSize:11, color:C.sub, lineHeight:1.7 }}>
                {(latest?.weight-records[0]?.weight)<0
                  ?"ちゃんと減ってる。でも目標まで油断したら終わりだからな。"
                  :"スタートより増えてるじゃないか。このアプリ入れた意味は？"}
              </div>
            </KCard>
          </div>
        )}

        {/* ===== 設定 ===== */}
        {tab===4 && (
          <div>
            <KCard style={{ marginBottom:12 }}>
              <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:16 }}>PROFILE</div>
              <KInput label="ニックネーム" val={profile.name} set={v=>setProfile(p=>({...p,name:v}))} ph="例：なっぺ" txt />
              <KInput label="目標体重 (kg)" val={profile.goalWeight} set={v=>setProfile(p=>({...p,goalWeight:v}))} ph="52.0" />
              <KInput label="1日の目標カロリー (kcal)" val={profile.goalCal} set={v=>setProfile(p=>({...p,goalCal:parseInt(v)||1800}))} ph="1800" />
              <div style={{ fontSize:11, color:C.sub }}>変更はすぐ反映されるよ。</div>
            </KCard>

            <KCard style={{ marginBottom:12 }}>
              <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:4 }}>COACH INFO</div>
              <div style={{ fontSize:11, color:C.sub, marginBottom:14 }}>ディスり精度に影響します。</div>
              {[
                { key:"lazy",        emoji:"😴", label:"ダイエットが続いたことがない" },
                { key:"noExercise",  emoji:"🏃", label:"筋トレ苦手（YouTube 3〜5分ならできる）" },
                { key:"kidsFood",    emoji:"👧", label:"子どもと同じご飯になりやすい（白米多め）" },
                { key:"eatOut",      emoji:"🍱", label:"外食・テイクアウトが多い" },
                { key:"drinks",      emoji:"🍺", label:"お酒を飲むことがある" },
                { key:"unbalanced",  emoji:"🥗", label:"食事の偏りが出やすい" },
              ].map(item => (
                <button key={item.key} onClick={()=>setProfile(p=>({...p,[item.key]:!p[item.key]}))} style={{
                  width:"100%", padding:"13px 14px", borderRadius:13, border:"none",
                  marginBottom:8, cursor:"pointer", textAlign:"left",
                  display:"flex", alignItems:"center", gap:12,
                  background: profile[item.key] ? `${C.pink}18` : C.cream,
                  outline: profile[item.key] ? `1.5px solid ${C.rose}` : "1.5px solid transparent",
                  transition:"all 0.2s",
                }}>
                  <span style={{ fontSize:20 }}>{item.emoji}</span>
                  <span style={{ fontSize:13, fontWeight:600, color:C.text, flex:1 }}>{item.label}</span>
                  <span style={{ fontSize:16 }}>{profile[item.key]?"✅":"⬜"}</span>
                </button>
              ))}
            </KCard>

            <KCard style={{ marginBottom:12 }}>
              <div style={{ fontSize:10, color:C.sub, letterSpacing:1.5, fontWeight:600, marginBottom:12 }}>気になる部位</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {CONCERN_OPTIONS.map(opt => (
                  <button key={opt.key} onClick={()=>setProfile(p=>({
                    ...p, concerns: p.concerns.includes(opt.key)?p.concerns.filter(c=>c!==opt.key):[...p.concerns,opt.key]
                  }))} style={{
                    padding:"9px 14px", borderRadius:22, border:`1.5px solid ${profile.concerns.includes(opt.key)?C.pink:C.border}`,
                    background:profile.concerns.includes(opt.key)?C.pink:C.card,
                    color:profile.concerns.includes(opt.key)?"#fff":C.sub,
                    fontWeight:600, fontSize:12, cursor:"pointer", transition:"all 0.2s",
                    display:"flex", alignItems:"center", gap:5,
                  }}>
                    {opt.emoji} {opt.label}
                  </button>
                ))}
              </div>
            </KCard>

            <button onClick={()=>setProfile(null)} style={{
              width:"100%", padding:14, borderRadius:14, border:`1px solid ${C.border}`,
              background:"transparent", color:C.sub, fontWeight:600, fontSize:13, cursor:"pointer",
            }}>🔄 セットアップをやり直す</button>
          </div>
        )}
      </div>

      {/* ボトムナビ */}
      <div style={{
        position:"fixed", bottom:0, left:0, right:0, background:C.card,
        borderTop:`1px solid ${C.border}`, display:"flex", padding:"10px 0 16px",
        boxShadow:"0 -4px 24px rgba(180,140,130,0.1)",
      }}>
        {NAV.map((n,i) => (
          <button key={n.label} onClick={()=>setTab(i)} style={{
            flex:1, border:"none", background:"none", cursor:"pointer",
            display:"flex", flexDirection:"column", alignItems:"center", gap:3,
          }}>
            <div style={{
              fontSize:20,
              filter:tab===i?"none":"grayscale(1) opacity(0.3)",
              transform:tab===i?"scale(1.1)":"scale(1)",
              transition:"all 0.2s",
            }}>{n.emoji}</div>
            <div style={{ fontSize:9, fontWeight:tab===i?800:500, color:tab===i?C.pink:C.sub, letterSpacing:0.5 }}>{n.label}</div>
            {tab===i && <div style={{ width:16, height:2, borderRadius:2, background:C.pink }}/>}
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Helper =====
function KCard({ children, style }) {
  return (
    <div style={{
      background:"#FFFFFF",
      borderRadius:20,
      padding:20,
      boxShadow:"0 2px 16px rgba(180,140,130,0.1)",
      border:`1px solid ${C.border}`,
      marginBottom:12,
      ...style,
    }}>{children}</div>
  );
}

function KInput({ label, val, set, ph, txt }) {
  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ fontSize:10, color:C.sub, letterSpacing:1.2, fontWeight:700, marginBottom:7 }}>{label.toUpperCase()}</div>
      <input
        type={txt?"text":"number"} value={val} onChange={e=>set(e.target.value)} placeholder={ph}
        style={{
          width:"100%", padding:"12px 14px", borderRadius:12,
          border:`1.5px solid ${C.border}`, fontSize:15, fontWeight:600,
          boxSizing:"border-box", outline:"none", background:C.cream,
          color:C.text,
        }}
      />
    </div>
  );
}

function primaryBtn() {
  return {
    width:"100%", padding:"14px", borderRadius:14, border:"none",
    background:C.pink, color:"#fff", fontWeight:700, fontSize:15, cursor:"pointer",
    letterSpacing:0.3,
  };
}
function secBtn(color) {
  return {
    flex:1, padding:"12px 8px", border:"none", borderRadius:13, cursor:"pointer",
    background:color, color:"#fff", fontWeight:700, fontSize:13,
    boxShadow:`0 4px 14px ${color}44`,
  };
}
