/* 321聖經講義 · 記在心裡（mem321.js，使徒行傳）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["耶穌說聖靈降臨在他們身上，他們就必得著甚麼？",8,8], cloze: ["能力","地極"],
       keys: [["等","要等候父所應許的，不要離開耶路撒冷","1:3–5"],["力","聖靈降臨，必得著能力","1:6–11"],["證","從耶路撒冷到地極，作耶穌復活的見證","1:12–26"]],
       pic: "一間樓房裡，一群人圍著燈光低頭禱告；窗外有一條路，從眼前的城市一圈一圈向遠方伸展，直到地平線盡頭。" },
  2: { ask: ["彼得說，要怎樣才能叫罪得赦？",38,38], cloze: ["彼此交接","擘餅"],
       keys: [["風","五旬節，從天上有響聲像大風，眾人被聖靈充滿","2:1–13"],["悔","聽了彼得的話覺得扎心，悔改受洗","2:14–41"],["恆","恆心遵守教訓、交接、擘餅、祈禱","2:42–47"]],
       pic: "一陣大風吹進房子，火焰般的舌頭落在每個人頭上；門外，三千人排隊走向水邊；最後是一張長桌，大家掰開同一個餅。" },
  3: { ask: ["彼得說他沒有甚麼、有甚麼可以給？",6,6], cloze: ["金銀","所有的"],
       keys: [["給","金銀沒有，只把我所有的給你","3:1–8"],["名","因信耶穌的名，這人全然好了","3:9–16"],["悔","悔改歸正，罪得塗抹，安舒的日子來到","3:17–26"]],
       pic: "美門口坐著一個伸手討錢的人，一隻手卻把他從地上拉起；他的腳在石階上跳著，身後是殿裡的光。" },
  4: { ask: ["官長看出彼得、約翰是怎樣的人？",13,13], cloze: ["沒有學問","跟過耶穌"],
       keys: [["名","除他以外，別無拯救，天下沒有別的名","4:5–12"],["膽","看出他們是跟過耶穌的，不能不說","4:13–22"],["心","一心一意，禱告同心，凡物公用","4:23–37"]],
       pic: "公會的長桌前站著兩個漁夫模樣的人，背後有一道看不見的光；他們身旁，一群人手拉著手低頭，屋子在震動。" },
  5: { ask: ["彼得和眾使徒說，應當順從誰？",29,29], cloze: ["順從神","應當的"],
       keys: [["假","亞拿尼亞夫婦私自留下價銀，欺哄聖靈","5:1–11"],["順","被禁止講道，仍說順從神，不順從人","5:12–32"],["喜","被打以後，歡喜因被算是配為這名受辱","5:33–42"]],
       pic: "一個裝滿銀子的錢袋，一半藏在背後；另一邊，兩個人被帶出公會的門，背上有傷，臉上卻帶著笑。" },
  6: { ask: ["使徒說要從中間選出甚麼樣的七個人？",3,3], cloze: ["興旺起來","許多祭司"],
       keys: [["怨","門徒增多，因寡婦被忽略而發怨言","6:1"],["專","設立七人管理，使徒專心祈禱、傳道","6:2–6"],["旺","神的道興旺，門徒加增；司提反被誣告","6:7–15"]],
       pic: "一張長桌上擺著餅，七個人彎腰分給寡婦；桌旁，十二個人站在一起低頭禱告，後面的牆上有一棵越長越高的樹。" },
  7: { ask: ["司提反臨死前，跪下大聲喊著說甚麼？",60,60], cloze: ["不要將這罪","歸於他們"],
       keys: [["歷","從亞伯拉罕到摩西，回顧神帶領的歷史","7:2–50"],["硬","指出他們硬著頸項，常時抗拒聖靈","7:51–54"],["饒","看見耶穌站在神右邊，為仇敵求赦免","7:55–60"]],
       pic: "一道長長的時間之河，從亞伯拉罕一直流到殿宇；河的盡頭，一個人跪在石頭中間，抬頭看見天開了，一雙手向他伸來。" },
  8: { ask: ["腓利從那段經上起，對太監傳講誰？",35,35], cloze: ["從這經上起","傳講耶穌"],
       keys: [["散","教會被逼迫，門徒分散各處傳道","8:1–25"],["問","你所念的，你明白嗎？","8:26–35"],["水","太監受洗，歡歡喜喜地走路","8:36–40"]],
       pic: "曠野的路上，一輛馬車停下；車上的人攤開一卷書，旁邊的人指著書頁；不遠處有一汪水，光照在水面上。" },
  9: { ask: ["誰接待掃羅，領他去見使徒？",27,27], cloze: ["巴拿巴","接待他"],
       keys: [["逼","掃羅逼迫教會，在路上遇見復活的主","9:1–9"],["見","亞拿尼亞按手，鱗掉下來，能看見又受洗","9:10–22"],["接","巴拿巴接待掃羅，教會得平安","9:23–31"]],
       pic: "一道強光把一個行路的人照倒在路上；下一幅，一個人把手按在他肩上，眼睛上有東西像鱗一樣掉落；最後一幅，一隻手牽著他走進一扇門。" },
  10: { ask: ["彼得開口說，他真看出甚麼？",34,34], cloze: ["真看出","不偏待人"],
       keys: [["異","哥尼流與彼得，各自在異象中被神預備","10:1–23"],["偏","神是不偏待人，敬畏主行義的都蒙悅納","10:24–43"],["靈","聖靈降在聽道的外邦人身上，他們受洗","10:44–48"]],
       pic: "天上垂下一塊大布，四角繫著；布下是一張沒有牆的長桌，各種膚色的人圍坐，同一盞燈照著所有人。" },
  11: { ask: ["彼得為自己所做的，最後說了甚麼？",17,17], cloze: ["我是誰","攔阻神"],
       keys: [["辯","奉割禮的門徒與彼得爭辯","11:1–4"],["攔","彼得說，我是誰，能攔阻神呢","11:5–18"],["徒","在安提阿，門徒稱為基督徒；門徒捐錢供給猶太的弟兄","11:19–30"]],
       pic: "一道門被一隻手擋住，門外站著許多人；那隻手慢慢放下，門打開了；城市的招牌上寫著新的名字。" },
  12: { ask: ["教會為被囚的彼得做甚麼？",5,5], cloze: ["教會","切切地禱告"],
       keys: [["囚","雅各被殺，彼得被囚在監裡","12:1–4"],["禱","教會為他切切禱告，天使領他出監","12:5–17"],["旺","希律敗亡，神的道日見興旺","12:18–25"]],
       pic: "鐵鍊從手上掉下，監牢的門自己打開；一扇小門後，一群人還在低頭禱告，彼得在門外一直敲。" },
  13: { ask: ["聖靈說，要為我分派誰去做召他們所做的工？",2,2], cloze: ["分派","召他們"],
       keys: [["差","聖靈指示，教會禁食禱告後差派巴拿巴和掃羅","13:1–12"],["講","保羅在安提阿會堂講道，見證耶穌復活","13:13–41"],["轉","猶太人棄絕，保羅轉向外邦人，立為外邦人的光","13:42–52"]],
       pic: "一圈人低頭禁食，當中有一個空位，一道光落下來；兩雙手按在兩個人頭上，兩個人揹著小包袱，向海的另一邊走去。" },
  14: { ask: ["保羅、巴拿巴說，他們傳福音是叫人離棄甚麼、歸向誰？",15,15], cloze: ["性情和你們一樣","離棄這些虛妄","永生神"],
       keys: [["醫","路司得的瘸腿者聽道有信心，兩腳站直","14:8–10"],["人","眾人要獻祭，使徒說我們也是人，榮耀歸神","14:11–18"],["艱","保羅被石頭打，仍堅固門徒，進神的國必經歷艱難","14:19–28"]],
       pic: "一個人從地上跳起來；眾人牽著牛、拿著花圈圍著兩位使徒；兩位使徒撕開衣裳，雙手向天，指著天。" },
  15: { ask: ["彼得說，我們得救乃是因為甚麼？",11,11], cloze: ["主耶穌的恩","和他們一樣"],
       keys: [["爭","有人說必須受割禮才能得救，引起大大紛爭","15:1–5"],["恩","彼得與雅各見證：人人都是因主耶穌的恩得救","15:6–21"],["定","聖靈和我們定意，寫信安慰；保羅與巴拿巴分路","15:22–41"]],
       pic: "一張長桌，兩邊的人各自舉著手爭辯；桌子正中間放著一卷書和一條沉重的軛，有人把軛輕輕放下。" },
  16: { ask: ["禁卒問當怎樣行才可以得救，他們怎麼回答？",31,31], cloze: ["保羅和西拉","唱詩讚美神"],
       keys: [["召","聖靈禁止，馬其頓人求助，神召他們傳福音","16:6–15"],["歌","被打下監，半夜禱告唱詩，地大震動","16:16–26"],["信","禁卒問怎樣得救，信主耶穌，全家受洗","16:27–40"]],
       pic: "黑夜裡的牢房，兩個人腳上戴著木狗，卻張口唱歌；牆在搖動，門全開；一盞燈照著一個俯伏的人，下一幅是一張擺好飯的桌子。" },
  17: { ask: ["庇哩亞人怎樣領受這道？",11,11], cloze: ["甘心領受","天天考查聖經"],
       keys: [["辯","保羅在帖撒羅尼迦本著聖經辯論三個安息日","17:1–9"],["查","庇哩亞人甘心領受，天天考查聖經","17:10–15"],["識","在雅典，從未識之神，講到創造主與復活","17:16–34"]],
       pic: "一卷攤開的書，旁邊坐著一圈人，一個人手指逐行比對；另一幅，雅典的石壇上刻著「未識之神」，一個人站在壇前，向下指著，向上指著。" },
  18: { ask: ["主在異象中對保羅說，不要怎樣、只管怎樣？",9,10], cloze: ["不要怕","只管講","有我與你同在"],
       keys: [["同","保羅與亞居拉夫婦同業同住，一邊做工一邊傳道","18:1–5"],["講","主說不要怕，只管講，保羅在哥林多住一年半","18:6–23"],["教","亞居拉夫婦接亞波羅來，把神的道講解更詳細","18:24–28"]],
       pic: "一間小作坊，三個人一起縫著帳棚；夜裡，一個人醒著，一隻大手按在他肩上，旁邊是一座有許多燈的城。" },
  19: { ask: ["平素行邪術的人，把書拿來怎麼做？",19,19], cloze: ["大大興旺","得勝"],
       keys: [["洗","以弗所十二個門徒奉主耶穌的名受洗，受聖靈","19:1–7"],["旺","保羅天天辯論；邪術的書被焚燒，主的道大大興旺","19:8–22"],["亂","銀匠底米丟煽動，滿城擾亂","19:23–41"]],
       pic: "街心一堆書正燃燒著，旁邊有人流著淚；遠處的銀匠鋪裡，有人拿著銀龕大喊，滿街的人往戲園擁進去。" },
  20: { ask: ["保羅說，他只要行完甚麼，成就甚麼？",24,24], cloze: ["不以性命為念","行完我的路程","恩惠的福音"],
       keys: [["擘","七日的第一日聚會擘餅，猶推古從樓上掉下又被救活","20:1–12"],["命","我卻不以性命為念，只要行完路程","20:13–27"],["牧","謹慎牧養神的教會；施比受更為有福","20:28–38"]],
       pic: "一間點著許多燈的樓房，有人坐在窗臺邊低頭打盹；另一幅，海邊一個人跪下禱告，周圍的人抱著他流淚。" },
  21: { ask: ["保羅既不聽勸，同行的人便住了口，只說甚麼？",14,14], cloze: ["住了口","旨意成就"],
       keys: [["勸","亞迦布預言保羅要被捆綁，眾人苦勸他不要上耶路撒冷","21:1–14"],["縛","保羅到耶路撒冷，被猶太人拿住，被鐵鍊捆鎖","21:15–36"],["言","保羅求千夫長准他對百姓說話，用希伯來話","21:37–40"]],
       pic: "海邊，一群人跪著流淚，伸手拉住一個人的袖子；他卻回頭望向遠方，旁邊一位先知拿腰帶捆著自己的手腳，不遠處是通往聖城的路。" },
  22: { ask: ["亞拿尼亞說，保羅要將甚麼對著萬人為他作見證？",15,15], cloze: ["所看見的","萬人"],
       keys: [["證","保羅在耶路撒冷用希伯來話，述說自己遇見主的經歷","22:1–16"],["差","主說：你去吧，我要差你遠遠地往外邦人那裡去","22:17–21"],["籍","眾人喧嚷，保羅說出自己是羅馬人","22:22–30"]],
       pic: "臺階上，一個被捆綁的人舉手向下面的人群說話，人群安靜下來；他手中握著一張看不見的證件，鞭子停在半空中。" },
  23: { ask: ["當夜，主站在保羅旁邊，說甚麼？",11,11], cloze: ["放心吧","在羅馬為我作見證"],
       keys: [["良","保羅憑著良心行事為人，被大祭司打嘴","23:1–5"],["盼","保羅說受審是為盼望死人復活，會眾分為兩黨","23:6–10"],["站","主站在保羅旁邊說放心吧；四十多人設計埋伏","23:11–35"]],
       pic: "黑夜的營樓裡，一個被關起來的人坐著；旁邊有一個看不見臉的身影，把手放在他肩上；門外，一個少年人在飛快地跑。" },
  24: { ask: ["保羅自己勉勵，對神對人，常存怎樣的良心？",16,16], cloze: ["勉勵","無虧的良心"],
       keys: [["控","大祭司和辯士帖土羅在巡撫面前控告保羅","24:1–9"],["無","保羅自辯：對神對人常存無虧的良心","24:10–21"],["延","腓力斯恐懼，卻拖延兩年，把保羅留在監裡","24:22–27"]],
       pic: "一張審判桌，兩邊的人指著中間一個站得很直的人；桌後的官員低頭沉吟，指尖在桌上敲，一直沒有下判決。" },
  25: { ask: ["非斯都說，他們為一個名叫耶穌的人辯論，保羅卻說他怎樣？",19,19], cloze: ["已經死了","活著的"],
       keys: [["謀","猶太人要求提保羅，想在路上埋伏殺害","25:1–5"],["訴","保羅堅持受審之地，說我要上告於凱撒","25:6–12"],["活","非斯都向亞基帕轉述，說保羅講耶穌是活著的","25:13–27"]],
       pic: "一個人站在法庭中央，對一張蓋著印的文書伸出手；遠處的路上，有人藏在樹後握著刀；法庭牆上，有一道看不見的光。" },
  26: { ask: ["保羅向亞基帕王說，他沒有違背甚麼？",19,19], cloze: ["沒有違背","從天上來的異象"],
       keys: [["昔","保羅述說自己從前攻擊拿撒勒人耶穌的名","26:1–11"],["見","在大馬士革路上，主向他顯現，差他作見證","26:12–23"],["勸","保羅向亞基帕王放膽直言，盼望他信主","26:24–32"]],
       pic: "一個人舉著手，指著自己的過去：一幅逼迫、一幅強光、一幅被差遣；他的面前，坐著一位戴冠冕的人，他們之間，是一條斷開又接上的鍊子。" },
  27: { ask: ["神的使者對保羅說，與你同船的人，神怎麼樣？",24,24], cloze: ["同船的人","賜給你了"],
       keys: [["警","保羅警告行船危險，百夫長卻信從掌船的","27:1–12"],["風","狂風連日，得救的指望絕了，神的使者說不要害怕","27:13–26"],["全","擘餅、擱淺，二百七十六人都得了救","27:27–44"]],
       pic: "黑夜的大海上，一艘船在浪裡搖晃，所有的人都抓著船舷；船頭有一個人站著，手裡拿著餅，在他的上方，一道光落下。" },
  28: { ask: ["保羅在自己租的房子裡，接待來見他的人，做甚麼？",30,31], cloze: ["全都接待","放膽傳講","沒有人禁止"],
       keys: [["蛇","馬耳他島上，毒蛇咬住保羅的手，他卻沒有受傷","28:1–10"],["羅","來到羅馬，弟兄們迎接；保羅向猶太人的首領分訴","28:11–22"],["禁","保羅放膽傳講神國的道，並沒有人禁止","28:23–31"]],
       pic: "火堆邊，一個人把毒蛇甩進火裡；下一幅，一條通往羅馬的路，兩旁站著迎接的人；最後是一間租來的小房子，門永遠開著。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^徒/, '使徒行傳 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '使徒行傳 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【使徒行傳 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321使徒行傳講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
