
const L18data=[["生气","阳木","14 41 67 76 39 93 28 82","亥卯未"],["天医","阳土","13 31 68 86 49 94 27 72","寅午戌"],["延年","阳金","19 91 78 87 34 43 26 62","巳酉丑"],["伏位","阴木","11 22 33 44 66 77 88 99","亥卯未"],["绝命","阴金","12 21 69 96 48 84 37 73","巳酉丑"],["五鬼","阴火","18 81 79 97 36 63 24 42","寅午戌"],["六煞","阴水","16 61 47 74 38 83 29 92","申子辰"],["祸害","阴土","17 71 89 98 46 64 23 32","寅午戌"]];
const L18strength=[["延年","19 91","78 87","34 43","26 62"],["天医","13 31","68 86","49 94","27 72"],["生气","14 41","67 76","39 93","28 82"],["伏位","11 22","88 99","66 77","33 44"],["六煞","16 61","47 74","38 83","29 92"],["祸害","17 71","89 98","46 64","23 32"],["五鬼","18 81","79 97","36 63","24 42"],["绝命","12 21","69 96","84 48","37 73"]];
function l18strengthOf(v){for(const row of L18strength){for(let i=1;i<row.length;i++){if(row[i].split(" ").includes(v))return ["最强","强","较弱","最弱"][i-1];}}return null;}
const L18single=[["0","空亡","卡顿、不稳定"],["1","值符","甲木；领导力、掌控力、官职、政府关系"],["2","腾蛇","多杂、灵活、小人之象，类似五鬼"],["3","太阴","精致、暗中成事、神明暗中相助"],["4","六合","合作、交际、人脉、和气，类似六煞"],["5","白虎","刚烈、冲突、枭神气，类似绝命"],["6","玄武","神明庇佑、信仰、玄学、城府"],["7","九地","稳定踏实、白手起家；过多则胆小、固步自封"],["8","九天","格局、眼光、大局观；过多则眼高手低、好高骛远"],["9","空亡","卡顿、不稳定"]];
function l18find(v){return L18data.find(a=>a[2].split(" ").includes(v));}
function l18convert(v,sex){return v.replace(/5/g,sex==="m"?"2":"8");}
function l18segments(v,sex){const s=l18convert(v,sex);let a=[],last=-1;for(let i=0;i<s.length;i++){if(s[i]==="0")continue;if(last>=0){let d=l18find(s[last]+s[i]);const pair=s.slice(last,i+1);a.push({pair,star:d?.[0]||"待核",strength:l18strengthOf(pair),gap:i-last>1,from:last,to:i});}last=i;}return a;}
function l18row(a){return '<div class="l18-row"><b>'+L16e(a.pair)+'</b><span class="'+(L18data.findIndex(d=>d[0]===a.star)<4?"l18-good":"l18-bad")+'">'+(a.gap?"卡顿·":"")+L16e(a.star)+'</span>'+(a.strength?'<small class="l18-strength">'+a.strength+'</small>':'')+'</div>';}

