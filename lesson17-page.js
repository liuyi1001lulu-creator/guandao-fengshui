
const L17pre=["兑","乾","巽","离","中","坎","震","坤","艮"],L17post=["巽","离","坤","震","中","兑","艮","坎","乾"],L17dirs=["东南","正南","西南","正东","中宫","正西","东北","正北","西北"],L17path=[4,8,5,6,1,7,2,3,0],L17gua=["乾","坤","震","巽","坎","离","艮","兑"];
const L17through=[["门对门","门","门","可能构成穿堂煞"],["门对窗","门","窗","本课不归为穿堂煞"],["窗对窗","窗","窗","本课不归为穿堂煞"]];
const L17pass=[["金火","火","土","金"],["水土","土","金","水"],["金木","金","水","木"],["水火","水","木","火"],["木土","木","火","土"]];
function lesson17Board(values,highlight=[],title="",extra=[]){
return '<div class="l17-board"><h5>'+L16e(title)+'</h5><div class="l16-direction">南 ↑</div><div class="l16-nine">'+values.map((v,i)=>'<div class="'+(highlight.includes(i)?"l16-nine-1":"")+'"><strong>'+L16e(v)+'</strong><span>'+L17dirs[i]+'</span>'+(extra[i]?'<small>'+L16e(extra[i])+'</small>':'')+'</div>').join("")+'</div><div class="l16-direction">北 ↓ · 左东右西</div></div>';
}
function lesson17Stars(center){let a=Array(9);L17path.forEach((p,i)=>a[p]=(center+i-1)%9+1);return a;}
function lesson17Year(y){return 9-(((y-2024+6)%9+9)%9);}
function lesson17Lookup(key,val){
 if(key==="gua-lookup"){let g=L17gua[+val]||"乾",p=L17pre.indexOf(g),q=L17post.indexOf(g);return '<div class="l16-lookup-results"><div><small>先天为因</small><strong>'+L17dirs[p]+'</strong></div><div><small>后天为果</small><strong>'+L17dirs[q]+'</strong></div></div><div class="l16-visual-grid">'+lesson17Board(L17pre,[p],"先天八卦")+lesson17Board(L17post,[q],"后天八卦")+'</div>';}
 if(key==="annual"){let y=+val,c=lesson17Year(y),a=lesson17Stars(9),b=lesson17Stars(c),hit=a.map((v,i)=>v===2&&b[i]===5||v===5&&b[i]===2?i:-1).filter(i=>i>=0);return '<div class="l16-lookup-results"><div><small>年运入中</small><strong>'+c+' 星</strong></div><div><small>两盘二五同宫</small><strong>'+(hit.map(i=>L17dirs[i]).join("、")||"无")+'</strong></div></div><div class="l16-visual-grid">'+lesson17Board(a,a.map((v,i)=>[2,5].includes(v)?i:-1),"离九运大运盘")+lesson17Board(b,b.map((v,i)=>[2,5].includes(v)?i:-1),y+" 年运盘")+'</div>'+lesson17Board(a.map((v,i)=>v+" / "+b[i]),hit,"大运 / 年运叠加")+'<p class="l16-lookup-caption">以2024年三碧入中为基准推导，非新增课堂课件。</p>';}
 const a=L17pass[+val]||L17pass[0];return '<div class="l17-chain">'+a.slice(1).map((v,i)=>'<div class="l17-element" data-element="'+v+'">'+v+'</div>'+(i<2?'<span>→</span>':'')).join("")+'</div><h5>以'+a[2]+'通关</h5><p>'+a[1]+'生'+a[2]+'，'+a[2]+'生'+a[3]+'</p>';
}
function lesson17Card(key){
 let opts=key==="gua-lookup"?L17gua.map((v,i)=>[i,v+"卦"]):key==="annual"?Array.from({length:20},(_,i)=>[2024+i,(2024+i)+"年"]):L17pass.map((v,i)=>[i,v[0]+"交战"]);
 let initial=key==="annual"?2024:0,title=key==="gua-lookup"?"先后天八卦引动查询":key==="annual"?"大运与年运飞星叠加":"五行通关查询";
 return '<div class="l16-lookup l17-lookup"><h4>'+title+'</h4><select class="l16-picker" aria-label="'+title+'" data-l17-picker="'+key+'">'+opts.map(v=>'<option value="'+v[0]+'">'+v[1]+'</option>').join("")+'</select><div class="l16-live" aria-live="polite">'+lesson17Lookup(key,initial)+'</div></div>';
}
function lesson17Figure(key){
 const ink="#31594c",gold="#a99569",red="#b65c49",pale="#dce8da",sand="#eee5d2";
 const t=(x,y,v,size=16,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+c+'">'+L16e(v)+'</text>';
 const rect=(x,y,w,h,f=pale)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+f+'" stroke="#a8a58e"/>';
 const line=(x,y,X,Y,c=gold,d="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="1.7" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const dot=(x,y,r=8,c=red)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#a38a55"/>';
 const symbol=(x,y,r=9)=>'<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="#dbb658" stroke="#967d46"/><path d="M0 -'+r+' A'+r+' '+r+' 0 0 1 0 '+r+' A'+r/2+' '+r/2+' 0 0 1 0 0 A'+r/2+' '+r/2+' 0 0 0 0 -'+r+'Z" fill="#b84e40"/><circle cy="-'+r/2+'" r="'+r/7+'" fill="#b84e40"/><circle cy="'+r/2+'" r="'+r/7+'" fill="#dbb658"/></g>';
 const svg=(b,h=250)=>'<svg class="l16-svg" viewBox="0 0 340 '+h+'" role="img" xmlns="http://www.w3.org/2000/svg">'+b+'</svg>';
 const person=(x,y)=>'<g transform="translate('+x+' '+y+')" fill="#a5b3a1" stroke="#a5b3a1"><ellipse cy="0" rx="14" ry="20"/><rect x="-15" y="24" width="30" height="68" rx="10"/><path d="M-12 32 L-30 78 M12 32 L30 78 M-8 87 V151 M8 87 V158" stroke-width="12" stroke-linecap="round" fill="none"/></g>';
 const pair=(a,b,sub)=>'<div class="l17-pair"><div>'+L16e(a)+'</div><span>→</span><div>'+L16e(b)+'</div></div>'+(sub?'<p>'+L16e(sub)+'</p>':'');
 switch(key){
 case "through":return L17through.map((v,i)=>'<div class="l17-mini">'+svg(rect(62,12,216,75)+rect(56,36,13,27,v[1]==="门"?sand:"#b5d4da")+rect(271,36,13,27,v[2]==="门"?sand:"#b5d4da")+line(20,50,320,50,i===0?red:"#8ba69a",i===0?"":"5 4")+dot(170,50,15,"#d3c29b")+t(170,55,"心",13)+t(36,35,v[1],14)+t(304,35,v[2],14),99)+'<strong>'+v[0]+'</strong><span>'+v[3]+'</span></div>').join("");
 case "trigger":return '<div class="l16-visual-grid">'+lesson17Board(L17pre,[1],"先天 · 正南")+lesson17Board(L17post,[8],"后天 · 西北")+'</div>';
 case "resonance":return pair("正南 · 大五鬼小生气","西北 · 生气","同厂家同材质香炉 ＋ 清静经 · 同频共振");
 case "drift":return pair("祸害","生气","谦虚、口才、沟通 → 事业生发")+pair("六煞","延年","交际、文昌 → 专注、坚韧");
 case "courtyard":{let b=rect(63,31,214,220,"#f7f1e2");["天医","生气",""].forEach((v,i)=>{b+=rect(63,31+i*73,61,73)+t(93,72+i*73,v)});["六煞","五鬼","绝命"].forEach((v,i)=>{b+=rect(216,31+i*73,61,73,"#ead8cf")+t(246,72+i*73,v,16,red)});b+=rect(124,198,92,52,sand)+t(170,230,"主人")+rect(150,27,40,8,"#fbf8ed")+t(170,20,"南门")+t(31,136,"东厢房",12)+t(308,136,"西厢房",12)+t(93,275,"东四宫",14)+t(246,275,"西四宫",14);return svg(b,288);}
 case "fly":{let b="",pts=[];[4,9,2,3,5,7,8,1,6].forEach((v,i)=>{let x=47+i%3*82,y=24+Math.floor(i/3)*82;pts[i]=[x+41,y+41];b+=rect(x,y,82,82,v===5?sand:pale)+t(x+41,y+50,v,25)});L17path.slice(1).forEach((v,i)=>{let p=pts[L17path[i]],q=pts[v],dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy),x=q[0]-dx/len*12,y=q[1]-dy/len*12;b+=line(p[0],p[1],x,y,gold)+'<path d="M-8 -4 L0 0 L-8 4" transform="translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')" fill="none" stroke="'+gold+'" stroke-width="2"/>';});return svg(b+t(170,16,"南",12)+t(170,288,"北 · 左东右西",13),300);}
 case "harmony":return '<div class="l16-layer-list">'+[["门","人与门","三元命与进气口"],["位","人与方位","三元命与居住方位"],["人","人与人","五行生克与八宅磁场"]].map(v=>'<div><b>'+v[0]+'</b><section><strong>'+v[1]+'</strong><span>'+v[2]+'</span></section></div>').join("")+'</div>';
 case "door":return svg(rect(40,18,175,280,"#b79d74")+rect(54,33,147,265,"#f1eadd")+person(127,74)+symbol(127,24)+symbol(127,126)+symbol(127,166)+[[24,"门框顶部"],[126,"中丹田"],[166,"下丹田"]].map(v=>line(140,v[0],222,v[0],gold,"4 3")+t(277,v[0]+5,v[1],14)).join(""),310);
 case "bed":return svg(rect(55,15,230,48,"#c8b597")+rect(55,63,230,223,"#ece6d7")+[110,230].map(x=>rect(x-37,69,74,37,"#faf7ee")+person(x,88)+[48,134,166].map(y=>symbol(x,y)).join("")).join("")+t(170,303,"上、中、下三丹田对应点",14),315);
 case "reverse":return svg(rect(60,15,220,40,"#c8b597")+rect(60,55,220,223,"#ece6d7")+[115,225].map(x=>rect(x-39,62,78,39,"#faf7ee")+person(x,82)).join("")+rect(99,108,32,35,"#ddbf61")+rect(99,192,32,35,"#ddbf61")+symbol(115,168,12)+t(33,131,"黄纸",12)+t(33,212,"黄纸",12)+t(225,270,"另一侧床铺",12),290);
 case "taiyi":return svg('<circle cx="170" cy="91" r="77" fill="#d7b85c" stroke="#ad9453"/><circle cx="170" cy="91" r="65" fill="#fffdf4"/><path d="M170 26 A65 65 0 0 1 170 156 A32.5 32.5 0 0 1 170 91 A32.5 32.5 0 0 0 170 26Z" fill="#293739"/><circle cx="170" cy="58.5" r="9" fill="#293739"/><circle cx="170" cy="123.5" r="9" fill="#fffdf4"/><circle cx="170" cy="91" r="10" fill="#568b58"/>'+t(49,37,"土",15)+t(49,139,"金",15)+t(291,37,"水",15)+t(291,139,"木",15)+t(170,188,"土 → 金 → 水 → 木",17),202);
 case "office":return svg(line(81,70,91,188,"#8a785b")+line(91,188,194,188,"#8a785b")+line(180,126,321,126,"#8a785b")+line(200,126,200,230,"#8a785b")+line(310,126,310,230,"#8a785b")+dot(132,50,21,"#c9b69a")+rect(109,75,42,82)+line(135,150,190,162,"#7593a1")+line(190,162,190,223,"#7593a1")+rect(220,109,82,12,"#9da89a")+symbol(91,130)+symbol(142,183)+symbol(260,129)+t(35,126,"命门",14)+t(142,211,"会阴",14)+t(260,157,"键盘下方",14),245);
 case "cushion":return svg(dot(170,40,22,"#c9b69a")+rect(146,65,48,71)+line(150,130,95,160,"#6e9079")+line(190,130,245,160,"#6e9079")+'<ellipse cx="170" cy="174" rx="105" ry="18" fill="#d9c69e" stroke="#a58a5f"/>'+symbol(170,199,11)+t(246,210,"坐垫下方",13),225);
 default:return "";
 }
}

function lesson17Styles(){if(document.getElementById("l17-styles"))return;const s=document.createElement("style");s.id="l17-styles";s.textContent=".l17-book .l17-board{min-width:0;margin:8px 0}.l17-board h5,.l17-lookup h5{font-size:16px;margin:8px 0;color:#31594c}.l17-book .l17-board .l16-nine>div{min-height:65px;padding:6px 2px}.l17-book .l17-board .l16-nine strong{font-size:18px}.l17-book .l17-board .l16-nine span{font-size:10px}.l17-book .l17-pair,.l17-book .l17-chain{display:flex;gap:10px;align-items:center;justify-content:center;margin:12px 0}.l17-pair>div{flex:1;background:#e6ede2;border-radius:8px;padding:14px 6px;font-weight:650;color:#31594c}.l17-element{border:1px solid #bbb8a6;border-radius:50%;width:56px;height:56px;display:grid;place-items:center;font-size:23px;background:#ede8d9;color:#31594c}.l17-element[data-element=\"火\"]{background:#ebd2c9}.l17-element[data-element=\"土\"]{background:#ebdfb9}.l17-element[data-element=\"木\"]{background:#dce8d8}.l17-element[data-element=\"水\"]{background:#d9e5e8}.l17-element[data-element=\"金\"]{background:#f3f1e8}.l17-mini{padding:8px 0}.l17-mini+.l17-mini{border-top:1px solid #dedfd5}.l17-mini strong,.l17-mini span{display:block}.l17-mini span{font-size:13px;color:#6d796d;margin:4px}.l17-lookup{text-align:left}.l17-lookup .l16-live{text-align:center}.l17-book .l17-lookup .l16-visual-grid{gap:8px}@media(max-width:420px){.l17-book .l17-board .l16-nine span{font-size:9px}.l17-book .l17-board .l16-nine>div{min-height:54px}.l17-book .l17-board .l16-nine strong{font-size:16px}}";document.head.appendChild(s);}
async function renderLesson17(){
 lesson16Styles();lesson17Styles();
 const body=document.querySelector("#detailBody"),e=L16e;
 const inline=v=>e(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
 const cells=v=>v.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 try{
 const res=await fetch("./courses/lesson17-notes.md?v=20261211-v1");if(!res.ok)throw Error("课堂笔记读取失败："+res.status);
 const lines=(await res.text()).replaceAll("\r","").split("\n"),parts=[];let current=null,html="",items=[];
 const flush=()=>{if(items.length){html+="<ul>"+items.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>";items=[];}};
 for(let i=0;i<lines.length;i++){
 const line=lines[i];
 if(line.startsWith("## ")){flush();if(current)current.html=html;current={title:line.slice(3),html:""};parts.push(current);html="";continue;}
 if(!current)continue;
 const f=line.match(/^@图 ([a-z-]+) \| (.+)$/);
 if(f){flush();let k=f[1],d=["gua-lookup","annual","passage"].includes(k)?lesson17Card(k):lesson17Figure(k);if(!d)throw Error("图解缺失："+k);
 html+='<figure class="lesson10-figure l16-figure"><div class="l16-live">'+d+'</div><figcaption>'+e(f[2])+'</figcaption></figure>';continue;}
 if(line.startsWith("### ")){flush();html+="<h4>"+inline(line.slice(4))+"</h4>";continue;}
 if(line.trim().startsWith("|")&&i+1<lines.length&&/^\s*\|?[\s:|-]+$/.test(lines[i+1])){flush();const heads=cells(line);i+=2;let rows=[];while(i<lines.length&&lines[i].trim().startsWith("|")){rows.push(cells(lines[i]));i++;}i--;html+='<div class="lesson03-table-wrap l13-table-wrap"><table class="lesson03-table l13-table" data-cols="'+heads.length+'"><thead><tr>'+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+'</tr></thead><tbody>'+rows.map(row=>"<tr>"+heads.map((h,j)=>'<td data-label="'+e(h)+'">'+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";continue;}
 if(line.startsWith("- ")){items.push(line.slice(2));continue;}flush();if(line.trim())html+=(line.startsWith("资料说明：")?"<p class=\"l16-note-end\">":"<p>")+inline(line)+"</p>";
 }
 flush();if(current)current.html=html;if(parts.length!==9)throw Error("章节数量异常");

 const review=parts.map((p,i)=>'<button type="button" data-l17-jump="'+i+'">'+e(p.title)+'</button>').join("");
 body.innerHTML='<article class="l16-book l17-book"><div class="l16-hero"><small>观道 · 风水学习笔记 · 第十七课</small><h1>先后天论断、房气补充与人场调和</h1><p class="l16-intro">形家进阶 · 先后天引动 · 漂转深挖 · 房气补充 · 玄空飞星 · 太极符与太一符</p></div><details class="l16-toc"><summary>课程目录 · 9个章节</summary><nav class="l16-nav">'+review+'</nav></details><div class="l16-nav"><button type="button" data-l17-jump="2">先后天查询 ↓</button><button type="button" data-l17-jump="5">飞星查询 ↓</button><button type="button" data-l17-jump="6">五行通关 ↓</button><button type="button" data-l17-timing>八星与门主灶应期 ↗</button></div><div class="l16-chapters">'+parts.map((p,i)=>'<section class="l16-section" id="lesson17-part-'+i+'"><h2>'+e(p.title)+'</h2><div class="reader-text l16-reading">'+p.html+'</div></section>').join("")+'</div><section class="l16-section"><h2>重点复习入口</h2><nav class="l16-nav">'+review+'</nav></section></article>';
 body.querySelector("[data-l17-timing]")?.addEventListener("click",()=>openAtlas("timing"));
 body.querySelectorAll("[data-l17-jump]").forEach(b=>b.addEventListener("click",()=>document.getElementById("lesson17-part-"+b.dataset.l17Jump)?.scrollIntoView({behavior:"smooth",block:"start"})));
 body.querySelectorAll("[data-l17-picker]").forEach(b=>b.addEventListener("change",()=>{b.closest(".l17-lookup").querySelector(".l16-live").innerHTML=lesson17Lookup(b.dataset.l17Picker,Number(b.value));}));
 }catch(err){body.innerHTML="<h1>第十七课｜先后天论断、房气补充与人场调和</h1><p>课程资料加载失败："+e(err.message)+"</p>";}
}
