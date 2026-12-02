function lesson13Diagram(key){
 const jade="#356955",gold="#ae9056",red="#b55f50",blue="#527c9f",ink="#293b34",muted="#817b6b",paper="#faf7ef";
 const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const t=(x,y,s,z=15,c=ink,w=500)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+z+'" font-weight="'+w+'">'+esc(s)+'</text>';
 const r=(x,y,w,h,c=jade,op=.09)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="'+c+'" fill-opacity="'+op+'" stroke="'+c+'" stroke-width="1.2"/>';
 const a=(x,y,X,Y,c=gold)=>{const d=Math.atan2(Y-y,X-x),p=7;return '<path d="M'+x+' '+y+' L'+X+' '+Y+' M'+(X-p*Math.cos(d-.55))+' '+(Y-p*Math.sin(d-.55))+' L'+X+' '+Y+' L'+(X-p*Math.cos(d+.55))+' '+(Y-p*Math.sin(d+.55))+'" fill="none" stroke="'+c+'" stroke-width="1.8" stroke-linecap="round"/>';};
 const card=(x,y,w,h,title,sub,c=jade)=>r(x,y,w,h,c,.075)+t(x+w/2,y+h/2-5,title,16,c,700)+t(x+w/2,y+h/2+18,sub,11,muted,400);
 const svg=(h,b)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 '+h+'" width="100%" role="img" style="display:block;max-width:720px;margin:auto;font-family:Microsoft YaHei,PingFang SC,sans-serif"><rect width="720" height="'+h+'" rx="10" fill="'+paper+'"/>'+b+'</svg>';
 const flow=(items)=>svg(items.length*66+12,items.map((q,i)=>card(70,8+i*66,580,50,q[0],q[1],i%2?gold:jade)+(i<items.length-1?a(360,58+i*66,360,72+i*66):"")).join(""));
 switch(key){
  case "overview":return svg(258,
   card(14,14,215,92,"案例复盘","绝命卧室 · 缺坤 · 补房气",red)+
   card(252,14,215,92,"五大步骤","立主 · 分区 · 三场 · 调理 · 化煞",jade)+
   card(490,14,215,92,"趋吉避凶","加强吉星 · 三场分层处理",gold)+
   a(229,60,250,60)+a(467,60,488,60)+
   card(88,145,245,82,"三场原则","大场化解 · 小场调和 · 人场内练",blue)+
   card(387,145,245,82,"四局制化","四组大场磁场 → 小场磁场对应",gold)+
   a(360,108,210,145)+a(360,108,510,145)+
   t(360,250,"先看整体，再定局部；先趋吉，再避凶",13,muted,600));
  case "case-flow":return flow([
   ["① 看住宅大场","缺坤位 · 课堂判断为根不稳、房气不足"],
   ["② 看卧室与门","卧室在震☳ · 门开兑☱ · 课堂判断绝命卧室"],
   ["③ 看制化关系","案例中提到天医欺绝命，坤位作为天医位"],
   ["④ 看小场布置","正东天医位有葫芦，但杂物衣物较多"],
   ["⑤ 补房气与调理","整理天医位 · 补坤位 · 形成可使用的空间"]
  ]);
  case "fill-kun":return svg(218,
   card(18,18,205,72,"清理缺位","封上坤位，清理杂物",red)+
   a(223,54,248,54)+
   card(250,18,205,72,"空间补足","玻璃阳光房，保持整洁",gold)+
   a(455,54,480,54)+
   card(482,18,220,72,"功能落地","小茶桌、休息躺椅",jade)+
   r(70,126,580,62,blue,.08)+t(360,152,"补坤卦 · 补房气",19,blue,700)+t(360,174,"让空间完整、整洁、可停留",12,muted));
  case "case-timeline":return svg(208,
   '<path d="M94 91 H626" stroke="'+gold+'" stroke-width="2.5" fill="none"/>'+
   [[105,"夏末","问题出现",red],[305,"酉月","课堂记录：最严重",red],[515,"次年春","寅、卯月有好转记录",jade]].map(q=>'<circle cx="'+q[0]+'" cy="91" r="8" fill="'+q[3]+'"/>'+t(q[0],46,q[1],18,q[3],700)+t(q[0],130,q[2],12,ink)).join("")+
   t(360,182,"课堂案例时间线 · 非病程预测",12,muted));
  case "five-steps":return svg(340,
   [[1,"立主","先天优势"],[2,"划分功能区","明确门、主、灶及空间用途"],[3,"三场论断","大场、小场、人场；判断应期"],[4,"调理","按磁场与诉求调整"],[5,"补房气、化煞","补足空间，处理不利位置"]].map((q,i)=>card(95,8+i*65,530,49,"0"+q[0]+"  "+q[1],q[2],i===4?gold:jade)+(i<4?a(360,57+i*65,360,72+i*65):"")).join(""));
  case "seek-auspicious":return svg(205,
   card(20,18,200,78,"立主","找到先天优势",jade)+a(220,57,248,57)+
   card(250,18,200,78,"加强吉星","清理、整洁、同频共振",gold)+a(450,57,478,57)+
   card(480,18,220,78,"发挥吉位","让吉星力量更充分",blue)+
   r(80,125,560,52,gold,.08)+t(360,147,"童子功：加强吉星 · 气场调和 · 同频共振",15,ink,700)+t(360,166,"人场同时以内练、练气、调整心态",11,muted));
  case "three-fields":return svg(230,
   card(15,24,215,128,"大场","整体住宅 · 大太极",jade)+
   card(252,24,215,128,"小场","房间功能区 · 小太极",gold)+
   card(489,24,215,128,"人场","人事关系 · 心态与内练",blue)+
   t(122,181,"化解大场",12,jade,700)+t(360,181,"调和小场",12,gold,700)+t(597,181,"内练调和",12,blue,700)+
   t(360,215,"不同层次采用不同方法，不混为一谈",12,muted));
  case "leverage":return svg(194,
   r(22,18,676,54,jade,.12)+
   '<rect x="22" y="18" width="541" height="54" rx="8" fill="'+jade+'" fill-opacity=".28"/>'+
   '<rect x="563" y="18" width="135" height="54" rx="8" fill="'+gold+'" fill-opacity=".55"/>'+
   t(292,41,"大场 · 本气",15,jade,700)+t(292,61,"80%",16,jade,700)+
   t(630,41,"小场",13,gold,700)+t(630,61,"20%",16,gold,700)+
   '<path d="M55 130 L665 130" stroke="'+gold+'" stroke-width="4" stroke-linecap="round"/><path d="M360 130 L333 174 H387 Z" fill="#d6cbb5" stroke="'+muted+'"/>'+
   t(360,112,"关键小场引动整体能量",15,ink,700)+t(360,190,"二八定律 · 四两拨千斤（课堂理论权重）",11,muted));
  case "four-game":return flow([
   ["① 判断大场","先看住宅或工作空间的整体格局"],
   ["② 确定卦位","确认具体要使用和布置的位置"],
   ["③ 找到制化磁场","找到能够制约或调和大场的磁场"],
   ["④ 设计小场","门、主位、功能与物品相互配合"],
   ["⑤ 天地人同频","调和五行能量，不是简单借财"]
  ]);
  case "make-steps":return flow([
   ["① 找出大场","在无人状态下判断空间的先天本色"],
   ["② 确定卦位","找到大场中需要处理的具体卦位"],
   ["③ 小场内制化","在小场对应卦位做出克制大场的磁场"]
  ]);
  case "work-scenes":return svg(232,
   card(14,18,215,78,"个体（商场）","门",jade)+
   card(252,18,215,78,"办公室","工作场景",gold)+
   card(490,18,215,78,"居家办公","先看整体房气",blue)+
   r(72,126,576,74,red,.06)+
   t(360,155,"大场能量充足 → 再做小场",18,red,700)+
   t(360,180,"大场基础不足时，课堂认为不能直接做局",12,muted));
  case "ghost-a":return svg(282,
   card(18,18,205,70,"家宅大场","大门在巽 · 五鬼位在坤",red)+
   card(252,18,205,70,"工作室小场","按艮卦处理 · 开西南门",gold)+
   card(486,18,216,70,"小场使用","门色融入墙面 · 隐形处理",jade)+
   a(223,53,250,53)+a(457,53,484,53)+
   r(45,126,630,118,blue,.06)+
   card(70,148,170,70,"艮位立主","人在此坐 · 放收银台",blue)+
   card(275,148,170,70,"保持独立","工作室不随意开放",gold)+
   card(480,148,170,70,"减少干扰","孩子、宠物不进入",red)+
   t(360,270,"示意图只表达课堂关系，不代表完整户型九宫定位",11,muted));
  case "ghost-b":return flow([
   ["原有条件","原本开西北门，无法重新开门"],
   ["处理原门","课堂提出把原门做成隐形门"],
   ["正南建立主位","开南窗，在正南立主、安排人坐"],
   ["调整能量之根","课堂认为正南可调整为伏位"],
   ["同步处理副作用","加强艮位，并化解人在绝命位置使用的问题"]
  ]);
  case "four-types":return svg(270,
   card(14,18,335,94,"大绝命 → 小天医","催官正缘局 · 奇门",jade)+
   card(371,18,335,94,"大六煞 → 小延年","文昌印禄局 · 五鬼运财局 · 金锁",gold)+
   card(14,126,335,94,"大五鬼 → 小生气","五鬼运财局 · 戒瘾/赌博 · 金锁",red)+
   card(371,126,335,94,"大祸害 → 小伏位","子孙贵人局 · 未验证",blue)+
   t(360,250,"正缘与大桃花有区别；四组对应按课件记录",11,muted));
  default:return "";
 }
}

