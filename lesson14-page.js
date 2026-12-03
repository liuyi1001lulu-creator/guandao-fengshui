function lesson14Diagram(key){
 const e=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const c=(a,b,t="jade")=>'<div class="l13-diagram-card l13-tone-'+t+'"><div class="l13-diagram-title">'+e(a)+'</div><div class="l13-diagram-sub">'+e(b)+'</div></div>';
 const g=(items,flow=false)=>'<div class="l13-diagram '+(flow?'l13-flow':'l13-grid')+'">'+items.map((x,j)=>c(...x)+(flow&&j<items.length-1?'<div class="l13-arrow" aria-hidden="true">↓</div>':'')).join('')+'</div>';
 const grid=items=>'<div class="l14-nine">'+items.map(x=>'<div class="'+(["祸害","绝命","五鬼","六煞"].includes(x)?'l14-bad':'')+'">'+e(x)+'</div>').join('')+'</div>';
 const pic=(h,s)=>'<svg class="l14-svg" viewBox="0 0 320 '+h+'" role="img" aria-label="课堂关系示意图" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 const rect=(x,y,w,h,fill="#e7ede2",stroke="#819480")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
 const label=(x,y,s,size=15,color="#315b45")=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="middle" font-weight="600">'+e(s)+'</text>';
 const path=(d,color="#9d8655",width=2)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'"/>';
 switch(key){
 case "steps":return g([["01 立主","定太极点、缺角、大四方、定门、定磁场"],["02 功能区","门、主、灶","gold"],["03 论断","气质、文化、方式、盈利手段、应期"],["04 化解","趋吉、避凶、次第而行、加强","gold"],["05 查缺补漏","房气、形煞、缺角、重要磁场"]],true);
 case "node":return pic(210,'<path d="M160 25 L36 180 H284 Z" fill="#e5ece0" stroke="#819480" stroke-width="2"/>'+label(160,23,"诉求",18)+label(36,201,"卦位",18)+label(284,201,"磁场",18)+path("M160 39 V127 M53 170 L160 127 L267 170")+rect(105,104,110,46,"#f8f5ec")+label(160,132,"灵魂节点",18));
 case "case-grid":return '<div class="l14-layout-title">大场九宫</div>'+grid(["祸害","绝命","延年","五鬼","天心","生气","天医","六煞","伏位"])+'<div class="l14-layout-title">实际功能区（课件相对排列）</div>'+pic(270,rect(12,12,115,130,"#e0e8ee")+rect(12,104,78,42,"#f0e7d9")+rect(12,146,78,42,"#e0e8ee")+rect(127,12,180,135,"#e7ede2")+rect(90,147,185,59,"#e7ede2")+rect(30,188,105,72,"#eee5bf")+rect(135,206,82,54,"#efe4d3")+rect(217,188,90,72,"#e7ede2")+label(68,70,"六煞",19)+label(51,130,"小天医",16)+label(51,173,"绝命",18)+label(217,98,"伏位",20)+label(82,231,"延年",19)+label(176,239,"祸害",18)+label(262,231,"生气",19));
 case "timing":return g([["相位：乾卦","戌、亥（2018、2019）"],["三合：祸害阴土","寅、午、戌","gold"],["共同指向戌年","2018年 · 戊戌"]],true);
 case "fish":return g([["正西庚金位","大型鱼缸，课堂取正西喜水"],["形煞与天心位","形如刀、占天心；不可只看局部","red"],["查缺补漏","兼顾缺角、形家、房气与金锁玉关"]],true);
 case "star-summary":return g([["伏位 · 根","能量来源、左辅右弼"],["天医 · 稳","神性、善良、稳","gold"],["生气 · 生","生机、流动、雅"],["延年 · 权","稳定、踏实、威严","gold"]]);
 case "fu":return pic(235,rect(115,10,90,205,"#e5d9c4","#a38b66")+rect(123,19,74,196,"#f1e9d9","#a38b66")+[84,236].map(x=>'<ellipse cx="'+x+'" cy="42" rx="9" ry="12" fill="#b59b62"/><ellipse cx="'+x+'" cy="27" rx="6" ry="8" fill="#b59b62"/>'+[0,1,2,3,4].map(j=>'<circle cx="'+x+'" cy="'+(83+j*9)+'" r="5" fill="#c9ad70" stroke="#9d8655"/>').join('')+path("M"+x+" 190 V149","#729365",3)+[0,1,2,3].map(j=>'<ellipse cx="'+(x+(j%2?10:-10))+'" cy="'+(157+j*10)+'" rx="15" ry="7" fill="#78996e"/>').join('')+rect(x-14,188,28,25,"#b9aa8d")).join('')+label(84,231,"左辅")+label(236,231,"右弼"))+g([["上层 · 神气","上丹田：葫芦、开光物品"],["中层 · 阳气","中丹田：五帝钱","gold"],["下层 · 生气","下丹田：绿植；强化、活跃"]],true);
 case "tian":return pic(210,rect(89,47,175,155,"#c4ae8c","#947b58")+Array.from({length:5},(_,j)=>rect(96,52+j*29,161,25,"#d5c3a8","#947b58")).join('')+'<path d="M147 19 Q175 10 203 19 L197 41 Q175 49 153 41Z" fill="#c9ab69" stroke="#987d47"/>'+[100,113,125,137,217,229,241,253].map(x=>'<circle cx="'+x+'" cy="40" r="5" fill="#c8a54e"/>').join('')+'<path d="M20 181 L26 143 L43 119 L58 138 L68 181 Z" fill="#839787" stroke="#647766"/>'+label(44,199,"泰山石",14)+label(175,13,"聚宝盆",14)+label(176,133,"五斗橱",17))+g([["力","五斗橱、泰山石"],["巧","聚宝盆、黄色水晶、八个金元宝","gold"]]);
 case "spiral":return pic(175,path("M160 82 C184 64 196 98 170 115 C128 142 91 103 115 63 C148 13 235 43 239 100 C245 164 144 181 86 129 C37 85 73 28 112 16","#78966d",4))+g([["生气降五鬼","生机、流动 → 制约多乱杂"]]);
 case "sheng":return pic(210,'<path d="M160 14 L20 155 H300Z" fill="#d9c68b" opacity=".25"/>'+rect(150,4,20,13,"#a79573")+'<circle cx="160" cy="68" r="42" fill="#e0d2a8" stroke="#a28b56"/><path d="M120 92 L145 59 L160 78 L180 46 L200 92Z" fill="#91a286"/>'+rect(25,151,270,12,"#bba687")+rect(39,163,9,43,"#bba687")+rect(272,163,9,43,"#bba687")+path("M68 146 V111","#73956a",3)+[0,1,2,3].map(j=>'<ellipse cx="'+(68+(j%2?12:-12))+'" cy="'+(110+j*8)+'" rx="15" ry="7" fill="#78996e"/>').join('')+rect(55,143,26,8,"#c5b69a")+rect(149,138,22,13,"#ac9059")+path("M160 138 V116")+rect(230,143,40,8,"#91aa88")+'<ellipse cx="248" cy="131" rx="18" ry="12" fill="#91aa88"/><circle cx="264" cy="121" r="8" fill="#91aa88"/>'+label(68,185,"绿植")+label(160,185,"香炉")+label(250,185,"玉麒麟"))+g([["力","灯、画、桌台或柜子"],["巧","绿植、香、麒麟、经文","gold"]]);
 case "fridge":return pic(220,rect(81,35,112,177,"#dce5df","#879a8c")+path("M81 105 H193 M96 82 H129 M96 125 H129","#879a8c",3)+rect(116,20,44,15,"#bdad8b")+[0,1,2,3,4].map(j=>'<ellipse cx="'+(110+j*14)+'" cy="'+(13+j%2*6)+'" rx="14" ry="8" fill="#78996e"/>').join('')+'<circle cx="176" cy="62" r="9" fill="#82ab99"/>'+rect(231,51,55,75,"#eee5d4")+label(259,81,"经文")+label(259,105,"静画")+label(137,178,"冰箱",19))+g([["力已具备","冰箱本身"],["生机＋净化","绿植、平安扣、画或经文","gold"]]);
 case "desk":return pic(205,rect(16,28,288,104,"#e5d9c4","#a38b66")+Array.from({length:5},(_,j)=>rect(32,42+j*13,51,10,j%2?"#b8a27c":"#8ca482")).join('')+rect(126,63,68,40,"#9eb6bc")+rect(118,105,84,9,"#c1c9c5")+'<circle cx="271" cy="60" r="13" fill="#77996c"/><circle cx="160" cy="150" r="15" fill="#afc4a6"/><path d="M128 181 Q128 153 160 153 Q192 153 192 181Z" fill="#b8cbb1"/>'+path("M16 194 H304","#8b8e81",5)+label(58,20,"左侧")+label(269,20,"右侧"))+g([["左侧 · 青龙宜高","书籍、重要物件"],["右侧 · 安静低一点","水培植物","gold"]]);
 case "create":return g([["① 明显区域划分","功能清晰，边界明确"],["② 巧之物件对准丹田","根据使用者位置对应","gold"],["③ 隔绝物接地","承担隔绝作用的底部不镂空"]],true);
 case "cabinet":return '<div class="l14-pair">'+pic(175,rect(52,7,216,155,"#c8b28f","#947b58")+rect(60,14,200,89,"#f8f5ec")+path("M60 43 H260 M60 73 H260 M127 14 V103 M193 14 V103","#947b58",4)+rect(60,109,200,46,"#bba687")+path("M160 109 V155","#947b58")+label(160,171,"下实、接地",17)) +pic(175,'<circle cx="160" cy="63" r="57" fill="none" stroke="#947b58" stroke-width="5"/>'+path("M103 43 H217 M103 81 H217 M135 15 V110 M184 15 V110","#947b58",4)+rect(86,122,148,9,"#bba687")+rect(94,131,8,30,"#bba687")+rect(218,131,8,30,"#bba687")+path("M75 145 H245","#a05b49")+label(160,171,"底部镂空",17,"#a05b49"))+'</div>'+g([["符合课件要求","下实上空，底部接地"],["不符合隔绝要求","底部镂空","red"]]);
 case "double":return pic(220,rect(12,12,296,196,"#f4efe5")+path("M100 12 V208 M12 112 H100 M100 155 H220 V208","#819480")+rect(177,12,131,106,"#e0ead9")+rect(188,23,108,83,"#d7c9ab")+path("M177 12 V109","#9d8655",6)+path("M177 118 H308","#819480",6)+rect(255,28,15,45,"#a58b66")+'<circle cx="283" cy="39" r="6" fill="#75966b"/><circle cx="283" cy="70" r="6" fill="#75966b"/>'+rect(278,92,17,16,"#b99c61")+label(150,32,"1米高",15)+label(222,75,"地毯")+label(169,137,"艮")+label(245,145,"双天医",17))+g([["大天医＋小天医","双天医"],["大天医＋小生气","双吉位","gold"]]);
 case "lock":return g([["① 建立新功能区","至少占对应九宫格宫位的1/3"],["② 独立的门","形成独立空间","gold"]],true);
 case "lock-plan":return pic(220,rect(14,18,292,184,"#f4efe5")+rect(14,18,46,37,"#e4c9bd","#a05b49")+rect(14,55,105,147,"#e0ead9")+rect(175,18,131,80,"#eee5d2")+rect(27,151,78,39,"#b8cbb1")+path("M264 202 H289","#f8f5ec",5)+label(39,12,"祸害",15,"#a05b49")+label(68,111,"大天医",18)+label(240,61,"延年",20)+label(215,154,"正常使用区",16)+label(276,217,"入口",13))+g([["祸害储物间","独立功能区"],["主要居住空间","大天医、延年"]]);
 case "recap":return g([["五大步骤","立主、功能区、论断、化解、查缺补漏"],["四吉星","伏位、天医、生气、延年","gold"],["造吉星","区域、丹田、接地"],["锁凶星","新功能区1/3、独立门","gold"]]);
 default:return "";
 }
}
async function renderLesson14(){
 const body=document.querySelector("#detailBody");
 const escText=(v)=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const inline=(v)=>escText(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
 const cells=(line)=>line.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 const rule=(line)=>/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
 body.innerHTML="<div class='detailcat'>课程档案 · 第十四课</div><h1>第十四课｜造吉星与锁凶星</h1><p>正在读取第十四课课堂资料……</p>";
 try{
  const res=await fetch("./courses/lesson14-notes.md?v=20261204-v1");
  if(!res.ok)throw new Error("课堂笔记读取失败，状态码："+res.status);
  const lines=(await res.text()).replaceAll("\r","").split("\n");
  const parts=[];let current=null,html="",list=[];
  const flush=()=>{if(list.length){html+="<ul>"+list.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>";list=[];}};
  for(let i=0;i<lines.length;i++){
   const line=lines[i];
   if(line.startsWith("## ")){flush();if(current)current.html=html;current={title:line.slice(3).trim(),html:""};parts.push(current);html="";continue;}
   if(!current)continue;
   const figure=line.match(/^@图 ([a-z-]+) \| (.+)$/);
   if(figure){flush();const graphic=lesson14Diagram(figure[1]);if(!graphic)throw new Error("图解缺失："+figure[1]);html+="<figure class='lesson10-figure l13-figure'><div class='l13-graphic-wrap'>"+graphic+"</div><figcaption>"+escText(figure[2])+"</figcaption></figure>";continue;}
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
  const nav=parts.map((p,i)=>"<button type='button' data-lesson14-part='"+i+"'><b>"+String(i+1).padStart(2,"0")+"</b><span>"+escText(p.title)+"</span></button>").join("");
  const quick=[["四吉星布置速查","伏位、天医、生气、延年",2],["造吉星三大条件","区域划分、丹田、接地",3],["锁凶星两大条件","新功能区、独立门",4]].map((q)=>"<button type='button' data-lesson14-part='"+q[2]+"'><strong>"+q[0]+"</strong><span>"+q[1]+"</span></button>").join("");
  const content=parts.map((p,i)=>"<details class='lesson-part' id='lesson14-part-"+i+"'><summary><span class='lesson-part-title'>"+escText(p.title)+"</span><span class='lesson-part-summary'>第"+(i+1)+"部分</span></summary><div class='lesson-part-body reader-text l13-reader'>"+p.html+"</div></details>").join("");
  body.innerHTML="<div class='detailcat'>课程档案 · 第十四课</div><h1>第十四课｜造吉星与锁凶星</h1><div class='summary'>完整课堂笔记、17张课件校正与原创图解。重点复习四吉星布置、造吉星三条件、锁凶星两条件。</div><section class='lesson-framework'><h2>三个重点复习入口</h2><nav class='l14-quick'>"+quick+"</nav><h2>本课知识章节（"+parts.length+"部分）</h2><nav class='lesson03-map-grid'>"+nav+"</nav><div class='lesson-parts'>"+content+"</div></section><div class='source'>资料来源：用户提供的第十四课听课笔记及17张课件。课堂原记、整理归纳与待核事项分层呈现；原创图解用于辅助理解，不代表真实户型测绘或现实事件预测。</div>";
  body.querySelector(".lesson-part")?.setAttribute("open","");
  body.querySelectorAll("[data-lesson14-part]").forEach(button=>button.addEventListener("click",()=>{const target=document.getElementById("lesson14-part-"+button.dataset.lesson14Part);if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});}}));
 }catch(e){body.innerHTML="<div class='detailcat'>课程档案 · 第十四课</div><h1>第十四课｜造吉星与锁凶星</h1><p>课程资料加载失败："+escText(e.message)+"</p>";}
}
