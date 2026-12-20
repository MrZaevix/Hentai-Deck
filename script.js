const data = [
["Subject","Watashi","I / Me"],["Subject","Anata","You"],["Subject","Kare","He"],["Subject","Kanojo","She / Girlfriend"],["Subject","Tomodachi","Friend"],["Subject","Minna","Everyone"],["Subject","Watashitachi","We / Us"],["Subject","Sensei","Teacher"],["Subject","Gakusei","Student"],["Subject","Hito","Person"],["Subject","Okaasan","Mother"],["Subject","Otousan","Father"],["Subject","Oniisan","Older brother"],["Subject","Itouto","Younger brother"],["Subject","Oneesan","Older sister"],["Subject","Imouto","Younger sister"],["Subject","Kazoku","Family"],["Subject","Kodomo","Child"],["Subject","Ano hito","That person"],["Subject","Dareka","Someone"],["Subject","Otoko no hito","Man"],["Subject","Onna no hito","Woman"],["Subject","Otoko no ko","Boy"],["Subject","Onna no ko","Girl"],["Subject","Nihonjin","Japanese person"],["Subject","Gaikokujin","Foreigner"],["Subject","Isha","Doctor"],["Subject","Kono hito","This person"],["Subject","Watashi no tomodachi","My friend"],["Subject","Ano hitotachi","Those people"],
["Object","Gohan","Rice / Meal"],["Object","Mizu","Water"],["Object","Tabemono","Food"],["Object","Nihongo","Japanese language"],["Object","Eigo","English language"],["Object","Nooto","Notebook"],["Object","Hon","Book"],["Object","Ongaku","Music"],["Object","Anime","Anime"],["Object","Eiga","Movie"],["Object","Koohii","Coffee"],["Object","Ocha","Tea"],["Object","Gyuunyuu","Milk"],["Object","Denwa","Telephone"],["Object","Okane","Money"],["Object","Namae","Name"],["Object","Kore","This"],["Object","Sore","That"],["Object","Kaban","Bag"],["Object","Ringo","Apple"],["Object","Banana","Banana"],["Object","Tamago","Egg"],["Object","Niku","Meat"],["Object","Sakana","Fish"],["Object","Pan","Bread"],["Object","Chokoreeto","Chocolate"],["Object","Sumaho","Smartphone"],["Object","Pasokon","Computer / PC"],["Object","Geemu","Game"],["Object","Shashin","Photograph"],["Object","Fuku","Clothes"],["Object","Kutsu","Shoes"],["Object","Kuruma","Car"],["Object","Tegami","Letter"],
["Action","Taberu","To eat"],["Action","Nomu","To drink"],["Action","Miru","To see / watch"],["Action","Kiku","To listen / ask"],["Action","Hanasu","To speak / talk"],["Action","Benkyou suru","To study"],["Action","Neru","To sleep"],["Action","Okiru","To wake up / get up"],["Action","Iku","To go"],["Action","Kuru","To come"],["Action","Kau","To buy"],["Action","Matsu","To wait"],["Action","Yomu","To read"],["Action","Kaku","To write"],["Action","Asobu","To play / hang out"],["Action","Au","To meet"],["Action","Tsukuru","To make / create"],["Action","Tsukau","To use"],["Action","Shiru","To know / find out"],["Action","Wakaru","To understand"],["Action","Omou","To think"],["Action","Hataraku","To work"],["Action","Kaeru","To return / go home"],["Action","Hashiru","To run"],["Action","Aisuru","To love"],
["Grammar","Wa","Marks the topic"],["Grammar","O","Marks the direct object"],["Grammar","No","Of / possession / 's"],["Grammar","Ni","To / At / In, depending on context"],["Grammar","De","At / By / Using, depending on context"],["Grammar","To","And / With"],["Grammar","Mo","Also / Too"],["Grammar","Kara","From / Because"],["Grammar","Made","Until / Up to"],["Grammar","Ga","Marks the subject"],["Grammar","Desu","Polite 'is / am / are'"],["Grammar","Deshita","Polite past form of desu"],["Grammar","Ja arimasen","Is not / Am not / Are not"],["Grammar","-masu","Polite present / future verb ending"],["Grammar","-mashita","Polite past verb ending"],["Grammar","-masen","Polite negative verb ending"],["Grammar","-masen deshita","Polite past negative verb ending"],["Grammar","Takakunai","Not expensive / Not tall"],["Grammar","Takakatta","Was expensive / Was tall"],["Grammar","Takakunakatta","Was not expensive / Was not tall"],
["Want to","Tabetai","Want to eat"],["Want to","Nometai","Want to drink"],["Want to","Aitai","Want to meet / see someone"],
["Time","Kyou","Today"],["Time","Kinou","Yesterday"],["Time","Ashita","Tomorrow"],["Time","Asatte","Day after tomorrow"],["Time","Ototoi","Day before yesterday"],["Time","Ima","Now"],["Time","Asa","Morning"],["Time","Kesa","This morning"],["Time","Hiru","Noon / Daytime"],["Time","Yoru","Night"],["Time","Konya","Tonight"],["Time","Mainichi","Every day"],["Time","Maiasa","Every morning"],["Time","Maiban","Every night"],["Time","Itsumo","Always"],["Time","Tokidoki","Sometimes"],["Time","Sugu","Soon / Right away"],["Time","Ato de","Later"],["Time","Senshuu","Last week"],["Time","Konshuu","This week"],["Time","Raishuu","Next week"],["Time","Kotoshi","This year"],["Time","Kyonen","Last year"],["Time","Rainen","Next year"],["Time","Shuumatsu","Weekend"],
["Descriptions","Kirei","Beautiful / Clean"],["Descriptions","Kawaii","Cute"],["Descriptions","Kakkoii","Cool / Handsome"],["Descriptions","Yasashii","Kind / Gentle"],["Descriptions","Genki","Energetic / Healthy"],["Descriptions","Ookii","Big"],["Descriptions","Chiisai","Small"],["Descriptions","Atarashii","New"],["Descriptions","Furui","Old"],["Descriptions","Oishii","Delicious"],["Descriptions","Omoshiroi","Interesting / Funny"],["Descriptions","Muzukashii","Difficult"],["Descriptions","Kantan","Easy / Simple"],["Descriptions","Takai","Expensive / Tall"],["Descriptions","Yasui","Cheap"],["Descriptions","Shizuka","Quiet"],["Descriptions","Hayai","Fast / Early"],["Descriptions","Osoi","Slow / Late"],["Descriptions","Atsui","Hot"],["Descriptions","Samui","Cold (weather)"],["Descriptions","Yuumei","Famous"],["Descriptions","Benri","Convenient"],["Descriptions","Fuben","Inconvenient"],
["Emotions","Ureshii","Happy / Glad"],["Emotions","Kanashii","Sad"],["Emotions","Sabishii","Lonely"],["Emotions","Tanoshii","Enjoyable / Fun"],["Emotions","Shiawase","Happiness / Happy"],["Emotions","Kowai","Scared / Afraid"],["Emotions","Okotte iru","Angry"],["Emotions","Iraira suru","Irritated"],["Emotions","Shinpai shiteru","Worried"],["Emotions","Tsukareta","Tired"],["Emotions","Nemui","Sleepy"],["Emotions","Hazukashii","Embarrassed / Shy"],["Emotions","Daijoubu","Okay / All right"],["Emotions","Kirai","Dislike / Not fond of"],["Emotions","Suki","Like / Fond of"],["Emotions","Komatta","Troubled / In trouble"],
["Questions","Nani","What"],["Questions","Doko","Where"],["Questions","Itsu","When"],["Questions","Dare","Who"],["Questions","Dore","Which one"],["Questions","Dono","Which (before a noun)"],["Questions","Doushite","Why"],["Questions","Naze","Why"],["Questions","Dou","How"],["Questions","Ikura","How much"],["Questions","Ikutsu","How many / How old"],["Questions","Nanji","What time"],["Questions","Dochira","Which way / Where (polite)"],["Questions","Dono kurai","How long / How much"],["Questions","Donna","What kind of"],
["Connectors","Soshite","And / And then"],["Connectors","Demo","But"],["Connectors","Dakara","Therefore / So"],["Connectors","Sorekara","After that"],["Connectors","Shikashi","However"],["Connectors","Mata","Also / Again"],["Connectors","Tatoeba","For example"],["Connectors","Moshi","If"],["Connectors","Kedo","But / Although"],["Connectors","Sore ni","Besides / Furthermore"],["Connectors","Sore demo","Even so / Nevertheless"],
["Romance","Suki da yo","I like you"],["Romance","Daisuki da yo","I really like you / I love you"],["Romance","Aishiteru","I love you (deep / serious)"],["Romance","Aitakatta","I wanted to see you / I missed you"],["Romance","Issho ni itai","I want to be together"],["Romance","Zutto issho ni itai","I want to be with you forever"],["Romance","Dakishimetai","I want to hug you"],["Romance","Taisetsu da yo","You're important / precious to me"]
];
const decks=["Subject","Object","Action","Grammar","Want to","Time","Descriptions","Emotions","Questions","Connectors","Romance"];
const deckDescriptions={"Subject":"Who?","Object":"What?","Action":"What action?","Grammar":"Particles and word forms","Want to":"Things you want to do","Time":"When?","Descriptions":"What is it like?","Emotions":"How do you feel?","Questions":"Ask useful questions","Connectors":"Connect your ideas","Romance":"Affection and relationships"};
let currentDeck="Subject", deckCards=[], reviewedCount=0, revealed=false, quizPool=[], quizIndex=0, score=0;
const learned = new Set(JSON.parse(localStorage.getItem("jpBuddyLearned")||"[]"));
const $=id=>document.getElementById(id);
function applyTheme(theme){
 document.documentElement.dataset.theme=theme;
 const dark=theme==="dark";
 $("themeToggle").textContent=dark?"☀️ Light mode":"🌙 Dark mode";
 $("themeToggle").setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
 $("themeToggle").setAttribute("aria-pressed",String(dark));
}
const savedTheme=localStorage.getItem("jpBuddyTheme");
applyTheme(savedTheme==="dark"?"dark":"light");
$("themeToggle").addEventListener("click",()=>{
 const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
 localStorage.setItem("jpBuddyTheme",next);
 applyTheme(next);
});
function save(){localStorage.setItem("jpBuddyLearned",JSON.stringify([...learned]));updateStats();}
function updateStats(){
 const knownCount=data.filter(x=>learned.has(x[1])).length;
 $("totalCount").textContent=data.length;
 $("learnedCount").textContent=knownCount;
 $("percentCount").textContent=Math.round(knownCount/data.length*100)+"%";
}
function showTab(name){document.querySelectorAll(".section").forEach(x=>x.classList.toggle("active",x.id===name));document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===name));}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
function renderDecks(){
 $("deckGrid").innerHTML=decks.map(d=>{
  let n=data.filter(x=>x[0]===d).length;
  let done=data.filter(x=>x[0]===d&&learned.has(x[1])).length;
  return `<button class="deck" data-deck="${d}"><h3>${d}</h3><p>${deckDescriptions[d]}</p><span class="count">${n} cards · ${done} known</span></button>`;
 }).join("");
 document.querySelectorAll(".deck").forEach(b=>b.onclick=()=>startDeck(b.dataset.deck));
}
function startDeck(d){
 currentDeck=d;
 deckCards=data.filter(x=>x[0]===d).map(x=>[...x]);
 reviewedCount=0;
 $("deckSelect").value=d;
 showTab("cards");
 renderCard();
}
function renderCard(){
 const done=deckCards.length===0;
 $("studyArea").hidden=done;
 $("deckComplete").hidden=!done;
 if(done){
  $("cardPosition").textContent="Deck complete";
  $("completionMessage").textContent=`You reviewed ${reviewedCount} cards in the ${currentDeck} deck. Your known-word progress has been saved.`;
  return;
 }
 const x=deckCards[0];
 revealed=false;
 $("cardLabel").textContent=x[0];
 $("cardWord").textContent=x[1];
 $("cardMeaning").textContent=x[2];
 $("cardMeaning").style.display="none";
 $("cardHint").textContent="Tap the card to reveal the meaning";
 $("flipCard").textContent="Reveal meaning";
 $("flashcard").setAttribute("aria-label","Reveal meaning for "+x[1]);
  $("ratingHint").textContent="Choose how well you remembered it.";
 $("cardPosition").textContent=`Reviewed ${reviewedCount} · ${deckCards.length} left`;
 const total=reviewedCount+deckCards.length;
 $("cardProgress").style.width=(total?reviewedCount/total*100:0)+"%";
}
function flip(){
 if(!deckCards.length)return;
 revealed=!revealed;
 $("cardMeaning").style.display=revealed?"block":"none";
 $("cardHint").textContent=revealed?"Choose how well you remembered":"Tap the card to reveal the meaning";
 $("flipCard").textContent=revealed?"Hide meaning":"Reveal meaning";
 }
