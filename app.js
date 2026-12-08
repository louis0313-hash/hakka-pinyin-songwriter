"use strict";

// 詞彙拼音為學習與創作參考，不同地區讀音可能略有差異。
const words=[
{id:"hello",word:"你好",cat:"問候",sx:"ngiˇ hoˋ",hl:"ngiˇ hoˊ",zh:"你好",zhp:"nǐ hǎo",en:"nee how",meaning:"向人問好，帶著親切的相逢感。",image:"一聲招呼，像老屋門前亮起的燈。"},
{id:"bye",word:"再見",cat:"問候",sx:"zaiˋ gienˋ",hl:"zaiˇ gienˇ",zh:"再見",zhp:"zài jiàn",en:"dzai jyen",meaning:"道別時的祝福，也留下重逢的期待。",image:"渡口揮手，船行遠了，心意還在。"},
{id:"thanks",word:"多謝",cat:"問候",sx:"doˊ qiaˇ",hl:"doˋ siaˇ",zh:"謝謝",zhp:"xiè xie",en:"daw shya",meaning:"表達感謝，珍惜彼此的照應。",image:"一碗熱茶，說不盡的心意。"},
{id:"morning",word:"早安",cat:"問候",sx:"zoˋ onˊ",hl:"zoˊ onˋ",zh:"早安",zhp:"zǎo ān",en:"dzaw ahn",meaning:"晨間問候，迎接新一天。",image:"窗紙透亮，灶腳的香氣慢慢醒來。"},
{id:"wind",word:"風",cat:"自然",sx:"fungˊ",hl:"fungˋ",zh:"風",zhp:"fēng",en:"foong",meaning:"看不見卻能感受的流動與變化。",image:"風吹過竹梢，也吹動遠方的念想。"},
{id:"rain",word:"雨",cat:"自然",sx:"vuˋ",hl:"vuˊ",zh:"雨",zhp:"yǔ",en:"woo",meaning:"滋養土地，也映照心情的天氣。",image:"簷下聽雨，等一個遲來的人。"},
{id:"moon",word:"月光",cat:"自然",sx:"ngiamˊ gongˊ",hl:"ngiamˋ gongˋ",zh:"月光",zhp:"yuè guāng",en:"nyam gwahng",meaning:"夜裡安靜的亮光，適合寄託心願。",image:"山背的月光，照著回家的細路。"},
{id:"mountain",word:"山",cat:"自然",sx:"sanˊ",hl:"sanˋ",zh:"山",zhp:"shān",en:"sahn",meaning:"家鄉的輪廓，也是旅程的方向。",image:"層層山影，像阿婆沒說完的故事。"},
{id:"river",word:"河壩",cat:"自然",sx:"hoˊ paˇ",hl:"hoˋ paˊ",zh:"河邊",zhp:"hé biān",en:"haw bah",meaning:"河岸邊的水域與生活風景。",image:"水聲伴著腳步，流向記憶深處。"},
{id:"tea",word:"茶",cat:"自然",sx:"caˇ",hl:"caˇ",zh:"茶",zhp:"chá",en:"chah",meaning:"山間滋味，藏著慢下來的日常。",image:"茶香繚繞，舊話在杯沿打轉。"},
{id:"oldstreet",word:"老街",cat:"文化",sx:"loˋ gieˊ",hl:"loˊ geˋ",zh:"老街",zhp:"lǎo jiē",en:"low jyeh",meaning:"聚集商店、往事與人情的街巷。",image:"騎樓下的雨聲，記得每個人的名字。"},
{id:"kindness",word:"人情",cat:"文化",sx:"nginˇ qinˇ",hl:"nginˋ cinˋ",zh:"人情",zhp:"rén qíng",en:"nin ching",meaning:"人與人互相照顧的溫暖情分。",image:"一桌菜留了位，等晚歸的人坐下。"},
{id:"folk",word:"山歌",cat:"文化",sx:"sanˊ goˊ",hl:"sanˋ goˋ",zh:"山歌",zhp:"shān gē",en:"sahn gaw",meaning:"山野間傳唱的歌謠與生活記憶。",image:"隔著山頭對唱，聲音越過了田埂。"},
{id:"ban",word:"粄",cat:"文化",sx:"banˋ",hl:"banˊ",zh:"米食糕點",zhp:"mǐ shí gāo diǎn",en:"bahn",meaning:"以米製作的傳統點心，連結節日與家常。",image:"蒸籠白煙裡，阿婆的手勢像一首歌。"},
{id:"lively",word:"鬧熱",cat:"文化",sx:"nauˋ ngiedˋ",hl:"nauˊ ngiedˋ",zh:"熱鬧",zhp:"rè nào",en:"now nyet",meaning:"歡聚喧騰的場面，充滿生命力。",image:"燈火和笑聲，在廟埕一路漫開。"},
{id:"hope",word:"希望",cat:"情感",sx:"hiˊ mongˋ",hl:"hiˋ mongˊ",zh:"希望",zhp:"xī wàng",en:"hee mahng",meaning:"對未來的盼望，支持人繼續往前。",image:"田埂盡頭的微光，替歸途留門。"},
{id:"miss",word:"思念",cat:"情感",sx:"siiˊ ngiamˋ",hl:"siiˋ ngiamˊ",zh:"思念",zhp:"sī niàn",en:"see nyam",meaning:"想起遠方的人與熟悉的地方。",image:"風裡有你的名字，吹來又吹去。"},
{id:"sad",word:"愁",cat:"情感",sx:"seuˇ",hl:"seuˋ",zh:"憂愁",zhp:"yōu chóu",en:"syo",meaning:"心裡淡淡的憂傷，適合寫進慢歌。",image:"未落下的雨，在窗邊等天光。"},
{id:"love",word:"愛",cat:"情感",sx:"oiˋ",hl:"oiˇ",zh:"愛",zhp:"ài",en:"oy",meaning:"珍惜與眷戀，說出口或藏在日常裡。",image:"無講出嘴个話，放在共下行過个路。"},
{id:"beautiful",word:"好靚",cat:"情感",sx:"hoˋ liangˊ",hl:"hoˊ liangˋ",zh:"真漂亮",zhp:"zhēn piào liang",en:"haw lyahng",meaning:"由衷讚美眼前的美好風景或心意。",image:"落日照在你个面項，山也變得柔和。"}
];
const themes={
"山城茶園":{story:"午後茶園的相遇",lyric:"茶香滿山崗，等你行到身邊。",roman:"Caˇ hiongˊ manˋ sanˊ gongˊ, denˋ ngiˇ hangˇ doˋ sinˊ bienˊ.",image:"午後雲霧漫過茶園，新摘茶香和一句沒說完的問候，在兩個人之間慢慢回甘。"},
"老街記憶":{story:"老街雨聲裡的約定",lyric:"老街个雨聲，還記得𠊎个名。",roman:"Loˋ gieˊ geˋ vuˋ shangˊ, hanˇ giˋ ded ngaiˇ geˋ miangˇ.",image:"騎樓下的雨滴敲著舊招牌，熟悉的巷口還留著故人的腳步聲。"},
"離鄉遊子":{story:"把月光寄回家",lyric:"月光照遠方，𠊎心肚想厥屋。",roman:"Ngiamˊ gongˊ zeuˋ ienˋ fongˊ, ngaiˇ simˊ duˋ siongˋ kiaˇ vugˋ.",image:"遊子在異鄉抬頭看見同一輪月亮，於是把想家的心情寄進夜色。"},
"青春戀曲":{story:"夏日裡沒說完的喜歡",lyric:"風過河壩脣，𠊎想同你行。",roman:"Fungˊ goˋ hoˊ paˇ shinˇ, ngaiˇ siongˋ tungˇ ngiˇ hangˇ.",image:"單車經過溪邊，晚風吹亂髮梢，青春把喜歡藏在笑聲裡。"},
"節慶工藝":{story:"燈火下的手作心意",lyric:"燈火照廟坪，細人仔唱山歌。",roman:"Denˊ foˋ zeuˋ miauˊ piangˇ, seˋ nginˇ eˋ chongˇ sanˊ goˊ.",image:"節慶燈火映照雙手的忙碌，手作的紋樣一代一代傳下去。"}
};
const styles={
"民謠木吉他":{bpm:"82 BPM",instruments:"warm acoustic guitar, gentle hand percussion, and soft harmonica"},
"Lo-Fi 抒情":{bpm:"74 BPM",instruments:"mellow lo-fi piano, dusty vinyl texture, soft brushed drums, and warm bass"},
"現代流行 R&B":{bpm:"92 BPM",instruments:"smooth electric piano, rounded bass, subtle syncopated drums, and airy synth pads"},
"輕搖滾":{bpm:"106 BPM",instruments:"clean electric guitars, steady live drums, melodic bass, and a gradual uplifting build"},
"電子融合":{bpm:"100 BPM",instruments:"organic synth textures, plucked electronic arpeggios, warm bass, and light acoustic percussion"}
};
const $=id=>document.getElementById(id), grid=$("word-grid"), search=$("search-input");
let category="全部", saved=new Set(), prompt="", toastTimer;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

