function lesson15Diagram(key){
 const e=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const tx=(x,y,s,size=13,color="#315b45",anchor="middle",weight=600)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'" font-weight="'+weight+'" font-family="Microsoft YaHei, PingFang SC, sans-serif">'+e(s)+'</text>';
 const rr=(x,y,w,h,fill="#e7ede2",stroke="#819480",rx=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
 const ln=(x1,y1,x2,y2,color="#8b9c8c",width=2,dash="")=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="'+width+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const pg=(points,fill="#b99b62",stroke="none")=>'<polygon points="'+points+'" fill="'+fill+'" stroke="'+stroke+'"/>';
 const path=(d,color="#b99b62",width=2,dash="")=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const svg=(h,body)=>'<svg class="l15-svg" viewBox="0 0 360 '+h+'" role="img" aria-label="第十五课课堂知识示意图" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
 const house=(x,y,w=64,h=58)=>rr(x,y,w,h,"#f4eee0","#9d8b69",3)+pg((x-7)+','+(y+4)+' '+(x+w/2)+','+(y-24)+' '+(x+w+7)+','+(y+4),"#d5c39e","#9d8b69")+rr(x+w/2-9,y+h-20,18,20,"#b99b62","#947b58",2);
 switch(key){
 case "sequence":{
  const labels=[["看形","辨认外部形态"],["看向","是否正对住宅"],["看影响","是否可能影响到你"],["先避凶","优先减少直接冲向"],["再化煞","再选对应方法"]];
  let out='';
  labels.forEach((v,i)=>{const x=7+i*72;out+=rr(x,37,65,102,i===3?"#f4eee0":"#edf2eb",i===3?"#d9c69e":"#bdcec2",7)+tx(x+32,67,String(i+1).padStart(2,"0"),11,"#a58b59")+tx(x+32,91,v[0],15,i===3?"#8a6330":"#315b45")+tx(x+32,116,v[1],8,"#667064");if(i<4)out+=tx(x+69,91,"›",23,"#b99b62");});
  return svg(175,tx(180,20,"本课判断次序",13,"#92784b")+out+tx(180,164,"能先避开，再讨论化解；不把同一物件套用到所有情况",11,"#6d7468"));
 }
 case "four-symbols":{
  let out=rr(43,22,274,177,"#faf8f1","#aeb9a8",8)+rr(118,72,124,77,"#e9eee5","#b9c5b7",5);
  out+=tx(180,48,"玄武 · 后方",14,"#4c657c")+tx(180,113,"住宅 / 中宫",15);
  out+=rr(50,76,61,72,"#e7eee3","#a9bda7",5)+tx(80,101,"青龙",13)+tx(80,122,"左辅",12,"#557b5d");
  out+=rr(249,76,61,72,"#e9eff2","#b9c8d1",5)+tx(280,101,"白虎",13,"#4c657c")+tx(280,122,"右弼",12,"#4c657c");
  out+=tx(180,185,"门口",13,"#92784b")+ln(180,169,180,151,"#b99b62",2)+pg("174,156 186,156 180,148","#b99b62");
  out+=tx(80,166,"绿植",10,"#557b5d")+tx(280,166,"水景",10,"#4c7891");
  return svg(218,out);
 }
 case "tian-sha":{
  let out=rr(28,47,91,130,"#dce5e8","#879eaa",4)+rr(139,28,82,149,"#e8e2d7","#a99a7c",4);
  for(let i=0;i<4;i++){out+=ln(37,76+i*23,109,76+i*23,"#b5c3c8",1)+ln(148,60+i*25,212,60+i*25,"#c8bda8",1);}
  out+=tx(73,35,"高楼 A",12,"#557184")+tx(180,17,"高楼 B",12,"#8a7554");
  out+=path("M121 82 L135 82 L135 143 L121 143","#a05b49",3)+tx(128,161,"狭长空隙",10,"#a05b49");
  out+=path("M128 110 C170 110 203 110 249 110","#a05b49",3)+pg("246,104 260,110 246,116","#a05b49");
  out+=house(274,92,51,58)+tx(300,181,"住宅",12);
  return svg(205,out);
 }
 case "road":{
  let out=rr(116,4,128,200,"#e7e6df","#c8c4b8",3)+ln(180,9,180,200,"#fffdf7",2,"10 9");
  out+=ln(128,8,128,199,"#c6c1b5",1)+ln(232,8,232,199,"#c6c1b5",1);
  out+=pg("170,27 190,27 180,9","#b99b62")+pg("170,177 190,177 180,196","#b99b62");
  out+=house(146,141,68,56)+tx(180,216,"道路直线指向住宅",12,"#8a6330");
  return svg(230,out);
 }
 case "corner":{
  let out=rr(25,27,110,142,"#e1e7e5","#93a39b",3)+tx(80,51,"邻近建筑",12);
  out+=pg("135,27 135,88 190,27","#d2c1a1","#9d8b69")+path("M181 40 L252 105 L181 105","#a05b49",2)+pg("246,98 260,108 244,112","#a05b49");
  out+=house(270,94,55,60)+tx(298,177,"住宅",12)+tx(207,28,"尖角朝向",11,"#a05b49");
  return svg(210,out);
 }
 case "eaves":{
  let out=rr(25,65,120,115,"#e1e7e5","#93a39b",3)+rr(47,90,33,44,"#f8f5ec","#b9c5b7",2);
  out+=pg("10,65 87,18 173,65 145,65 87,38 38,65","#bba982","#927c56");
  out+=path("M164 59 L232 93","#a05b49",3)+pg("227,86 242,99 225,100","#a05b49");
  out+=house(270,95,55,58)+tx(298,177,"住宅",12)+tx(87,196,"屋檐 / 屋角",12,"#8a7554");
  return svg(215,out);
 }
 case "reflection":{
  let out=rr(25,26,95,158,"#dce9ed","#8da9b5",4)+tx(72,48,"玻璃墙面",12,"#4c7184");
  for(let i=0;i<5;i++)out+=ln(40+i*16,60,40+i*16,170,"#aec7d1",1);
  out+=path("M122 55 L193 77 L122 98 M122 104 L205 126 L122 148","#c49a4c",2.5);
  out+=pg("196,69 210,82 194,84","#c49a4c")+pg("198,118 213,130 196,132","#c49a4c");
  out+=house(270,89,55,58)+rr(281,105,15,18,"#d5e3e8","#8da9b5",2)+tx(298,176,"住宅窗户",11);
  out+=tx(180,31,"反射光线",11,"#9a7942");
  return svg(210,out);
 }
 case "broken":{
  let out=rr(26,26,112,156,"#e4e8e2","#98a89b",3)+rr(73,78,65,61,"#535b54","#424942",2);
  out+=tx(82,53,"建筑墙面",12)+tx(105,112,"开口",13,"#f4eee0");
  out+=path("M140 109 C178 109 208 109 251 109","#a05b49",3)+pg("247,102 261,109 247,116","#a05b49");
  out+=house(272,91,53,58)+tx(298,174,"住宅",12);
  return svg(205,out);
 }
 case "electromagnetic":{
  let out=path("M70 179 L112 35 L154 179 M87 120 H137 M96 88 H128 M104 59 H120","#7e8f84",3);
  out+=ln(112,35,112,14,"#7e8f84",3)+ln(82,179,142,179,"#7e8f84",3);
  out+=path("M127 46 Q172 78 127 111 M140 31 Q203 78 140 126","#7b9aa7",2,"5 5");
  out+=path("M153 45 Q194 78 153 111 M166 31 Q224 78 166 126","#7b9aa7",2,"5 5");
  out+=house(263,103,60,60)+tx(112,199,"电塔 / 信号塔",12,"#557184")+tx(293,181,"住宅",12);
  return svg(220,out);
 }
 case "construction":{
  let out=ln(12,158,348,158,"#9a8d73",3)+path("M12 164 Q80 150 142 166 T270 163 T348 165","#b5a58a",2);
  out+=rr(33,111,92,40,"#d8c59b","#a58b64",5)+rr(45,89,38,25,"#e4d7bd","#a58b64",3);
  out+=path("M118 114 L151 78 L183 94 L166 112","#a58b64",5)+path("M182 94 L207 121 L190 126","#a58b64",5);
  out+=rr(183,150,45,15,"#d6c4a4","#a58b64",2)+path("M195 150 L204 132 L220 132 L228 150","#a58b64",3);
  out+=house(268,83,55,58)+tx(79,184,"施工 / 开挖",12,"#8a7554")+tx(294,162,"住宅",12);
  out+=path("M232 118 Q248 105 258 118 M232 130 Q248 117 258 130","#a05b49",1.5);
  return svg(210,out);
 }
 case "beam":{
  let out=rr(18,18,324,177,"#faf8f1","#cfc4ad",5)+ln(30,45,330,45,"#a89b83",3);
  out+=rr(90,43,180,18,"#b99b62","#947b58",2)+tx(180,34,"横梁",11,"#8a6330");
  out+=path("M115 67 V109 M180 67 V109 M245 67 V109","#a05b49",2)+pg("109,104 121,104 115,116","#a05b49")+pg("174,104 186,104 180,116","#a05b49")+pg("239,104 251,104 245,116","#a05b49");
  out+=rr(75,139,210,25,"#e5e9e1","#aeb9a8",5)+rr(90,123,180,18,"#d8dfd4","#aeb9a8",5)+tx(180,181,"室内活动 / 休息空间",12);
  out+=tx(180,211,"课件示意：梁体两侧各标注一个小玉葫芦",10,"#8a7554");
  return svg(225,out);
 }
 case "objects":{
  const data=[["麟","麒麟","无形之力","#edf2eb","#bdcec2"],["狮","狮子","对抗有形之煞","#f7eeea","#e0beb4"],["象","大象","收摄有形之气","#edf1f5","#bccbd8"],["镜","八卦镜","反射","#f4eee0","#d9c69e"],["葫","葫芦","收","#edf2eb","#bdcec2"],["镇","山海镇","稳","#f4eee0","#d9c69e"]];
  return '<div class="l15-object-grid">'+data.map(d=>'<div class="l15-object-card" style="background:'+d[3]+';border-color:'+d[4]+'"><b>'+d[0]+'</b><strong>'+d[1]+'</strong><span>'+d[2]+'</span></div>').join("")+'</div>';
 }
 default:return "";
 }
}
async function renderLesson15(){
 const body=document.querySelector("#detailBody");
 const escText=(v)=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const inline=(v)=>escText(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
 const cells=(line)=>line.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 const rule=(line)=>/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
 const shapeTitles=["四象无理","天斩煞","路冲煞","角煞","飞檐煞","反光煞","破口煞","电磁煞","动土煞","房梁煞"];
 const shapeSubs=["门口四象与左右辅弼","两楼之间的狭长空隙","道路直线指向住宅","建筑尖角朝向住宅","屋檐、屋角朝向住宅","玻璃反射光线","阴暗开口、缺口","电塔、信号塔、变电站","地铁、修路、打井等","横梁位于室内空间上方"];
 body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><h1>第十五课｜化煞：先避凶，再化煞</h1><p>正在读取第十五课课堂资料……</p>";
 try{
  const res=await fetch("./courses/lesson15-notes.md?v=20261205-v2");
  if(!res.ok)throw new Error("课堂笔记读取失败，状态码："+res.status);
  const lines=(await res.text()).replaceAll("\r","").split("\n");
  const parts=[];let current=null,html="",list=[],ordered=[];
  const flush=()=>{
   if(list.length){html+="<ul>"+list.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>";list=[];}
   if(ordered.length){html+="<ol>"+ordered.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ol>";ordered=[];}
  };
  for(let i=0;i<lines.length;i++){
   const line=lines[i];
   if(line.startsWith("## ")){flush();if(current)current.html=html;current={title:line.slice(3).trim(),html:""};parts.push(current);html="";continue;}
   if(!current)continue;
   const figure=line.match(/^@图 ([a-z-]+) \| (.+)$/);
   if(figure){
    flush();const graphic=lesson15Diagram(figure[1]);
    if(!graphic)throw new Error("图解缺失："+figure[1]);
    html+="<figure class='lesson10-figure l13-figure l15-figure'><div class='l13-graphic-wrap'>"+graphic+"</div><figcaption>"+escText(figure[2])+"</figcaption></figure>";
    continue;
   }
   if(line.startsWith("### ")){
    flush();const title=line.slice(4).trim();const shapeNo=shapeTitles.findIndex(x=>title.includes(x));
    const id=shapeNo>=0?" id='lesson15-shape-"+shapeNo+"'":"";
    const label=shapeNo>=0?"<span class='l15-shape-badge'>"+String(shapeNo+1).padStart(2,"0")+"</span>":"";
    html+="<h4"+id+" class='"+(shapeNo>=0?"l15-shape-heading":"")+"'>"+label+inline(title)+"</h4>";
    continue;
   }
   if(line.trim().startsWith("|")&&i+1<lines.length&&rule(lines[i+1])){
    flush();const heads=cells(line);i+=2;const rows=[];
    while(i<lines.length&&lines[i].trim().startsWith("|")){rows.push(cells(lines[i]));i++;}
    i--;html+="<div class='lesson03-table-wrap l13-table-wrap'><table class='lesson03-table l13-table' data-cols='"+heads.length+"'><thead><tr>"+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(row=>"<tr>"+heads.map((_,j)=>"<td data-label=\""+escText(heads[j])+"\">"+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";
    continue;
   }
   if(/^\s*[-*]\s+/.test(line)){ordered.length&&flush();list.push(line.replace(/^\s*[-*]\s+/,"").trim());continue;}
   if(/^\s*\d+\.\s+/.test(line)){list.length&&flush();ordered.push(line.replace(/^\s*\d+\.\s+/,"").trim());continue;}
   if(!line.trim()){flush();continue;}
   flush();
   if(line.startsWith("> "))html+="<blockquote><p>"+inline(line.slice(2))+"</p></blockquote>";
   else if(line.trim()==="---")html+="<hr>";
   else if(!line.startsWith("# "))html+="<p>"+inline(line.trim())+"</p>";
  }
  flush();if(current)current.html=html;
  if(!parts.length)throw new Error("没有识别到章节标题");
  const nav=parts.map((p,i)=>"<button type='button' data-lesson15-part='"+i+"'><b>"+String(i+1).padStart(2,"0")+"</b><span>"+escText(p.title)+"</span></button>").join("");
  const quick=[["先避凶，再化煞","先判断影响，再选择处理方式",0],["十类形煞图解","从四象格局到房梁煞",2],["化煞物件象意","麒麟、狮子、大象、八卦镜等",3],["本课判断流程","看形、看向、看影响、再处理",4]].map(q=>"<button type='button' data-lesson15-part='"+q[2]+"'><strong>"+q[0]+"</strong><span>"+q[1]+"</span></button>").join("");
  const shapeIndex=shapeTitles.map((title,i)=>"<button type='button' data-lesson15-shape='"+i+"'><b>"+String(i+1).padStart(2,"0")+"</b><strong>"+title+"</strong><small>"+shapeSubs[i]+"</small></button>").join("");
  const content=parts.map((p,i)=>"<details class='lesson-part' id='lesson15-part-"+i+"'><summary><span class='lesson-part-title'>"+escText(p.title)+"</span><span class='lesson-part-summary'>第"+(i+1)+"部分</span></summary><div class='lesson-part-body reader-text l13-reader'>"+p.html+"</div></details>").join("");
  body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><div class='l15-hero'><div><div class='l15-hero-kicker'>COURSE ARCHIVE · LESSON 15</div><h1>化煞：先避凶，再化煞</h1><p>先辨形势，再看指向；先判断是否真正影响住宅，再讨论如何处理。</p><blockquote>形煞物倒下，看能不能影响到你。</blockquote><div class='l15-hero-tags'><span>四象格局</span><span>十类形煞</span><span>物件象意</span></div></div><div class='l15-hero-mark'><span>形</span><small>先识其形<br>再论其势</small></div></div><div class='summary'>本课围绕外部形态、住宅朝向与化煞次序展开。以下按课堂笔记及课件截图整理；图解为辅助理解的结构示意，不替代原始课件。</div><section class='lesson-framework'><h2>三个重点复习入口</h2><nav class='l15-quick'>"+quick+"</nav><h2>十类形煞 · 图解索引</h2><nav class='l15-shape-index'>"+shapeIndex+"</nav><h2>本课知识章节（"+parts.length+"部分）</h2><nav class='lesson03-map-grid'>"+nav+"</nav><div class='lesson-parts'>"+content+"</div></section><div class='source'>资料来源：本轮用户提供的第十五课课件截图。按可辨认内容整理；未在截图中明确出现的化解方法、距离阈值及问答不作推测补全。图解为原创学习示意，并非原课件复刻。传统风水象意不替代建筑安全、环境检测或医疗判断。</div>";
  body.querySelector(".lesson-part")?.setAttribute("open","");
  body.querySelectorAll("[data-lesson15-part]").forEach(button=>button.addEventListener("click",()=>{
   const target=document.getElementById("lesson15-part-"+button.dataset.lesson15Part);
   if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});}
  }));
  body.querySelectorAll("[data-lesson15-shape]").forEach(button=>button.addEventListener("click",()=>{
   const part=document.getElementById("lesson15-part-2");
   const target=document.getElementById("lesson15-shape-"+button.dataset.lesson15Shape);
   if(part)part.open=true;
   if(target){target.scrollIntoView({behavior:"smooth",block:"start"});}
  }));
 }catch(e){body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><h1>第十五课｜化煞：先避凶，再化煞</h1><p>课程资料加载失败："+escText(e.message)+"</p>";}
}