function rateCard(rating){
 if(!deckCards.length)return;
 const current=deckCards[0];
 if(rating==="known")learned.add(current[1]);
 if(rating==="forgot")learned.delete(current[1]);
 if(rating==="forgot")deckCards.push(current);
 if(rating==="repeat")deckCards.splice(Math.min(3,deckCards.length),0,current);
 deckCards.shift();
 reviewedCount++;
 save();
 renderDecks();
 renderList();
 renderCard();
}
$("flashcard").onclick=flip;
$("flashcard").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip();}};
$("flipCard").onclick=flip;
$("gotIt").onclick=()=>rateCard("known");
$("forgotIt").onclick=()=>rateCard("forgot");
$("repeatIt").onclick=()=>rateCard("repeat");
$("shuffleCards").onclick=()=>{for(let i=deckCards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deckCards[i],deckCards[j]]=[deckCards[j],deckCards[i]];}renderCard();};
$("restartDeck").onclick=()=>startDeck(currentDeck);
$("backToDecks").onclick=()=>showTab("decks");
$("deckSelect").innerHTML=decks.map(d=>`<option>${d}</option>`).join("");
$("deckSelect").onchange=e=>startDeck(e.target.value);

function renderList(){let q=$("searchInput").value.toLowerCase(),cat=$("categoryFilter").value;let rows=data.filter(x=>(cat==="All"||x[0]===cat)&&(x[1].toLowerCase().includes(q)||x[2].toLowerCase().includes(q)));$("vocabBody").innerHTML=rows.length?rows.map(x=>`<tr><td><b>${x[1]}</b></td><td>${x[2]}</td><td>${x[0]}</td><td><input class="learned" type="checkbox" data-word="${x[1]}" ${learned.has(x[1])?"checked":""} aria-label="Mark ${x[1]} learned"></td></tr>`).join(""):`<tr><td colspan="4" class="empty">No matching words found.</td></tr>`;document.querySelectorAll("[data-word]").forEach(c=>c.onchange=()=>{c.checked?learned.add(c.dataset.word):learned.delete(c.dataset.word);save();renderDecks();});}
$("searchInput").oninput=renderList;$("categoryFilter").onchange=renderList;
function newQuiz(){quizPool=[...data].sort(()=>Math.random()-.5).slice(0,10);quizIndex=0;score=0;renderQuiz();}
function renderQuiz(){let x=quizPool[quizIndex];$("quizCount").textContent=`QUESTION ${quizIndex+1} OF ${quizPool.length} · SCORE ${score}`;$("quizQuestion").textContent=`What does “${x[1]}” mean?`;$("quizFeedback").textContent="";$("nextQuestion").disabled=true;$("nextQuestion").textContent=quizIndex===quizPool.length-1?"See results":"Next question";let opts=[x[2]];while(opts.length<4){let v=data[Math.floor(Math.random()*data.length)][2];if(!opts.includes(v))opts.push(v);}opts.sort(()=>Math.random()-.5);$("quizAnswers").innerHTML=opts.map(o=>`<button>${o}</button>`).join("");document.querySelectorAll("#quizAnswers button").forEach(b=>b.onclick=()=>{document.querySelectorAll("#quizAnswers button").forEach(z=>z.disabled=true);if(b.textContent===x[2]){score++;$("quizFeedback").textContent="Correct! Nice work."; $("quizFeedback").style.color="#237447";}else{$("quizFeedback").textContent=`Not quite — the answer is: ${x[2]}`;$("quizFeedback").style.color="#b45309";}$("nextQuestion").disabled=false;});}
$("nextQuestion").onclick=()=>{if(quizIndex<quizPool.length-1){quizIndex++;renderQuiz();}else{$("quizCount").textContent="QUIZ COMPLETE";$("quizQuestion").textContent=`You scored ${score} out of ${quizPool.length}!`;$("quizAnswers").innerHTML="";$("quizFeedback").textContent="Try again to practice more words.";$("nextQuestion").disabled=true;}};
$("restartQuiz").onclick=newQuiz;
updateStats();renderDecks();renderList();startDeck("Subject");newQuiz();
