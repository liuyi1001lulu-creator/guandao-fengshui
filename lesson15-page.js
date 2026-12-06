function lesson15Diagram(key){
 const e=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const tx=(x,y,s,size=16,color="#315b45",anchor="middle",weight=600)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'" font-weight="'+weight+'" font-family="Microsoft YaHei, PingFang SC, sans-serif">'+e(s)+'</text>';
 const rr=(x,y,w,h,fill="#e7ede2",stroke="#819480",rx=8,sw=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const ln=(x1,y1,x2,y2,color="#8b9c8c",width=2,dash="")=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const pg=(points,fill="#b99b62",stroke="none",width=1)=>'<polygon points="'+points+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
 const path=(d,color="#b99b62",width=2,dash="")=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
 const circ=(x,y,r,fill="#d5c39e",stroke="#9d8b69",sw=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 const pill=(x,y,w,s,fill="#e8eee5",color="#315b45")=>rr(x,y,w,30,fill,"#cbb98f",15,1)+tx(x+w/2,y+20,s,13,color);
 const tree=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0 L0 -55" stroke="#8a7658" stroke-width="8" stroke-linecap="round"/><path d="M0 -35 L-18 -53 M0 -26 L19 -48" stroke="#8a7658" stroke-width="4" stroke-linecap="round"/>'+circ(-13,-58,20,"#91aa7c","#66815f",1)+circ(12,-62,23,"#78996e","#66815f",1)+circ(0,-82,19,"#a9bd8e","#66815f",1)+'</g>';
 const building=(x,y,w,h,name,fill="#e2e8e6",stroke="#899e9e")=>{
  let out=rr(x+7,y+8,w,h,"#b7b4a8","#b7b4a8",8,0.5)+rr(x,y,w,h,fill,stroke,8,2);
  out+=pg((x+8)+','+y+' '+(x+w-8)+','+y+' '+(x+w-19)+','+(y-13)+' '+(x+20)+','+(y-13),"#f0eee5",stroke,1.5);
  const cols=Math.max(2,Math.floor((w-28)/39)), rows=Math.max(3,Math.floor((h-34)/34));
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)out+=rr(x+13+c*39,y+14+r*34,25,18,"#a9c4ca","#f5f1e8",3,1);
  out+=tx(x+w/2,y-23,name,14,"#315b65");
  return out;
 };
 const house=(x,y,w=120,h=84)=>{
  let out=pg((x-9)+','+(y+24)+' '+(x+w/2)+','+(y-28)+' '+(x+w+9)+','+(y+24),"#a58d67","#7c6c52",2);
  out+=rr(x,y+20,w,h-20,"#f3ead8","#9e8b69",5,2);
  out+=rr(x+14,y+39,25,23,"#b8cdd0","#8b9d9c",3,1)+rr(x+w-39,y+39,25,23,"#b8cdd0","#8b9d9c",3,1);
  out+=rr(x+w/2-14,y+h-29,28,29,"#a78358","#826b4d",3,1.5);
  out+=ln(x+w/2,y+h-26,x+w/2,y+h-3,"#d7c39b",1);
  return out;
 };
 const arrow=(x1,y1,x2,y2,color="#b85e4c",width=4)=>{
  const dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/len,uy=dy/len;
  const bx=x2-ux*15,by=y2-uy*15,px=-uy*7,py=ux*7;
  return ln(x1,y1,bx,by,color,width)+pg(x2+','+y2+' '+(bx+px)+','+(by+py)+' '+(bx-px)+','+(by-py),color);
 };
 const svg=(title,subtitle,body)=>{
  const id="l15-"+key;
  return '<svg class="l15-svg" viewBox="0 0 760 420" role="img" aria-label="'+e(title)+'课堂形态示意图" xmlns="http://www.w3.org/2000/svg">'+
   '<defs><linearGradient id="'+id+'paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#f0eadc"/></linearGradient><linearGradient id="'+id+'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf2ef"/><stop offset="1" stop-color="#dce8e2"/></linearGradient><linearGradient id="'+id+'jade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#356c5c"/><stop offset="1" stop-color="#173f38"/></linearGradient></defs>'+
   '<rect x="4" y="4" width="752" height="412" rx="20" fill="url(#'+id+'paper)" stroke="#d9c79e" stroke-width="2"/>'+
   '<path d="M18 95 Q95 65 165 92 T310 90 T455 91 T610 89 T742 95" fill="none" stroke="#e6d9bb" stroke-width="1.5"/>'+
   '<path d="M18 365 Q90 330 165 365 T310 363 T455 365 T610 360 T742 366 L742 402 L18 402Z" fill="#e8eee4" opacity=".68"/>'+
   '<path d="M25 28 Q55 8 83 28 M675 28 Q705 8 735 28" fill="none" stroke="#d9c79e" stroke-width="2"/>'+
   '<rect x="28" y="20" width="190" height="30" rx="15" fill="url(#'+id+'jade)"/>'+tx(123,40,"第十五课 · 外部形煞",13,"#fff8e8")+
   tx(730,43,title,23,"#214d40","end",700)+tx(30,76,subtitle,13,"#756b59","start",500)+
   body+
   tx(730,398,"课堂图解 · 非比例测绘图",10,"#8a806e","end",500)+
   '</svg>';
 };
 switch(key){
 case "sequence":{
  const labels=[["看形","辨认外部形态"],["看向","是否正对住宅"],["看影响","是否可能影响到你"],["先避凶","优先减少直接冲向"],["再化煞","再选对应方法"]];
  let out='';
  labels.forEach((v,i)=>{const x=24+i*143;out+=rr(x,145,126,125,i===3?"#f4eee0":"#edf2eb",i===3?"#d9c69e":"#bdcec2",12,1.5)+circ(x+63,174,16,i===3?"#d7bf8b":"#c8d7c8","none",0)+tx(x+63,179,String(i+1).padStart(2,"0"),11,"#fffdf6")+tx(x+63,215,v[0],19,i===3?"#8a6330":"#315b45")+tx(x+63,243,v[1],11,"#667064");if(i<4)out+=tx(x+135,215,"›",27,"#b99b62");});
  return svg("本课判断次序","形煞判断不是只看物体，还要看它是否指向并影响住宅。",out+pill(215,310,330,"能先避开，再讨论化解","#f4eee0","#765c35"));
 }
 case "four-symbols":{
  let out=rr(270,122,220,215,"#f6f0e3","#a58e67",12,2)+rr(302,160,156,177,"#e6e9df","#a58e67",4,2);
  out+=pg("290,160 380,105 470,160","#bca67f","#8f7b5a",2)+rr(352,220,56,117,"#a78358","#806849",3,2);
  out+=rr(332,183,35,28,"#a9c4ca","#829b9c",3)+rr(393,183,35,28,"#a9c4ca","#829b9c",3);
  out+=tree(145,330,1.05)+tree(610,330,1.05);
  out+=pill(55,135,170,"左辅 · 青龙 / 龙边","#e7eee3","#315b45")+pill(535,135,170,"右弼 · 白虎 / 虎边","#edf1f5","#4c657c");
  out+=path("M230 185 C250 185 258 185 276 198","#6c9470",2,"5 4")+path("M535 185 C515 185 506 185 486 198","#7893a4",2,"5 4");
  out+=rr(312,86,136,30,"#e7e9e2","#aab7a8",15)+tx(380,106,"玄武 · 后方",14,"#4d6474");
  out+=pill(65,355,170,"加强左辅","#f4eee0","#8a6330")+pill(525,355,170,"右侧较弱可考虑水景","#edf1f5","#4c657c");
  out+=tx(380,385,"门口四象位置示意",12,"#77694f");
  return svg("四象无理","课件标注：左辅青龙、右弼白虎、玄武；留意格局是否失衡。",out);
 }
 case "tian-sha":{
  let out=building(70,115,280,218,"高楼 A","#dce7e8","#819ba2")+building(410,115,280,218,"高楼 B","#e9e3d7","#a99a7c");
  out+=rr(350,115,60,215,"#f3e4dd","#c17a66",5,1.5)+rr(362,125,36,185,"#f7eee8","#d18a73",3,1);
  out+=ln(350,118,350,329,"#b95e4c",2,"6 5")+ln(410,118,410,329,"#b95e4c",2,"6 5");
  out+=tx(380,172,"狭长",16,"#a34e40")+tx(380,199,"空隙",16,"#a34e40")+arrow(380,225,380,286,"#b85e4c",5);
  out+=house(322,294,116,80)+pill(315,377,130,"住宅 · 正对空隙","#f4eee0","#765c35");
  out+=tx(380,105,"两楼之间形成狭长通道",12,"#8b7357");
  return svg("天斩煞","两栋较高建筑之间形成狭长空隙，重点观察空隙方向是否正对住宅。",out);
 }
 case "road":{
  let out=pg("255,175 505,175 675,385 85,385","#b9b9ad","#8f9388",2)+pg("300,180 460,180 585,385 175,385","#d8d6ca","none");
  out+=ln(380,205,380,378,"#fffdf6",4,"18 13")+arrow(380,348,380,236,"#b85e4c",5);
  out+=house(318,112,124,88)+pill(318,208,124,"住宅 / 店铺","#f4eee0","#765c35");
  out+=tree(115,340,1)+tree(645,340,1)+tree(180,250,.65)+tree(580,250,.65);
  out+=pill(42,112,178,"道路直线指向住宅","#f7eee7","#99543f");
  out+=rr(535,105,176,76,"#f6f0e3","#d7c49b",10)+tx(623,133,"课件提示",12,"#8a6330")+tx(623,158,"高速流通的能量",13,"#315b45");
  return svg("路冲煞","道路形成直线，延伸并指向住宅或店铺。",out);
 }
 case "corner":{
  let out=rr(55,132,290,210,"#dfe7e5","#8ea29c",8,2)+rr(80,160,88,60,"#b3cbd0","#f7f2e8",3)+rr(188,160,88,60,"#b3cbd0","#f7f2e8",3)+rr(80,245,88,60,"#b3cbd0","#f7f2e8",3)+rr(188,245,88,60,"#b3cbd0","#f7f2e8",3);
  out+=pg("345,132 430,202 345,272","#c6b493","#8e7957",2)+path("M405 202 L510 238 L405 273","#b85e4c",3,"8 6")+arrow(430,238,530,238,"#b85e4c",4);
  out+=house(545,202,112,82)+pill(548,292,106,"住宅窗户","#f4eee0","#765c35");
  out+=pill(58,90,170,"邻近建筑尖角","#e7eee3","#315b45")+pill(485,115,208,"尖角朝向住宅","#f7eee7","#99543f");
  out+=rr(72,355,616,30,"#f4eee0","#d9c69e",15)+tx(380,375,"课件校对：角煞页标注“凸面八卦镜 + 一对狮子”",13,"#765c35");
  return svg("角煞","邻近建筑的尖角、墙角等突出形态朝向住宅。",out);
 }
 case "eaves":{
  let out=rr(65,145,285,190,"#e3e8e2","#8d9c8e",8,2)+rr(96,190,82,58,"#b5cbd0","#f8f3e8",3)+rr(215,190,82,58,"#b5cbd0","#f8f3e8",3);
  out+=pg("45,145 205,70 370,145 350,165 205,110 66,165","#9e8a67","#806e50",2)+path("M350 145 L448 192 L350 192","#9a8059",5)+ln(350,145,448,192,"#b85e4c",4);
  out+=arrow(448,192,542,235,"#b85e4c",4)+house(548,211,112,82)+pill(548,302,112,"住宅","#f4eee0","#765c35");
  out+=pill(70,90,160,"楼顶角 / 阁楼","#e7eee3","#315b45")+pill(485,150,205,"屋檐或屋角外冲","#f7eee7","#99543f");
  out+=tx(205,365,"观察邻近建筑的屋角、檐口与住宅之间的指向关系",12,"#77694f");
  return svg("飞檐煞","课件举出楼顶角、阁楼等形态，观察屋角或尖锐边缘是否朝向住宅。",out);
 }
 case "reflection":{
  let out=building(65,120,235,222,"玻璃建筑","#d9e9ed","#86a7b0");
  for(let i=0;i<5;i++)out+=ln(82+i*43,137,82+i*43,330,"#d8edf0",2);
  out+=circ(125,95,24,"#e9c978","#d5a84e",2);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;out+=ln(125+Math.cos(a)*30,95+Math.sin(a)*30,125+Math.cos(a)*42,95+Math.sin(a)*42,"#d5a84e",2);}
  out+=path("M305 155 L410 205 L305 255 M305 160 L440 215 L305 270","#d6a84b",3)+arrow(405,205,520,238,"#c28d39",4);
  out+=house(535,198,118,86)+rr(552,225,28,34,"#a8c4ca","#819ba2",3,1)+path("M550 218 Q565 205 580 218 M550 265 Q565 252 580 265","#b68c68",2);
  out+=tree(490,340,.72)+pill(70,355,180,"拉窗帘 / 遮挡反光","#f4eee0","#765c35")+pill(275,355,200,"窗台绿植 / 拱形绿植架","#e7eee3","#315b45");
  return svg("反光煞","玻璃墙面反射光线，投向住宅门窗，课件旁注“光污染”。",out);
 }
 case "broken":{
  let out=rr(60,135,280,205,"#d8d9cf","#9b9b8d",12,2)+pg("60,135 120,98 180,135","#b8b7aa","#8f8d81",1.5)+pg("230,135 290,98 340,135","#b8b7aa","#8f8d81",1.5);
  out+=path("M120 340 L120 252 C120 185 275 185 275 252 L275 340","#4a514a",4)+path("M136 340 L136 260 C136 207 259 207 259 260 L259 340","#667066",2);
  out+=path("M275 255 C360 255 425 255 520 255","#a05b49",4,"8 6")+arrow(420,255,535,255,"#a05b49",4);
  out+=house(545,215,112,82)+pill(545,305,112,"住宅","#f4eee0","#765c35");
  out+=pill(70,90,190,"建筑开口 / 缺口","#e7eee3","#315b45")+pill(390,125,230,"阴暗洞口朝向住宅","#f7eee7","#99543f");
  out+=tx(200,370,"课件提示：留意“阴森之气”是否正对家中",13,"#765c35");
  return svg("破口煞","课件以建筑开口、缺口及阴暗洞口作示意，观察其是否朝向住宅。",out);
 }
 case "electromagnetic":{
  let out='';
  out+=path("M90 330 L145 125 L200 330 M108 260 H182 M119 220 H171 M130 180 H160 M145 125 L145 95 M112 200 L178 200 M126 158 L164 158","#788b83",4)+path("M145 125 L112 158 L178 158 Z M145 95 L130 158 M145 95 L160 158","#788b83",2);
  out+=path("M270 330 L270 165 M240 180 L300 180 M250 205 L290 205 M260 230 L280 230 M245 165 L295 165","#8b8f84",5)+path("M245 165 L270 130 L295 165","#8b8f84",3);
  out+=rr(355,240,100,90,"#d8d4c8","#9b927d",6,2)+rr(370,212,70,28,"#c6c3b7","#9b927d",3,2)+ln(375,260,435,260,"#9b927d",2)+ln(375,280,435,280,"#9b927d",2);
  out+=path("M205 170 Q250 195 205 220 M215 145 Q282 195 215 245 M300 170 Q330 195 300 220 M315 145 Q365 195 315 245","#8aa4ad",2,"6 6");
  out+=house(540,220,118,84)+pill(525,315,148,"住宅","#f4eee0","#765c35");
  out+=pill(58,355,170,"电塔","#edf1f5","#4c657c")+pill(245,355,170,"信号塔","#edf1f5","#4c657c")+pill(432,355,170,"变电站","#edf1f5","#4c657c");
  out+=tx(380,105,"课件列举的外部设施",14,"#765c35");
  return svg("电磁煞","课件列举电塔、信号塔、变电站，并标注电磁波、脑电波。",out);
 }
 case "construction":{
  let out=rr(55,275,455,62,"#d7c6a5","#a58b64",8,2)+path("M60 285 Q150 265 235 286 T410 282 T510 286","#a58b64",3);
  out+=rr(105,230,145,42,"#d7b56f","#a58b64",6,2)+rr(130,207,72,25,"#d9d7c9","#9d927a",4,2);
  out+=path("M240 231 L300 180 L345 202 L324 229 M345 202 L382 255 L363 263","#a58b64",8)+path("M295 182 L318 149 L350 150 L364 178","#a58b64",6);
  out+=circ(145,282,22,"#6f7774","#505b58",3)+circ(224,282,22,"#6f7774","#505b58",3);
  out+=path("M75 330 L75 356 L220 356 L220 330 M90 345 L200 345","#8d9b99",5);
  out+=path("M265 335 L265 365 L410 365 L410 335","#8d9b99",5);
  out+=house(555,210,112,84)+pill(555,300,112,"住宅","#f4eee0","#765c35");
  out+=arrow(420,245,540,245,"#b85e4c",4);
  out+=pill(55,110,175,"地铁 / 矿区","#f4eee0","#765c35")+pill(250,110,180,"修路 / 修管道","#f4eee0","#765c35")+pill(450,110,180,"打井 / 开挖","#f4eee0","#765c35");
  out+=rr(65,370,630,25,"#e7eee3","#bdcec2",12)+tx(380,387,"课件图示：气口或对应方位 · 铜葫芦 + 一对麒麟",12,"#315b45");
  return svg("动土煞","课件用“地气不稳”概括，列举地铁、矿区、修路、修管道、打井等。",out);
 }
 case "empty-building":{
  let out=building(65,125,300,218,"烂尾楼 / 空置商厦","#d6d9d3","#87918a");
  out+=rr(82,105,265,26,"#b8b6aa","#8d8c81",4,1);
  out+=path("M95 125 L95 343 M150 125 L150 343 M205 125 L205 343 M260 125 L260 343 M315 125 L315 343","#8f9890",2,"7 6");
  out+=path("M65 178 L365 178 M65 235 L365 235 M65 292 L365 292","#9ba39a",2,"6 6");
  out+=rr(110,205,42,34,"#69716c","#59615c",3,1)+rr(215,205,42,34,"#69716c","#59615c",3,1)+rr(270,263,42,34,"#69716c","#59615c",3,1);
  out+=path("M365 240 C425 240 470 240 520 240","#a05b49",3,"8 7")+arrow(445,240,535,240,"#a05b49",4);
  out+=house(545,205,112,84)+pill(545,296,112,"住宅","#f4eee0","#765c35");
  out+=tree(410,345,.75)+tree(480,345,.75);
  out+=pill(58,355,220,"阳台：高大粗枝绿植","#e7eee3","#315b45")+pill(315,355,220,"天然材质麒麟，对准空楼","#f4eee0","#765c35");
  out+=tx(205,88,"人气少、使用活动不足",13,"#77694f");
  return svg("空楼煞","烂尾楼或长期缺少人气的商厦，课堂归为生气不足的外部格局。",out);
 }
 case "beam":{
  let out=rr(55,112,650,245,"#f7f2e7","#c8b894",12,2)+rr(75,130,610,30,"#e7e0d2","#b9aa8c",4,1);
  out+=rr(125,160,500,36,"#aa8b61","#806947",5,2)+ln(135,168,615,168,"#e0cda5",2);
  out+=path("M170 196 V265 M375 196 V265 M580 196 V265","#b85e4c",3)+pg("162,259 178,259 170,274","#b85e4c")+pg("367,259 383,259 375,274","#b85e4c")+pg("572,259 588,259 580,274","#b85e4c");
  out+=rr(210,285,330,42,"#e1e7df","#9aaa9b",7,1.5)+rr(230,267,290,22,"#d7ded4","#9aaa9b",6,1.5)+rr(250,250,250,20,"#b8c9c5","#8fa29e",6,1.5);
  out+=rr(286,70,188,36,"#e7d7b5","#a88e60",6,1.5)+tx(380,94,"天官赐福",20,"#805f31");
  out+=path("M155 205 C140 220 140 244 155 254 M595 205 C610 220 610 244 595 254","#b99b62",2)+circ(155,205,9,"#c7a96d","#987c4c")+circ(595,205,9,"#c7a96d","#987c4c");
  out+=pill(95,365,220,"横梁下方：压力大","#f7eee7","#99543f")+pill(445,365,220,"课件图示：两侧各一小玉葫芦","#f4eee0","#765c35");
  return svg("房梁煞","课件示意横梁压顶，并标注压力大；图中出现天官赐福牌与两侧小玉葫芦。",out);
 }
 case "objects":{
  const data=[["麟","麒麟","无形之力","#edf2eb","#bdcec2"],["狮","狮子","对抗有形之煞","#f7eeea","#e0beb4"],["象","大象","收摄有形之气","#edf1f5","#bccbd8"],["镜","八卦镜","反射","#f4eee0","#d9c69e"],["葫","葫芦","收","#edf2eb","#bdcec2"],["镇","山海镇","稳","#f4eee0","#d9c69e"]];
  return '<div class="l15-object-grid">'+data.map(d=>'<div class="l15-object-card" style="background:'+d[3]+';border-color:'+d[4]+'"><b>'+d[0]+'</b><strong>'+d[1]+'</strong><span>'+d[2]+'</span></div>').join("")+'</div>';
 }
 default:return "";
 }
}
function ensureLesson15VisualStyles(){
 if(document.getElementById("lesson15-visual-styles"))return;
 const style=document.createElement("style");
 style.id="lesson15-visual-styles";
 style.textContent=[
  ".l15-figure{margin:22px 0 28px;padding:12px;border:1px solid #dfd0b2;border-radius:16px;background:linear-gradient(145deg,#fffdf7,#f6f0e4);box-shadow:0 8px 24px rgba(91,76,48,.08);overflow:hidden}",
  ".l15-figure .l13-graphic-wrap{padding:2px;background:transparent}",
  ".l15-svg{display:block;width:100%;max-width:900px;height:auto;margin:0 auto}",
  ".l15-figure figcaption{margin:9px auto 2px;max-width:850px;text-align:center;color:#796d58;font:12px/1.8 var(--serif)}",
  ".l15-shape-heading{display:flex;align-items:center;gap:10px;margin:28px 0 12px;padding:10px 14px;border-left:4px solid #b99b62;border-bottom:1px solid #e5d8c0;background:linear-gradient(90deg,#f2eee3,transparent);color:#214d40}",
  ".l15-shape-badge{display:inline-grid;place-items:center;flex:0 0 30px;height:30px;border:1px solid #c7ac73;border-radius:50%;background:#244d42;color:#fff5df;font:12px Georgia,serif;box-shadow:0 2px 5px #9c865522}",
  ".l15-shape-index button{border:1px solid #dfd1b8;border-radius:10px;background:linear-gradient(150deg,#fffdf8,#f4efe4);padding:12px;box-shadow:0 3px 10px rgba(91,76,48,.05);transition:transform .18s,border-color .18s,box-shadow .18s}",
  ".l15-shape-index button:hover{transform:translateY(-2px);border-color:#b99b62;box-shadow:0 7px 16px rgba(91,76,48,.10)}",
  ".l15-shape-index button b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#285446;color:#fff3dc;margin:0 0 7px;font:11px Georgia,serif}",
  ".l15-shape-index button strong{color:#294f43;font-size:13px}",
  ".l15-shape-index button small{color:#81745e}",
  ".l15-quick button{border-radius:10px;box-shadow:0 3px 10px rgba(91,76,48,.05)}",
  ".l15-object-card{box-shadow:0 3px 10px rgba(91,76,48,.05)}",
  "@media(max-width:640px){.l15-figure{padding:6px;margin:16px 0 22px;border-radius:11px}.l15-svg{min-width:0}.l15-figure figcaption{font-size:11px}.l15-shape-heading{margin-top:22px;padding:8px 10px}}"
 ].join("");
 document.head.appendChild(style);
}
async function renderLesson15(){
 ensureLesson15VisualStyles();
 const body=document.querySelector("#detailBody");
 const escText=(v)=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const inline=(v)=>escText(v).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
 const cells=(line)=>line.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
 const rule=(line)=>/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
 const shapeTitles=["天斩煞","路冲煞","角煞","飞檐煞","反光煞","破口煞","电磁煞","动土煞","空楼煞","房梁煞"];
 const shapeSubs=["两楼之间的狭长空隙","道路直线或十字路口冲向住宅","建筑尖角朝向住宅窗户","屋顶角、阁楼或屋檐朝向住宅","玻璃反射光线","阴暗开口、缺口朝向窗口","电塔、信号塔、高压线、变电站","地铁、工地、修路、打井等","烂尾楼、低人气商厦","横梁位于室内空间上方"];
 body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><h1>第十五课｜化煞：先避凶，再化煞</h1><p>正在读取第十五课课堂资料……</p>";
 try{
  const res=await fetch("./courses/lesson15-notes.md?v=20261206-l15-notes-v5");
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
  const quick=[["先避凶，再化煞","先给房子治病，再练童子功",0],["四象格局与龙砂穴水","青龙、白虎、朱雀、玄武及住宅形势",1],["十类形煞图解","从天斩煞到空楼煞、房梁煞",2],["化煞物件与三点定位","承接、转化与物件分工",3]].map(q=>"<button type='button' data-lesson15-part='"+q[2]+"'><strong>"+q[0]+"</strong><span>"+q[1]+"</span></button>").join("");
  const shapeIndex=shapeTitles.map((title,i)=>"<button type='button' data-lesson15-shape='"+i+"'><b>"+String(i+1).padStart(2,"0")+"</b><strong>"+title+"</strong><small>"+shapeSubs[i]+"</small></button>").join("");
  const content=parts.map((p,i)=>"<details class='lesson-part' id='lesson15-part-"+i+"'><summary><span class='lesson-part-title'>"+escText(p.title)+"</span><span class='lesson-part-summary'>第"+(i+1)+"部分</span></summary><div class='lesson-part-body reader-text l13-reader'>"+p.html+"</div></details>").join("");
  body.innerHTML="<div class='detailcat'>课程档案 · 第十五课</div><div class='l15-hero'><div><div class='l15-hero-kicker'>COURSE ARCHIVE · LESSON 15</div><h1>化煞：先避凶，再化煞</h1><p>先给房子治病：看整体四象、辨认十类形煞，再按方向与影响选择处理方法。</p><blockquote>形煞物倒下，看能不能影响到你。</blockquote><div class='l15-hero-tags'><span>四象格局</span><span>十类形煞</span><span>物件象意</span></div></div><div class='l15-hero-mark'><span>形</span><small>先识其形<br>再论其势</small></div></div><div class='summary'>本课先讲四象格局、龙砂穴水向与住宅整体状态，再讲十类形煞、对应物件、三点定位以及距离和楼层判断。正文以课堂口述为主，保留老师的案例和判断口径。</div><section class='lesson-framework'><h2>四个重点复习入口</h2><nav class='l15-quick'>"+quick+"</nav><h2>十类形煞 · 图解索引</h2><nav class='l15-shape-index'>"+shapeIndex+"</nav><h2>本课知识章节（"+parts.length+"部分）</h2><nav class='lesson03-map-grid'>"+nav+"</nav><div class='lesson-parts'>"+content+"</div></section><div class='source'>资料来源：本轮补充的第十五课课堂口述。按课堂术语、案例与讲解顺序整理；未展开的“三点定位”中两个转化点保留待补。图解为原创学习示意。传统风水象意不替代建筑安全、环境检测或医疗判断。</div>";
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
