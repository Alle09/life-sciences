(function(){
"use strict";
var IMG=function(id){return "img/"+id+".jpg"};
var CATS=["Magnetic Stirrers & Hot Plates","Overhead Stirrers & Homogenizers","Laboratory Centrifuges","Laboratory Mixers & Shakers","Water Bath & Dry Bath Incubators","Rotary Vacuum Evaporators","Vacuum Pumps & Peristaltic Pumps","Laboratory Ovens & Incubators","Vertical Autoclaves & Muffle Furnaces","Laboratory Refrigerators & Freezers","Laminar Air Flow Cabinets","Biosafety Cabinets","Laboratory Fume Hoods"];
/* id, name, model, category index, specs (from the Biotrix catalogue) */
var P=[
["magnetic-stirrer","Magnetic Stirrer","BLS-Stirrer",0,["Speed range: 0 ~ 2000 rpm","Max. stirring capacity: up to 2000 ml","Plate: 150 × 180 mm","Brushless DC motor"]],
["stirrer-hotplate-350hs","Magnetic Stirrer with Hot Plate","BLS-350HS",0,["Digital LCD ceramic hot plate","Heating: RT+5°C ~ 350°C","Speed: 200 ~ 1600 rpm","Capacity: 5 L, timer up to 99 h 59 min"]],
["multi-position-stirrer","Multi-Position Magnetic Stirrer Hot Plate","BLS-400HSD / BLS-600HSD",0,["4 and 6 positions","Top plate: 50 ~ 300°C","Speed: 0 ~ 1500 / 2000 rpm","Max. capacity: 4 × 2 L"]],
["digital-hot-plate","Digital Hot Plate","BLS-200HP",0,["Top plate: 50 ~ 300°C","Temperature stability: ±2°C","Power: 680 W","Plate: 170 × 170 mm, ceramic coated"]],
["overhead-stirrer","Overhead Stirrer","BLS-20/40",1,["Speed: 0 ~ 1500 rpm","Capacity (H2O): 20 L / 40 L","Chuck: 0.5 – 10 mm","Power: 200 W"]],
["high-speed-homogenizer","High Speed Homogenizer","BLS-100H",1,["Speed: 8,000 ~ 30,000 rpm","Process volume: 0.5 ~ 250 ml","7-step speed regulation","SS316 stainless steel contact material"]],
["digital-homogenizer","Digital High Speed Homogenizer","BLS-500D",1,["Speed: 500 ~ 30,000 rpm","Process volume: 10 ml – 40 L","Max. viscosity: 10,000 cps","316L stainless steel / PTFE contact material"]],
["mini-centrifuge","Laboratory Mini Centrifuge","BLS-MiniSpin",2,["Speed: 6000 / 8000 rpm","Max. RCF: 2680 / 2980 ×g","Capacity: 8 tubes × 1.5 / 2.0 ml","Timer: 0 – 9999 min"]],
["centrifuge-low-speed","Laboratory Centrifuge (Low Speed)","BLS-Spin",2,["Speed: 4000 rpm","Max. RCF: 2434 ×g","Capacity: 20 ml × 6 / 12 tubes","Brushless DC motor, noise ≤ 56 dB"]],
["refrigerated-centrifuge","Refrigerated High Speed Centrifuge","BLS-High RefrigSpin",2,["Speed: 18,500 / 20,500 rpm","Max. RCF: 23,900 / 28,200 ×g","Temperature: −20°C ~ 40°C (±1°C)","LCD time and speed display"]],
["digital-vortex-mixer","Digital Vortex Mixer","BLS-Digi-Vortexer",3,["Speed: 1000 ~ 2800 rpm","Timer: 0 s ~ 99 min 59 s","Orbit: 3 mm, max. load 1.0 kg","Brushless DC motor"]],
["orbital-shaker","Orbital Shaker","BLS-10-OS / BLS-20-OS",3,["Speed: 50 ~ 300 rpm","Orbit: 20 mm","Platform: 240 × 240 mm","Max. load: 2.5 kg, PID controller"]],
["incubator-shaker","Incubator Shaker","BLS-20-IS / BLS-30-IS",3,["Speed: 50 ~ 250 rpm","Temperature: RT+5°C ~ 60°C","Accuracy: ≤ ±0.5°C","Platform: 350 × 350 mm, SS304 interior"]],
["refrigerated-incubator-shaker","Refrigerated Incubator Shaker","BLS-300RiS",3,["Speed: 0 ~ 300 rpm","Temperature: 4°C ~ 60°C","Stability: ≤ ±0.3°C","PID controller, SS304 interior"]],
["water-bath","Water Bath","BLS-WBR",4,["Capacity: 8 / 15 L (6 / 12 holes)","Temperature: RT+5°C ~ 100°C","Accuracy: ±0.5°C, PT-100 sensor","Single or double walled"]],
["dry-bath-incubator","Dry Bath Incubator","BLS-200DH",4,["Temperature: RT+5°C ~ 110°C","Uniformity: ±0.5°C","Timer: 1 min ~ 99 h 59 min","Block quantity: 1 (max. 4)"]],
["ultrasonic-bath","Ultrasonic Bath (Sonicator)","BLS-xxEFD",4,["Capacity: 2 L to 27 L","Temperature: RT to 80°C","Frequency: 40 / 59 kHz","Timer: 1 – 99 min"]],
["sample-concentrator","Sample Concentrator","BLS-200C",4,["Temperature: RT+5°C ~ 160°C","Heating time: ≤ 15 min (25°C to 160°C)","Gas flow: 0 ~ 15 L/min","1 standard block"]],
["rotary-evaporator-200re","Rotary Vacuum Evaporator","BLS-200RE",5,["Heating: RT to 200°C, PID controller","Rotation: 0 ~ 300 rpm","Evaporating flask: 1 L (max. 50 ml to 3 L)","Motor lifting: manual / automatic"]],
["rotary-evaporator-300re","Rotary Vacuum Evaporator","BLS-300RE",5,["Heating: RT to 210°C","Rotation: 0 ~ 280 rpm, 3.5\" LCD","Time setting: 1 – 999 min","Evaporating flask: 1 L (max. 3 – 5 L)"]],
["water-circulating-chiller","Water Circulating Chiller","BLS-xxCWB",5,["Reservoir: 5 L / 8 L","Temperature: −5°C / −10°C to 100°C","Cooling capacity: 700 – 1600 W","Flow rate: 15 – 30 L/min"]],
["vacuum-pumps","Vacuum Pumps","BLS-xxV",6,["Single stage","Max. flow rate: 22 – 60 L/min","Motor speed: 1450 rpm","Noise level: 50 dB"]],
["hot-air-oven","Laboratory Hot-Air Oven","BLS-xx-OD / BLS-xx-DOC",7,["Chamber: 45 L to 325 L","Temperature: RT+10°C ~ 250°C (±2°C)","Digital LED display, PID controller","SS304 inner chamber"]],
["vacuum-oven","Vacuum Oven","BLS-xxKZG / BLS-xx-VOS",7,["Capacity: 25 L and 50 L","Temperature: RT+5°C ~ 250°C","Double wall, PT-100 sensor","Oil charge vacuum pump (standard)"]],
["bod-incubator","Laboratory BOD Incubator","BLS-xxx-BOD",7,["Volume: 115 / 170 / 285 L","Temperature: +5°C ~ 60°C","Resolution: 0.1°C","Digital LED display with touch keypads"]],
["bacteriological-incubator","Bacteriological Incubator","BLS-xx-BI",7,["Capacity: 28 L to 215 L","Temperature: RT+5°C ~ 60°C","Resolution: 0.1°C","PID controller"]],
["co2-incubator","CO2 Incubator","BLS-80-CO2 / BLS-160-CO2",7,["Capacity: 80 L / 160 L","Temperature: RT+5°C ~ 55°C","CO2 range: 0 ~ 20%","Air-jacketed heating"]],
["vertical-autoclave","Autoclave (Vertical) - GMP","BLS-xxx-AV",8,["Fully automatic","Capacity: 22 L to 175 L","Sterilizing temperature: 121°C to 134°C","SS304 inner and outer chamber"]],
["laboratory-refrigerator","Laboratory Refrigerator","BLS-xxxV",9,["Capacity: 50 ~ 1500 L","Temperature: 2°C ~ 8°C","High / low temperature and sensor failure alarm","Optional alarm system, temperature printer"]],
["deep-freezer","Laboratory Deep Freezer","BLS-20V / 40V / 60V / 86V xxxULF",9,["Capacity: 50 ~ 1500 L","Temperature: −25 ~ −40°C / −60 ~ −86°C","High / low temperature and sensor failure alarm","Optional remote alarm system"]],
["laminar-air-flow","Laminar Air Flow Cabinet","BLS-LAF-V/H",10,["Vertical / horizontal airflow","Cleanliness class: Class 100","Wind speed: 0.3 – 0.6 m/s (adjustable)","Working zone: 2' × 2 / 3' × 2 / 4' × 2 ft"]],
["biosafety-cabinet","Bio-Safety Cabinet (Class II)","BLS-BSCII",11,["Working size: 2' × 2' to 6' × 2' ft","HEPA filter 99.999% (ULPA optional)","Inflow 0.53 m/s, down flow 0.30 m/s","Microprocessor controller, LCD display"]],
["fume-hood","Laboratory Fume Hood","BLS-LFH",12,["Working size: 4' × 2 to 8' × 3 ft","Aerodynamic / standard types","Airflow: 1800 m³/hr, velocity ≥ 0.5 m/s","Black granite or SS304 working top"]]
];
var FEAT=["vacuum-oven","hot-air-oven","vertical-autoclave"];
var NOTE={"vacuum-oven":"Catalogue range: RT+5°C to 250°C","hot-air-oven":"Catalogue range: RT+10°C to 250°C","vertical-autoclave":"Sterilizing temperature: 121°C to 134°C"};
var VALS=["Precision Engineering","Reliable Performance","Quality Construction","Customer-Focused Solutions"];
var IND=["Pharmaceutical Research","Chemical Analysis","Research & Development","Biotechnology & Life Sciences","Educational Institutions","Industrial Laboratories","Microbiological Studies"];
var WHY=[["Wide Range of Laboratory Equipment","13 categories covering stirring, centrifugation, heating, cooling and clean-air work."],["Precision Temperature Control","PID-controlled ovens, incubators, shakers and baths."],["Durable Construction","Stainless steel chambers and powder-coated bodies across the range."],["Customised Equipment Options","Tell us your requirement and we will advise."],["Reliable Performance","Specifications published for every catalogue model."],["Customer Support","Call +91 9717856610 or write to sales@biotrixls.com."]];
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function pic(id,alt){var d=el("div","pic"),i=el("img");i.src=IMG(id);i.alt=alt||"";i.loading="lazy";i.decoding="async";d.appendChild(i);return d}
function btn(l,c,fn){var b=el("button","btn "+c,l);b.type="button";b.addEventListener("click",fn);return b}
function byId(id){for(var i=0;i<P.length;i++)if(P[i][0]===id)return P[i]}
function toQuote(ci){var s=$("cat");s.selectedIndex=ci==null?0:ci+1;$("quote").scrollIntoView();$("qf").elements.name.focus({preventScroll:true})}
function toCat(ci){filter(ci);$("catalogue").scrollIntoView()}
$("yr").textContent=new Date().getFullYear();

VALS.forEach(function(v){var d=el("div","v");d.appendChild(el("i"));d.appendChild(el("span",null,v));$("vals").appendChild(d)});
["vacuum-oven","vertical-autoclave","hot-air-oven","refrigerated-centrifuge"].forEach(function(id){var p=byId(id),a=el("a","hp2");a.href="#catalogue";a.appendChild(pic(id,p[1]));$("mos").appendChild(a)});
["incubator-shaker","biosafety-cabinet"].forEach(function(id){$("duo").appendChild(pic(id,byId(id)[1]))});
var sel=$("cat");sel.appendChild(new Option("Select a category",""));
$("mg").appendChild(el("h4",null,"Products"));
CATS.forEach(function(n,ci){
 sel.appendChild(new Option(n,n));
 var first=P.filter(function(p){return p[3]===ci}),cnt=first.length;
 var c=el("div","card");c.appendChild(pic(first[0][0],n));
 var t=el("div","t");t.appendChild(el("h3",null,n));t.appendChild(el("p","mu",cnt+(cnt>1?" models":" model")));c.appendChild(t);
 var r=el("div","row");r.appendChild(btn("Explore","o s",function(){toCat(ci)}));c.appendChild(r);$("cats").appendChild(c);
 var m=el("button");m.type="button";var im=el("img");im.src=IMG(first[0][0]);im.alt="";im.loading="lazy";m.appendChild(im);m.appendChild(el("span",null,n));
 m.addEventListener("click",function(){closeAll();toCat(ci)});$("mg").appendChild(m);
 var li=el("li"),b=el("button","l",n);b.type="button";b.addEventListener("click",function(){toCat(ci)});li.appendChild(b);$("fc").appendChild(li);
});
/* gallery */
var cur=-1;
function chip(label,ci){var b=el("button","chip",label);b.type="button";b.dataset.ci=String(ci);b.setAttribute("aria-pressed","false");b.addEventListener("click",function(){filter(ci)});$("chips").appendChild(b)}
chip("All",-1);CATS.forEach(function(n,i){chip(n,i)});
function filter(ci){cur=ci;
 Array.prototype.forEach.call($("chips").children,function(b){b.setAttribute("aria-pressed",String(+b.dataset.ci===ci))});
 var g=$("gal");g.textContent="";
 P.forEach(function(p){if(ci>-1&&p[3]!==ci)return;
  var c=el("button","card");c.type="button";c.setAttribute("aria-label","View details: "+p[1]);c.appendChild(pic(p[0],p[1]));
  var t=el("div","t");t.appendChild(el("h3",null,p[1]));t.appendChild(el("p","mu",p[2]));c.appendChild(t);
  c.addEventListener("click",function(){openD(p)});g.appendChild(c)})}
filter(-1);
/* featured */
FEAT.forEach(function(id){var p=byId(id),c=el("div","card big");c.appendChild(pic(id,p[1]));
 var t=el("div","t");t.appendChild(el("h3",null,p[1]));t.appendChild(el("p","mu",p[2]));t.appendChild(el("p","spec",NOTE[id]));c.appendChild(t);
 var r=el("div","row");r.appendChild(btn("View Details","o s",function(){openD(p)}));r.appendChild(btn("Request Quote","s",function(){toQuote(p[3])}));c.appendChild(r);$("feat").appendChild(c)});
IND.forEach(function(n){$("ind").appendChild(el("span",null,n))});
WHY.forEach(function(w){var c=el("div","card"),t=el("div","t");t.appendChild(el("h3",null,w[0]));t.appendChild(el("p","mu",w[1]));c.appendChild(t);$("whyg").appendChild(c)});

/* product dialog */
var dlg=$("dlg"),dp=null;
function openD(p){dp=p;$("di").src=IMG(p[0]);$("di").alt=p[1];$("dc").textContent=CATS[p[3]];$("dn").textContent=p[1];$("dm").textContent="Model: "+p[2];
 var ul=$("ds");ul.textContent="";p[4].forEach(function(s){ul.appendChild(el("li",null,s))});
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")}
$("dx").addEventListener("click",function(){dlg.close()});
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
$("dq").addEventListener("click",function(){dlg.close();toQuote(dp[3])});

/* menus */
function closeAll(){$("mega").classList.remove("open");$("pb").setAttribute("aria-expanded","false");$("menu").classList.remove("open");$("burger").setAttribute("aria-expanded","false")}
$("pb").addEventListener("click",function(e){e.stopPropagation();var o=$("mega").classList.toggle("open");this.setAttribute("aria-expanded",o)});
$("burger").addEventListener("click",function(){var o=$("menu").classList.toggle("open");this.setAttribute("aria-expanded",o)});
document.addEventListener("click",function(e){if(!e.target.closest("#mega")&&e.target!==$("pb")){$("mega").classList.remove("open");$("pb").setAttribute("aria-expanded","false")}});
$("menu").addEventListener("click",function(e){if(e.target.closest("a"))closeAll()});

/* search */
var items=CATS.map(function(n,i){return{l:n,f:function(){toCat(i)}}}).concat(P.map(function(p){return{l:p[1]+" "+p[2],f:function(){openD(p)}}}),[["About Us","about"],["Industries We Serve","industries"],["Why Biotrix","why"],["Contact Us","footer"],["Request a Quote","quote"]].map(function(s){return{l:s[0],f:function(){$(s[1]).scrollIntoView()}}}));
function openS(){$("so").classList.add("open");$("si").value="";rs("");$("si").focus()}
function closeS(){$("so").classList.remove("open");$("sbtn").focus()}
function rs(q){var ul=$("sr");ul.textContent="";q=q.trim().toLowerCase().slice(0,60);
 items.filter(function(i){return !q||i.l.toLowerCase().indexOf(q)>-1}).slice(0,10).forEach(function(i){var li=el("li"),b=el("button",null,i.l);b.type="button";
  b.addEventListener("click",function(){$("so").classList.remove("open");closeAll();i.f()});li.appendChild(b);ul.appendChild(li)});
 if(!ul.children.length)ul.appendChild(el("li","mu","No results"))}
$("sbtn").addEventListener("click",openS);$("si").addEventListener("input",function(){rs(this.value)});
$("so").addEventListener("click",function(e){if(e.target===this)closeS()});
document.addEventListener("keydown",function(e){
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openS()}
 else if(e.key==="Escape"){if($("so").classList.contains("open"))closeS();else closeAll()}});

/* quote form */
var last=0,st=$("st");
function say(m,c){st.textContent=m;st.className=c||""}
function fe(n,m){var i=$("qf").elements[n];$("e-"+n).textContent=m||"";if(m)i.setAttribute("aria-invalid","true");else i.removeAttribute("aria-invalid")}
function clean(v,max){return String(v||"").replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,max)}
function rid(){var a=new Uint8Array(12);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(b){return("0"+b.toString(16)).slice(-2)}).join("")}
$("qf").addEventListener("submit",function(e){
 e.preventDefault();var f=e.target.elements;
 if(f.website.value){say("Thank you. We will be in touch.","ok");return}
 var d={name:clean(f.name.value,100),company:clean(f.company.value,120),email:clean(f.email.value,254),phone:clean(f.phone.value,25),category:f.category.value,message:String(f.message.value||"").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"").trim().slice(0,1000)};
 var bad=false;function chk(n,ok,m){fe(n,ok?"":m);if(!ok)bad=true}
 chk("name",d.name.length>=2,"Please enter your full name.");
 chk("email",/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(d.email),"Please enter a valid email address.");
 chk("phone",!d.phone||/^[0-9+()\-\s.]{5,25}$/.test(d.phone),"Use digits, spaces and + ( ) - . only.");
 chk("category",CATS.indexOf(d.category)>-1,"Please choose a product category.");
 if(bad){say("Please correct the highlighted fields.","e");return}
 if(Date.now()-last<30000){say("Please wait a moment before sending another enquiry.","e");return}
 var b=$("sub");b.disabled=true;say("Sending…");
 var to=new Promise(function(_,rj){setTimeout(function(){rj(new Error("t"))},10000)});
 Promise.race([(async function(){
  if(typeof claude==="undefined")throw new Error("n");
  var db=await claude.use("db"),us=await claude.use("user");if(!db||!us)throw new Error("n");
  var uid=await us.id();if(!uid)throw new Error("n");d.createdAt=new Date().toISOString();
  await db.doc("enquiries/"+uid+"/items/"+rid()).set(d)})(),to])
 .then(function(){last=Date.now();e.target.reset();say("Thank you. Your enquiry has been received.","ok")})
 .catch(function(){say("We could not send your enquiry right now. Please try again later or email sales@biotrixls.com.","e")})
 .then(function(){b.disabled=false});
});
})();