// 搜尋同時比對漢字、兩種客語拼音、華語意思及意象備註。
function renderWords(){
 const q=search.value.trim().toLocaleLowerCase();
 const list=words.filter(w=>(category==="全部"||w.cat===category)&&(!q||[w.word,w.sx,w.hl,w.zh,w.zhp,w.en,w.meaning,w.image].join(" ").toLocaleLowerCase().includes(q)));
 $("word-count").textContent=String(list.length).padStart(2,"0");
 if(!list.length){grid.innerHTML='<div class="no-results">找不到符合的詞彙，試試其他漢字、拼音或分類吧。</div>';return}
 grid.innerHTML=list.map(w=>'<article class="word-card"><div class="card-head"><span class="word-title">'+esc(w.word)+'</span><span class="tag">'+esc(w.cat)+'</span></div><p class="meaning">'+esc(w.meaning)+'</p><div class="pronunciations"><div><span class="lab">四縣腔 · SIXIAN</span><span class="roman">'+esc(w.sx)+'</span></div><div><span class="lab">海陸腔 · HAILU</span><span class="roman">'+esc(w.hl)+'</span></div></div><div class="translations"><div>'+esc(w.zh)+'<small>華語 · '+esc(w.zhp)+'</small></div><div>'+esc(w.en)+'<small>英語近似發音</small></div></div><p class="imagery">✳　'+esc(w.image)+'</p><div class="actions"><button class="save-word '+(saved.has(w.id)?"saved":"")+'" data-id="'+esc(w.id)+'">'+(saved.has(w.id)?"✓ 已收進靈感箱":"＋ 收進靈感箱")+'</button><button class="copy-word" data-id="'+esc(w.id)+'">複製拼音</button></div></article>').join("");
}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),1900)}
async function copy(text){
 try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);else{const a=document.createElement("textarea");a.value=text;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();if(!ok)throw Error("copy failed")}return true}
 catch(e){toast("無法存取剪貼簿，請手動選取文字複製。");return false}
}
function renderIdeas(){
 const box=$("idea-box-content");$("idea-count").textContent=saved.size;$("clear-ideas-btn").hidden=!saved.size;
 if(!saved.size){box.innerHTML="<p>還沒有收藏的詞彙。遇見喜歡的詞，按下卡片上的「收進靈感箱」吧。</p>";return}
 box.innerHTML='<div class="idea-list">'+words.filter(w=>saved.has(w.id)).map(w=>'<span class="token">'+esc(w.word)+' <small>'+esc(w.sx)+'</small><button data-remove="'+esc(w.id)+'" aria-label="移除'+esc(w.word)+'">×</button></span>').join("")+"</div>";
}
function pick(list){return list[Math.floor(Math.random()*list.length)]}

