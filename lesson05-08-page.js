// Dedicated Markdown reader for lessons 05–08.
// These lessons are intentionally marked partial where original classroom materials are incomplete.
async function renderLesson0508(num){
 const config={
  "05":{title:"第五课｜天干地支相位与理法",summary:"天干五合与四冲、地支相位与理法、子位与虚日鼠，以及后天八卦和二十四山。依据作业稿与课件整理，完整课堂记录待补。",source:"第五课作业稿与《2026-09易理基础知识卡修订版》相关课件。",boundary:"部分整理：以现有作业稿和课件内容为依据，不代表完整原始课堂记录。"},
  "06":{title:"第六课｜藏风得气、七星与八宅磁场",summary:"《葬经》与藏风得气、北斗七星与八宫磁场、大游年歌、乾卦爻变、数字磁场及风水学习路线。",source:"第六课课堂笔记要点与《2026-09易理基础知识卡修订版》相关课件。",boundary:"部分整理：七星对应与爻变规则已核对；温州七星环抱、四象等案例仍待原始图示补充。"},
  "07":{title:"第七课｜七星蕴含、八宅明镜与阳宅三要",summary:"七星蕴含与八宅明镜、门主灶、藏风聚气、天心位，以及房屋缺角、缺宫和多退少补。",source:"此前提供的第七课课堂笔记与阳宅专题笔记。",boundary:"部分整理：依据现有课堂笔记和专题资料整理，完整原始课件与部分适用条件待补。"},
  "08":{title:"第八课｜三边论、立主与空间磁场",summary:"立主与几何中心、三次方位校准、校正大四方、划分九宫、定磁场定门，以及拱合论。",source:"此前提供的第八课课堂笔记、阳宅专题笔记及后续实操校正。",boundary:"部分整理：已纳入后续确认的流程校正；四隅避让角度已补充，若干比例和术语仍待原图核验。"}
 };
 const cfg=config[String(num)];
 if(!cfg)return false;
 const body=document.querySelector("#detailBody");
 const escText=v=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
 const inline=v=>escText(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
 const cells=line=>line.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 const tableRule=line=>/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
 const renderBlock=sourceLines=>{
  let html="",list=[],listType="";
  const flush=()=>{
   if(!list.length)return;
   const tag=listType==="ol"?"ol":"ul";
   html+="<"+tag+">"+list.map(x=>"<li>"+inline(x)+"</li>").join("")+"</"+tag+">";
   list=[];listType="";
  };
  for(let i=0;i<sourceLines.length;i++){
   const line=sourceLines[i];
   if(!line.trim()){flush();continue;}
   if(line.trim()==="---"){flush();html+="<hr>";continue;}
   const figure=line.match(/^!\[([^\]]+)\]\(\.\.\/images\/(lesson0[5-8]-[a-z0-9-]+)\.svg\)$/);
   if(figure){
    flush();
    const name=figure[2],label=escText(figure[1]);
    const rendered=typeof guandaoCourseFigure==="function"?guandaoCourseFigure(name):"";
    html+=rendered||("<figure class='lesson10-figure'><a href='images/"+name+".svg' target='_blank' rel='noopener'><img src='images/"+name+".svg' alt='"+label+"' loading='lazy' decoding='async'></a><figcaption>"+label+"</figcaption></figure>");
    continue;
   }
   if(line.startsWith("### ")){flush();html+="<h4>"+inline(line.slice(4).trim())+"</h4>";continue;}
   if(line.startsWith("#### ")){flush();html+="<h5>"+inline(line.slice(5).trim())+"</h5>";continue;}
   if(line.trim().startsWith("|")&&i+1<sourceLines.length&&tableRule(sourceLines[i+1])){
    flush();
    const heads=cells(line);i+=2;const rows=[];
    while(i<sourceLines.length&&sourceLines[i].trim().startsWith("|")){rows.push(cells(sourceLines[i]));i++;}
    i--;
    html+="<div class='lesson03-table-wrap'><table class='lesson03-table'><thead><tr>"+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(row=>"<tr>"+heads.map((_,j)=>"<td>"+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";
    continue;
   }
   const bullet=line.match(/^\s*[-*]\s+(.+)$/);
   const ordered=line.match(/^\s*\d+\.\s+(.+)$/);
   if(bullet||ordered){
    const type=ordered?"ol":"ul";
    if(list.length&&listType!==type)flush();
    listType=type;list.push((bullet||ordered)[1].trim());continue;
   }
   flush();
   if(line.startsWith(">"))html+="<blockquote><p>"+inline(line.replace(/^>\s?/,""))+"</p></blockquote>";
   else if(line.startsWith("# "))continue;
   else html+="<p>"+inline(line.trim())+"</p>";
  }
  flush();return html;
 };
 body.innerHTML="<div class='detailcat'>课程档案 · 第"+Number(num)+"课</div><h1>"+escText(cfg.title)+"</h1><p>正在读取课堂资料……</p>";
 try{
  const version=String(num)==="08"?"20261224-taiji":String(num)==="07"?"20261224-directions-v2":"20261129-courses-05-08-v1";
  const res=await fetch("./courses/lesson"+num+"-notes.md?v="+version);
  if(!res.ok)throw new Error("课堂笔记读取失败，状态码："+res.status);
  const source=(await res.text()).replaceAll("\r","").split("\n");
  const preamble=[],parts=[];let current=null,buffer=[];
  for(const line of source){
   if(line.startsWith("## ")){
    if(current)current.html=renderBlock(buffer);
    else preamble.push(...buffer);
    current={title:line.slice(3).trim(),html:""};parts.push(current);buffer=[];
   }else buffer.push(line);
  }
  if(current)current.html=renderBlock(buffer);
  else preamble.push(...buffer);
  if(!parts.length)throw new Error("没有识别到课程章节");
  const intro=renderBlock(preamble);
  const nav=parts.map((p,i)=>"<button type='button' data-course-part='"+i+"'><b>"+String(i+1).padStart(2,"0")+"</b><span>"+escText(p.title)+"</span></button>").join("");
  const content=parts.map((p,i)=>"<details class='lesson-part' id='course-part-"+i+"'><summary><span class='lesson-part-title'>"+escText(p.title)+"</span><span class='lesson-part-summary'>第"+(i+1)+"部分</span></summary><div class='lesson-part-body reader-text'>"+p.html+"</div></details>").join("");
  const lesson=lessons.find(x=>x.n===String(num));
  const related=(lesson?.notes||[]).map(id=>notes.find(n=>n.id===id)).filter(Boolean);
  const relatedHtml=related.length?"<section><h2>关联知识条目</h2><div class='course-related'>"+related.map(cardHtml).join("")+"</div></section>":"";
  body.innerHTML="<div class='detailcat'>课程档案 · 第"+Number(num)+"课</div><h1>"+escText(cfg.title)+"</h1><div class='summary'>"+escText(cfg.summary)+"</div><div class='reader-status'>"+escText(cfg.boundary)+"</div>"+(intro?"<div class='lesson-source-intro'>"+intro+"</div>":"")+"<section class='lesson-framework'><h2>本课知识章节（"+parts.length+"部分）</h2><nav class='lesson03-map-grid'>"+nav+"</nav><div class='lesson-parts'>"+content+"</div></section>"+relatedHtml+"<div class='source'>资料来源："+escText(cfg.source)+"</div>";
  body.querySelectorAll("[data-course-part]").forEach(button=>button.addEventListener("click",()=>{
   const target=document.getElementById("course-part-"+button.dataset.coursePart);
   if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});}
  }));
  if(typeof bindNoteCards==="function")bindNoteCards();
  return true;
 }catch(error){
  body.innerHTML="<div class='detailcat'>课程档案 · 第"+Number(num)+"课</div><h1>"+escText(cfg.title)+"</h1><p>课程资料加载失败："+escText(error.message)+"</p>";
  return false;
 }
}
