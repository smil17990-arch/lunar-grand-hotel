const CARDS = [
{n:0,roman:'0',title:'THE FOOL',place:'チェックイン',file:'00-fool.webp',story:'旅人がホテルに足を踏み入れた。何も知らず、何も怖れず。フロントに誰もいないことに、まだ気づいていない。カウンターにはルームキーが一本だけ残されていた。番号は42。それが最初の一歩だった。旅とは、引き返せる地点を過ぎてから始まるものだ。',upright:'出発、可能性、無垢、恐れを知らない前進',reverse:'無謀、無計画、戻れない道への不注意'},
{n:1,roman:'I',title:'THE MAGICIAN',place:'宿帳',file:'01-magician.webp',story:'支配人の笑顔は、少し長すぎる。宿帳の出発日の欄は空白だ。一度書いたものは消せない。魔術師が持つ力とは、現実を変えることではなく、現実を固定することだ。署名は、ホテルとの契約だった。',upright:'意志、行動、技術の発揮、創造の開始',reverse:'欺瞞、言葉だけの約束、力の濫用'},
{n:2,roman:'II',title:'THE HIGH PRIESTESS',place:'図書室',file:'02-high-priestess.webp',story:'彼女はすべてを知っている。だが、語らない。白紙のページを読み続ける者がいる。答えを探すのをやめたとき、初めて本の意味がわかる。沈黙は無知ではない。',upright:'直感、沈黙の知恵、内なる声、潜在意識',reverse:'秘密の露見、直感の無視、表面だけの理解'},
{n:3,roman:'III',title:'THE EMPRESS',place:'温室',file:'03-empress.webp',story:'月面の温室で花は咲き続けている。完璧な美しさには、少しだけ不自然なところがある。与えることは愛だ。与え続けることは、時に牢獄だ。',upright:'豊かさ、創造、育てる力、感受性',reverse:'依存、過保護、造り物の豊かさ'},
{n:4,roman:'IV',title:'THE EMPEROR',place:'支配人室',file:'04-emperor.webp',story:'支配人はいない。だが、部屋は権威で満ちている。権威とは、人がいなくても機能する。それが本物の支配だ。誰が規則を書いたか、誰も覚えていない。',upright:'秩序、安定、構造、責任ある権威',reverse:'独裁、不在の支配、問いを許さない硬直'},
{n:5,roman:'V',title:'THE HIEROPHANT',place:'ベルボーイ',file:'05-hierophant.webp',story:'このホテルには、鳴らしてはいけないベルがある。伝統とは、なぜそのルールが生まれたかを忘れた後も、守り続けるものだ。彼は最初からここにいる。',upright:'伝統、導き、継承された知恵、信頼できる案内人',reverse:'形骸化したルール、盲目的な服従、問いを封じる慣習'},
{n:6,roman:'VI',title:'THE LOVERS',place:'大舞踏室',file:'06-lovers.webp',story:'誰もいない舞踏室。旅人は鏡像と踊っている。鏡像はこちらと同じ動きをする。だが目だけが違う。誰と踊るかではなく、なぜ踊るかが問いの本質だ。',upright:'選択、結合、関係、価値観の一致',reverse:'幻の相手、選択の先送り、鏡像との混同'},
{n:7,roman:'VII',title:'THE CHARIOT',place:'エレベーター',file:'07-chariot.webp',story:'旅人は行きたい階のボタンを押した。エレベーターは別の階に向かった。制御とは錯覚だ。意志を持って動くことと、意志通りに動くことは別のことだ。',upright:'前進、意志、自制、目標への突進',reverse:'暴走、制御の喪失、方向の見えない前進'},
{n:8,roman:'VIII',title:'STRENGTH',place:'厨房',file:'08-strength.webp',story:'怒鳴っても炉は従わない。静かに手を置いたとき、炎が低くなった。力とは声の大きさではない。落ち着きの密度だ。',upright:'内なる強さ、忍耐、柔らかい制御、落ち着き',reverse:'力任せ、自制の欠如、感情による暴走'},
{n:9,roman:'IX',title:'THE HERMIT',place:'沈黙の階',file:'09-hermit.webp',story:'ランタンの光が届くのは次の一歩だけだ。廊下の全体は見えない。見えなくていい。孤独は、自分を問い始める許可だ。',upright:'内省、孤独の中の光、探求、静寂',reverse:'孤立、閉じこもり、問うことへの恐れ'},
{n:10,roman:'X',title:'WHEEL OF FORTUNE',place:'回転扉',file:'10-wheel-of-fortune.webp',story:'客は入り、客は出る。ベルボーイはずっとそこにいる。同じ扉を何度回っても、出るたびに世界が少し変わっている。変わっていないのは扉だけだ。',upright:'転機、循環、変化、流れに乗る時',reverse:'抵抗、悪循環、変化への固執'},
{n:11,roman:'XI',title:'JUSTICE',place:'会計',file:'11-justice.webp',story:'旅人は会計に来た。滞在日数と、失った記憶の量を計る。公正とは、感情ではなく重さだ。あなたが払うのは、時間ではない。',upright:'公正、真実、因果、正直な清算',reverse:'不公正、都合のいい解釈、清算の先送り'},
{n:12,roman:'XII',title:'THE HANGED MAN',place:'低重力の部屋',file:'12-hanged-man.webp',story:'重力が逆転した。床が天井になった。何も変わっていない。変わったのは向きだけだ。止まることは、敗北ではない。見え方を変える時間だ。',upright:'視点の転換、静止、受容、別の角度からの発見',reverse:'無駄な犠牲、停滞への固執、変化への抵抗'},
{n:13,roman:'XIII',title:'DEATH',place:'眺めのない部屋への廊下',file:'13-death.webp',story:'番号が落ちた扉には、もう部屋がない。終わりは消滅ではなく、別の演目への幕間だ。幕が下りるとき、次の幕のために何かが準備されている。',upright:'変容、終わりと始まり、解放、必然の変化',reverse:'変化への恐れ、しがみつき、終われないもの'},
{n:14,roman:'XIV',title:'TEMPERANCE',place:'エクリプス・ダイニング',file:'14-temperance.webp',story:'日食の夜、晩餐は終わらない。永遠のバランスとは、終わらないことではなく、溢れさせないことだ。',upright:'調和、節度、バランス、焦らない前進',reverse:'過剰、不均衡、衝動、終わらない宴'},
{n:15,roman:'XV',title:'THE DEVIL',place:'STAFF ONLYの扉',file:'15-devil.webp',story:'誰も止めていない。鎖は締まっていない。鍵は自分が持っている。悪魔とは、開けたいという欲求と、開けてはいけないという理解の間にある。',upright:'執着、依存、自分で縛る鎖、誘惑の正体',reverse:'解放、鎖への気づき、束縛からの脱出'},
{n:16,roman:'XVI',title:'THE TOWER',place:'眺めのない部屋',file:'16-tower.webp',story:'扉を開けなければよかった。いや、開けてよかった。崩れた壁の向こうに、初めて本物の外が見えた。壊れることは、ある種の自由だ。',upright:'崩壊、突然の変化、覚醒、解体による自由',reverse:'破局の先送り、変化への過度な恐れ、内的混乱'},
{n:17,roman:'XVII',title:'THE STAR',place:'観測台スイート',file:'17-star.webp',story:'地球が見える。届かない。それでも見える。希望とは、届くかどうかの話ではない。見えているという事実だ。',upright:'希望、遠くの光、導き、嵐の後の静けさ',reverse:'絶望、届かない光への固執、現実逃避'},
{n:18,roman:'XVIII',title:'THE MOON',place:'見返す窓',file:'18-moon.webp',story:'いつから壁紙の顔が増えたのか。月は見返している。全ての部屋は埋まっている。空き部屋は、もうない。',upright:'潜在意識、幻影、直感、見えないものの存在',reverse:'混乱、幻想への沈溺、現実との境界の喪失'},
{n:19,roman:'XIX',title:'THE SUN',place:'グランド・ボールルーム全灯',file:'19-sun.webp',story:'一度だけ、全てが肯定された。この瞬間のために、ここまで来た。この瞬間は記憶されない。だからこそ、完全だ。',upright:'喜び、達成、活力、全肯定の瞬間',reverse:'過信、刹那への固執、燃え尽き'},
{n:20,roman:'XX',title:'JUDGEMENT',place:'チェックアウト',file:'20-judgement.webp',story:'旅人はチェックアウトしようとした。支配人が宿帳を開いた。旅人の名前はなかった。記録がない者は、出発できない。ホテルは覚えている。旅人が忘れただけだ。',upright:'覚醒、再生、清算、過去との和解',reverse:'自己批判、過去への囚われ、目覚めの拒否'},
{n:21,roman:'XXI',title:'THE WORLD',place:'受付に座る者',file:'21-world.webp',story:'旅人は今、受付の向こう側に立っている。ホテルが待っているのは、いつも次の客だ。旅の完成とは、到着することではない。次の旅人を迎える側になることだ。輪は閉じた。そして、また開く。',upright:'完成、統合、循環の完了、次のサイクルの始まり',reverse:'未完、惜しむ完成、次への一歩が踏み出せない'}
];
const app=document.getElementById('app');
const store={
 get name(){return localStorage.getItem('lgh_name')||''}, set name(v){localStorage.setItem('lgh_name',v)},
 get visits(){return +(localStorage.getItem('lgh_visits')||0)}, set visits(v){localStorage.setItem('lgh_visits',v)},
 get last(){return localStorage.getItem('lgh_last')}, set last(v){localStorage.setItem('lgh_last',v)},
 get checked(){return localStorage.getItem('lgh_checked')==='1'}, set checked(v){localStorage.setItem('lgh_checked',v?'1':'0')}
};
function shell(inner,footer=''){app.innerHTML=`<main class="screen"><section class="panel">${inner}${footer?`<div class="footer">${footer}</div>`:''}</section></main>`}
function home(){
 const returning=store.visits>0; const eerie=store.visits>=3 && Math.random()<.28;
 shell(`<div class="hero"><div class="eyebrow">LUNAR GRAND HOTEL</div><h1>${returning?'WELCOME BACK':'WELCOME'}</h1><div class="est">EST. 1899 · ROOM 42</div><p class="tagline">これは、建てられなかったホテルです。<br>今夜、あなたに用意された部屋があります。</p>${eerie?`<div class="notice glitch"><b class="warning">YOU NEVER CHECKED OUT.</b><br>前回のご滞在記録が残っています。</div>`:''}<div class="actions"><button class="btn" onclick="checkin()">${returning?'RETURN TO LOBBY':'CHECK IN'}</button><button class="btn secondary" onclick="directory()">HOTEL DIRECTORY</button></div>${returning?`<p class="note">前回の客室：${store.last??'記録なし'}<br>宿泊回数：${store.visits}</p>`:''}</div>`, 'このホテルでは、記憶が宿泊記録です。');
}
function checkin(){
 if(store.name){keyDesk();return}
 shell(`<div class="section"><div class="label">GUEST REGISTER</div><h2>宿帳にお名前を</h2><p class="note">署名はこの端末のブラウザ内にだけ保存されます。</p><div class="ledger"><h3>LUNAR GRAND HOTEL</h3><div class="ledger-row"><span>ARRIVAL</span><span>今夜</span><span>DEPARTURE</span><span>—</span></div><input id="guest" class="input" maxlength="30" placeholder="お名前 / ニックネーム" /><div class="sig">YOUR STAY BEGINS WITH A SIGNATURE.</div></div><div class="actions"><button class="btn" onclick="signGuest()">SIGN</button><button class="btn ghost" onclick="home()">戻る</button></div></div>`)
}
function signGuest(){const v=(document.getElementById('guest').value||'GUEST 42').trim();store.name=v;keyDesk()}
function keyDesk(){shell(`<div class="section center"><div class="label">FRONT DESK</div><h2>${escapeHtml(store.name)} 様</h2><p class="note">支配人は席を外しております。<br>鍵は一つだけ残されています。</p><div class="key">42</div><p class="warning">ROOM KEY No.42</p><div class="actions"><button class="btn" onclick="rideElevator()">TAKE THE KEY</button></div></div>`)}
function rideElevator(){
 const idx=Math.floor(Math.random()*CARDS.length); window.__room=idx;
 shell(`<div class="section"><div class="label center">SERVICE ELEVATOR ONLY</div><div class="elevator"><div class="dial">B · 1 · 3 · 7 · 11 · 21 · 42 · ∞</div><div class="floor" id="floor">B</div><div class="door" id="door"></div><p class="note">YOU MAY PRESS BUT YOU DO NOT DECIDE.</p></div></div>`)
 const seq=['B','1','3','7','11','21','42','∞','?']; let i=0; const t=setInterval(()=>{document.getElementById('floor').textContent=seq[i++%seq.length]},180);
 setTimeout(()=>{clearInterval(t);document.getElementById('floor').textContent=String(idx).padStart(2,'0');document.getElementById('door').classList.add('open');setTimeout(()=>showRoom(idx),1050)},2200)
}
function showRoom(idx){
 const c=CARDS[idx]; store.visits=store.visits+1; store.last=`${c.roman} ${c.title} — ${c.place}`; store.checked=false;
 shell(`<div class="topbar"><button class="btn ghost small" onclick="home()">LOBBY</button><div class="topbar-title">ROOM ASSIGNED</div><button class="btn ghost small" onclick="directory()">DIRECTORY</button></div><div class="card-wrap"><img class="card-img" src="images/${c.file}" alt="${c.title}"></div><div class="card-meta"><div class="label">${c.roman}</div><h2>${c.title}</h2><div class="place">${c.place}</div><p class="story">${c.story}</p><div class="meaning"><div><b>正位置</b><br>${c.upright}</div><div><b>逆位置</b><br>${c.reverse}</div></div><div class="notice"><b>今夜の部屋</b><br>あなたは今、この場所にいます。</div><div class="actions"><button class="btn" onclick="checkout(${idx})">CHECK OUT</button><button class="btn secondary" onclick="rideElevator()">ANOTHER ROOM</button></div></div>`)
}
function checkout(idx){
 const c=CARDS[idx];
 if(c.n===21){worldEnding();return}
 shell(`<div class="section center"><div class="label">FRONT DESK · DEPARTURES</div><h2>CHECK OUT</h2><div class="notice"><div class="warning" style="font-size:1.18rem">NO DEPARTURES.<br>NO REFUNDS.<br>NO EXCEPTIONS.</div></div><p class="story">宿帳を確認しましたが、出発日の記録がありません。</p><p class="note">THE MOON REMEMBERS WHAT YOU DO NOT.</p><div class="actions"><button class="btn" onclick="home()">RETURN TO LOBBY</button></div></div>`)
}
function worldEnding(){
 store.checked=true;
 shell(`<div class="card-wrap"><img class="card-img" src="images/21-world.webp" alt="THE WORLD"></div><div class="world-end"><div class="label">FRONT DESK · STAFF SIDE</div><div class="big">WELCOME TO<br>LUNAR GRAND HOTEL.</div><p class="story">あなたは受付の向こう側に立っています。<br>扉の向こうから、新しい旅人が入ってきます。<br>鍵は42番です。</p><div class="notice">IT IS WAITING FOR SOMEONE ELSE.</div><p class="note">旅の完成とは、到着することではない。<br>次の旅人を迎える側になることだ。</p><div class="actions"><button class="btn" onclick="home()">HOW MAY I SERVE YOU?</button></div></div>`)
}
function directory(){
 const rooms=CARDS.map(c=>`<button class="room" onclick="showRoom(${c.n})"><div class="num">${c.roman}</div><div class="name">${c.title}</div><div class="loc">${c.place}</div></button>`).join('');
 shell(`<div class="topbar"><button class="btn ghost small" onclick="home()">LOBBY</button><div class="topbar-title">HOTEL DIRECTORY</div><span></span></div><div class="section"><div class="label">ALL ROOMS ARE OCCUPIED</div><h2>館内案内</h2><p class="note">カード一覧ではありません。ホテルの記録です。</p><div class="directory">${rooms}</div></div>`)
}
function escapeHtml(s){return s.replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
home();