// 隨機抽選只影響標示為「隨機」的欄位，已指定的條件會保留。
function generate(){
 const themeName=$("theme-select").value==="隨機"?pick(Object.keys(themes)):$("theme-select").value;
 const styleName=$("genre-select").value==="隨機"?pick(Object.keys(styles)):$("genre-select").value;
 const t=themes[themeName],s=styles[styleName];
 $("result-panel").className="result generated";
 $("result-panel").innerHTML='<div class="overview"><p class="kicker">✳ SONG SEED · '+esc(themeName)+'</p><h3>'+esc(t.story)+'</h3><p class="meta">推薦曲風　<b>'+esc(styleName)+'</b>　·　<b>'+esc(s.bpm)+'</b></p></div><div class="lyrics"><h4>客語歌詞靈感 · 四縣腔</h4><div class="lyric">'+esc(t.lyric)+'<small>'+esc(t.roman)+'</small></div><p class="imagery-copy">創作意象｜'+esc(t.image)+'</p></div>';
 // 依本次產生的主題與曲風組成英文音樂生成 Prompt。
 prompt="Create an original Hakka-language song inspired by "+themeName+" ("+t.story+"). Style: "+styleName+", "+s.instruments+". Tempo: "+s.bpm+". Vocals: intimate, expressive lead vocal with clear Hakka (Sixian dialect) pronunciation and gentle emotional phrasing. Mood: warm, nostalgic, cinematic, rooted in Taiwanese Hakka mountain-town culture. Use the lyric seed “"+t.lyric+"” as inspiration; build a memorable chorus, natural dynamics, and an organic, polished arrangement. Keep the Hakka lyrics at the center of the song.";
 $("prompt-text").textContent=prompt;$("prompt-status").textContent="已為「"+themeName+"」準備";$("copy-prompt-btn").disabled=false;
}
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));renderWords()});
search.addEventListener("input",renderWords);
grid.addEventListener("click",async e=>{
 const saveBtn=e.target.closest(".save-word");if(saveBtn){const id=saveBtn.dataset.id;saved.has(id)?saved.delete(id):saved.add(id);renderWords();renderIdeas();toast(saved.has(id)?"已收進靈感箱。":"已從靈感箱移除。");return}
 const copyBtn=e.target.closest(".copy-word");if(copyBtn){const w=words.find(x=>x.id===copyBtn.dataset.id);if(w&&await copy("四縣腔："+w.sx+"｜海陸腔："+w.hl))toast("拼音已複製。")}
});
$("idea-box-content").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;saved.delete(b.dataset.remove);renderWords();renderIdeas()});
$("clear-ideas-btn").addEventListener("click",()=>{saved.clear();renderWords();renderIdeas()});
$("generate-btn").addEventListener("click",generate);
$("copy-prompt-btn").addEventListener("click",async e=>{if(!prompt||!await copy(prompt))return;const b=e.currentTarget;b.textContent="✅ 已複製！";setTimeout(()=>b.textContent="📋 一鍵複製 AI Prompt",1800)});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});
renderWords();renderIdeas();