function l18root(n){while(n>9)n=String(n).split("").reduce((a,b)=>a+Number(b),0);return n;}
function l18ming(year,sex,boundary){
 if(!/^\d{4}$/.test(String(year))||Number(year)<1900||Number(year)>2100||!["before","after"].includes(boundary))return null;
 let y=Number(year)-(boundary==="before"?1:0),sum=l18root(y),formula=sex==="m"?11-sum:4+sum,n=l18root(formula),mapped=n===5;
 if(mapped)n=sex==="m"?2:8;
 const gua=["","坎","坤","震","巽","","乾","兑","艮","离"],name=["","坎一","坤二","震三","巽四","","乾六","兑七","艮八","离九"],element=["","水","土","木","木","","金","金","土","火"],east=[1,3,4,9].includes(n);
 return {y,sum,formula,n,mapped,gua:gua[n],name:name[n],element:element[n],east,group:east?"东四命":"西四命",digits:east?"1349":"2786"};
}
function l18mingPanel(year,sex,boundary,s){
 let a=l18ming(year,sex,boundary);
 if(!a)return '<h4>三元命与号码匹配</h4><p>输入出生年份，并确认出生在当年立春前还是立春后，即可计算本命卦。</p>';
 let tail=s.slice(-4),valid=[...s].filter(x=>x!=="0"),match=valid.filter(x=>a.digits.includes(x)).length,tailValid=[...tail].filter(x=>x!=="0"),tailMatch=tailValid.filter(x=>a.digits.includes(x)).length;
 let formula=(sex==="m"?"11 − ":"4 + ")+a.sum+" = "+a.formula+(a.formula>9?" → "+l18root(a.formula):"")+(a.mapped?" → "+a.n+"（中宫寄命）":"");
 return '<h4>三元命与号码匹配</h4><div class="l16-lookup-results"><div><small>本命卦 · 五行</small><strong>'+a.name+' · '+a.element+'</strong></div><div><small>命组</small><strong>'+a.group+'</strong></div></div><p>取用年份：'+a.y+'；年份化简：'+a.sum+'；'+formula+'。</p><p>课堂选数方向：<b>'+a.digits+'</b></p>'+(s.length===11?'<div class="l18-row"><span>全号同组数字（不计0）</span><b>'+match+' / '+valid.length+'</b></div><div class="l18-row"><span>后四位同组数字（不计0）</span><b>'+tailMatch+' / '+tailValid.length+'</b></div><p>异组数字：'+([...new Set(valid.filter(x=>!a.digits.includes(x)))].join("、")||"无")+'。数字5已按性别转换；统计仅是同组数字对照，不是吉凶评分，仍应结合相邻磁场。</p>':'<p>输入11位手机号后显示全号与后四位的同组数字对照。</p>');
}