async function renderLesson13(){
 const body=document.querySelector("#detailBody");
 const escText=(v)=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const inline=(v)=>escText(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
 const cells=(line)=>line.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 const rule=(line)=>/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
 body.innerHTML="<div class='detailcat'>课程档案 · 第十三课</div><h1>第十三课｜化解方法、三场运用与四局制化</h1><p>正在读取第十三课课堂资料……</p>";
 try{
  const res=await fetch("./courses/lesson13-notes.md?v=20261203-v3");
  if(!res.ok)throw new Error("课堂笔记读取失败，状态码："+res.status);
  const lines=(await res.text()).replaceAll("\r","").split("\n");
  const parts=[];let current=null,html="",list=[];
  const flush=()=>{if(list.length){html+="<ul>"+list.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>";list=[];}};
  for(let i=0;i<lines.length;i++){
   const line=lines[i];
   if(line.startsWith("## ")){flush();if(current)current.html=html;current={title:line.slice(3).trim(),html:""};parts.push(current);html="";continue;}
   if(!current)continue;
   const figure=line.match(/^@图 ([a-z-]+) \| (.+)$/);
   if(figure){flush();const graphic=lesson13Diagram(figure[1]);if(!graphic)throw new Error("图解缺失："+figure[1]);html+="<figure class='lesson10-figure' style='margin:18px auto'><div style='max-width:720px;margin:auto'>"+graphic+"</div><figcaption>"+escText(figure[2])+"</figcaption></figure>";continue;}
   if(line.startsWith("### ")){flush();html+="<h4>"+inline(line.slice(4).trim())+"</h4>";continue;}
   if(line.trim().startsWith("|")&&i+1<lines.length&&rule(lines[i+1])){
    flush();const heads=cells(line);i+=2;const rows=[];
    while(i<lines.length&&lines[i].trim().startsWith("|")){rows.push(cells(lines[i]));i++;}
    i--;html+="<div class='lesson03-table-wrap'><table class='lesson03-table'><thead><tr>"+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(row=>"<tr>"+heads.map((_,j)=>"<td>"+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";continue;
   }
   if(/^\s*[-*]\s+/.test(line)){list.push(line.replace(/^\s*[-*]\s+/,"").trim());continue;}
   if(!line.trim()){flush();continue;}
   flush();if(line.startsWith("> "))html+="<blockquote><p>"+inline(line.slice(2))+"</p></blockquote>";else if(!line.startsWith("# "))html+="<p>"+inline(line.trim())+"</p>";
  }
  flush();if(current)current.html=html;
  if(!parts.length)throw new Error("没有识别到章节标题");
  const nav=parts.map((p,i)=>"<button type='button' data-lesson13-part='"+i+"'><b>"+String(i+1).padStart(2,"0")+"</b><span>"+escText(p.title)+"</span></button>").join("");
  const content=parts.map((p,i)=>"<details class='lesson-part' id='lesson13-part-"+i+"'><summary><span class='lesson-part-title'>"+escText(p.title)+"</span><span class='lesson-part-summary'>第"+(i+1)+"部分</span></summary><div class='lesson-part-body reader-text'>"+p.html+"</div></details>").join("");
  body.innerHTML="<div class='detailcat'>课程档案 · 第十三课</div><h1>第十三课｜化解方法、三场运用与四局制化</h1><div class='summary'>从实际案例学习补房气、断应期、风水五大步骤、趋吉避凶与三场化解；补全做局三步法、A开小场门/B造门及四组大场与小场对应关系。正文按章节展开，配有原创知识图解。</div><section class='lesson-framework'><h2>本课知识章节（"+parts.length+"部分）</h2><nav class='lesson03-map-grid'>"+nav+"</nav><div class='lesson-parts'>"+content+"</div></section><div class='source'>资料来源：用户提供的第十三课听课笔记。课堂原记、整理归纳与待核事项分层呈现；原创图解用于辅助理解，不代表真实户型测绘或现实事件预测。</div>";
  body.querySelector(".lesson-part")?.setAttribute("open","");
  body.querySelectorAll("[data-lesson13-part]").forEach(button=>button.addEventListener("click",()=>{const target=document.getElementById("lesson13-part-"+button.dataset.lesson13Part);if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});}}));
 }catch(e){body.innerHTML="<div class='detailcat'>课程档案 · 第十三课</div><h1>第十三课｜化解方法、三场运用与四局制化</h1><p>课程资料加载失败："+escText(e.message)+"</p>";}
}
