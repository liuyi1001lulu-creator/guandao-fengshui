const L16fu=[["乾","金","中白",9,4,"#fffdf5"],["兑","金","中白",9,4,"#fffdf5"],["震","木","中绿",3,8,"#63916e"],["巽","木","中绿",3,8,"#63916e"],["坎","水","中黑",1,6,"#39474a"],["离","火","中红",7,2,"#bb6050"],["坤","土","中黄",5,10,"#d9b765"],["艮","土","中黄",5,10,"#d9b765"]];
const L16med=[["午","心经","丹参",180],["未","小肠经","大黄",210],["申","膀胱经","巴戟天",240],["酉","肾经","锁阳",270],["戌","心包经","龙骨",300],["亥","三焦经","朱砂",330],["子","胆经","龙胆草",0],["丑","肝经","柴胡",30],["寅","肺经","鱼腥草",60],["卯","大肠经","黄柏",90],["辰","胃经","白术",120],["巳","脾经","苍术",150]];
const L16e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function lesson16Diagram(key,selected=0){
 const e=L16e, ink="#31594c",gold="#a38a55",red="#b76552",pale="#e3eadf",sand="#eee5d2";
 const tx=(x,y,s,size=18,c=ink,anchor="middle")=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'" font-family="Microsoft YaHei,PingFang SC,sans-serif">'+e(s)+'</text>';
 const rect=(x,y,w,h,f=pale,stroke="#aab6a5",rx=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+stroke+'"/>';
 const ln=(x,y,X,Y,c=gold,d="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="2" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const ci=(x,y,r,f=pale,s=gold)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.5"/>';
 const svg=(title,b,h=360,w=640)=>'<svg class="l16-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+e(title)+'" xmlns="http://www.w3.org/2000/svg">'+rect(3,3,w-6,h-6,"#fbf8ef","#d5c6a7",14)+tx(w/2,32,title,22)+b+'</svg>';
 const node=(x,y,w,h,title,sub,f=pale)=>rect(x,y,w,h,f,gold,10)+tx(x+w/2,y+30,title,21)+tx(x+w/2,y+53,sub,15,"#756749");
 const animal=(x,y,flip=1)=>'<g transform="translate('+x+' '+y+') scale('+flip+' 1)" fill="#78947e" stroke="#4f715a" stroke-width="2"><ellipse cx="0" cy="0" rx="27" ry="17"/><path d="M10 0 L12 -30 L27 -36 L37 -22 L25 -11 L23 12Z M19 -30 L20 -48 L28 -34Z M-19 10 V32 H-10 V13 M9 12 V32 H18 V10 M-25 -4 Q-48 -23 -35 -37" stroke-linejoin="round"/><circle cx="29" cy="-25" r="2" fill="#304d3b"/><path d="M-19 -7 Q-10 5 0 -7 M-9 -7 Q0 5 10 -7" fill="none" stroke="#c4d0ba"/></g>';
 const paint=(x,y,w,h)=>rect(x,y,w,h,"#ebdfbf",gold,2)+ci(x+w*.76,y+h*.25,h*.13,"#d3ad70","#cda66b")+'<path d="M'+(x+5)+' '+(y+h-5)+' L'+(x+w*.28)+' '+(y+h*.18)+' L'+(x+w*.51)+' '+(y+h*.71)+' L'+(x+w*.72)+' '+(y+h*.32)+' L'+(x+w-5)+' '+(y+h-5)+'Z" fill="#9aad96"/><path d="M'+(x+5)+' '+(y+h-5)+' L'+(x+w*.37)+' '+(y+h*.53)+' L'+(x+w*.65)+' '+(y+h*.82)+' L'+(x+w*.83)+' '+(y+h*.57)+' L'+(x+w-5)+' '+(y+h-5)+'Z" fill="#648574"/>';
 const plaque=(x,y)=>rect(x,y,45,90,"#ad8d58","#816b45",3)+tx(x+22.5,y+29,"乾",23,"#fff7df")+[0,1,2].map(i=>ln(x+9,y+43+i*11,x+36,y+43+i*11,"#fff7df")).join("");
 switch(key){
 case "overview":return svg("本课知识体系",node(210,52,220,64,"风水调理","气场调和 · 同频共振")+ln(320,116,320,139)+ln(160,139,480,139)+ln(160,139,160,155)+ln(480,139,480,155)+node(30,155,260,80,"形家","化煞 · 补宫补角")+node(350,155,260,80,"理家","力与巧 · 三点定位",sand)+ln(160,235,160,258)+ln(480,235,480,258)+ln(160,258,480,258)+ln(320,258,320,275)+node(130,275,380,65,"中药风水","五行 · 河图 · 经络 · 二十四山"),355);
 case "stone":{
 const a=[["巽","东南","一般不建议",0],["离","正南","禁用",1],["坤","西南","缺角可用",2],["震","正东","一般不建议",0],["中宫","天心","",0],["兑","正西","禁用",1],["艮","东北","禁用",1],["坎","正北","缺玄武可用",2],["乾","西北","禁用",1]];
 return svg("泰山石方位",tx(320,58,"南 ↑",16)+a.map((v,i)=>{let x=100+i%3*146,y=70+Math.floor(i/3)*100;return rect(x,y,146,100,["#eeece3","#f0d9d2","#dce9d9"][v[3]],"#bcb39f",0)+tx(x+73,y+30,v[0],24)+tx(x+73,y+54,v[1],16)+tx(x+73,y+80,v[2],17,v[3]===1?red:ink)}).join("")+tx(320,391,"北 ↓  ·  左东右西",16),410);
 }
 case "rational":case "triangle":{
 let r=key==="rational",labels=r?[["本宫","核心"],["对宫",""],["小天宫","或相位宫"]]:[["一物","承接"],["神兽","转化"],["神兽","转化"]];
 return svg(r?"理家三点定位":"形家：两兽一物",'<path d="M320 104 L145 258 L495 258 Z" fill="none" stroke="'+gold+'" stroke-width="2" stroke-dasharray="7 5"/>'+[[320,104],[145,258],[495,258]].map((p,i)=>ci(p[0],p[1],58,i===0?sand:pale)+tx(p[0],p[1]-3,labels[i][0],24)+tx(p[0],p[1]+22,labels[i][1],16)).join("")+tx(320,216,r?"三点定位":"一个承接 · 两个转化",19),340);}
 case "missing":{
 let b="";[1,2].forEach((n,i)=>{let x=33+i*320,y=72,s=80,w=240,cut=s*n/3; b+=rect(x,y,w,w,"#dce6d9","#64816c",0)+rect(x+w-cut,y+160,cut,80,"#e8b9a9",red,0)+[1,2].map(k=>ln(x+k*s,y,x+k*s,y+w,"#97a291","5 4")+ln(x,y+k*s,x+w,y+k*s,"#97a291","5 4")).join("")+'<path d="M'+x+' '+y+' H'+(x+w)+' V'+(y+160)+' H'+(x+w-cut)+' V'+(y+w)+' H'+x+' Z" fill="none" stroke="#426c56" stroke-width="3"/>'+tx(x+120,58,"缺宫 "+n+"/3",20)+tx(x+120,345,n===1?"地＋人":"天＋地＋人",25)+tx(x+120,370,"以单个宫位面积为基准",15,"#776b52");});
 return svg("缺宫面积与三才补法",b,390);}
 case "layers":return svg("天地人三才系统",["天|神兽|麒麟、龙龟、神龟","地|补地气|太一符、卦牌、山海镇","人|人场|字画、太极符"].map((v,i)=>{let a=v.split("|"),y=55+i*95;return rect(30,y,580,80,i===1?sand:pale,"#c7bea9")+ci(85,y+40,27,"#fffaf0")+tx(85,y+49,a[0],28)+tx(132,y+32,a[1],22,ink,"start")+tx(132,y+59,a[2],18,"#716648","start")}).join(""),350);
 case "elements":return svg("五行颜色 · 河图数",[["金","白","4、9","#fffdf5"],["木","绿","3、8","#63916e"],["水","黑","1、6","#39474a"],["火","红","2、7","#bb6050"],["土","黄","5、10","#d9b765"]].map((v,i)=>{let x=76+i*122;return ci(x,110,40,v[3])+tx(x,179,v[0]+" · "+v[1],20)+tx(x,209,v[2],23)}).join(""),235);
 case "fu-picker":{const a=L16fu[selected]||L16fu[0];return svg(a[0]+"卦 · "+a[2],tx(320,67,"上方天数 "+a[3],20)+Array.from({length:a[3]},(_,i)=>ci(320+(i-(a[3]-1)/2)*48,106,18,a[5])).join("")+paint(173,140,294,94)+tx(320,190,a[0]+"卦",24,"#fff9e8")+Array.from({length:a[4]},(_,i)=>ci(320+(i-(a[4]-1)/2)*48,270,18,a[5])).join("")+tx(320,317,"下方地数 "+a[4]+" · 合计 "+(a[3]+a[4])+" 个",20),340);}
 case "qian":return svg("乾卦补地气：上九下四",Array.from({length:9},(_,i)=>ci(128+i*48,88,18,"#fffdf5")).join("")+tx(320,59,"天九 · 上方9个",17)+paint(110,130,360,150)+plaque(490,135)+tx(512,248,"卦牌",17)+Array.from({length:4},(_,i)=>ci(248+i*48,319,18,"#fffdf5")).join("")+tx(320,359,"地四 · 下方4个",17),380);
 case "full":return svg("完整三才补宫",ci(300,87,36,"#c6ab71")+tx(300,93,"山海镇",17)+paint(110,143,380,160)+plaque(510,150)+tx(533,263,"卦牌",17)+animal(202,361)+animal(398,361,-1)+tx(300,418,"一对麒麟 · 天之力",19)+tx(300,326,"太一符位于字画背后",15,"#756749"),440);
 case "medicine-box":return svg("北斗七星药盒",animal(170,114)+animal(470,114,-1)+rect(110,160,420,145,"#b69a6f","#8b704a",8)+rect(130,180,380,105,"#d3bb92","#a78b5b",6)+[[170,207],[215,219],[260,202],[300,218],[346,236],[392,222],[425,250]].map((p,i,a)=>(i?ln(a[i-1][0],a[i-1][1],p[0],p[1],"#8a7042"):"")+ci(p[0],p[1],5,"#fff0c7")).join("")+tx(320,330,"课堂器物结构示意",18),350);
 case "compass":case "meridians":case "kidney":case "second":{
 const isCompass=key==="compass",isMed=key==="meridians",cx=320,cy=330,r=155;
 const point=(i,R)=>[cx+R*Math.sin(i*Math.PI/12),cy-R*Math.cos(i*Math.PI/12)];
 let b=ci(cx,cy,r,"#e7eadf","#a8b09d")+ci(cx,cy,100,"#fcf8ee",gold);
 let names=["午","丁","未","坤","申","庚","酉","辛","戌","乾","亥","壬","子","癸","丑","艮","寅","甲","卯","乙","辰","巽","巳","丙"];
 if(isCompass){names.forEach((v,i)=>{let p=point(i,130),a=point(i-.5,101),z=point(i-.5,155);b+=ln(a[0],a[1],z[0],z[1],"#b3ad97")+tx(p[0],p[1]+6,v,19)});["离","坤","兑","乾","坎","艮","震","巽"].forEach((v,i)=>{let p=point(i*3,72);b+=tx(p[0],p[1]+6,v,23)});}
 else{L16med.forEach((v,i)=>{let p=point(i*2,155),q=point(i*2,226);b+=ci(p[0],p[1],17,isMed&&i===selected?ink:sand)+tx(p[0],p[1]+6,v[0],18,isMed&&i===selected?"#fff":ink)+tx(q[0],q[1]-5,v[1],17)+tx(q[0],q[1]+18,v[2],18,"#947542")});}
 if(isMed){let p=point(selected*2,118);b+=ln(cx,cy,p[0],p[1],red)+ci(cx,cy,5,red);}
 if(key==="kidney"){let a=point(0,155),z=point(12,155),p=point(6,155);b+=ln(a[0],a[1],z[0],z[1],red)+ln(cx,cy,p[0],p[1],red);[a,z,p].forEach(q=>b+=ci(q[0],q[1],7,"#fff9ef",red));}
 if(key==="second"){let a=point(2,155),z=point(14,155),p=point(20,155);b+=ln(a[0],a[1],z[0],z[1],red)+ln(cx,cy,p[0],p[1],red);[a,z,p].forEach(q=>b+=ci(q[0],q[1],7,"#fff9ef",red));}
 return svg(isCompass?"二十四山":isMed?"十二经络方位":key==="kidney"?"案例一 · 午酉子":"案例二 · 原课件连线待核",b+tx(320,63,"南 180°",19)+tx(320,606,"北 0°",19)+tx(25,336,"东",18)+tx(615,336,"西",18)+tx(320,643,"上南下北 · 左东右西",17,"#756749"),660);}
 default:return "";
 }
}

function lesson16Lookup(key,value){
 const e=L16e, med=key==="meridians", a=(med?L16med:L16fu)[value];
 const dirs={0:"正北",30:"东北偏北",60:"东北偏东",90:"正东",120:"东南偏东",150:"东南偏南",180:"正南",210:"西南偏南",240:"西南偏西",270:"正西",300:"西北偏西",330:"西北偏北"};
 const fields=med?[["地支与方位",a[0]+" · "+dirs[a[3]],a[3]+"°"],["课堂对应中药",a[2],a[1]]]:[["天数（上）",a[3]+" 个",a[2]],["地数（下）",a[4]+" 个",a[1]+" · 合计 "+(a[3]+a[4])+" 个"]];
 let info='<div class="l16-lookup-results">'+fields.map(v=>'<div><small>'+e(v[0])+'</small><strong>'+e(v[1])+'</strong><span>'+e(v[2])+'</span></div>').join("")+'</div>';
 if(!med)return info+lesson16Diagram(key,value);
 const cx=160,cy=151,r=91;
 const pos=(i,rr)=>[cx+rr*Math.sin(i*Math.PI/6),cy-rr*Math.cos(i*Math.PI/6)];
 const p=pos(value,r-16);
 let b='<svg class="l16-lookup-dial" viewBox="0 0 320 306" role="img" aria-label="上南下北左东右西的十二经络定位圆盘" xmlns="http://www.w3.org/2000/svg"><circle cx="160" cy="151" r="116" fill="#f0eadc" stroke="#b6a77f"/><circle cx="160" cy="151" r="69" fill="#e6ece0" stroke="#a3b09a"/>';
 b+='<line x1="160" y1="151" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#a96650" stroke-width="2.5"/><circle cx="160" cy="151" r="4" fill="#a96650"/>';
 L16med.forEach((v,i)=>{let q=pos(i,r);b+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="16" fill="'+(i===value?"#31594c":"#e3dac5")+'"/><text x="'+q[0]+'" y="'+(q[1]+5)+'" text-anchor="middle" font-size="16" fill="'+(i===value?"#fff":"#776340")+'">'+e(v[0])+'</text>';});
 b+='<g font-size="15" text-anchor="middle" fill="#31594c"><text x="160" y="22">南</text><text x="160" y="291">北</text><text x="22" y="157">东</text><text x="298" y="157">西</text></g></svg>';
 return info+b;
}
function lesson16LookupCard(key){
 const med=key==="meridians", order=med?[6,7,8,9,10,11,0,1,2,3,4,5]:[0,1,2,3,4,5,6,7], initial=med?10:0;
 const data=med?L16med:L16fu;
 return '<div class="l16-lookup"><h4>'+ (med?"十二经络方位速查":"太一符数量与排列查询")+'</h4><label class="l16-sr">'+(med?"选择经络":"选择卦位")+'</label><select aria-label="'+(med?"选择经络":"选择卦位")+'" class="l16-picker" data-l16-picker="'+key+'">'+order.map(i=>'<option value="'+i+'"'+(i===initial?' selected':'')+'>'+L16e(med?data[i][1]:data[i][0]+"卦 · "+data[i][1])+'</option>').join("")+'</select><div class="l16-live" aria-live="polite">'+lesson16Lookup(key,initial)+'</div><p class="l16-lookup-caption">'+(med?"上南下北 · 左东右西｜课堂对应关系，仅供复习":"圆形示意太一符数量，上方天数、下方地数")+'</p></div>';
}

function lesson16Styles(){
 if(document.getElementById("l16-styles"))return;
 const s=document.createElement("style");s.id="l16-styles";s.textContent=".l16-hero{background:linear-gradient(130deg,#274d41,#3c6655);color:#fff8e8;padding:26px 24px;border-radius:16px;margin:12px 0 20px}.l16-hero h1{color:inherit;margin:10px 0}.l16-hero p{color:#e8eee2}.l16-review{border:1px solid #d7d4ca;border-radius:14px;overflow:hidden;margin:16px 0 24px}.l16-review details+details{border-top:1px solid #dedbd2}.l16-review summary{display:flex;align-items:center;gap:14px;padding:17px 16px;cursor:pointer;list-style:none}.l16-review summary::-webkit-details-marker{display:none}.l16-review summary:after{content:'⌄';margin-left:auto;color:#6f796d;font-size:22px}.l16-review details[open] summary:after{content:'⌃'}.l16-num{flex:none;display:grid;place-items:center;width:44px;height:44px;background:#e1e9dd;color:#3d624e;border-radius:9px;font-size:18px;font-weight:700}.l16-review strong{display:block;font-size:17px}.l16-review small{display:block;color:#77796d;margin-top:4px;font-size:13px}.l16-answer{padding:0 18px 18px 74px;line-height:1.8}.l16-answer button{display:inline-block;margin-top:9px;border:1px solid #a7b9a4;background:#edf1e8;padding:7px 12px;border-radius:7px;color:#31594c;cursor:pointer}.l16-figure{margin:20px 0;padding:10px;border:1px solid #d9cdb1;border-radius:14px;background:#fbf8f0}.l16-svg{display:block;width:100%;height:auto;max-width:760px;margin:auto}.l16-figure figcaption{text-align:center;color:#776b52;font-size:13px;line-height:1.6;margin-top:8px}.l16-picker{width:100%;padding:10px;margin-bottom:8px;border:1px solid #b7bfae;border-radius:8px;background:#fffdf6;color:#31594c;font:inherit}.l16-nav{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.l16-nav button{border:1px solid #d6cbb2;border-radius:8px;background:#f5f0e4;padding:8px 10px;color:#31594c;cursor:pointer}.l16-hero small{letter-spacing:.12em}.l16-figure .l16-live{max-width:760px;margin:auto}@media(max-width:500px){.l16-answer{padding-left:18px}.l16-review summary{gap:10px;padding:15px 11px}.l16-review strong{font-size:16px}.l16-review small{font-size:12px}.l16-num{width:38px;height:38px}.l16-hero{padding:18px 14px}.l16-figure{padding:4px}}";
 s.textContent+=".l16-lookup{border:1px solid #d7d4ca;background:#fffdf8;border-radius:16px;padding:16px;margin:16px 0;color:#31594c;box-sizing:border-box}.l16-lookup h4{font-size:19px;margin:0 0 12px;color:#253e34}.l16-lookup .l16-picker{display:block;width:100%;box-sizing:border-box;border-radius:24px;padding:12px 16px;font-size:16px;min-height:46px;background:#f8f7f2;color:#243c32}.l16-lookup-results{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0 5px}.l16-lookup-results>div{min-width:0}.l16-lookup-results small{font-size:12px;color:#74786c;display:block}.l16-lookup-results strong{display:block;font-size:clamp(17px,4vw,24px);line-height:1.5;color:#31594c;overflow-wrap:anywhere}.l16-lookup-results>div+div strong{color:#977742}.l16-lookup-results span{font-size:13px;color:#74786c}.l16-lookup-dial{display:block;width:100%;height:auto;max-width:420px;margin:auto}.l16-lookup-caption{font-size:12px!important;text-align:center;color:#77796c;margin:4px 0}.l16-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@media(max-width:500px){.l16-lookup{padding:12px 10px}.l16-review .l16-answer{padding:0 10px 14px}.l16-lookup-results{gap:8px}}";document.head.appendChild(s);
}
async function renderLesson16(){
 lesson16Styles();
 const body=document.querySelector("#detailBody"),e=L16e;
 const inline=v=>e(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
 const cells=v=>v.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 try{
 const res=await fetch("./courses/lesson16-notes.md?v=20261210-v1");if(!res.ok)throw Error("课堂笔记读取失败："+res.status);
 const lines=(await res.text()).replaceAll("\r","").split("\n"),parts=[];let current=null,html="",items=[];
 const flush=()=>{if(items.length){html+="<ul>"+items.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>";items=[];}};
 for(let i=0;i<lines.length;i++){
 const line=lines[i];
 if(line.startsWith("## ")){flush();if(current)current.html=html;current={title:line.slice(3),html:""};parts.push(current);html="";continue;}
 if(!current)continue;
 const f=line.match(/^@图 ([a-z-]+) \| (.+)$/);
 if(f){flush();let k=f[1],d=lesson16Diagram(k);if(!d)throw Error("图解缺失："+k);
 let options=k==="fu-picker"?L16fu.map((a,i)=>[a[0]+"卦 · "+a[1],i]):k==="meridians"?L16med.map((a,i)=>[a[1]+" · "+a[0]+"位",i]):null;
 html+=options?lesson16LookupCard(k):'<figure class="lesson10-figure l16-figure"><div class="l16-live">'+d+'</div><figcaption>'+e(f[2])+'</figcaption></figure>';continue;}
 if(line.startsWith("### ")){flush();html+="<h4>"+inline(line.slice(4))+"</h4>";continue;}
 if(line.trim().startsWith("|")&&i+1<lines.length&&/^\s*\|?[\s:|-]+$/.test(lines[i+1])){flush();const heads=cells(line);i+=2;let rows=[];while(i<lines.length&&lines[i].trim().startsWith("|")){rows.push(cells(lines[i]));i++;}i--;html+='<div class="lesson03-table-wrap l13-table-wrap"><table class="lesson03-table l13-table" data-cols="'+heads.length+'"><thead><tr>'+heads.map(x=>"<th>"+inline(x)+"</th>").join("")+'</tr></thead><tbody>'+rows.map(row=>"<tr>"+heads.map((h,j)=>'<td data-label="'+e(h)+'">'+inline(row[j]||"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";continue;}
 if(line.startsWith("- ")){items.push(line.slice(2));continue;}flush();if(line.trim())html+="<p>"+inline(line)+"</p>";
 }
 flush();if(current)current.html=html;if(parts.length!==12)throw Error("章节数量异常");
 const review=[
 ["泰山石使用速查","三大作用、四个禁用方位、两种使用情况","镇守充能、转化、连接泰山能量。正北缺玄武、西南缺角可考虑；正南、正西、西北、东北禁用。普通住宅优先考虑山海镇。",[0]],
 ["形家三点定位","两兽一物、承接与转化","一个承接、两个转化。八卦镜反射，山海镇镇守转化，葫芦收摄；麒麟化无形，狮子抗有形，大象收摄流动之气。",[2]],
 ["补宫补角","天地人三才、缺角程度、物件选择","缺宫1/3：地＋人；缺宫2/3：天＋地＋人。天为神兽，地为太一符、卦牌、山海镇，人为字画、太极符。",[3,5]],
 ["太一符与河图数","五行颜色、数量、上下排列","金白13（上9下4）；木绿11（上3下8）；水黑7（上1下6）；火红9（上7下2）；土黄15（上5下10）。",[4]],
 ["十二精药与七宝香","中药分类、香药及五行对应","十二精药与七宝香取增益之象。生气对应七宝香，延年绝命对应金香，天医对应火香，辅弼对应木香，六煞对应水香。",[7,8]],
 ["十二经络与药王镇","二十四山、十二地支、经络与中药","一卦三山，一山15度。十二地支与十二经络、中药方位对应，课堂以三点定位案例说明其数理取象。",[9,10]]
 ];
 const reviewHtml=review.map((a,i)=>'<details><summary><span class="l16-num">'+String(i+1).padStart(2,"0")+'</span><span><strong>'+e(a[0])+'</strong><small>'+e(a[1])+'</small></span></summary><div class="l16-answer">'+e(a[2])+(i===3?lesson16LookupCard("fu-picker"):i===5?lesson16LookupCard("meridians"):"")+'<div>'+a[3].map(n=>'<button type="button" data-l16-jump="'+n+'">查看 '+e(parts[n].title)+'</button>').join(" ")+'</div></div></details>').join("");
 body.innerHTML='<div class="detailcat">课程档案 · 第十六课</div><div class="l16-hero"><small>COURSE ARCHIVE · LESSON 16</small><h1>补宫补角与中药风水</h1><p>气场调和 · 同频共振 · 太极点</p><p>天地人三才 / 太一符与河图数 / 十二经络与二十四山</p></div><section class="lesson-framework"><h2>第十六课重点复习速查</h2><p>点击展开六个重点，或跳转到完整笔记。</p><div class="l16-review">'+reviewHtml+'</div><h2>本课知识章节</h2><nav class="l16-nav">'+parts.map((p,i)=>'<button type="button" data-l16-jump="'+i+'">'+e(p.title)+'</button>').join("")+'</nav><div class="lesson-parts">'+parts.map((p,i)=>'<details class="lesson-part" id="lesson16-part-'+i+'"><summary><span class="lesson-part-title">'+e(p.title)+'</span><span class="lesson-part-summary">第'+(i+1)+'部分</span></summary><div class="lesson-part-body reader-text l13-reader">'+p.html+'</div></details>').join("")+'</div></section>';
 body.querySelector(".lesson-part")?.setAttribute("open","");
 body.querySelectorAll("[data-l16-jump]").forEach(b=>b.addEventListener("click",()=>{const t=document.getElementById("lesson16-part-"+b.dataset.l16Jump);if(t){t.open=true;t.scrollIntoView({behavior:"smooth",block:"start"});}}));
 body.querySelectorAll("[data-l16-picker]").forEach(b=>b.addEventListener("change",()=>{b.closest(".l16-lookup").querySelector(".l16-live").innerHTML=lesson16Lookup(b.dataset.l16Picker,Number(b.value));}));
 }catch(err){body.innerHTML="<h1>第十六课｜补宫补角与中药风水</h1><p>课程资料加载失败："+e(err.message)+"</p>";}
}
