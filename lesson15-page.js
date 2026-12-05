function renderLesson15(){
 const body=document.querySelector("#detailBody");
 const escText=(v)=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const inline=(v)=>escText(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
 const cells=(line)=>line.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 const rule=(line)=>/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
 body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><h1>第十五课｜化煞：先避凶，再化煞</h1><p>正在读取第十五课课堂资料……</p>";
 return fetch("./courses/lesson15-notes.md?v=20261205-v1")
  .then(res=>{if(!res.ok)throw new Error("课堂笔记读取失败，状态码："+res.status);return res.text();})
  .then(source=>{
   const lines=source.replaceAll("\r","").split("\n");
   const parts=[];let current=null,html="",list=[],ordered=[];
   const flush=()=>{
    if(list.length){html+="<ul>"+list.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>";list=[];}
    if(ordered.length){html+="<ol>"+ordered.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ol>";ordered=[];}
   };
   for(let i=0;i<lines.length;i++){
    const line=lines[i];
    if(line.startsWith("## ")){flush();if(current)current.html=html;current={title:line.slice(3).trim(),html:""};parts.push(current);html="";continue;}
    if(!current)continue;
    if(line.startsWith("### ")){flush();html+="<h4>"+inline(line.slice(4).trim())+"</h4>";continue;}
    if(line.trim().startsWith("|")&&i+1<lines.length&&rule(lines[i+1])){
     flush();const heads=cells(line);i+=2;const rows=[];
     while(i<lines.length&&lines[i].trim().startsWith("|")){rows.push(cells(lines[i]));i++;}
     i--;html+="<div class='lesson03-table-wrap l13-table-wrap'><table class='lesson03-table l13-table' data-cols='"+heads.length+"'><thead><tr>"+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(row=>"<tr>"+heads.map((_,j)=>"<td data-label=\""+escText(heads[j])+"\">"+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";continue;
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
   const content=parts.map((p,i)=>"<details class='lesson-part' id='lesson15-part-"+i+"'><summary><span class='lesson-part-title'>"+escText(p.title)+"</span><span class='lesson-part-summary'>第"+(i+1)+"部分</span></summary><div class='lesson-part-body reader-text l13-reader'>"+p.html+"</div></details>").join("");
   body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><h1>第十五课｜化煞：先避凶，再化煞</h1><div class='summary'>完整文字课堂笔记。按四象格局、十类形煞、物件象意、判断顺序及待核事项整理；课堂原意与归纳说明分层呈现。</div><section class='lesson-framework'><h2>本课阅读导航</h2><nav class='lesson03-map-grid'>"+nav+"</nav><div class='lesson-parts'>"+content+"</div></section><div class='source'>资料来源：本轮用户提供的第十五课课件截图。按可辨认内容整理；未在截图中明确出现的化解方法、距离阈值及问答不作推测补全。传统风水象意不替代建筑安全、环境检测或医疗判断。</div>";
   body.querySelector(".lesson-part")?.setAttribute("open","");
   body.querySelectorAll("[data-lesson15-part]").forEach(button=>button.addEventListener("click",()=>{
    const target=document.getElementById("lesson15-part-"+button.dataset.lesson15Part);
    if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});}
   }));
  })
  .catch(e=>{body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><h1>第十五课｜化煞：先避凶，再化煞</h1><p>课程资料加载失败："+escText(e.message)+"</p>";});
}