function l18output(key,raw,sex,herbs,year='',boundary=''){
 if(key==="single"){let a=L18single.find(d=>d[0]===raw)||L18single[1];return '<h4>'+a[0]+' · '+a[1]+'</h4><p>'+a[2]+'</p>';}
 if(key==="herbs"){let a=herbs[raw]||herbs["乾"];return '<h4>'+L16e(a[0])+'</h4><p>'+L16e(a[1])+'</p>';}
 if(key==="timing"){let a=L18data.find(d=>d[0]===raw)||L18data[0];return '<div class="l16-lookup-results"><div><small>五行</small><strong>'+a[1]+'</strong></div><div><small>应期</small><strong>'+a[3]+'</strong></div></div>';}
 let v=raw.replace(/\D/g,"").slice(0,key==="pair"?2:11),s=l18convert(v,sex);
 if(key==="pair"){let a=l18find(s);return a?'<div class="l16-lookup-results"><div><small>磁场 · '+s+'</small><strong>'+a[0]+'</strong></div><div><small>强弱等级</small><strong>'+ (l18strengthOf(s)||"待核") +'</strong></div><div><small>五行 · 应期</small><strong>'+a[1]+'</strong><p>'+a[3]+'</p></div></div>':'<p>'+(!v||v.length!==2?"请输入两位数字。":v.includes("0")?"含0，需结合前后数字判断卡顿。":"待核")+'</p>';}
 const ming=l18mingPanel(year,sex,boundary,s);
 if(v.length!==11)return ming+'<p>请输入11位数字。仅在本页浏览器本地计算，不上传、不保存。</p>';
 let a=l18segments(v,sex),tail=l18segments(v.slice(-4),sex),counts=L18data.map(d=>[d[0],a.filter(x=>x.star===d[0]).length]).filter(d=>d[1]).sort((a,b)=>b[1]-a[1]),strengthCounts=["最强","强","较弱","最弱"].map(t=>[t,a.filter(x=>x.strength===t).length]).filter(d=>d[1]);
 return ming+'<p>转换后：'+L16e(s.slice(0,3))+' · '+L16e(s.slice(3,7))+' · '+L16e(s.slice(7))+'</p><p>每组相邻数字均标注所属磁场及强弱等级；强弱按本课补充图示逐组查询。</p><h4>后四位定性</h4>'+tail.map(l18row).join("")+'<h4>完整磁场拆解</h4>'+a.map(l18row).join("")+'<h4>磁场强弱统计</h4>'+strengthCounts.map(d=>'<div class="l18-row"><span>'+d[0]+'</span><b>'+d[1]+'组</b></div>').join("")+'<h4>结党成势统计</h4>'+counts.map(d=>'<div class="l18-row"><span>'+d[0]+'</span><b>'+d[1]+'组</b></div>').join("")+'<p>0跨位按课堂卡顿例子处理；连续或首尾0的完整规则待核。统计为课堂组合练习，不作个人运势预测。</p>';
}
function l18widget(key,herbs){
 let title={pair:"两位数字磁场查询",phone:"手机号数字能量分析器",single:"奇门八神速查",timing:"数字磁场应期",herbs:"八卦药材对应查询"}[key],start={pair:"13",phone:"",single:"1",timing:"生气",herbs:"乾"}[key];
 let opts=key==="single"?L18single.map(x=>x[0]):key==="timing"?L18data.map(x=>x[0]):key==="herbs"?["坎","坤","震","巽","乾","兑","艮","离"]:null;
 return '<div class="l16-lookup l18-tool" data-l18-tool="'+key+'"><h4>'+title+'</h4>'+(opts?'<select class="l16-picker" aria-label="'+title+'" data-l18-value>'+opts.map(x=>'<option'+(x===start?' selected':'')+'>'+x+'</option>').join("")+'</select>':'<input class="l16-picker" aria-label="'+title+'" data-l18-value type="text" inputmode="numeric" autocomplete="off" maxlength="'+(key==="pair"?2:11)+'" value="'+start+'" placeholder="'+(key==="pair"?"输入两位数字":"输入11位数字")+'"><select class="l16-picker" data-l18-sex aria-label="数字5转换规则"><option value="m">男性 · 5转2</option><option value="f">女性 · 5转8</option></select>')+(key==="phone"?'<p><a href="./number-energy/">进入完整综合论断</a></p><label>出生年份<input class="l16-picker" data-l18-year type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="如1994"></label><label>出生时段<select class="l16-picker" data-l18-boundary><option value="">请选择立春前后</option><option value="after">当年立春后（含立春时刻）</option><option value="before">当年立春前（按上一年）</option></select></label>':'')+'<div class="l18-result" aria-live="polite">'+l18output(key,start,"m",herbs)+'</div></div>';
}
function l18figure(key,herbs){
 if(["pair","phone","single","timing","herbs"].includes(key))return l18widget(key,herbs);
 const c={"天医":"#b39759","生气":"#568461","延年":"#718ca5","绝命":"#b45d4c","祸害":"#b39a62","五鬼":"#8e7089","六煞":"#648798"};
 const svg=(s,h)=>'<svg class="l16-svg" viewBox="0 0 340 '+h+'" role="img" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
 const t=(x,y,v,size=14,fill="#31594c")=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="'+fill+'">'+L16e(v)+'</text>';
 const dot=(x,y,n,l,col)=>'<circle cx="'+x+'" cy="'+y+'" r="32" fill="'+col+'"/>'+t(x,y+1,n,23,"white")+t(x,y+18,l,11,"white");
 const link=(a,b)=>{let d=l18find(a.n+b.n);return '<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+c[d?.[0]]+'" stroke-width="2.6" opacity=".85"/>';};
 const legend=names=>'<div class="l18-legend">'+names.map(n=>'<span style="color:'+c[n]+'">━ '+n+'</span>').join("")+'</div>';
 if(key==="human-field"){return svg('<circle cx="170" cy="124" r="112" fill="#e7e0d0" stroke="#ac9b77" stroke-width="1.5"/><circle cx="170" cy="124" r="79" fill="#dce8d7" stroke="#91a88d" stroke-width="1.5"/><circle cx="170" cy="124" r="43" fill="#31594c" stroke="#31594c"/>'+t(170,131,"人",24,"white")+t(170,190,"地",19)+t(170,225,"天",19),252);}
 if(key==="east"||key==="west"){let ns=key==="east"?[["1","坎·水","#506d80"],["3","震·木","#64896a"],["4","巽·木","#64896a"],["9","离·火","#b76150"]]:[["2","坤·土","#b2975c"],["7","兑·金","#92998f"],["8","艮·土","#b2975c"],["6","乾·金","#92998f"]];let a=ns.map((d,i)=>({n:d[0],l:d[1],c:d[2],x:i%2?278:62,y:i<2?45:220}));let b="";a.forEach((v,i)=>a.slice(i+1).forEach(w=>b+=link(v,w)));a.forEach(v=>b+=dot(v.x,v.y,v.n,v.l,v.c));return svg(b+t(170,270,key==="east"?"水生木 → 木生火":"土金相生",16),282)+legend(["天医","生气","延年"]);}
 if(key==="cross"){let a=[..."1349"].map((n,i)=>({n,x:45,y:35+i*62})),b=[..."2786"].map((n,i)=>({n,x:295,y:35+i*62})),s="";a.forEach(v=>b.forEach(w=>s+=link(v,w)));[...a,...b].forEach(v=>s+='<circle cx="'+v.x+'" cy="'+v.y+'" r="21" fill="'+(v.x<100?"#527561":"#9d895f")+'"/>'+t(v.x,v.y+7,v.n,20,"white"));return svg(s,254)+legend(["绝命","祸害","五鬼","六煞"]);}
 if(key==="chain"||key==="example"){let arr=key==="chain"?[["81","五鬼"],["14","生气"],["49","天医"],["91","延年"]]:[["18","五鬼"],["82","生气"],["21","绝命"],["19","延年"],["98","祸害"],["86","天医"],["62","延年"],["26","延年"],["608","卡顿天医"]];return arr.map(a=>l18row({pair:a[0],star:a[1]})).join("");}
 if(key==="tree"){return '<div class="l18-tree">'+[["数字基础","东西四宫 · 八星组合"],["号码论断","后四位 · 结党成势 · 六亲"],["运势应期","过去现在将来 · 强磁场"],["号码选择","三元命 · 磁场搭配"],["药王阵","八卦五组药材 · 周期"]].map(a=>'<div class="l18-row"><b>'+a[0]+'</b><span>'+a[1]+'</span></div>').join("")+'</div>';}
 return "";
}
function l18herbs(md){let o={};let rules=[["坎卦",["坎"]],["坤卦、乾卦",["坤","乾"]],["震卦、巽卦",["震","巽"]],["兑卦",["兑"]],["艮卦、离卦",["艮","离"]]];for(let [title,keys] of rules){let m=md.split("### "+title+"\n")[1]?.trim().split("\n")[0];for(let k of keys)o[k]=[title,m||"待核"];}return o;}
function lesson18Styles(){if(document.getElementById("l18-styles"))return;let s=document.createElement("style");s.id="l18-styles";s.textContent=".l18-book .l16-hero{display:block;position:static;width:100%;height:auto;max-width:100%}.l18-tool{min-width:0;text-align:left}.l18-tool input,.l18-tool select{display:block;width:100%;min-width:0;box-sizing:border-box;margin:8px 0;font-size:16px}.l18-row{display:flex;gap:12px;align-items:center;justify-content:space-between;border-bottom:1px solid #dfe3d8;padding:10px 4px;line-height:1.5}.l18-row b{color:#31594c}.l18-good{color:#416b52}.l18-bad{color:#a15c49}.l18-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;font-size:14px}.l18-tree .l18-row{background:#e8ede3;margin:6px;border-radius:8px;padding:10px}.l18-tree .l18-row b{flex:0 0 5em}.l18-tree .l18-row span{flex:1}.l18-result p{overflow-wrap:anywhere}.l18-result h4{margin:16px 0 6px}.l18-strength{color:#9a8355;white-space:nowrap;font-size:11px}";document.head.appendChild(s);}

async function renderLesson18(){
 lesson16Styles();lesson18Styles();
 const body=document.querySelector("#detailBody"),e=L16e;
 const inline=v=>e(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
 const cells=v=>v.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 try{
 const res=await fetch("./courses/lesson18-notes.md?v=20261213-slides");if(!res.ok)throw Error("课堂笔记读取失败："+res.status);
 const md=await res.text(),herbs=l18herbs(md),lines=md.replaceAll("\r","").split("\n"),parts=[];let current=null,html="",items=[];
 const flush=()=>{if(items.length){html+="<ul>"+items.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>";items=[];}};
 for(let i=0;i<lines.length;i++){
 const line=lines[i];
 if(line.startsWith("## ")){flush();if(current)current.html=html;current={title:line.slice(3),html:""};parts.push(current);html="";continue;}
 if(!current)continue;
 const f=line.match(/^@图 ([a-z-]+) \| (.+)$/);
 if(f){flush();let k=f[1],d=l18figure(k,herbs);if(!d)throw Error("图解缺失："+k);
 html+='<figure class="lesson10-figure l16-figure"><div class="l16-live">'+d+'</div><figcaption>'+e(f[2])+'</figcaption></figure>';continue;}
 if(line.startsWith("### ")){flush();html+="<h4>"+inline(line.slice(4))+"</h4>";continue;}
 if(line.trim().startsWith("|")&&i+1<lines.length&&/^\s*\|?[\s:|-]+$/.test(lines[i+1])){flush();const heads=cells(line);i+=2;let rows=[];while(i<lines.length&&lines[i].trim().startsWith("|")){rows.push(cells(lines[i]));i++;}i--;html+='<div class="lesson03-table-wrap l13-table-wrap"><table class="lesson03-table l13-table" data-cols="'+heads.length+'"><thead><tr>'+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+'</tr></thead><tbody>'+rows.map(row=>"<tr>"+heads.map((h,j)=>'<td data-label="'+e(h)+'">'+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";continue;}
 if(line.startsWith("- ")){items.push(line.slice(2));continue;}flush();if(line.trim())html+=(line.startsWith("资料说明：")?"<p class=\"l16-note-end\">":"<p>")+inline(line)+"</p>";
 }
 flush();if(current)current.html=html;if(parts.length!==13)throw Error("章节数量异常");


 const review=parts.map((p,i)=>'<button type="button" data-l18-jump="'+i+'">'+e(p.title)+'</button>').join("");
 body.innerHTML='<article class="l16-book l18-book"><div class="l16-hero"><small>观道 · 风水学习笔记 · 第十八课</small><h1>数字能量、手机号论断与偷天药王阵</h1><p class="l16-intro">东西四宫 · 八星组合 · 号码论断 · 应期 · 药王阵</p></div><details class="l16-toc"><summary>课程目录 · 13个章节</summary><nav class="l16-nav">'+review+'</nav></details><div class="l16-nav"><button data-l18-jump="2">两位数字查询 ↓</button><button data-l18-jump="3">手机号拆解 ↓</button><button data-l18-jump="4">奇门八神 ↓</button><button data-l18-jump="8">应期查询 ↓</button><button data-l18-jump="11">药材查询 ↓</button></div><div class="l16-chapters">'+parts.map((p,i)=>'<section class="l16-section" id="lesson18-part-'+i+'"><h2>'+e(p.title)+'</h2><div class="reader-text l16-reading">'+p.html+'</div></section>').join("")+'</div><section class="l16-section"><h2>重点复习入口</h2><nav class="l16-nav">'+review+'</nav></section></article>';
 body.querySelectorAll("[data-l18-jump]").forEach(b=>b.addEventListener("click",()=>document.getElementById("lesson18-part-"+b.dataset.l18Jump)?.scrollIntoView({behavior:"smooth",block:"start"})));
 body.querySelectorAll("[data-l18-tool]").forEach(b=>{const v=b.querySelector("[data-l18-value]"),sex=b.querySelector("[data-l18-sex]"),year=b.querySelector("[data-l18-year]"),boundary=b.querySelector("[data-l18-boundary]"),render=()=>{b.querySelector(".l18-result").innerHTML=l18output(b.dataset.l18Tool,v.value,sex?.value||"m",herbs,year?.value||"",boundary?.value||"");};v.addEventListener("input",render);sex?.addEventListener("change",render);year?.addEventListener("input",render);boundary?.addEventListener("change",render);});
 }catch(err){body.innerHTML="<h1>第十八课｜数字能量、手机号论断与偷天药王阵</h1><p>课程资料加载失败："+e(err.message)+"</p>";}
}

