function lesson13Diagram(key){
 const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const card=(q)=>'<div class="l13-diagram-card l13-tone-'+(q[2]||"jade")+'"><div class="l13-diagram-title">'+esc(q[0])+'</div><div class="l13-diagram-sub">'+esc(q[1])+'</div></div>';
 const group=(items,kind="grid",note="")=>'<div class="l13-diagram l13-'+kind+'">'+items.map((q,j)=>card(q)+(kind==="flow"&&j<items.length-1?'<div class="l13-arrow" aria-hidden="true">↓</div>':"")).join("")+(note?'<div class="l13-diagram-note">'+esc(note)+'</div>':"")+'</div>';
 switch(key){
 case "overview":return group([
 ["案例复盘","绝命卧室 · 缺坤 · 补房气","red"],
 ["五大步骤","立主 · 分区 · 三场 · 调理 · 化煞"],
 ["趋吉避凶","加强吉星 · 三场分层处理","gold"],
 ["三场原则","大场化解 · 小场调和 · 人场内练","blue"],
 ["四局制化","四组大场磁场与小场磁场对应","gold"]
 ],"grid","先看整体，再定局部；先趋吉，再避凶");
 case "case-flow":return group([
 ["① 看住宅大场","缺坤位；课堂判断为根不稳、房气不足"],
 ["② 看卧室与门","卧室在震☳，门开兑☱；课堂判断绝命卧室","gold"],
 ["③ 看制化关系","案例中提到天医欺绝命，坤位作为天医位"],
 ["④ 看小场布置","正东天医位有葫芦，但杂物、衣物较多","gold"],
 ["⑤ 补房气与调理","整理天医位、补坤位，形成可使用的空间"]
 ],"flow");
 case "fill-kun":return group([
 ["① 清理缺位","封上坤位，清理杂物","red"],
 ["② 空间补足","玻璃阳光房，保持整洁","gold"],
 ["③ 功能落地","小茶桌、休息躺椅"]
 ],"flow","补坤卦 · 补房气：让空间完整、整洁、可停留");
 case "case-timeline":return group([
 ["夏末","问题出现","red"],
 ["酉月","课堂记录：最严重","red"],
 ["次年春","寅、卯月有好转记录"]
 ],"flow","课堂案例时间线 · 非病程预测");
 case "five-steps":return group([
 ["01 立主","先天优势"],
 ["02 划分功能区","明确门、主、灶及空间用途","gold"],
 ["03 三场论断","大场、小场、人场；判断应期"],
 ["04 调理","按磁场与诉求调整","gold"],
 ["05 补房气、化煞","补足空间，处理不利位置"]
 ],"flow");
 case "seek-auspicious":return group([
 ["① 立主","找到先天优势"],
 ["② 加强吉星","清理、整洁、同频共振","gold"],
 ["③ 发挥吉位","让吉星力量更充分","blue"]
 ],"flow","童子功：加强吉星、气场调和、同频共振。人场同时以内练、练气、调整心态。");
 case "three-fields":return group([
 ["大场｜化解大场","整体住宅 · 大太极"],
 ["小场｜调和小场","房间功能区 · 小太极","gold"],
 ["人场｜内练调和","人事关系 · 心态与内练","blue"]
 ],"grid","不同层次采用不同方法，不混为一谈");
 case "leverage":return '<div class="l13-diagram l13-flow"><div class="l13-ratio"><div><strong>80%</strong><span>大场 · 本气</span></div><div><strong>20%</strong><span>小场</span></div></div><div class="l13-ratio-bar" aria-hidden="true"><span></span><span></span></div>'+card(["关键小场引动整体能量","二八定律 · 四两拨千斤（课堂理论权重）","gold"])+'</div>';
 case "four-game":return group([
 ["① 判断大场","先看住宅或工作空间的整体格局"],
 ["② 确定卦位","确认具体要使用和布置的位置","gold"],
 ["③ 找到制化磁场","找到能够制约或调和大场的磁场"],
 ["④ 设计小场","门、主位、功能与物品相互配合","gold"],
 ["⑤ 天地人同频","调和五行能量，不是简单借财"]
 ],"flow");
 case "make-steps":return group([
 ["① 找出大场","在无人状态下判断空间的先天本色"],
 ["② 确定卦位","找到大场中需要处理的具体卦位","gold"],
 ["③ 小场内制化","在小场对应卦位做出克制大场的磁场"]
 ],"flow");
 case "work-scenes":return group([
 ["个体（商场）","门"],
 ["办公室","工作场景","gold"],
 ["居家办公","先看整体房气","blue"],
 ["大场能量充足 → 再做小场","大场基础不足时，课堂认为不能直接做局","red"]
 ],"grid");
 case "ghost-a":return group([
 ["家宅大场","大门在巽 · 五鬼位在坤","red"],
 ["工作室小场","按艮卦处理 · 开西南门","gold"],
 ["小场使用","门色融入墙面 · 隐形处理"],
 ["艮位立主","人在此坐 · 放收银台","blue"],
 ["保持独立","工作室不随意开放","gold"],
 ["减少干扰","孩子、宠物不进入","red"]
 ],"flow","示意图只表达课堂关系，不代表完整户型九宫定位");
 case "ghost-b":return group([
 ["原有条件","原本开西北门，无法重新开门"],
 ["处理原门","课堂提出把原门做成隐形门","gold"],
 ["正南建立主位","开南窗，在正南立主、安排人坐"],
 ["调整能量之根","课堂认为正南可调整为伏位","gold"],
 ["同步处理副作用","加强艮位，并化解人在绝命位置使用的问题"]
 ],"flow");
 case "four-types":return group([
 ["大绝命 → 小天医","催官正缘局 · 奇门"],
 ["大六煞 → 小延年","文昌印禄局 · 五鬼运财局 · 金锁","gold"],
 ["大五鬼 → 小生气","五鬼运财局 · 戒瘾/赌博 · 金锁","red"],
 ["大祸害 → 小伏位","子孙贵人局 · 未验证","blue"]
 ],"grid","正缘与大桃花有区别；四组对应按课件记录");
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
   if(figure){flush();const graphic=lesson13Diagram(figure[1]);if(!graphic)throw new Error("图解缺失："+figure[1]);html+="<figure class='lesson10-figure l13-figure'><div class='l13-graphic-wrap'>"+graphic+"</div><figcaption>"+escText(figure[2])+"</figcaption></figure>";continue;}
   if(line.startsWith("### ")){flush();html+="<h4>"+inline(line.slice(4).trim())+"</h4>";continue;}
   if(line.trim().startsWith("|")&&i+1<lines.length&&rule(lines[i+1])){
    flush();const heads=cells(line);i+=2;const rows=[];
    while(i<lines.length&&lines[i].trim().startsWith("|")){rows.push(cells(lines[i]));i++;}
    i--;html+="<div class='lesson03-table-wrap l13-table-wrap'><table class='lesson03-table l13-table' data-cols='"+heads.length+"'><thead><tr>"+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(row=>"<tr>"+heads.map((_,j)=>"<td data-label=\""+escText(heads[j])+"\">"+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";continue;
   }
   if(/^\s*[-*]\s+/.test(line)){list.push(line.replace(/^\s*[-*]\s+/,"").trim());continue;}
   if(!line.trim()){flush();continue;}
   flush();if(line.startsWith("> "))html+="<blockquote><p>"+inline(line.slice(2))+"</p></blockquote>";else if(!line.startsWith("# "))html+="<p>"+inline(line.trim())+"</p>";
  }
  flush();if(current)current.html=html;
  if(!parts.length)throw new Error("没有识别到章节标题");
  const nav=parts.map((p,i)=>"<button type='button' data-lesson13-part='"+i+"'><b>"+String(i+1).padStart(2,"0")+"</b><span>"+escText(p.title)+"</span></button>").join("");
  const content=parts.map((p,i)=>"<details class='lesson-part' id='lesson13-part-"+i+"'><summary><span class='lesson-part-title'>"+escText(p.title)+"</span><span class='lesson-part-summary'>第"+(i+1)+"部分</span></summary><div class='lesson-part-body reader-text l13-reader'>"+p.html+"</div></details>").join("");
  body.innerHTML="<div class='detailcat'>课程档案 · 第十三课</div><h1>第十三课｜化解方法、三场运用与四局制化</h1><div class='summary'>从实际案例学习补房气、断应期、风水五大步骤、趋吉避凶与三场化解；补全做局三步法、A开小场门/B造门及四组大场与小场对应关系。正文按章节展开，配有原创知识图解。</div><section class='lesson-framework'><h2>本课知识章节（"+parts.length+"部分）</h2><nav class='lesson03-map-grid'>"+nav+"</nav><div class='lesson-parts'>"+content+"</div></section><div class='source'>资料来源：用户提供的第十三课听课笔记。课堂原记、整理归纳与待核事项分层呈现；原创图解用于辅助理解，不代表真实户型测绘或现实事件预测。</div>";
  body.querySelector(".lesson-part")?.setAttribute("open","");
  body.querySelectorAll("[data-lesson13-part]").forEach(button=>button.addEventListener("click",()=>{const target=document.getElementById("lesson13-part-"+button.dataset.lesson13Part);if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});}}));
 }catch(e){body.innerHTML="<div class='detailcat'>课程档案 · 第十三课</div><h1>第十三课｜化解方法、三场运用与四局制化</h1><p>课程资料加载失败："+escText(e.message)+"</p>";}
}
