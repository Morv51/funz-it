// Alle Maße in cm. Teil: [Art, x, y, z, Drehung x, y, z in Grad, 'hand' = wird gehalten]
{
const H=90,G=[['G',-42,0,0],['G',42,0,0]],D=[['D',-42,14,0],['D',42,14,0]];
const ring=[0,60,120,180,240,300].map(a=>['B',64*Math.cos(a*Math.PI/180),0,64*Math.sin(a*Math.PI/180)]);
const seats=[['W',-65.5,21,0],['W',-3.5,21,0]],sides=[['R',-20,0,-52.5],['R',-20,0,52.5]];
const wheel=(x,s,z=63)=>['B',x,16,s*z,s*H],steer=x=>['B',x,37,0,0,0,H,'hand'];
const mG=[['g',-32.5,0,0],['g',32.5,0,0]],mT=[['g',-32.5,10.5,0],['g',32.5,10.5,0]];
// Stufe aus zwei Dreieckskissen: das umgedrehte berührt die Podestkante (k = Kantenhöhe unter 33 cm rückt es näher heran)
const stufe=(d,k=33)=>[['W',d*(42+k*18.5/33),33,0,0,0,180],['W',d*(60.5+k*18.5/33),0,0]];
// Rampe: eine Hälfte liegt flach auf Höhe h, die andere kippt an der Kante x=e nach unten (d = Seite)
const rampe=(t,e,h,d=1)=>{const w=t=='g'?65:84,a=Math.asin(h/w);return[[t,0,h,0],[t,d*(e+w/2*Math.cos(a)),h/2,0,0,0,-d*a*180/Math.PI]]};
// Teil t mit dem Punkt (lx,ly) seines Querschnitts an der Stelle (x,y), um w Grad geneigt
const at=(t,lx,ly,x,y,w,z=0)=>{const c=Math.cos(w*Math.PI/180),i=Math.sin(w*Math.PI/180);return[t,x-lx*c+ly*i,y-lx*i-ly*c,z,0,0,w]};
// Umgedrehtes V: Knick oben, Füße auf Höhe y0, a = Neigung; spitzTop = Höhe der beiden Oberkanten am First
const spitz=(t,a,y0,x=0,z=0)=>{const y=y0+84*Math.sin(a*Math.PI/180);return[at(t,-42,0,x,y,-a,z),at(t,42,0,x,y,a,z)]};
const spitzTop=(t,a)=>84*Math.sin(a*Math.PI/180)+(t=='G'?14:7)*Math.cos(a*Math.PI/180);
// Zwei liegende Rocker ergeben eine Scheibe mit 84 cm Durchmesser, 21 cm hoch, wie der Donut
const scheibe=(x,y,z)=>[['R',x,y+10.5,z,-H],['R',x,y+10.5,z,-H,180]];
const lehne=[['D',42,14,0],at('D',42,7,0,21,-27.6)];
const seite=[['W',0,33,60.5,0,H,180],['W',0,0,79,0,H]];
const basis=['Podest falten','Die feste Matratze zusammenklappen. Sie ist dann 28 cm hoch.',[['G',0,0,0],['G',0,14,0]]];
const stuetzen=['Stützen stellen','Zwei Stapel aus je zwei Buttons dicht ans Podest stellen, einen einzelnen Button mittig davor legen. Sie tragen gleich die Rutschfläche.',[...[-26,26].flatMap(z=>[['B',65.4,0,z],['B',65.4,7,z]]),['B',85.4,0,0]]];
const matte=['Rutsche auflegen','Die dünne Matratze ausgeklappt auflegen: eine Hälfte liegt bündig auf dem Podest, die andere führt am Knick nach unten.',rampe('D',42,28)];
const auf=(d=-1)=>['Aufstieg bauen','Ein Dreieckskissen aufstellen und das zweite umgedreht zwischen Podest und erstes Kissen klemmen.',stufe(d)];
const podest=[['Basis falten','Die feste Matratze zusammenklappen, sodass beide Hälften übereinander liegen. Sie ist dann 28 cm hoch.',[['G',0,0,0],['G',0,14,0]]],
 ['Auflage falten','Die dünne Matratze ebenfalls falten und bündig darauflegen. Das Podest ist jetzt 42 cm hoch.',[['D',0,28,0],['D',0,35,0]]]];
// Bestand: sofa = 1 Basis, 1 Auflage, 2 Dreieckskissen; arches = 2 Bögen, 2 Einsätze
globalThis.PARTS=[
 {id:'sofa',n:'Spielsofa',m:'168 x 84 x 54 cm',p:[...G,...D,['W',27,21,-23.5,0,H],['W',-27,21,-23.5,0,H]],max:3},
 {id:'rocker',n:'Rocker',m:'84 x 21 x 42 cm',p:[['R',0,0,0]],max:6},
 {id:'button',n:'Button',m:'32 x 7 cm',p:[['B',0,0,0]],max:12},
 {id:'arches',n:'Arches',m:'2er-Set, je 84 x 84 x 14 cm',p:[['A',0,0,-35],['A',49,0,0,0,H],['C',-30,7,34,-H],['C',18,7,34,-H]],max:3},
 {id:'slide',n:'Slide',m:'84 x 42 x 42 cm',p:[['S',-42,0,0]],max:4},
 {id:'roll',n:'Roll',m:'65 x 21 cm',p:[['L',0,0,0]],max:4},
 {id:'cube',n:'Cube',m:'25 x 25 x 25 cm',p:[['Q',0,0,0]],max:8},
 {id:'pouf',n:'Pouf',m:'32 x 25 cm',p:[['P',0,0,0]],max:6},
 {id:'donut',n:'Donut',m:'84 x 84 x 35 cm',p:[['O',0,0,0],['K',0,0,0],['K',0,14,0],['U',62,30,-6,0,0,-52]],max:2},
 {id:'huepf',n:'Hüpfpolster',m:'84 x 65 x 21 cm',p:[['H',0,0,0]],max:2},
 {id:'lkissen',n:'L-Kissen',m:'84 x 84 x 20 cm',p:[['N',0,0,0]],max:4},
 {id:'lounger',n:'Lounger',m:'168 x 84 x 48 cm',p:[...G,['G',-42,14,0],['G',42,14,0],['N',-42,28,0],['N',42,28,0,0,-H]],max:2},
 {id:'mini',n:'Mini Spielsofa',m:'130 x 65 x 46 cm',p:[...mG,...mT,['w',27,21,-18.5,0,H],['w',-27,21,-18.5,0,H]],max:2},
 {id:'miniarches',n:'Mini Arches',m:'je 65 x 65 x 14 cm',p:[['a',0,0,-25.5],['a',39.5,0,0,0,H],['c',-24,7,26,-H],['c',14,7,26,-H]],max:2}];
// Herkunft: [Teil, belegt durch, offen]
globalThis.PROOF=[
['Dreieckskissen','Maße vom Hersteller. Gleichschenklige Form an drei Herstellerfotos geprüft.','Radius der Spitze'],
['Matratzen','Maße und Klappung vom Hersteller. Raumgewicht 25 und Stauchhärte 4,0 kPa aus Vergleichen eines Händlers.','Härte der dünnen Matratze. Biegung nur an einem Foto abgeglichen'],
['Arches','Maße vom Hersteller. Öffnung 46 x 54 cm am Foto nachgemessen.','Gewicht ohne Einsatz ist berechnet'],
['Rocker, Slide, Roll','Maße vom Hersteller, Form am Foto geprüft.','Dicke der Slide-Vorderkante'],
['Button, Cube, Pouf','Maße vom Hersteller.','Härte, Gewicht des Buttons'],
['Donut','Maße aller vier Teile vom Hersteller, Form und Aufbauten an Fotos geprüft.','Lochdurchmesser aus den Innenkissen (56 cm) abgeleitet'],
['Hüpfpolster','Maße, Federkern und 40 kg Grenze vom Hersteller.','Federhärte'],
['L-Kissen, Lounger','Außenmaße vom Hersteller, Form am Foto geprüft.','Armbreite 22 cm aus Gewicht und Foto geschätzt'],
['Mini Spielsofa','Maße vom Hersteller.','Für die Dreieckskissen nennt er zwei Maße. 54 x 28 x 25 cm passt zur Gesamthöhe'],
['Mini Arches','Außenmaße vom Hersteller.','Öffnung 36 x 42 cm geschätzt']];
globalThis.KIND={R:['Rocker','Rocker'],B:['Button','Buttons'],G:['Basismatratze','Basismatratzen'],D:['Auflagematratze','Auflagematratzen'],W:['Dreieckskissen','Dreieckskissen'],A:['Bogen','Bögen'],C:['Bogen-Einsatz','Bogen-Einsätze'],S:['Slide','Slides'],L:['Roll','Rolls'],Q:['Cube','Cubes'],P:['Pouf','Poufs'],O:['Donut-Ring','Donut-Ringe'],K:['Donut-Innenkissen','Donut-Innenkissen'],U:['Donut-Deckel','Donut-Deckel'],H:['Hüpfpolster','Hüpfpolster'],N:['L-Kissen','L-Kissen'],g:['Mini-Matratze','Mini-Matratzen'],w:['Mini-Dreieckskissen','Mini-Dreieckskissen'],a:['Mini-Bogen','Mini-Bögen'],c:['Mini-Einsatz','Mini-Einsätze']};
globalThis.BUILDS=[
{id:'auto',load:[25,0],n:'Auto',c:'Fahren',yaw:35,need:{sofa:1,rocker:2,button:5},safe:'Räder und Seitenteile lehnen nur an. Nicht darauf klettern, sondern von vorn einsteigen.',s:[
 ['Karosserie auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Türen anstellen','Je einen Rocker mit der flachen Seite nach unten an die langen Seiten schieben, etwas hinter der Mitte.',sides],
 ['Zwei Sitzreihen setzen','Ein Dreieckskissen ganz nach hinten, das zweite in die Mitte. Beide Seiten sind gleich schräg, die Richtung ist egal.',seats],
 ['Räder anlehnen','Vier Buttons hochkant außen an die Rocker stellen, zwei je Seite.',[wheel(-42,1),wheel(4,1),wheel(-42,-1),wheel(4,-1)]],
 ['Lenkrad übergeben','Den fünften Button hält das Kind in der vorderen Reihe in den Händen.',[steer(46)]]]},
{id:'boot',load:[25,0],n:'Boot',c:'Fahren',yaw:30,need:{sofa:1,rocker:2,button:1},tip:'Übrige Buttons werden zu Inseln rund ums Boot.',safe:'An Deck sitzen oder knien. Der Rand ist rundum offen.',s:[
 ['Rumpf und Deck','Die feste Matratze ausklappen, die dünne bündig darauflegen. Das Deck ist 21 cm hoch.',[...G,...D]],
 ['Bug und Heck ansetzen','Je einen Rocker auf die halbrunde Seite legen und mit der flachen Kante an die kurzen Seiten schieben. 84 cm Breite und 21 cm Höhe schließen bündig ab.',[['R',84,10.5,0,-H,-H],['R',-84,10.5,0,-H,H]]],
 ['Sitze setzen','Ein Dreieckskissen ans Heck, eines in die Mitte.',seats],
 ['Steuerrad übergeben','Der Button wird in den Händen gehalten.',[steer(46)]]]},
{id:'burg',load:[-30,8],n:'Burg',c:'Verstecken',yaw:-35,need:{arches:1,rocker:2,button:6},safe:'Nicht an den 84 cm hohen Bögen hochklettern und nichts darauflegen.',s:[
 ['Tore im Winkel aufstellen','Die Arches am Reißverschluss verbunden lassen und wie ein Buch auf 90 Grad öffnen. In gerader Linie kippen sie leichter um.',[['A',0,0,-35],['A',49,0,0,0,H]]],
 ['Burghof auspolstern','Beide Bogen-Einsätze nebeneinander in den Hof legen.',[['C',-30,7,34,-H],['C',18,7,34,-H]]],
 ['Zugbrücken legen','Vor jede Öffnung einen Rocker als Hügel, flache Seite nach unten.',[['R',0,0,-88,0,H],['R',102,0,0]]],
 ['Türme stapeln','Je drei Buttons an die beiden äußeren Enden stapeln.',[0,7,14].flatMap(y=>[['B',-60,y,-35],['B',49,y,60]])]]},
{id:'zelt',load:[0,10],n:'Zelt',off:1,c:'Verstecken',yaw:22,need:{sofa:1},safe:'Das Dach ist nur angelehnt. Niemals darauf klettern oder springen, es klappt sonst zusammen.',s:[
 ['Boden auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Dach aufstellen','Die dünne Matratze mit dem Knick nach oben auf die Basis stellen. Die Dachenden stehen innen etwa 82 cm auseinander.',[['D',20.45,50.7,0,0,0,-60.86],['D',-20.45,50.7,0,0,0,60.86]]],
 ['Füße abstützen','Je ein Dreieckskissen außen gegen die Dachenden schieben, bündig mit der kurzen Seite der Basis.',[['W',65.5,14,0],['W',-65.5,14,0]]]]},
{id:'haengematte',load:[30,0],n:'Hängematte',off:1,c:'Ausruhen',yaw:20,need:{sofa:1},safe:'Einzeln und in der Mitte hineinlegen. An den hohen Enden kippt die Matratze weg.',s:[
 ['Boden auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Stützen setzen','Je ein Dreieckskissen an die kurzen Seiten der Basis stellen.',[['W',65.5,14,0],['W',-65.5,14,0]]],
 ['Auflage einhängen','Die dünne Matratze mit dem Knick nach unten in die Mitte legen. Die Enden liegen auf den Spitzen der Kissen.',[['D',40.36,33.8,0,0,0,28.07],['D',-40.36,33.8,0,0,0,-28.07]]]]},
// ---- Nur mit dem Spielsofa ----
{id:'klassik',load:[0,12],n:'Klassisches Sofa',off:1,c:'Ausruhen',yaw:-25,need:{sofa:1},tip:'So lässt es sich zum Schluss auch am schnellsten aufräumen.',safe:'Die Kissen liegen lose auf. Mit dem Rücken an die Wand stellen, dann rutscht nichts.',s:[
 ['Sitzfläche auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten. Die Sitzhöhe ist 21 cm.',[...G,...D]],
 ['Rückenlehne setzen','Beide Dreieckskissen nebeneinander an die hintere lange Kante.',[['W',27,21,-23.5,0,H],['W',-27,21,-23.5,0,H]]]]},
{id:'sessel',load:[14,0],dir:0,n:'Sessel mit Tischchen',off:1,c:'Ausruhen',yaw:42,need:{sofa:1},safe:'Die Sitzfläche ist 42 cm hoch. Kleine Kinder brauchen beim Hinsetzen Hilfe.',s:[
 ['Dünne Matratze falten','Die dünne Matratze zusammenklappen und auf den Boden legen.',[['D',0,0,0],['D',0,7,0]]],
 ['Feste Matratze falten','Die feste Matratze ebenfalls falten und bündig darauflegen. Der Sitz ist jetzt 42 cm hoch.',[['G',0,14,0],['G',0,28,0]]],
 ['Lehne und Tischchen','Ein Dreieckskissen hinten als Lehne auflegen, das andere hochkant als Tischchen danebenstellen.',[['W',-23.5,42,0],['W',10,27,-46,-H]]]]},
{id:'liegesofa',load:[22,0],dir:0,n:'Liegesofa',off:1,c:'Ausruhen',yaw:28,need:{sofa:1},safe:'Die Lehne trägt nur beim Anlehnen. Nicht auf das hohe Ende setzen.',s:[
 ['Boden auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Stütze setzen','Ein Dreieckskissen an die kurze Seite stellen.',[['W',-65.5,14,0]]],
 ['Auflage anlehnen','Die dünne Matratze auflegen: eine Hälfte liegt flach, die andere lehnt auf der Spitze des Kissens.',lehne],
 ['Fußteil auflegen','Das zweite Dreieckskissen auf das flache Ende legen.',[['W',65.5,21,0]]]]},
{id:'sonnenliege',load:[22,0],dir:0,n:'Liege mit Tischchen',off:1,c:'Ausruhen',yaw:28,need:{sofa:1},safe:'Nichts Heißes auf das Tischchen stellen. Die Fläche ist weich und schmal.',s:[
 ['Boden auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Stütze setzen','Ein Dreieckskissen an die kurze Seite stellen.',[['W',-65.5,14,0]]],
 ['Auflage anlehnen','Die dünne Matratze auflegen: eine Hälfte liegt flach, die andere lehnt auf der Spitze des Kissens.',lehne],
 ['Tischchen danebenstellen','Das zweite Dreieckskissen hochkant neben die Liege stellen, 54 cm hoch.',[['W',30,27,-46,-H]]]]},
{id:'eckburg',load:[0,8],ymax:60,n:'Kuschelecke',off:1,c:'Ausruhen',yaw:8,need:{sofa:1},safe:'Die Rückwand steht nur, solange sie im Winkel steht. An die Wand schieben und nicht dagegenwerfen.',s:[
 ['Boden auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Rückwand aufstellen','Die dünne Matratze hochkant auf die Basis stellen und in der Mitte leicht knicken, der Knick zeigt nach hinten.',[['D',38.06,56,-17.25,H,155],['D',-38.06,56,-17.25,H,-155]]],
 ['Türme danebenstellen','Je ein Dreieckskissen hochkant vor die Enden stellen, die breite Fläche nach vorn.',[['W',64,41,33,-H],['W',-64,41,33,-H]]]]},
{id:'raute',load:[18,0],ymax:60,n:'Raute',off:1,c:'Verstecken',yaw:16,need:{sofa:1},safe:'Einzeln und vorsichtig hineinsetzen. Das Dach steht nur auf den Kanten und klappt bei einem Stoß herunter.',s:[
 ['Stützen setzen','Beide Dreieckskissen mit gut 90 cm Abstand auf den Boden stellen.',[['W',64.2,0,0],['W',-64.2,0,0]]],
 ['Mulde einhängen','Die feste Matratze mit dem Knick nach unten zwischen die Kissen legen.',[at('G',-42,14,0,12.12,30),at('G',42,14,0,12.12,-30)]],
 ['Dach aufsetzen','Die dünne Matratze mit dem Knick nach oben auf die beiden hohen Enden stellen.',spitz('D',39.5,12.12+64.8*Math.tan(Math.PI/6))]]},
{id:'spitzhuette',weit:1,load:[69,0],dir:0,n:'Spitzhütte',off:1,c:'Verstecken',yaw:16,need:{sofa:1},tip:'Zwischen Kissen und Dach bleibt auf jeder Seite ein Gang für Kuscheltiere und Autos.',safe:'Das Dach trägt kein Kind. Nicht daraufklettern.',s:[
 ['Boden auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Mittelstütze stapeln','Ein Dreieckskissen in die Mitte stellen, das zweite auf seine Spitze setzen und kurz festhalten.',[['W',0,14,0],['W',0,47,0]]],
 ['Dach überstellen','Die dünne Matratze mit dem Knick nach oben darüberstellen. Sie hält das obere Kissen fest.',spitz('D',55,14)]]},
{id:'berghuette',weit:1,aus:1,load:[104,0],dir:0,n:'Hütte mit Matte',off:1,c:'Verstecken',yaw:22,need:{sofa:1},tip:'Die Gänge unter dem Dach sind eine Garage für Autos oder eine Höhle für Kuscheltiere.',safe:'Der First ist rund 77 cm hoch. Nicht hinaufklettern.',s:[
 ['Mittelstütze stapeln','Ein Dreieckskissen auf den Boden stellen, das zweite auf seine Spitze setzen und kurz festhalten.',[['W',0,0,0],['W',0,33,0]]],
 ['Hütte überstellen','Die feste Matratze mit dem Knick nach oben darüberstellen. Sie hält das obere Kissen fest.',spitz('G',55,0)],
 ['Matte anlegen','Die dünne Matratze falten und vor die Hütte legen.',[['D',102,0,0],['D',102,7,0]]]]},
{id:'tannenbaum',adr:1,weit:1,load:[14,76],n:'Tannenbaum',off:1,c:'Verstecken',yaw:16,need:{sofa:1},tip:'Mit Papiersternen und einer Lichterkette daneben wird er zum Weihnachtsbaum.',safe:'Der Baum ist gut 1,50 m hoch und kippt leicht. Ein Erwachsener baut ihn auf, Kinder klettern nicht daran und kriechen nicht hinein.',s:[
 ['Stamm aufstellen','Die feste Matratze mit dem Knick nach oben steil aufstellen.',spitz('G',77,0)],
 ['Erstes Kissen auflegen','Ein Dreieckskissen mittig auf den Knick legen.',[['W',0,spitzTop('G',77),0]]],
 ['Äste überhängen','Die dünne Matratze mit dem Knick nach oben über das Kissen hängen.',spitz('D',60.7,spitzTop('G',77)+33-84*Math.sin(60.7*Math.PI/180))],
 ['Spitze aufsetzen','Das zweite Dreieckskissen obendrauf setzen.',[['W',0,spitzTop('G',77)+33+7*Math.cos(60.7*Math.PI/180),0]]]]},
{id:'theke',load:[8,78],n:'Theke',off:1,c:'Verstecken',yaw:20,need:{sofa:1},tip:'Kaufladen, Kasperletheater oder Werkbank: gespielt wird von vorn und von hinten.',safe:'Die Platte ist nur zum Ablegen. Nicht daraufsetzen, nicht aufstützen und nicht darunter kriechen.',s:[
 ['Sockel auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Beine aufstellen','Beide Dreieckskissen hochkant auf die Basis stellen, mit gut 70 cm Abstand.',[['W',55,41,16.5,-H],['W',-55,41,16.5,-H]]],
 ['Platte auflegen','Die dünne Matratze ausgeklappt darüberlegen. Die Platte ist 75 cm hoch.',[['D',-42,68,0],['D',42,68,0]]]]},
{id:'zinnenzelt',load:[0,60],ymax:20,n:'Zinnenzelt',off:1,c:'Verstecken',yaw:14,need:{sofa:1},safe:'Beide Zelte stehen frei auf dem Boden. Auf Teppich bauen, dort rutschen die Füße nicht weg.',s:[
 ['Hinteres Zelt aufstellen','Die feste Matratze mit dem Knick nach oben aufstellen.',spitz('G',61,0,0,-42)],
 ['Vorderes Zelt aufstellen','Die dünne Matratze genauso bündig davorstellen.',spitz('D',61,0,0,42)],
 ['Zinnen aufsetzen','Auf jeden First ein Dreieckskissen legen.',[['W',0,spitzTop('G',61),-42],['W',0,spitzTop('D',61),42]]]]},
{id:'ritterburg',load:[-6,4],ymax:60,n:'Ritterburg',off:1,c:'Verstecken',yaw:14,need:{sofa:1},safe:'Dach und rechte Wand halten nur über den Knick. Ein Erwachsener baut es auf, Kinder ziehen nicht daran.',s:[
 ['Zwei Wände aufstellen','Die feste Matratze hochkant im rechten Winkel aufstellen, als linke Wand und Rückwand.',[['G',-42,42,0,H,-H],['G',0,42,-42,H,180]]],
 ['Dach und dritte Wand','Die dünne Matratze im rechten Winkel knicken: eine Hälfte steht als rechte Wand, die andere liegt auf der linken Wand auf.',[['D',34,42,0,H,H],['D',-8,84,0]]],
 ['Türme aufsetzen','Beide Dreieckskissen nebeneinander auf das Dach stellen.',[['W',-28,91,0],['W',10,91,0]]]]},
{id:'zwillingsturm',load:[27,14],ymax:60,n:'Doppelturm',off:1,c:'Verstecken',yaw:16,need:{sofa:1},safe:'Das Dach liegt nur auf dem linken Zelt auf und hängt rechts am Knick. Nicht dagegenlehnen.',s:[
 ['Linkes Zelt aufstellen','Die feste Matratze mit dem Knick nach oben aufstellen.',spitz('G',60.3,0,-42)],
 ['Dach anlehnen','Die dünne Matratze knicken: eine Hälfte liegt auf dem Zelt, die andere steht schräg auf dem Boden.',[['D',-15,79.89,0],at('D',-42,0,27,79.89,-72)]],
 ['Türme aufsetzen','Je ein Dreieckskissen über das Zelt und an das rechte Ende stellen.',[['W',-38,86.89,0],['W',8.5,86.89,0]]]]},
{id:'bus',load:[25,0],n:'Bus',c:'Fahren',yaw:35,need:{sofa:1},tip:'Ein Topfdeckel wird zum Lenkrad, Kuscheltiere fahren in der letzten Reihe mit.',safe:'Der Rand ist rundum offen. An Bord sitzen, nicht stehen.',s:[
 ['Boden auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten.',[...G,...D]],
 ['Zwei Sitzreihen setzen','Ein Dreieckskissen ganz nach hinten, das zweite in die Mitte. Vorn sitzt, wer fährt.',seats]]},
{id:'schlafwiese',load:[-14,-22],dir:0,n:'Schlafwiese',c:'Ausruhen',yaw:-22,need:{sofa:1},tip:'Mit Laken darüber reicht es für zwei Kinder nebeneinander.',safe:'Zwischen den Hälften ist eine Stufe von 7 cm. Die offenen Seiten haben keinen Rausfallschutz.',s:[
 ['Hintere Hälfte auslegen','Die feste Matratze ganz ausklappen.',[['G',-42,0,-42],['G',42,0,-42]]],
 ['Vordere Hälfte anlegen','Die dünne Matratze ausgeklappt davorschieben. Zusammen sind es 168 x 168 cm.',[['D',-42,0,42],['D',42,0,42]]],
 ['Rückenrolle auflegen','Beide Dreieckskissen nebeneinander an die hintere Kante legen.',[['W',27,14,-65.5,0,H],['W',-27,14,-65.5,0,H]]]]},
{id:'hoehle',load:[-14,4],ymax:60,n:'Geheimzimmer',c:'Verstecken',yaw:-16,need:{sofa:1},tip:'Ein Bettlaken darüber macht daraus eine dunkle Höhle.',safe:'Die Wände sind 84 cm hoch und halten nur über die Ecken. Nicht dagegenlehnen oder darüberklettern.',s:[
 ['Erste Ecke aufstellen','Die feste Matratze hochkant im rechten Winkel aufstellen.',[['G',-42,42,0,H,-H],['G',0,42,-42,H,180]]],
 ['Zweite Ecke aufstellen','Die dünne Matratze genauso gegenüber aufstellen. Vorn bleibt ein 37 cm breiter Eingang.',[['D',79,42,0,H,H],['D',37,42,42,H,0]]],
 ['Lücke schließen','Ein Dreieckskissen hochkant in die hintere Lücke stellen, das andere wird innen zur Lehne.',[['W',60.5,27,-42,-H],['W',24,0,-6]]]]},
{id:'zweiberge',aus:1,load:[-57,0],n:'Zwei Berge',c:'Bewegen',yaw:25,need:{sofa:1},tip:'Der Boden dazwischen ist Lava. Für Große die Lücke etwas breiter ziehen.',safe:'Die Lücke ist 30 cm breit. Auf glattem Boden rutschen die Berge beim Absprung, also auf Teppich bauen.',s:[
 ['Großen Berg falten','Die feste Matratze zusammenklappen. Er ist 28 cm hoch.',[['G',-57,0,0],['G',-57,14,0]]],
 ['Kleinen Berg falten','Die dünne Matratze falten und mit 30 cm Abstand hinlegen. Er ist 14 cm hoch.',[['D',57,0,0],['D',57,7,0]]],
 ['Aufstieg bauen','Ein Dreieckskissen aufstellen und das zweite umgedreht zwischen Berg und erstes Kissen klemmen.',[['W',-114.7,33,0,0,0,180],['W',-133.2,0,0]]]]},
{id:'treppenberg',load:[42,0],n:'Treppenberg',c:'Bewegen',yaw:-28,need:{sofa:1},tip:'Gut für den Anfang: Die Stufen sind nur 14 cm hoch.',safe:'Rund um den Berg etwa einen Meter weichen Boden freihalten.',s:[
 ['Erste Stufe auslegen','Die feste Matratze ganz ausklappen, 14 cm hoch.',G],
 ['Zweite Stufe auflegen','Die dünne Matratze falten und bündig auf ein Ende legen. Dort sind es 28 cm.',[['D',42,14,0],['D',42,21,0]]],
 ['Gipfel anbauen','Ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen. Der Gipfel ist 33 cm hoch.',[['W',99.7,33,0,0,0,180],['W',118.2,0,0]]]]},
{id:'rutschberg',load:[-12,0],n:'Rutschberg',c:'Rutschen',yaw:28,need:{sofa:1},ramp:{t:'G',h:44.5,span:62},tip:'Oben auf den Knick gehört eine Decke, dort öffnet sich ein Spalt von 15 cm.',safe:'Der First ist 56 cm hoch. Es sitzt immer nur ein Kind oben, gerutscht wird im Sitzen auf die Matte.',s:[
 ['Kern stellen','Beide Dreieckskissen Seite an Seite in die Mitte stellen.',[['W',-18.5,0,0],['W',18.5,0,0]]],
 ['Berg überlegen','Die feste Matratze mit dem Knick nach oben mittig darüberlegen. Sie ruht auf den Spitzen der Kissen.',spitz('G',32.01,0)],
 ['Landematte anlegen','Die dünne Matratze ausgeklappt quer vor eine Seite legen.',[['D',121,0,-42],['D',121,0,42]]]]},
{id:'segelflieger',load:[14,0],n:'Segelflieger',c:'Fahren',yaw:38,need:{sofa:1},tip:'Eine Schüssel wird zum Helm, ein Kochlöffel zum Steuerknüppel.',safe:'Die Flügel hängen in der Luft. Nicht daraufsetzen, sie klappen nach unten.',s:[
 ['Rumpf auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Flügel auflegen','Die dünne Matratze ausgeklappt quer über die Mitte legen. Auf jeder Seite stehen 42 cm über.',[['D',0,14,-42],['D',0,14,42]]],
 ['Cockpit und Leitwerk','Ein Dreieckskissen als Lehne auf die Flügel legen, das andere hochkant ans Heck stellen, die Spitze nach hinten.',[['W',-23.5,21,0],['W',-51,41,0,-H,H]]]]},
{id:'hausboot',load:[56,0],n:'Hausboot',c:'Fahren',yaw:32,need:{sofa:1},tip:'In der Kajüte schlafen die Kuscheltiere, ein Besen wird zum Ruder.',safe:'Die Kajüte ist nur angelehnt. Der Bug steht lose, nicht daran festhalten.',s:[
 ['Deck auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Kajüte aufstellen','Die dünne Matratze mit dem Knick nach oben auf die hintere Hälfte stellen.',spitz('D',66,14,-38)],
 ['Bank und Bug','Ein Dreieckskissen als Lehne vor die Kajüte legen, das andere hochkant vor das Deck stellen, die Spitze nach vorn.',[['W',23,14,0],['W',84,27,0,-H,-H]]]]},
{id:'waschstrasse',load:[-64,0],dir:0,n:'Waschstraße',c:'Fahren',yaw:-35,need:{sofa:1},tip:'Ein Tuch über der Durchfahrt wird zum Waschlappen. Spielautos bis 20 cm Breite passen durch.',safe:'Die Durchfahrt ist nur für Spielautos. Das Dach liegt lose auf und kann herunterfallen.',s:[
 ['Straße auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Pfosten aufstellen','Beide Dreieckskissen hochkant in die Mitte stellen, die breiten Flächen mit 20 cm Abstand zueinander.',[['W',0,41,10,H],['W',0,41,-10,-H]]],
 ['Dach auflegen','Die dünne Matratze falten und mittig obendrauf legen.',[['D',0,68,0],['D',0,75,0]]]]},
{id:'leseecke',load:[-18,17],n:'Leseecke',c:'Ausruhen',yaw:24,need:{sofa:1},tip:'Mit der Ecke in eine Zimmerecke schieben, dann steht sie am besten.',safe:'Die Wände halten nur über die Ecke. Nicht dagegenwerfen.',s:[
 ['Ecke aufstellen','Die feste Matratze hochkant im rechten Winkel aufstellen.',[['G',-42,42,0,H,-H],['G',0,42,-42,H,180]]],
 ['Polster einlegen','Die dünne Matratze falten und in die Ecke legen.',[['D',0,0,0],['D',0,7,0]]],
 ['Lehnen auflegen','Ein Dreieckskissen hinten als Rückenlehne, das andere seitlich als Armlehne auflegen.',[['W',-15,14,-23.5,0,H],['W',23.5,14,22]]]]},
{id:'roboter',adr:1,load:[0,62],n:'Riesenroboter',c:'Verstecken',yaw:24,need:{sofa:1},tip:'Mit Papieraugen und Klebeband-Knöpfen bekommt er ein Gesicht. Danach darf er umgeworfen werden.',safe:'Der Roboter ist 1,85 m hoch und kippt schon bei einem kleinen Stoß. Ein Erwachsener stapelt die oberen Teile, niemand klettert daran hoch.',s:[
 ['Körper aufstellen','Die feste Matratze zusammenklappen und hochkant hinstellen.',[['G',0,42,0,H],['G',0,42,-14,H]]],
 ['Schultern auflegen','Die dünne Matratze falten und mittig obendrauf legen.',[['D',0,84,0],['D',0,91,0]]],
 ['Hals und Kopf','Ein Dreieckskissen hochkant daraufstellen, das zweite quer als Kopf obendrauf legen.',[['W',0,125,16.5,-H],['W',0,152,4]]]]},
{id:'dino',load:[30,0],n:'Dino',c:'Fahren',yaw:30,need:{sofa:1,rocker:2,button:4},tip:'Zacken aus Papier an den Rückenkamm stecken. Gebrüllt wird beim Reiten.',safe:'Der Rückenkamm steht nur auf. Festhalten ist erlaubt, daran hochziehen nicht.',s:[
 ['Körper auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten.',[...G,...D]],
 ['Kamm und Schwanz','Einen Rocker mit der flachen Seite nach unten auf den Rücken stellen, den anderen flach hinten anlegen.',[['R',-30,21,0],['R',-84,10.5,0,-H,H]]],
 ['Kopf aufsetzen','Beide Dreieckskissen nach vorn: eines auf die Matratze als Hals, eines auf den Boden als Schnauze.',[['W',65.5,21,0],['W',102.5,0,0]]],
 ['Beine anlehnen','Vier Buttons hochkant an die Seiten stellen.',[wheel(-58,1,42),wheel(58,1,42),wheel(-58,-1,42),wheel(58,-1,42)]]]},
{id:'rennstrecke',load:[-14,0],dir:0,n:'Rennstrecke',c:'Fahren',yaw:32,need:{sofa:1,button:6},tip:'Zwei Autos gleichzeitig loslassen. Wer trifft das Ziel in der Mitte?',safe:'Die Rampe ist nur für Spielautos. Ohne Stützen sinkt sie unter einem Kind bis zum Boden durch.',s:[basis,
 ['Startrampe auflegen','Die dünne Matratze ausgeklappt auflegen, eine Hälfte bündig auf dem Podest.',rampe('D',42,28)],
 ['Leitplanken legen','Je drei Buttons links und rechts der Strecke auslegen.',[145,185,225].flatMap(x=>[['B',x,0,30],['B',x,0,-30]])],
 ['Ziel aufstellen','Beide Dreieckskissen nebeneinander quer ans Ende stellen.',[['W',264,0,27],['W',264,0,-27]]]]},
{id:'kegelbahn',load:[-64,0],dir:0,n:'Kegelbahn',c:'Bewegen',yaw:-32,need:{sofa:1,button:6},tip:'Statt der Buttons gehen auch leere Flaschen als Kegel.',safe:'Nur mit weichen Bällen spielen. Die Rückwand hält nur über die Ecke.',s:[
 ['Bahn auslegen','Die dünne Matratze ganz ausklappen.',[['D',-42,0,0],['D',42,0,0]]],
 ['Ballfang aufstellen','Die feste Matratze hochkant im rechten Winkel ans Ende stellen.',[['G',150,42,0,H,H],['G',108,42,42,H,0]]],
 ['Kegel stapeln','Drei Türme aus je zwei Buttons im Dreieck aufstellen.',[[102,0],[130,19],[130,-19]].flatMap(([x,z])=>[['B',x,0,z],['B',x,7,z]])],
 ['Banden legen','Die Dreieckskissen links und rechts neben die Bahn legen.',[['W',20,0,60.5,0,H],['W',20,0,-60.5,0,H]]]]},
{id:'kueche',load:[0,66],n:'Spielküche',c:'Verstecken',yaw:24,need:{sofa:1,button:4},tip:'Vier Buttons sind die Herdplatten. Töpfe und Kochlöffel aus der echten Küche dazu.',safe:'Nichts Heißes darauf abstellen, auch nicht zum Spielen.',s:[
 ...podest,['Herdplatten auflegen','Vier Buttons im Quadrat auf die Arbeitsfläche legen.',[[-18,-18],[18,-18],[-18,18],[18,18]].map(([x,z])=>['B',x,42,z])],
 ['Ablage aufstellen','Beide Dreieckskissen hochkant dahinterstellen. Darauf ist Platz für Gewürze.',[['W',20,27,-42,-H],['W',-20,27,-42,-H]]]]},
{id:'superparcours',par:1,aus:1,load:[0,-62],n:'Superparcours',c:'Bewegen',yaw:22,need:{sofa:1,rocker:1,button:6},tip:'Die Dreieckskissen bleiben frei und markieren Start und Ziel.',safe:'Braucht rund 3,6 x 2,1 m. Alle laufen in dieselbe Richtung.',s:[
 ['Lange Gerade auslegen','Die feste Matratze ganz ausklappen.',[['G',-42,0,-62],['G',42,0,-62]]],
 ['Kurve bauen','Die dünne Matratze falten und an das linke Ende legen.',[['D',-140,0,0],['D',-140,7,0]]],
 ['Hügel aufstellen','Den Rocker mit der flachen Seite nach unten an das rechte Ende stellen.',[['R',140,0,0,0,H]]],
 ['Trittsteine legen','Sechs Buttons in einer Reihe mit etwa 12 cm Abstand legen.',[-110,-66,-22,22,66,110].map(x=>['B',x,0,62])]]},
{id:'wackelturm',adr:1,load:[56,62],n:'Wackelturm',c:'Verstecken',yaw:24,need:{sofa:1,rocker:2,button:6},tip:'Als Spiel: abwechselnd ein Teil auflegen. Bei wem fällt der Turm?',safe:'Der Turm ist 1,38 m hoch und soll am Ende umfallen. Nicht darunter sitzen und nicht hochklettern.',s:[
 ...podest,['Scheibe auflegen','Beide Rocker flach zu einer runden Scheibe zusammenlegen.',scheibe(0,42,0)],
 ['Buttons stapeln','Alle sechs Buttons in der Mitte übereinanderstapeln.',[0,1,2,3,4,5].map(i=>['B',0,63+7*i,0])],
 ['Spitze aufsetzen','Ein Dreieckskissen ganz oben auflegen, das andere als Tritt davorstellen.',[['W',0,105,0],['W',0,0,61,0,H]]]]},
{id:'theater',load:[0,0],n:'Theaterbühne',c:'Bewegen',yaw:-24,need:{sofa:1,arches:1},tip:'Lampe an, Musik an, Eintrittskarten verteilen.',safe:'Nicht an den 84 cm hohen Bögen hochklettern. Die Kante der Bühne ist 14 cm hoch.',s:[
 ['Bühne auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Bühnenbild aufstellen','Die Arches mit eingesetzten Bögen verbunden lassen und im rechten Winkel hinter die Bühne stellen.',[['A',42,0,-49],['A',91,0,-14,0,H],['C',42,0,-49],['C',91,0,-14,0,H]]],
 ['Vorbühne anlegen','Die dünne Matratze ausgeklappt davorlegen.',[['D',-42,0,84],['D',42,0,84]]],
 ['Ehrenplätze stellen','Beide Dreieckskissen als Lehnen für das Publikum davorstellen.',[['W',-34,0,176,0,H],['W',34,0,176,0,H]]]]},
{id:'fensterbett',load:[-10,0],dir:0,n:'Bett mit Fenstern',c:'Ausruhen',yaw:24,need:{sofa:1,arches:1},tip:'Ein Tuch über die Bögen hängen, dann wird es ein Himmelbett.',safe:'Die Bögen stehen frei im Winkel. An eine Wand schieben, wenn ein Kind darin schläft.',s:[
 ['Bett auslegen','Beide Matratzen ausgeklappt übereinanderlegen. Die Liegefläche misst 168 x 84 cm.',[...G,...D]],
 ['Fenster aufstellen','Die Arches verbunden lassen und im rechten Winkel um das Kopfende stellen.',[['A',-42,0,-49],['A',-91,0,-14,0,-H]]],
 ['Kopfteil und Vorleger','Ein Dreieckskissen als Kopfteil auflegen, das andere ans Fußende. Die Bogen-Einsätze liegen als Teppich davor.',[['W',-65.5,21,0],['W',65.5,21,0],['C',-26,7,98,-H],['C',22,7,98,-H]]]]},
{id:'vulkan',load:[0,0],n:'Vulkan',c:'Verstecken',yaw:30,need:{sofa:1,donut:1},tip:'Rote und gelbe Tücher aus dem Krater werfen. Rundherum ist alles Lava.',safe:'Der Kraterrand liegt 56 cm hoch. Den Ring beim Einsteigen festhalten, er liegt nur auf.',s:[
 basis,['Krater aufsetzen','Den Donut-Ring auf das Podest legen und ein Innenkissen hineindrücken.',[['O',0,28,0],['K',0,28,0]]],
 ['Aufstieg bauen','Ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)],
 ['Lava auslegen','Die dünne Matratze ausgeklappt davorlegen, Deckel und zweites Innenkissen als rettende Steine daneben.',[['D',0,0,84],['D',0,0,168],['U',90,0,8],['K',84,0,92]]]]},
{id:'autokino',load:[25,0],n:'Autokino',c:'Fahren',yaw:-28,need:{sofa:1,button:5},tip:'Tablet vor die Leinwand stellen, Popcorn dazu, Licht aus.',safe:'Die Leinwand steht nur, solange sie geknickt ist. Kein schweres Tablet daran lehnen, sondern davorstellen.',s:[
 ['Auto auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Sitzreihen setzen','Ein Dreieckskissen ganz nach hinten, das zweite in die Mitte.',[['W',-65.5,14,0],['W',-3.5,14,0]]],
 ['Leinwand aufstellen','Die dünne Matratze hochkant davorstellen und in der Mitte leicht knicken.',[['D',167.25,42,38.06,H,65],['D',167.25,42,-38.06,H,115]]],
 ['Räder anlehnen','Vier Buttons hochkant an die Seiten stellen.',[wheel(-52,1,42),wheel(52,1,42),wheel(-52,-1,42),wheel(52,-1,42)]],
 ['Lenkrad übergeben','Den fünften Button hält das Kind in den Händen.',[steer(46)]]]},
{id:'podest',load:[0,0],n:'Kletterpodest',c:'Bewegen',yaw:30,need:{sofa:1},safe:'Runterspringen nur auf weichen, freien Boden. Immer nur ein Kind oben.',s:[
 ...podest,['Stufe bauen','Ein Dreieckskissen aufstellen, das zweite umgedreht zwischen Podest und erstes Kissen klemmen. So entsteht eine 33 cm hohe Stufe ohne Spalt.',stufe(1)]]},
{id:'runde',par:1,load:[0,0],n:'Abenteuerrunde',c:'Bewegen',yaw:25,need:{sofa:1,rocker:2,button:6},safe:'Alle laufen in dieselbe Richtung. Auf dem Podest immer nur ein Kind.',s:[
 ...podest,['Stufe bauen','Ein Dreieckskissen aufstellen, das zweite umgedreht zwischen Podest und erstes Kissen klemmen. Die Stufe ist 33 cm hoch.',stufe(1)],
 ['Hügel aufstellen','Einen Rocker quer vor die Stufe, den zweiten quer hinter das Podest stellen, flache Seite nach unten.',[['R',128,0,20,0,H],['R',-90,0,20,0,H]]],
 ['Rückweg legen','Sechs Buttons in einer Reihe legen, mit etwa 14 cm Abstand.',[-100,-54,-8,38,84,130].map(x=>['B',x,0,88])]]},
{id:'rundkurs',par:1,load:[-10,50],n:'Rundkurs',c:'Bewegen',yaw:25,need:{rocker:2,button:6},safe:'Die Buttons brauchen einen rutschfesten Untergrund.',s:[
 ['Zwei Hügel aufstellen','Beide Rocker parallel, flache Seite nach unten. Dazwischen etwa 80 cm Platz lassen.',[['R',-10,0,-50],['R',-10,0,50]]],
 ['Rechte Kurve legen','Drei Buttons im Bogen, mit etwa 15 cm Abstand.',[['B',56,0,-42],['B',78,0,0],['B',56,0,42]]],
 ['Linke Kurve schließen','Die übrigen drei Buttons spiegelverkehrt legen.',[['B',-76,0,-42],['B',-98,0,0],['B',-76,0,42]]]]},
{id:'tisch',load:[64,0],n:'Runder Tisch',c:'Ausruhen',yaw:25,need:{rocker:2,button:6},safe:'Der Tisch ist weich. Keine heißen Getränke und keine vollen Gläser darauf.',s:[
 ['Erste Hälfte legen','Einen Rocker auf die halbrunde Seite legen. Er ist jetzt 21 cm hoch.',[['R',0,10.5,0,-H]]],
 ['Zweite Hälfte ansetzen','Flache Kante an flache Kante schieben. Der Tisch hat 84 cm Durchmesser.',[['R',0,10.5,0,-H,180]]],
 ['Sitzkissen verteilen','Sechs Buttons rundherum legen.',ring]]},
{id:'lounge',load:[-20,14],n:'Lounge',c:'Ausruhen',yaw:-25,need:{sofa:1,rocker:2,button:3},safe:'Die Armlehnen sind nur angestellt. Nicht seitlich darauf setzen.',s:[
 ['Sitzfläche auslegen','Beide Matratzen ausgeklappt übereinanderlegen.',[...G,...D]],
 ['Rückenlehne setzen','Beide Dreieckskissen nebeneinander an die hintere lange Kante.',[['W',27,21,-23.5,0,H],['W',-27,21,-23.5,0,H]]],
 ['Armlehnen anstellen','Je einen Rocker an die kurzen Seiten schieben. Er ist genauso tief wie das Sofa, 84 cm.',[['R',94.5,0,0,0,H],['R',-94.5,0,0,0,H]]],
 ['Beistelltisch stapeln','Drei Buttons vor dem Sofa stapeln.',[0,7,14].map(y=>['B',40,y,72])]]},
{id:'garage',load:[0,0],n:'Bank mit Garage',c:'Ausruhen',yaw:30,need:{sofa:1,rocker:2},tip:'Auflage und Dreieckskissen bleiben frei, zum Beispiel als Matte davor.',safe:'Die Bank ist etwa 49 cm hoch. Kein Kind unter die Bank krabbeln lassen, der Tunnel ist nur für Spielzeugautos.',s:[
 ['Stützen auslegen','Beide Rocker auf die halbrunde Seite legen, die flachen Kanten zeigen zueinander. Dazwischen 44 cm Platz lassen.',[['R',22,10.5,0,-H,-H],['R',-22,10.5,0,-H,H]]],
 ['Bank auflegen','Die feste Matratze falten und mittig darüberlegen. Sie liegt auf jeder Seite 20 cm auf.',[['G',0,21,0],['G',0,35,0]]]]},
{id:'wippe',load:[0,0],n:'Breite Wippe',c:'Bewegen',yaw:20,need:{rocker:2,button:4},safe:'Nur im Sitzen und mit einem Erwachsenen direkt daneben. Die Rocker sind nicht verbunden. Finger weg von der Unterseite.',s:[
 ['Rocker umdrehen','Die runde Seite nach unten, die flache Sitzfläche nach oben.',[['R',0,42,-10.5,0,0,180]]],
 ['Zweiten danebenstellen','Bündig daneben, die Sitzfläche wird 42 cm breit. Beide zusammenhalten.',[['R',0,42,10.5,0,0,180]]],
 ['Bremsen legen','Zwei Buttons vor jedes Ende. Sie begrenzen das Kippen.',[['B',48,0,-17],['B',48,0,17],['B',-48,0,-17],['B',-48,0,17]]]]},
{id:'wippe-klein',load:[0,0],n:'Kleine Wippe',c:'Bewegen',yaw:25,need:{rocker:1,button:2},safe:'Die Wippe ist nur 21 cm breit und kippt auch seitlich. Das Kind durchgehend festhalten.',s:[
 ['Rocker umdrehen','Die runde Seite nach unten.',[['R',0,42,0,0,0,180]]],
 ['Bremsen legen','Je einen Button vor beide Enden.',[['B',48,0,0],['B',-48,0,0]]]]},
{id:'inseln',load:[-119,0],n:'Inselhüpfen',c:'Bewegen',yaw:25,need:{arches:1,button:6},safe:'In die Öffnungen kann ein Fuß rutschen. Hüpfen erst, wenn der Weg langsam klappt.',s:[
 ['Teiche auslegen','Die Arches flach auf den Boden legen und die Einsätze herausnehmen. Die Öffnungen sind die Teiche.',[['A',-42,7,42,-H],['A',42,7,42,-H]]],
 ['Große Inseln legen','Je einen Einsatz an die kurzen Seiten, mit etwa 12 cm Abstand.',[['C',119,7,27,-H],['C',-119,7,27,-H]]],
 ['Kleine Inseln legen','Sechs Buttons als Rückweg in einer Reihe.',[-115,-69,-23,23,69,115].map(x=>['B',x,0,78])]]},
{id:'steinweg',load:[-24,-12],n:'Steinweg',c:'Bewegen',yaw:25,need:{button:4},safe:'Abstände an das Kind anpassen und rutschfesten Untergrund nutzen.',s:[
 ['Start und Ziel legen','Zwei Buttons mit gut einem Meter Abstand.',[['B',-72,0,12],['B',72,0,-12]]],
 ['Weg schließen','Zwei Buttons versetzt dazwischen, für etwas Zickzack.',[['B',-24,0,-12],['B',24,0,12]]]]},
{id:'rutsche',off:1,load:[0,0],n:'Rutschturm',c:'Rutschen',yaw:35,need:{sofa:1,slide:2},safe:'Am Ende der Rutsche Platz frei halten. Erst rutschen, wenn unten niemand sitzt.',s:[
 ...podest,['Rutsche ansetzen','Beide Slides nebeneinander an das Podest schieben. Sie sind zusammen 84 cm breit und genau 42 cm hoch.',[['S',42,0,-21],['S',42,0,21]]],
 ['Aufstieg bauen','Auf der Gegenseite ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)]]},
{id:'mattenrutsche',load:[0,0],n:'Mattenrutsche',c:'Rutschen',yaw:35,need:{sofa:1,button:5},ramp:{t:'D',h:28,span:42},tip:'Am Knick öffnet sich oben ein schmaler Spalt. Eine dünne Decke darüber macht den Übergang glatt.',safe:'Nie ohne die Stützen rutschen. Unten Platz frei halten, immer nur ein Kind.',s:[basis,stuetzen,matte,auf()]},
{id:'steilrutsche',load:[0,0],n:'Steile Rutsche',c:'Rutschen',yaw:35,need:{sofa:1,rocker:2,button:6},ramp:{t:'D',h:49,span:48},tip:'Am Knick öffnet sich oben ein Spalt. Eine dünne Decke darüber macht den Übergang glatt.',safe:'Der Start liegt 56 cm hoch. Ein Erwachsener steht daneben, unten liegt eine weiche Matte.',s:[
 ['Sockel legen','Beide Rocker auf die halbrunde Seite legen und zu einem Kreis zusammenschieben.',[['R',0,10.5,0,-H],['R',0,10.5,0,-H,180]]],
 ['Podest aufsetzen','Die feste Matratze gefaltet mittig auf den Kreis legen.',[['G',0,21,0],['G',0,35,0]]],
 ['Stützen stapeln','Zwei Stapel aus je drei Buttons vor das Podest stellen.',[-26,26].flatMap(z=>[0,7,14].map(y=>['B',64.8,y,z]))],
 ['Rutsche auflegen','Die dünne Matratze halb auf das Podest legen, die andere Hälfte führt über die Stützen nach unten.',rampe('D',42,49)],auf()]},
{id:'breitrutsche',load:[0,0],n:'Feste Rutsche',c:'Rutschen',yaw:35,need:{sofa:1,rocker:2,button:4},ramp:{t:'G',h:35,span:51},tip:'Am Knick der dicken Matratze öffnet sich oben ein Spalt von etwa 6 cm. Unbedingt eine Decke darüberlegen.',safe:'Der Start liegt 49 cm hoch. Unten Platz frei halten, immer nur ein Kind.',s:[
 ['Sockel legen','Beide Rocker auf die halbrunde Seite legen und zu einem Kreis zusammenschieben.',[['R',0,10.5,0,-H],['R',0,10.5,0,-H,180]]],
 ['Podest aufsetzen','Die dünne Matratze gefaltet mittig auf den Kreis legen. Das Podest ist jetzt 35 cm hoch.',[['D',0,21,0],['D',0,28,0]]],
 ['Stützen stellen','Zwei Stapel aus je zwei Buttons vor das Podest stellen.',[-26,26].flatMap(z=>[['B',71.6,0,z],['B',71.6,7,z]])],
 ['Rutsche auflegen','Die feste Matratze halb auf das Podest legen, die andere Hälfte führt über die Stützen nach unten.',rampe('G',42,35)],auf()]},
{id:'rutschburg',load:[0,0],n:'Rutschburg',c:'Rutschen',yaw:28,need:{sofa:1,arches:1,button:5},ramp:{t:'D',h:28,span:42},tip:'Eine dünne Decke über dem Knick macht den Übergang glatt.',safe:'Nicht an den Bögen hochklettern. Unten Platz frei halten, immer nur ein Kind.',s:[basis,stuetzen,matte,auf(),
 ['Burgtor aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und hinter den Aufstieg stellen.',[['A',-108,0,0,0,H],['A',-59,0,-49]]],
 ['Vorplatz auslegen','Beide Bogen-Einsätze als Matten vor das Tor legen.',[['C',-160,7,-2,-H],['C',-160,7,56,-H]]]]},
{id:'krabbelberg',load:[-12,0],n:'Krabbelberg',c:'Rutschen',yaw:28,need:{sofa:1,button:6},ramp:{t:'G',h:26.25,span:71},tip:'Die dünne Matratze und die Dreieckskissen bleiben frei. Oben auf den Knick gehört eine Decke, dort öffnet sich ein Spalt.',safe:'Gut für die Kleinen zum Krabbeln. Die Buttons müssen genau unter dem Knick stehen.',s:[
 ['Kern stapeln','Zwei Stapel aus je drei Buttons nebeneinander stellen, 21 cm hoch.',[-26,26].flatMap(z=>[0,7,14].map(y=>['B',0,y,z]))],
 ['Matratze überlegen','Die feste Matratze mit dem Knick nach oben mittig darüberlegen. Beide Enden liegen auf dem Boden.',[1,-1].map(d=>{const a=Math.asin(26.25/84);return['G',d*42*Math.cos(a),13.125,0,0,0,-d*a*180/Math.PI]})]]},
{id:'ballrampe',load:[-8,0],n:'Ballrampe',c:'Rutschen',yaw:32,need:{sofa:1,arches:1},tip:'Die Bogen-Einsätze kommen heraus, damit die Tore offen sind. Punkte vergeben: Tor vorn 1, Tor an der Seite 3.',safe:'Diese Rampe ist nur für Bälle. Ohne Stützen sinkt sie unter einem Kind bis zum Boden durch.',s:[basis,
 ['Ballrampe auflegen','Die dünne Matratze ausgeklappt auflegen, eine Hälfte bündig auf dem Podest.',rampe('D',42,28)],auf(),
 ['Tore aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und etwa einen halben Meter hinter die Rampe stellen.',[['A',182,0,0,0,H],['A',231,0,-49]]]]},
{id:'zweiseiten',load:[0,0],n:'Rutsche zu zwei Seiten',c:'Rutschen',yaw:25,need:{sofa:1,slide:2},safe:'Oben sitzt immer nur ein Kind. Neben den 42 cm breiten Slides ist das Podest offen.',s:[
 ...podest,['Slides ansetzen','Je eine Slide links und rechts mittig an das Podest schieben.',[['S',42,0,0],['S',-42,0,0,0,180]]],
 ['Aufstieg bauen','Vorn ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',seite]]},
{id:'rutschhuegel',load:[0,0],n:'Rutschhügel',c:'Rutschen',yaw:28,need:{slide:2},safe:'Der Hügel ist nur 42 cm breit. Die Slides fest zusammenschieben, damit in der Mitte kein Spalt entsteht.',s:[
 ['Erste Slide hinstellen','Mit der flachen Seite nach unten auf rutschfesten Boden stellen.',[['S',0,0,0]]],
 ['Zweite Slide anschieben','Rücken an Rücken stellen. Eine Seite zum Hochkrabbeln, eine zum Rutschen.',[['S',0,0,0,0,180]]]]},
{id:'rampenrutsche',load:[0,0],n:'Rampe und Rutsche',c:'Rutschen',yaw:28,need:{sofa:1,slide:2,button:6},ramp:{t:'D',h:35,span:50,auf:1},tip:'Die Dreieckskissen bleiben frei, zum Beispiel als Sitz am Rand.',safe:'Immer in eine Richtung: über die Matte hinauf, über die Slides hinunter.',s:[
 ['Sockel legen','Vier Buttons im Quadrat auslegen.',[[-26,-26],[26,-26],[-26,26],[26,26]].map(p=>['B',p[0],0,p[1]])],
 ['Podest aufsetzen','Die feste Matratze gefaltet darauflegen. Mit der Auflage passt die Höhe später genau zu den Slides.',[['G',0,7,0],['G',0,21,0]]],
 ['Stütze stapeln','Die letzten beiden Buttons mittig vor das Podest stapeln.',[['B',-71.6,0,0],['B',-71.6,7,0]]],
 ['Rampe auflegen','Die dünne Matratze halb auf das Podest legen, die andere Hälfte führt über die Stütze nach unten.',rampe('D',42,35,-1)],
 ['Slides ansetzen','Beide Slides nebeneinander an die Gegenseite schieben, sie sind genau 42 cm hoch.',[['S',42,0,-21],['S',42,0,21]]]]},
{id:'huepfrutsche',load:[0,0],n:'Rutsch- und Hüpfturm',c:'Rutschen',yaw:25,need:{sofa:1,slide:2,huepf:1},safe:'Erst rutschen oder springen, wenn unten niemand ist. Um das Hüpfpolster weichen Boden freihalten.',s:[
 ...podest,['Rutsche ansetzen','Beide Slides nebeneinander an das Podest schieben.',[['S',42,0,-21],['S',42,0,21]]],
 ['Hüpfpolster anstellen','Auf der Gegenseite das Hüpfpolster mit der langen Seite anschieben.',[['H',-74.8,0,0,0,H]]],
 ['Aufstieg bauen','Vorn ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',seite]]},
{id:'loungerrutsche',load:[0,0],n:'Lounger-Rutsche',c:'Rutschen',yaw:-28,need:{lounger:1},ramp:{t:'G',h:28,span:84},tip:'Zwei gestapelte Buttons unter der Mitte machen die Rutsche straffer. Über den Knick gehört eine Decke, dort öffnet sich ein Spalt.',safe:'Unten Platz frei halten, immer nur ein Kind.',s:[
 ['Podest falten','Eine Matratze zusammenklappen, 28 cm hoch.',[['G',0,0,0],['G',0,14,0]]],
 ['Rutsche auflegen','Die zweite Matratze halb auf das Podest legen, die andere Hälfte führt nach unten.',rampe('G',42,28)],
 ['Stufen anstellen','Die L-Kissen hinten und seitlich anschieben. Mit 20 cm Höhe sind sie genau die halbe Strecke nach oben.',[['N',-84,0,0,0,180],['N',0,0,84]]]]},
{id:'minirutsche',load:[0,0],n:'Mini-Rutsche',c:'Rutschen',yaw:35,need:{mini:1,button:2},ramp:{t:'g',h:21,span:43},tip:'Eine dünne Decke über dem Knick macht den Übergang glatt.',safe:'Die Fläche oben ist mit 65 x 65 cm klein. Immer nur ein Kind.',s:[
 ['Podest falten','Eine Matratze zusammenklappen, 21 cm hoch.',[['g',0,0,0],['g',0,10.5,0]]],
 ['Stützen legen','Zwei Buttons nebeneinander vor das Podest legen.',[['B',57.3,0,-16.3],['B',57.3,0,16.3]]],
 ['Rutsche auflegen','Die zweite Matratze halb auf das Podest legen, die andere Hälfte führt nach unten.',rampe('g',32.5,21)],
 ['Aufstieg bauen','Auf der Gegenseite ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',[['w',-46.5,25,0,0,0,180],['w',-60.5,0,0]]]]},
{id:'rennwagen',off:1,load:[25,0],n:'Rennwagen',c:'Fahren',yaw:35,need:{sofa:1,rocker:2,slide:2,button:3},safe:'Die Motorhaube ist kein Kletterteil. Räder lehnen nur an.',s:[
 ['Fahrgestell auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Motorhaube ansetzen','Beide Slides nebeneinander vor die kurze Seite, die Spitze zeigt nach vorn.',[['S',84,0,-21],['S',84,0,21]]],
 ['Seitenkästen anstellen','Je einen Rocker an die langen Seiten.',sides],
 ['Sitze setzen','Ein Dreieckskissen ganz nach hinten, eines in die Mitte.',seats],
 ['Räder und Lenkrad','Zwei Buttons vorn an die Slides lehnen, den dritten in die Hände geben.',[wheel(106,1,42),wheel(106,-1,42),steer(46)]]]},
{id:'auto-haube',load:[-35,0],n:'Auto mit Motorhaube',off:1,c:'Fahren',yaw:35,need:{sofa:1,rocker:2,button:5,roll:2},tip:'Die Dreieckskissen sind beim Hersteller die Rückenlehne. Wo sie genau liegen, zeigt das Foto nicht. Zwischen die Rocker passen sie nur längs.',safe:'Die Rocker stehen frei auf der Matratze und kippen leicht, die Rolls können herunterrollen. Nicht daran hochziehen.',s:[
 ['Karosserie auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Seitenteile aufstellen','Beide Rocker hinten auf die Matratze stellen, flache Seite nach unten, bündig mit den langen Seiten. Dazwischen bleiben 42 cm.',[['R',-42,21,-31.5],['R',-42,21,31.5]]],
 ['Motorhaube legen','Je eine Roll vorn auf die langen Kanten legen, in Fahrtrichtung.',[['L',38,21,-31.5,0,H],['L',38,21,31.5,0,H]]],
 ['Räder anlehnen','Vier Buttons hochkant außen an die Matratzen lehnen.',[wheel(22,1,42),wheel(-55,1,42),wheel(22,-1,42),wheel(-55,-1,42)]],
 ['Lenkrad übergeben','Den fünften Button in die Hände geben.',[steer(-14)]]]},
{id:'treppe',load:[0,0],n:'Treppenturm',c:'Bewegen',yaw:35,need:{sofa:1,button:2,cube:1},tip:'Statt des Cubes passt auch ein Pouf, er ist genauso hoch.',safe:'Jede Stufe gegen die nächste drücken. Auf glattem Boden wandert die Treppe weg.',s:[
 ...podest,['Obere Stufe anstellen','Den Cube an das Podest schieben, 25 cm hoch.',[['Q',54.5,0,0]]],
 ['Untere Stufe stapeln','Zwei Buttons vor dem Cube stapeln, zusammen 14 cm hoch.',[['B',83,0,0],['B',83,7,0]]],
 ['Zweiten Aufstieg bauen','Auf der Gegenseite ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)]]},
{id:'aufundab',load:[-48,0],n:'Auf-und-ab-Weg',c:'Bewegen',yaw:25,need:{button:4,pouf:2},safe:'Poufs sind schmal und kippen, wenn man am Rand auftritt. Ein Kind an die Hand nehmen.',s:[
 ['Poufs aufstellen','Beide Poufs mit etwa einem Meter Abstand.',[['P',-48,0,0],['P',48,0,0]]],
 ['Buttons verteilen','Je einen Button davor, dazwischen und dahinter legen, mit etwa 16 cm Abstand.',[['B',-96,0,8],['B',0,0,-8],['B',96,0,8],['B',0,0,40]]]]},
{id:'donutnest',load:[0,0],n:'Donut-Nest',off:1,c:'Verstecken',yaw:20,need:{donut:1},tip:'Mit weichen Bällen wird daraus ein Bällebad.',safe:'Deckel und Innenkissen stehen nur angelehnt. Den Deckel am besten vor eine Wand stellen.',s:[
 ['Ring hinlegen','Den Ring flach auf den Boden legen und die beiden Innenkissen herausnehmen.',[['O',0,0,0]]],
 ['Rückwand aufstellen','Den Deckel hochkant direkt hinter den Ring stellen.',[['U',0,42,-49.2,H]]],
 ['Seiten schließen','Je ein Innenkissen hochkant links und rechts anlehnen.',[['K',56.3,28,0,0,0,H],['K',-42.3,28,0,0,0,H]]]]},
{id:'donutring',load:[0,0],ymax:40,n:'Donut-Sitz',off:1,c:'Ausruhen',yaw:28,need:{donut:1},safe:'Der stehende Ring rollt, wenn ein Keil fehlt. Nur mit einem Erwachsenen direkt daneben.',s:[
 ['Ring aufstellen','Den Ring hochkant stellen und festhalten.',[['O',0,42,-14,H]]],
 ['Ring verkeilen','Beide Innenkissen links und rechts flach dagegen schieben. Sie halten den Ring auf 14 cm Höhe.',[['K',59.6,0,0],['K',-59.6,0,0]]],
 ['Matte davorlegen','Den Deckel flach vor die Öffnung legen.',[['U',0,0,57]]]]},
{id:'donutinsel',par:1,load:[-35,0],n:'Donut-Parcours',off:1,c:'Bewegen',yaw:22,need:{donut:1},safe:'Der Ring ist 28 cm hoch und die Lauffläche nur 14 cm breit. Anfangs an die Hand nehmen.',s:[
 ['Balancierring legen','Den Ring flach auf den Teppich legen.',[['O',-70,0,0]]],
 ['Inseln verteilen','Beide Innenkissen und den Deckel mit etwa 13 cm Abstand dazulegen.',[['K',14,0,-10],['U',97.5,0,4],['K',18,0,68]]]]},
{id:'donuttisch',load:[65,0],n:'Donut-Tisch',c:'Ausruhen',yaw:25,need:{donut:1,button:4},safe:'Der Tisch ist weich. Keine heißen Getränke und keine vollen Gläser darauf.',s:[
 ['Tisch schließen','Beide Innenkissen in den Ring legen, sie schließen oben bündig ab.',[['O',0,0,0],['K',0,0,0],['K',0,14,0]]],
 ['Deckel auflegen','Den Deckel darauflegen. Der Tisch ist 35 cm hoch.',[['U',0,28,0]]],
 ['Sitzkissen verteilen','Vier Buttons rundherum legen.',[['B',65,0,0],['B',-65,0,0],['B',0,0,65],['B',0,0,-65]]]]},
{id:'donutpodest',load:[0,0],n:'Donut-Treppe',c:'Bewegen',yaw:30,need:{sofa:1,donut:1,button:2},safe:'Donut und Podest fest zusammenschieben. Oben immer nur ein Kind.',s:[
 ...podest,['Donut anstellen','Den geschlossenen Donut mit Deckel an das Podest schieben, 35 cm hoch.',[['O',84,0,0],['K',84,0,0],['K',84,14,0],['U',84,28,0]]],
 ['Erste Stufe stapeln','Zwei Buttons vor dem Donut stapeln, 14 cm hoch.',[['B',142.5,0,0],['B',142.5,7,0]]],
 ['Zweiten Aufstieg bauen','Auf der Gegenseite ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)]]},
{id:'ufo',load:[0,0],n:'Ufo',c:'Fahren',yaw:28,need:{donut:1,rocker:2},tip:'Zwei Rocker ergeben zusammen eine Scheibe mit 84 cm Durchmesser, genau so groß wie der Donut.',safe:'Die beiden Rocker sind nicht verbunden. Fest zusammenschieben und beim Einsteigen festhalten.',s:[
 ['Untertasse legen','Beide Rocker flach auf den Boden legen und an der geraden Seite zusammenschieben. Es entsteht eine runde Scheibe.',scheibe(0,0,0)],
 ['Boden auflegen','Den Donut-Deckel bündig darauflegen.',[['U',0,21,0]]],
 ['Cockpit aufsetzen','Den Donut-Ring obendrauf setzen. Der Sitz liegt 28 cm hoch, der Rand 56 cm.',[['O',0,28,0]]],
 ['Landefüße anlegen','Je ein Innenkissen als Einstieg anschieben.',[['K',70,0,0],['K',0,0,70]]]]},
{id:'wippe-donut',load:[0,0],n:'Donut-Wippe',c:'Bewegen',yaw:22,need:{donut:1,rocker:2},safe:'Der Deckel liegt lose auf den Rockern. Nur im Sitzen und mit einem Erwachsenen, der den Deckel festhält.',s:[
 ['Rocker umdrehen','Beide Rocker mit der runden Seite nach unten nebeneinanderstellen, 21 cm Abstand dazwischen.',[['R',0,42,-21,0,0,180],['R',0,42,21,0,0,180]]],
 ['Sitzfläche auflegen','Den Donut-Deckel mittig auf beide flachen Seiten legen.',[['U',0,42,0]]],
 ['Bremsen legen','Je ein Innenkissen an die Enden legen. Sie begrenzen das Kippen.',[['K',62,0,0],['K',-62,0,0]]]]},
{id:'donutsessel',load:[4,6],n:'Donut-Sessel',c:'Ausruhen',yaw:28,need:{donut:1,rocker:2},safe:'Die Rocker stehen nur daneben. In eine Zimmerecke schieben, dann halten sie als Lehne.',s:[
 ['Sitz füllen','Beide Innenkissen in den Ring legen. Der Sitz ist 28 cm hoch.',[['O',0,0,0],['K',0,0,0],['K',0,14,0]]],
 ['Lehnen anstellen','Einen Rocker hinten und einen seitlich mit der flachen Seite nach unten anschieben.',[['R',0,0,-52.5],['R',-52.5,0,0,0,H]]],
 ['Fußmatte legen','Den Deckel vor den Sitz legen.',[['U',0,0,84]]]]},
{id:'torte',load:[42,48],n:'Geburtstagstorte',c:'Ausruhen',yaw:20,need:{donut:1,rocker:2,pouf:1},tip:'Oben drauf passt der echte Kuchen auf einem Tablett oder eine Papierkerze.',safe:'Keine echten Kerzen. Die oberen Lagen liegen lose auf, nicht daraufklettern.',s:[
 ['Tortenboden füllen','Den Ring hinlegen und beide Innenkissen hineinlegen.',[['O',0,0,0],['K',0,0,0],['K',0,14,0]]],
 ['Zweite Schicht legen','Beide Rocker flach zu einer runden Scheibe zusammenlegen, sie ist genau so groß wie der Donut.',scheibe(0,28,0)],
 ['Glasur und Kerze','Den Deckel auflegen und den Pouf in die Mitte stellen.',[['U',0,49,0],['P',0,56,0]]]]},
{id:'halbmond',load:[87.8,12.8],n:'Halbmond-Runde',c:'Bewegen',yaw:28,need:{donut:1,rocker:2},tip:'Bei jeder Runde die Richtung wechseln.',safe:'Der Donut-Ring ist nur 14 cm breit. Anfangs an die Hand nehmen. Braucht rund 2,3 x 2 m.',s:[
 ['Donut verteilen','Ring, Deckel und beide Innenkissen auf einem Kreis auslegen.',[['O',70.4,0,42],['K',-66.2,0,48.5],['U',-70.4,0,-42],['K',66.2,0,-48.5]]],
 ['Halbmonde legen','Je einen Rocker flach in die beiden Lücken legen, mit gut 20 cm Abstand.',[['R',17.1,10.5,82.9,-H,87.3],['R',-17.1,10.5,-82.9,-H,-92.7]]]]},
{id:'huepfinsel',load:[0,0],n:'Hüpfinsel',c:'Bewegen',yaw:25,need:{donut:1,huepf:1},safe:'Laut Hersteller trägt das Hüpfpolster bis 40 kg. Immer nur ein Kind, erst weiterhüpfen, wenn die nächste Insel frei ist.',s:[
 ['Hüpfpolster hinlegen','Das Polster auf rutschfesten Boden legen.',[['H',0,0,0]]],
 ['Startinsel bauen','Den Ring mit beiden Innenkissen füllen und links anschieben, 28 cm hoch.',[['O',-84,0,0],['K',-84,0,0],['K',-84,14,0]]],
 ['Landeinsel legen','Den Deckel rechts anschieben.',[['U',84,0,0]]]]},
{id:'wendeltreppe',load:[0,0],n:'Runde Treppe',c:'Bewegen',yaw:35,need:{sofa:1,donut:1,rocker:2},tip:'Die Stufen sind 7, 21, 28 und 42 cm hoch.',safe:'Alle Scheiben fest zusammenschieben. Oben immer nur ein Kind.',s:[
 ...podest,['Donut anstellen','Den Ring mit beiden Innenkissen füllen und an das Podest schieben, 28 cm hoch.',[['O',84,0,0],['K',84,0,0],['K',84,14,0]]],
 ['Rocker-Scheibe legen','Beide Rocker flach zu einer runden Scheibe zusammenlegen, 21 cm hoch.',scheibe(143.4,0,59.4)],
 ['Erste Stufe legen','Den Donut-Deckel davorlegen.',[['U',143.4,0,143.4]]],
 ['Zweiten Aufstieg bauen','Auf der Gegenseite ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)]]},
{id:'traktor',load:[12,0],n:'Traktor',c:'Fahren',yaw:32,need:{sofa:1,donut:1},tip:'Der Ring ist das Hinterrad mit Felge. Auf den Anhänger dahinter passt alles, was geerntet wurde.',safe:'Die Räder lehnen nur an. Nicht darauf klettern, sondern von vorn einsteigen.',s:[
 ['Fahrgestell auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten.',[...G,...D]],
 ['Hinterräder anlehnen','Den Ring auf der einen und den Deckel auf der anderen Seite hochkant hinten anlehnen.',[['O',-38,42,42,H],['U',-38,42,-42,-H]]],
 ['Vorderräder anlehnen','Die Innenkissen sind kleiner und kommen hochkant nach vorn.',[['K',54,28,42,H],['K',54,28,-42,-H]]],
 ['Sitz und Motorhaube','Ein Dreieckskissen hinten als Lehne, eines vorn als Motorhaube auflegen.',[['W',-26,21,0],['W',65,21,0]]]]},
{id:'rundtor',load:[0,44],ymax:40,n:'Höhle mit Rundtor',c:'Verstecken',yaw:24,need:{sofa:1,donut:1},tip:'Durch das Loch passt ein Kind hindurch. Eine Decke über den Zelten macht es innen dunkel.',safe:'Der Ring rollt ohne die Keile. Erst die Dreieckskissen anschieben, dann loslassen. Die Zelte tragen niemanden.',s:[
 ['Erstes Zelt aufstellen','Die feste Matratze mit dem Knick nach oben aufstellen.',spitz('G',61,0,0,-12)],
 ['Rundtor aufstellen','Den Donut-Ring hochkant vor das Zelt stellen und mit beiden Dreieckskissen verkeilen.',[['O',0,42,30,H],['W',43.2,0,57],['W',-43.2,0,57]]],
 ['Zweites Zelt anschließen','Die dünne Matratze mit dem Knick nach oben dahinterstellen.',spitz('D',61,0,0,-96)],
 ['Boden und Rückwand','Ein Innenkissen kommt ins Zelt, eines vor das Tor. Den Deckel hinten vor die Öffnung lehnen.',[['K',0,0,-12],['K',0,0,113],['U',0,42,-138,-H]]]]},
{id:'schnecke',load:[63,0],n:'Riesenschnecke',c:'Fahren',yaw:30,need:{sofa:1,donut:1},tip:'Zwei Fühler aus Papier an ein Stirnband kleben, dann ist das Kind der Schneckenkopf.',safe:'Das Schneckenhaus wiegt fast 6 kg und rollt ohne die Keile. Nicht daran hochklettern.',s:[
 ['Körper auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten.',[...G,...D]],
 ['Schneckenhaus aufstellen','Beide Innenkissen in den Ring drücken und ihn hochkant auf den Körper stellen. Gut festhalten.',[['O',-20,63,-14,H],['K',-20,63,-14,H],['K',-20,63,0,H]]],
 ['Haus verkeilen','Je ein Dreieckskissen vorn und hinten fest an das Haus schieben.',[['W',23.2,21,0],['W',-63.2,21,0]]],
 ['Spur legen','Den Deckel hinten als Schneckenspur auslegen.',[['U',-127,0,0]]]]},
{id:'lagerfeuer',load:[-30,-70],n:'Lagerfeuer',c:'Ausruhen',yaw:28,need:{sofa:1,donut:1},tip:'Eine Lichterkette mit Batterie im Ring leuchtet wie Glut. Der Deckel bleibt frei als Tablett.',safe:'Kein echtes Feuer und keine Kerzen. Der Schaumstoff ist brennbar.',s:[
 ['Bänke auslegen','Beide Matratzen ausgeklappt mit gut 90 cm Abstand gegenüberlegen.',[['G',-42,0,-90],['G',42,0,-90],['D',-42,0,90],['D',42,0,90]]],
 ['Feuerstelle legen','Den Donut-Ring in die Mitte legen und ein Dreieckskissen hochkant als Flamme hineinstellen.',[['O',0,0,0],['W',0,27,11,-H]]],
 ['Plätze ergänzen','Die Innenkissen an die offenen Seiten legen, das zweite Dreieckskissen als Lehne auf die Bank.',[['K',80,0,0],['K',-80,0,0],['W',-30,14,-110,0,H]]]]},
{id:'burgbrunnen',load:[-1,15],ymax:60,n:'Burg mit Brunnen',c:'Verstecken',yaw:-35,need:{arches:1,donut:1},tip:'Mit blauen Bällen oder Tüchern wird der Brunnen voll. Deckel und Innenkissen sind Trittsteine vor der Burg.',safe:'Nicht an den 84 cm hohen Bögen hochklettern und nichts darauflegen.',s:[
 ['Tore im Winkel aufstellen','Die Arches am Reißverschluss verbunden lassen und wie ein Buch auf 90 Grad öffnen.',[['A',0,0,-35],['A',49,0,0,0,H]]],
 ['Brunnen einsetzen','Den Donut-Ring in den Burghof legen.',[['O',-1,0,15]]],
 ['Fußmatten auslegen','Je einen Bogen-Einsatz vor die Tore legen.',[['C',0,7,-44,-H],['C',58,7,0,-H,-H]]],
 ['Wege legen','Den Deckel und die Innenkissen rund um die offene Seite legen.',[['U',-90,0,15],['K',-30,0,92],['K',36,0,92]]]]},
{id:'raketexxl',adr:1,load:[52,64],n:'Rakete XXL',c:'Verstecken',yaw:22,need:{sofa:1,donut:1,rocker:2},tip:'Countdown von zehn herunterzählen und dann umwerfen.',safe:'Mit 1,87 m höher als viele Erwachsene. Ein Erwachsener stapelt, niemand klettert daran hoch oder kriecht in das obere Zelt.',s:[
 ['Triebwerk legen','Beide Rocker flach zu einer runden Scheibe zusammenlegen.',scheibe(0,0,0)],
 ['Tank aufsetzen','Den Ring daraufsetzen, beide Innenkissen einlegen und mit dem Deckel schließen. Alles hat denselben Durchmesser.',[['O',0,21,0],['K',0,21,0],['K',0,35,0],['U',0,49,0]]],
 ['Zwischenboden auflegen','Die dünne Matratze falten und mittig auflegen.',[['D',0,56,0],['D',0,63,0]]],
 ['Kapsel aufstellen','Die feste Matratze mit dem Knick nach oben steil daraufstellen.',spitz('G',70,70)],
 ['Spitze und Rampe','Ein Dreieckskissen auf den First legen, das andere als Einstieg davorstellen.',[['W',0,70+spitzTop('G',70),0],['W',0,0,61,0,H]]]]},
{id:'pizza',load:[42,48],n:'Riesenpizza',c:'Ausruhen',yaw:22,need:{donut:1,button:4},tip:'Vier Buttons sind die Salami. Bestellung aufnehmen, belegen, servieren.',safe:'Der Tisch ist weich. Nichts Heißes darauf abstellen.',s:[
 ['Tisch schließen','Beide Innenkissen in den Donut-Ring legen.',[['O',0,0,0],['K',0,0,0],['K',0,14,0]]],
 ['Teig auflegen','Den Deckel bündig darauflegen.',[['U',0,28,0]]],
 ['Pizza belegen','Vier Buttons im Kreis auflegen.',[[26,0],[-26,0],[0,26],[0,-26]].map(([x,z])=>['B',x,35,z])]]},
{id:'schildkroete',load:[-4,0],dir:0,n:'Schildkröte',c:'Fahren',yaw:30,need:{donut:1,button:6},safe:'Der Panzer ist 35 cm hoch. Kleine Kinder beim Auf- und Absteigen halten.',tip:'Langsam reiten. Schildkröten haben es nie eilig.',s:[
 ['Panzer füllen','Beide Innenkissen in den Donut-Ring legen.',[['O',0,0,0],['K',0,0,0],['K',0,14,0]]],
 ['Panzer schließen','Den Deckel bündig darauflegen.',[['U',0,28,0]]],
 ['Füße und Kopf','Vier Buttons als Füße anlegen, zwei übereinander als Kopf nach vorn.',[...[45,135,225,315].map(a=>['B',58.5*Math.cos(a*Math.PI/180),0,58.5*Math.sin(a*Math.PI/180)]),['B',58.5,0,0],['B',58.5,7,0]]]]},
{id:'krake',load:[0,0],n:'Krake',c:'Fahren',yaw:26,need:{donut:1,roll:4},tip:'Auf den Armen kann man balancieren.',safe:'Die Rolls rollen weg, wenn man darauftritt. Barfuß und mit Hand balancieren.',s:[
 ['Kopf füllen','Beide Innenkissen in den Donut-Ring legen.',[['O',0,0,0],['K',0,0,0],['K',0,14,0]]],
 ['Kopf schließen','Den Deckel bündig darauflegen.',[['U',0,28,0]]],
 ['Arme anlegen','Vier Rolls sternförmig an den Kopf schieben.',[45,135,225,315].map(a=>['L',75*Math.sin(a*Math.PI/180),0,75*Math.cos(a*Math.PI/180),0,a])]]},
{id:'manege',load:[0,0],n:'Zirkusmanege',c:'Bewegen',yaw:26,need:{donut:1,button:6},tip:'In der Mitte steht der Star, außen laufen die Pferde im Kreis.',safe:'Die Mitte ist 35 cm hoch. Zwischen den Buttons sind gut 40 cm frei, für Kleine enger legen.',s:[
 ['Podium füllen','Beide Innenkissen in den Donut-Ring legen.',[['O',0,0,0],['K',0,0,0],['K',0,14,0]]],
 ['Podium schließen','Den Deckel bündig darauflegen.',[['U',0,28,0]]],
 ['Manege auslegen','Sechs Buttons im gleichen Abstand rundherum legen.',[0,60,120,180,240,300].map(a=>['B',74*Math.cos(a*Math.PI/180),0,74*Math.sin(a*Math.PI/180)])]]},
{id:'schlagzeug',load:[0,0],n:'Schlagzeug',c:'Ausruhen',yaw:14,need:{pouf:2,button:6},tip:'Mit Kochlöffeln trommeln. Jede Trommel klingt anders dumpf.',safe:'Hier kann wenig passieren. Nur die Ohren der Eltern leiden.',s:[
 ['Hocker stapeln','Zwei Buttons übereinanderlegen.',[['B',0,0,0],['B',0,7,0]]],
 ['Große Trommeln stellen','Je einen Pouf schräg links und rechts davorstellen.',[['P',-38,0,30],['P',38,0,30]]],
 ['Kleine Trommeln stapeln','Je zwei Buttons an beiden Seiten stapeln.',[-56,56].flatMap(x=>[['B',x,0,-6],['B',x,7,-6]])]]},
{id:'siegerpodest',load:[0,0],n:'Siegertreppchen',c:'Ausruhen',yaw:12,need:{cube:3,button:2},tip:'Medaillen aus Pappe basteln und zur Siegerehrung Musik anmachen.',safe:'Der erste Platz ist 50 cm hoch und nur 25 cm breit. Sitzen statt stehen und festhalten.',s:[
 ['Platz zwei stellen','Einen Cube hinstellen, 25 cm hoch.',[['Q',-25.2,0,0]]],
 ['Platz eins stapeln','Zwei Cubes danebenstapeln, 50 cm hoch.',[['Q',0,0,0],['Q',0,25,0]]],
 ['Platz drei stapeln','Zwei Buttons auf der anderen Seite stapeln, 14 cm hoch.',[['B',29,0,0],['B',29,7,0]]]]},
{id:'huepfbahn',load:[-58,0],n:'Hüpfbahn',c:'Bewegen',yaw:22,need:{huepf:2,button:3},safe:'Laut Hersteller bis 40 kg je Polster. Immer nur ein Kind auf der Bahn.',s:[
 ['Hüpfpolster hinlegen','Beide Polster mit 32 cm Abstand hintereinanderlegen.',[['H',-58,0,0],['H',58,0,0]]],
 ['Buttons legen','Einen Button genau in die Lücke, je einen an Start und Ziel.',[['B',0,0,0],['B',-122,0,0],['B',122,0,0]]]]},
{id:'breithuegel',load:[0,21],n:'Breiter Rutschhügel',c:'Rutschen',yaw:26,need:{slide:4},tip:'Breit genug, um zu zweit um die Wette zu rutschen.',safe:'Alle klettern auf derselben Seite hoch. Oben ist nur eine Kante, also gleich hinsetzen.',s:[
 ['Rutschseite aufstellen','Zwei Slides nebeneinanderstellen, die hohen Seiten nach hinten.',[['S',0,0,21],['S',0,0,-21]]],
 ['Kletterseite ansetzen','Die anderen beiden Rücken an Rücken dagegenschieben.',[['S',0,0,21,0,180],['S',0,0,-21,0,180]]]]},
{id:'minisessel',load:[8,0],dir:0,n:'Mini-Sessel',c:'Ausruhen',yaw:42,need:{mini:1},safe:'Die Sitzfläche ist 42 cm hoch und schmal. Kleine Kinder beim Hinsetzen halten.',s:[
 ['Erste Matratze falten','Eine Mini-Matratze zusammenklappen und hinlegen.',[['g',0,0,0],['g',0,10.5,0]]],
 ['Zweite Matratze falten','Die andere genauso falten und bündig darauflegen.',[['g',0,21,0],['g',0,31.5,0]]],
 ['Lehne und Tischchen','Ein Dreieckskissen hinten auflegen, das andere hochkant danebenstellen.',[['w',-18.5,42,0],['w',10,27,-36,-H]]]]},
{id:'loungerburg',load:[-6,4],ymax:60,n:'Lounger-Burg',c:'Verstecken',yaw:14,need:{lounger:1},safe:'Dach und rechte Wand halten nur über den Knick und sind schwerer als beim Spielsofa. Zwei Erwachsene bauen auf, niemand klettert darauf.',s:[
 ['Zwei Wände aufstellen','Eine Matratze hochkant im rechten Winkel aufstellen, als linke Wand und Rückwand.',[['G',-42,42,0,H,-H],['G',0,42,-42,H,180]]],
 ['Dach und dritte Wand','Die zweite Matratze im rechten Winkel knicken: eine Hälfte steht rechts, die andere liegt auf der linken Wand auf.',[['G',34,42,0,H,H],['G',-8,84,0]]],
 ['Brüstung und Vorhof','Ein L-Kissen auf das Dach legen, das andere vor den Eingang.',[['N',-8,98,0],['N',0,0,100]]]]},
{id:'huepfen',load:[0,0],n:'Hüpfstation',c:'Bewegen',yaw:28,need:{huepf:1,button:2},safe:'Laut Hersteller bis 40 kg. Immer nur ein Kind, rundherum frei halten.',s:[
 ['Hüpfpolster hinlegen','Das Polster auf rutschfesten Boden legen. Innen sitzt ein Taschenfederkern.',[['H',0,0,0]]],
 ['Auf- und Abstieg legen','Je einen Button vor die kurzen Seiten.',[['B',66,0,0],['B',-66,0,0]]]]},
{id:'sprungturm',load:[0,0],n:'Sprungturm',c:'Bewegen',yaw:32,need:{sofa:1,huepf:1},safe:'Erst springen, wenn das Hüpfpolster frei ist. Dahinter weichen Boden freihalten.',s:[
 ...podest,['Landezone anstellen','Das Hüpfpolster mit der langen Seite an das Podest schieben. Es ist halb so hoch.',[['H',-74.8,0,0,0,H]]],
 ['Aufstieg bauen','Auf der Gegenseite ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(1)]]},
{id:'kuschelnest',load:[0,16],n:'Kuschelnest',off:1,c:'Ausruhen',yaw:-22,need:{sofa:1,lkissen:2},tip:'Die Dreieckskissen bleiben frei, zum Beispiel als Fußteil.',safe:'Die vordere Kante bleibt offen. Kleine Kinder nicht allein schlafen lassen.',s:[
 ['Liegefläche auslegen','Beide Matratzen ausgeklappt übereinanderlegen.',[...G,...D]],
 ['Rand aufsetzen','Die L-Kissen auf die hinteren Ecken legen. Sie bilden Rücken- und Seitenlehne.',[['N',-42,21,0],['N',42,21,0,0,-H]]]]},
{id:'loungersofa',load:[0,16],n:'Lounger-Sofa',off:1,c:'Ausruhen',yaw:-22,need:{lounger:1},safe:'Die L-Kissen liegen lose auf und halten kein Hochziehen aus.',s:[
 ['Matratzen stapeln','Beide Matratzen ausgeklappt übereinanderlegen, zusammen 28 cm hoch.',[...G,['G',-42,14,0],['G',42,14,0]]],
 ['L-Kissen aufsetzen','Je ein L-Kissen auf die hinteren Ecken legen.',[['N',-42,28,0],['N',42,28,0,0,-H]]]]},
{id:'liegewiese',load:[0,26],n:'Liegewiese',off:1,c:'Ausruhen',yaw:-22,need:{lounger:1},safe:'Die Matratzen fest zusammenschieben, damit in der Mitte kein Spalt entsteht.',s:[
 ['Matratzen auslegen','Beide Matratzen nebeneinander ausklappen. Die Fläche misst 168 x 168 cm.',[['G',-42,0,-42],['G',42,0,-42],['G',-42,0,42],['G',42,0,42]]],
 ['Ecken einfassen','Je ein L-Kissen auf die hinteren Ecken legen.',[['N',-42,14,-42],['N',42,14,-42,0,-H]]]]},
{id:'minisofa',load:[-14,12],n:'Mini-Sofa',off:1,c:'Ausruhen',yaw:-25,need:{mini:1},safe:'Die Kissen liegen lose auf.',s:[
 ['Sitzfläche auslegen','Beide Matratzen ausgeklappt übereinanderlegen.',[...mG,...mT]],
 ['Rückenlehne setzen','Beide Dreieckskissen nebeneinander an die hintere lange Kante.',[['w',27,21,-18.5,0,H],['w',-27,21,-18.5,0,H]]]]},
{id:'minizelt',load:[0,24],ymax:30,n:'Mini-Zelt',c:'Verstecken',yaw:22,need:{mini:1},safe:'Das Dach ist nur angelehnt. Niemals darauf klettern oder springen.',s:[
 ['Boden auslegen','Eine Matratze ganz ausklappen.',mG],
 ['Dach aufstellen','Die zweite Matratze mit dem Knick nach oben daraufstellen.',[['g',13.8,39.95,0,0,0,-64.9],['g',-13.8,39.95,0,0,0,64.9]]],
 ['Füße abstützen','Je ein Dreieckskissen außen gegen die Dachenden schieben.',[['w',51.2,10.5,0],['w',-51.2,10.5,0]]]]},
{id:'minipodest',load:[0,0],n:'Mini-Podest',c:'Bewegen',yaw:30,need:{mini:1},safe:'Die Fläche ist mit 65 x 65 cm klein. Immer nur ein Kind oben.',s:[
 ['Matratzen falten','Beide Matratzen zusammenklappen und stapeln. Das Podest ist 42 cm hoch.',[['g',0,0,0],['g',0,10.5,0],['g',0,21,0],['g',0,31.5,0]]],
 ['Stufe bauen','Ein Dreieckskissen aufstellen, das zweite umgedreht zwischen Podest und erstes Kissen klemmen. Die Stufe ist 25 cm hoch.',[['w',46.5,25,0,0,0,180],['w',60.5,0,0]]]]},
{id:'miniburg',load:[-24,6],n:'Mini-Burg',c:'Verstecken',yaw:-35,need:{miniarches:1,button:4},safe:'Nicht an den Bögen hochklettern und nichts darauflegen.',s:[
 ['Tore im Winkel aufstellen','Die Mini Arches verbunden lassen und auf 90 Grad öffnen.',[['a',0,0,-25.5],['a',39.5,0,0,0,H]]],
 ['Hof auspolstern','Beide Einsätze nebeneinander in den Hof legen.',[['c',-24,7,26,-H],['c',14,7,26,-H]]],
 ['Türme stapeln','Je zwei Buttons an die äußeren Enden stapeln.',[0,7].flatMap(y=>[['B',-50,y,-25.5],['B',39.5,y,50]])]]},
{id:'haus',load:[14,-76],dir:90,n:'Haus',c:'Verstecken',yaw:148,need:{sofa:1,arches:1},safe:'Das Dach liegt nur an zwei Rändern auf und ist 98 cm hoch, die Kissen darauf noch höher. Ein Erwachsener baut es auf. Niemals daran ziehen oder hochklettern.',s:[
 ['Zwei Wände mit Türen','Die Arches verbunden lassen und auf 90 Grad öffnen.',[['A',14,0,-35],['A',63,0,0,0,H]]],
 ['Zwei Wände ohne Tür','Die feste Matratze hochkant im rechten Winkel aufstellen und das Viereck schließen.',[['G',14,42,42,H],['G',-42,42,0,H,H]]],
 ['Dach auflegen','Die dünne Matratze falten und oben auf zwei gegenüberliegende Wände legen. Sie liegt auf jeder Seite nur 7 cm auf, also mittig ausrichten.',[['D',14,84,7],['D',14,91,7]]],
 ['Türme und Fußmatten','Die Dreieckskissen auf das Dach stellen, die Bogen-Einsätze vor die Türen legen.',[['W',-5,98,7],['W',33,98,7],['C',14,7,-48,-H],['C',74,7,0,-H,-H]]]]},
{id:'baumhaus',load:[0,10],ymax:60,n:'Baumhaus',c:'Verstecken',yaw:24,need:{sofa:1},safe:'Der Boden liegt 28 cm hoch und ist vorn und hinten offen. Das Dach ist nur angelehnt.',s:[
 ['Plattform falten','Die feste Matratze zusammenklappen. Der Boden ist 28 cm hoch.',[['G',0,0,0],['G',0,14,0]]],
 ['Dach aufsetzen','Die dünne Matratze mit dem Knick nach oben auf die Plattform stellen, die Enden schließen außen ab.',[['D',17.9,66,0,0,0,-64.8],['D',-17.9,66,0,0,0,64.8]]],
 ['Aufstieg bauen','Ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1,30)]]},
{id:'thron',load:[8,0],dir:0,n:'Königsthron',c:'Ausruhen',yaw:48,need:{sofa:1,rocker:2},safe:'Die Armlehnen sind nur angestellt. Nicht daran hochziehen.',s:[
 ['Sitz falten','Die feste Matratze zusammenklappen. Der Sitz ist 28 cm hoch.',[['G',0,0,0],['G',0,14,0]]],
 ['Rückenlehne aufsetzen','Ein Dreieckskissen an die hintere Kante stellen.',[['W',-23.5,28,0]]],
 ['Armlehnen anstellen','Je einen Rocker links und rechts anschieben.',[['R',0,0,-52.5],['R',0,0,52.5]]],
 ['Teppich ausrollen','Die dünne Matratze als Teppich davor ausklappen.',[['D',84.5,0,0],['D',168.5,0,0]]]]},
{id:'dampflok',load:[25,0],n:'Dampflok',c:'Fahren',yaw:35,need:{sofa:1,rocker:1,button:6},safe:'Schornstein und Räder stehen lose. Nicht darauf abstützen.',s:[
 ['Rahmen auslegen','Beide Matratzen ausgeklappt übereinanderlegen.',[...G,...D]],
 ['Kessel ansetzen','Einen Rocker auf die halbrunde Seite legen und vorn anschieben.',[['R',84,10.5,0,-H,-H]]],
 ['Schornstein stapeln','Zwei Buttons auf den Rocker stapeln.',[['B',103,21,0],['B',103,28,0]]],
 ['Sitzbänke setzen','Ein Dreieckskissen ganz nach hinten, eines in die Mitte.',seats],
 ['Räder anlehnen','Vier Buttons hochkant an die langen Seiten lehnen.',[wheel(50,1,42),wheel(-50,1,42),wheel(50,-1,42),wheel(-50,-1,42)]]]},
{id:'rakete',load:[-2,0],dir:0,n:'Rakete',c:'Fahren',yaw:35,need:{sofa:1,rocker:1,button:2},safe:'Zum Hinlegen gedacht. Die Flossen sind keine Trittstufen.',s:[
 ['Rumpf auslegen','Beide Matratzen ausgeklappt übereinanderlegen.',[...G,...D]],
 ['Spitze ansetzen','Einen Rocker auf die halbrunde Seite legen und vorn anschieben.',[['R',84,10.5,0,-H,-H]]],
 ['Flossen anlegen','Je ein Dreieckskissen hinten längs an die Seiten schieben.',[['W',-50,0,60.5,0,H],['W',-50,0,-60.5,0,H]]],
 ['Triebwerke anlehnen','Zwei Buttons hochkant an das Heck lehnen.',[['B',-84,16,20,0,0,H],['B',-84,16,-20,0,0,H]]]]},
{id:'flugzeug',load:[25,0],n:'Flugzeug',c:'Fahren',yaw:32,need:{sofa:1,rocker:2,button:1},safe:'Die Flügel liegen lose an, beim Einsteigen nicht auf die Kante treten.',s:[
 ['Rumpf auslegen','Beide Matratzen ausgeklappt übereinanderlegen.',[...G,...D]],
 ['Flügel anlegen','Je einen Rocker auf die halbrunde Seite legen und mittig an die langen Seiten schieben. Sie schließen oben bündig ab.',[['R',0,10.5,-42,-H],['R',0,10.5,42,-H,180]]],
 ['Sitze setzen','Ein Dreieckskissen ganz nach hinten, eines in die Mitte.',seats],
 ['Steuer übergeben','Der Button wird in den Händen gehalten.',[steer(46)]]]},
{id:'laden',load:[2,-60],ymax:40,dir:90,n:'Kaufladen',c:'Verstecken',yaw:152,need:{sofa:1,arches:1,button:3},tip:'Auflage und Dreieckskissen bleiben frei, zum Beispiel als Bank für die Kundschaft.',safe:'Nicht an den Bögen hochklettern. Die Theke fest davorschieben.',s:[
 ['Verkaufsraum aufstellen','Die Arches verbunden lassen und auf 90 Grad öffnen.',[['A',0,0,-35],['A',49,0,0,0,H]]],
 ['Theke davorstellen','Die feste Matratze falten und vor eine Öffnung schieben. Die Theke ist 28 cm hoch.',[['G',0,0,-84],['G',0,14,-84]]],
 ['Ware auslegen','Drei Buttons auf der Theke verteilen.',[['B',-22,28,-90],['B',22,28,-90],['B',22,35,-90]]],
 ['Lager einrichten','Die Bogen-Einsätze in den Hof legen.',[['C',-30,7,40,-H],['C',18,7,40,-H]]]]},
{id:'gaestebett',load:[-10,0],dir:0,n:'Gästebett',c:'Ausruhen',yaw:28,need:{sofa:1,rocker:2},tip:'Die lange Rückseite an die Wand schieben.',safe:'Die Rocker sind nur eine Erinnerung an die Kante und kein geprüfter Rausfallschutz.',s:[
 ['Bett auslegen','Beide Matratzen ausgeklappt übereinanderlegen. Die Liegefläche misst 168 x 84 cm.',[...G,...D]],
 ['Kante markieren','Beide Rocker nebeneinander an die vordere lange Seite stellen. Zusammen sind sie genau 168 cm lang.',[['R',-42,0,52.5],['R',42,0,52.5]]]]},
{id:'seeschlange',load:[-48,0],n:'Seeschlange',c:'Bewegen',yaw:22,need:{rocker:2,button:5},safe:'Über die Buckel gehen, nicht rennen. Der Kopf wackelt.',s:[
 ['Zwei Buckel aufstellen','Beide Rocker hintereinander, flache Seite nach unten, mit etwa 12 cm Abstand.',[['R',-48,0,0],['R',48,0,0]]],
 ['Kopf stapeln','Drei Buttons am vorderen Ende stapeln.',[0,7,14].map(y=>['B',108,y,0])],
 ['Schwanz legen','Zwei Buttons hinten anlegen.',[['B',-108,0,0],['B',-146,0,8]]]]},
{id:'schlangenweg',load:[-25,-14],n:'Schlangenlinie',c:'Bewegen',yaw:25,need:{rocker:2,button:4},safe:'Die Rocker liegen flach und stabil, die Buttons brauchen rutschfesten Boden.',s:[
 ['S legen','Beide Rocker auf die halbrunde Seite legen, einen Bogen nach hinten, einen nach vorn.',[['R',-42,10.5,0,-H],['R',42,10.5,0,-H,180]]],
 ['Enden verlängern','Je einen Button an beide Enden.',[['B',-108,0,0],['B',108,0,0]]],
 ['Rückweg legen','Zwei Buttons in die offenen Seiten legen.',[['B',52,0,-29],['B',-52,0,29]]]]},
{id:'wuerfelweg',load:[-52,8],n:'Würfelweg',c:'Bewegen',yaw:24,need:{cube:3,button:3},safe:'Cubes sind schmal. Ein Kind an die Hand nehmen.',s:[
 ['Würfel verteilen','Drei Cubes in einer Reihe aufstellen, mit knapp 60 cm Abstand.',[['Q',-52,0,8],['Q',32,0,8],['Q',116,0,8]]],
 ['Buttons dazwischen','Je einen Button davor und dazwischen legen, etwas versetzt.',[['B',-94,0,-6],['B',-10,0,-6],['B',74,0,-6]]]]},
{id:'park',par:1,load:[0,0],n:'Abenteuerpark',c:'Bewegen',yaw:24,need:{sofa:1,rocker:2,button:6,arches:1},safe:'Braucht rund 3 x 3 m freien Boden. Alle laufen in dieselbe Richtung.',s:[
 ...podest,['Stufe bauen','Ein Dreieckskissen aufstellen, das zweite umgedreht zwischen Podest und erstes Kissen klemmen.',stufe(1)],
 ['Hügel aufstellen','Je einen Rocker quer an beide Seiten.',[['R',128,0,20,0,H],['R',-90,0,20,0,H]]],
 ['Teiche auslegen','Die Arches flach davorlegen, die Einsätze herausnehmen.',[['A',-34,7,202,-H],['A',50,7,202,-H]]],
 ['Inseln verteilen','Je einen Einsatz an die kurzen Seiten, sechs Buttons dazwischen in einer Reihe.',[['C',-114,7,187,-H],['C',130,7,187,-H],...[-100,-54,-8,38,84,130].map(x=>['B',x,0,88])]]]},
{id:'bastion',load:[0,0],n:'Bastion',c:'Bewegen',yaw:30,need:{sofa:1,arches:1,rocker:1},tip:'Drei Kinder, drei Wege: Jeder darf einen anderen Aufgang ausprobieren.',safe:'Nicht an den Bögen hochklettern. Oben immer nur ein Kind.',s:[
 ...podest,['Runde Stufe anlegen','Den Rocker auf die halbrunde Seite legen und mit der flachen Kante vorn ans Podest schieben. Er ist genau halb so hoch.',[['R',0,10.5,42,-H,180]]],
 ['Schmale Stufe stapeln','Beide Bogen-Einsätze links übereinanderlegen, die gerade Kante zum Podest.',[['C',-42.2,7,0,-H,H],['C',-42.2,21,0,-H,H]]],auf(1),
 ['Tor aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und um den rechten Aufstieg stellen.',[['A',108,0,0,0,H],['A',59,0,-49]]]]},
{id:'rutschrunde',load:[0,0],n:'Rutschrunde',c:'Rutschen',yaw:30,need:{sofa:1,arches:1,rocker:1,button:5},ramp:{t:'D',h:28,span:42},tip:'Die Arches selbst werden nicht gebraucht, nur ihre Einsätze. Eine dünne Decke über dem Knick macht den Übergang glatt.',safe:'Nie ohne die Stützen rutschen. Alle laufen in dieselbe Richtung.',s:[basis,stuetzen,matte,
 ['Aufstieg anlegen','Den Rocker auf die halbrunde Seite legen und vorn ans Podest schieben. Die Stufe ist 21 cm hoch.',[['R',0,10.5,42,-H,180]]],
 ['Inseln auslegen','Die beiden Bogen-Einsätze als Rückweg davorlegen.',[['C',107,7,133.5,-H],['C',41,7,133.5,-H]]]]},
{id:'kletterrunde',load:[0,0],n:'Kletterrunde',c:'Bewegen',yaw:30,need:{sofa:1,rocker:1,button:4},safe:'Alle laufen in dieselbe Richtung. Auf dem Podest immer nur ein Kind.',s:[
 ...podest,auf(-1),['Abstieg anlegen','Den Rocker auf die halbrunde Seite legen und vorn ans Podest schieben.',[['R',0,10.5,42,-H,180]]],
 ['Rückweg legen','Vier Buttons im Bogen vom Abstieg zum Aufstieg legen, mit etwa 14 cm Abstand.',[['B',-30.4,0,102],['B',-76.8,0,102],['B',-118,0,96.8],['B',-118,0,50.4]]]]},
{id:'ovaleinsel',load:[0,0],n:'Ovale Insel',c:'Bewegen',yaw:28,need:{sofa:1,rocker:2,button:4},tip:'Mit 28 cm ist die Insel eine der niedrigsten Kletterideen und gut für die Kleinen. Die dünne Matratze passt als weiche Matte dahinter.',safe:'Die Rocker fest anschieben, damit kein Spalt entsteht.',s:[basis,
 ['Halbkreise anlegen','Beide Rocker auf die halbrunde Seite legen und links und rechts anschieben. Sie sind 7 cm niedriger als die Mitte.',[['R',-42,10.5,0,-H,H],['R',42,10.5,0,-H,-H]]],
 ['Steine legen','Vier Buttons im Bogen davor, mit etwa 20 cm Abstand.',[['B',78,0,84],['B',26,0,96],['B',-26,0,96],['B',-78,0,84]]]]},
{id:'stufenberg',load:[0,0],n:'Stufenberg',c:'Bewegen',yaw:35,need:{sofa:1,rocker:2},tip:'Die Dreieckskissen bleiben frei.',safe:'Oben immer nur ein Kind. Die Rocker fest anschieben.',s:[
 ...podest,['Stufen anlegen','Beide Rocker auf die halbrunde Seite legen und an zwei gegenüberliegende Seiten schieben. Jede Stufe ist mit 21 cm genau halb so hoch wie der Berg.',[['R',0,10.5,-42,-H],['R',0,10.5,42,-H,180]]]]},
{id:'rutschschloss',load:[0,0],n:'Rutschschloss',c:'Rutschen',yaw:30,need:{sofa:1,arches:1,rocker:2,button:4},ramp:{t:'G',h:35,span:51},tip:'Am Knick öffnet sich oben ein Spalt von etwa 6 cm. Unbedingt eine Decke darüberlegen.',safe:'Der Start liegt 49 cm hoch. Nicht an den Bögen hochklettern, immer nur ein Kind auf der Rutsche.',s:[
 ['Sockel legen','Beide Rocker auf die halbrunde Seite legen und zu einem Kreis zusammenschieben.',[['R',0,10.5,0,-H],['R',0,10.5,0,-H,180]]],
 ['Podest aufsetzen','Die dünne Matratze gefaltet mittig auf den Kreis legen. Das Podest ist jetzt 35 cm hoch.',[['D',0,21,0],['D',0,28,0]]],
 ['Stützen stellen','Zwei Stapel aus je zwei Buttons vor das Podest stellen.',[-26,26].flatMap(z=>[['B',71.6,0,z],['B',71.6,7,z]])],
 ['Rutsche auflegen','Die feste Matratze halb auf das Podest legen, die andere Hälfte führt über die Stützen nach unten.',rampe('G',42,35)],
 ['Aufstieg hinten bauen','Hinten ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',[['W',0,33,-60.5,0,H,180],['W',0,0,-79,0,H]]],
 ['Aufstieg vorn stapeln','Beide Bogen-Einsätze vorn übereinanderlegen, 28 cm hoch.',[['C',0,7,42.2,-H,180],['C',0,21,42.2,-H,180]]],
 ['Schlosstor aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und um den hinteren Aufstieg stellen.',[['A',0,0,-108,0,180],['A',-49,0,-59,0,H]]]]},
{id:'rutschrundegross',load:[0,0],n:'Große Rutschrunde',c:'Rutschen',yaw:28,need:{sofa:1,arches:1,rocker:2,button:6},ramp:{t:'G',h:35,span:51},tip:'Die Arches selbst werden nicht gebraucht, nur ihre Einsätze. Über den Knick gehört eine Decke, dort öffnet sich ein Spalt von etwa 6 cm.',safe:'Der Start liegt 49 cm hoch. Alle laufen in dieselbe Richtung, immer nur ein Kind auf der Rutsche.',s:[
 ['Sockel legen','Beide Rocker auf die halbrunde Seite legen und zu einem Kreis zusammenschieben.',[['R',0,10.5,0,-H],['R',0,10.5,0,-H,180]]],
 ['Podest aufsetzen','Die dünne Matratze gefaltet mittig auf den Kreis legen. Das Podest ist jetzt 35 cm hoch.',[['D',0,21,0],['D',0,28,0]]],
 ['Stützen stellen','Zwei Stapel aus je zwei Buttons vor das Podest stellen.',[-26,26].flatMap(z=>[['B',71.6,0,z],['B',71.6,7,z]])],
 ['Rutsche auflegen','Die feste Matratze halb auf das Podest legen, die andere Hälfte führt über die Stützen nach unten.',rampe('G',42,35)],
 ['Aufstieg bauen','Vorn ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',seite],
 ['Rückweg legen','Vom Ende der Rutsche aus: Button, zwei Bogen-Einsätze, Button.',[['B',146,0,52],['C',146,7,136,-H],['C',89,7,145,-H],['B',32,0,118]]]]},
{id:'brueckenpark',load:[0,0],n:'Brückenpark',c:'Rutschen',yaw:28,need:{sofa:2,arches:1,slide:2,huepf:1,button:4},tip:'Alle vier Dreieckskissen bleiben frei, zum Beispiel als Bänke.',safe:'Kein Kind unter der Brücke. Der Tunnel ist nur für Spielzeugautos. Braucht rund 3 x 2,5 m freien Boden.',s:[
 ['Zwei Türme falten','Beide festen Matratzen zusammenklappen und mit 44 cm Lücke nebeneinanderstellen.',[['G',-64,0,0],['G',-64,14,0],['G',64,0,0],['G',64,14,0]]],
 ['Brücke auflegen','Beide dünnen Matratzen ausgeklappt übereinanderlegen, links bündig. Der Knick liegt auf dem linken Turm, nicht über der Lücke. Rechts bleibt eine Stufe frei.',[['D',-64,28,0],['D',20,28,0],['D',-64,35,0],['D',20,35,0]]],
 ['Rutsche ansetzen','Beide Slides vorn an den linken Turm schieben. Sie sind genau 42 cm hoch.',[['S',-43,0,42,0,-H],['S',-85,0,42,0,-H]]],
 ['Hüpfzone anstellen','Das Hüpfpolster vorn an den rechten Turm schieben.',[['H',64,0,74.7]]],
 ['Aufstieg stapeln','Beide Bogen-Einsätze hinten am linken Turm übereinanderlegen.',[['C',-64,7,-42.2,-H],['C',-64,21,-42.2,-H]]],
 ['Tor aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und um den rechten Turm stellen.',[['A',114,0,0,0,H],['A',65,0,-49]]],
 ['Weg legen','Vier Buttons vor dem Park verteilen.',[['B',12,0,128],['B',62,0,128],['B',112,0,122],['B',146,0,84]]]]},
{id:'rutschental',load:[-126,0],n:'Rutschental',c:'Rutschen',yaw:18,need:{sofa:2,slide:4},safe:'Im Tal treffen sich beide Seiten. Immer nur ein Kind unterwegs. Braucht rund 3,4 m Länge.',s:[
 ['Zwei Podeste falten','Beide festen Matratzen zusammenklappen und mit 168 cm Abstand aufstellen.',[['G',-126,0,0],['G',-126,14,0],['G',126,0,0],['G',126,14,0]]],
 ['Auflagen falten','Auf jedes Podest eine gefaltete dünne Matratze legen, jetzt sind beide 42 cm hoch.',[['D',-126,28,0],['D',-126,35,0],['D',126,28,0],['D',126,35,0]]],
 ['Tal auslegen','Je zwei Slides an jedes Podest schieben. Die flachen Enden stoßen in der Mitte zusammen.',[['S',-84,0,-21],['S',-84,0,21],['S',84,0,-21,0,180],['S',84,0,21,0,180]]],
 ['Aufstiege bauen','Vor jedem Podest ein Dreieckskissen aufstellen und ein zweites umgedreht dazwischenklemmen.',[-126,126].flatMap(x=>[['W',x,33,60.5,0,H,180],['W',x,0,79,0,H]])]]},
{id:'schloss',load:[7,76],n:'Schloss mit vier Toren',c:'Verstecken',yaw:30,need:{arches:2,sofa:1},tip:'Die feste Matratze bleibt frei. Zusammengeklappt passt sie als Bank davor.',safe:'Das Dach liegt auf jeder Seite nur 7 cm auf und ist 98 cm hoch. Ein Erwachsener baut es auf. Niemals daran ziehen oder hochklettern.',s:[
 ['Vier Mauern aufstellen','Beide Arches-Sets auf 90 Grad öffnen und zu einem Viereck zusammenstellen. Jeder Bogen stößt an die Seite des nächsten.',[['A',-7,0,-42],['A',42,0,-7,0,H],['A',7,0,42,0,180],['A',-42,0,7,0,-H]]],
 ['Dach auflegen','Die dünne Matratze falten und genau mittig auf die Mauern legen.',[['D',0,84,0],['D',0,91,0]]],
 ['Türme aufsetzen','Beide Dreieckskissen auf das Dach stellen.',[['W',-19,98,0],['W',19,98,0]]],
 ['Fußmatten auslegen','Vor jedes Tor einen Bogen-Einsatz legen.',[['C',-7,7,-50,-H],['C',50,7,-7,-H,-H],['C',7,7,50,-H,180],['C',-50,7,7,-H,H]]]]},
{id:'burghof',load:[24,8],n:'Burghof',c:'Verstecken',yaw:28,need:{arches:2,button:4},safe:'Die Bogenpaare stehen frei. Nicht daran hochklettern und nichts darauflegen.',s:[
 ['Zwei Ecken aufstellen','Beide Arches-Sets auf 90 Grad öffnen und einander gegenüberstellen. An zwei Ecken bleibt ein Durchgang.',[['A',20,0,-55],['A',69,0,-20,0,H],['A',-20,0,55,0,180],['A',-69,0,20,0,-H]]],
 ['Hof auspolstern','Zwei Bogen-Einsätze in den Hof legen. Die anderen beiden bleiben frei.',[['C',-24,7,10,-H],['C',24,7,30,-H]]],
 ['Wachposten stapeln','Je zwei Buttons an zwei Außenseiten stapeln.',[['B',-48,0,-73],['B',-48,7,-73],['B',48,0,73],['B',48,7,73]]]]},
{id:'ecksofa',load:[-30,-10],n:'Ecksofa',off:1,c:'Ausruhen',yaw:22,need:{sofa:2},safe:'Die Kissen liegen lose auf. Beide Sofas fest zusammenschieben und an die Wand stellen.',s:[
 ['Langes Sofa auslegen','Beide Matratzen des ersten Sofas ausgeklappt übereinanderlegen.',[['G',-84,0,-42],['G',0,0,-42],['D',-84,14,-42],['D',0,14,-42]]],
 ['Zweites Sofa quer anlegen','Das zweite Sofa genauso aufbauen und im rechten Winkel anschieben.',[['G',84,0,-42],['G',84,0,42],['D',84,14,-42],['D',84,14,42]]],
 ['Rückenlehnen setzen','Alle vier Dreieckskissen an die hintere Kante legen.',[-97,-41,15,71].map(x=>['W',x,21,-65.5,0,H])]]},
{id:'baumhausdorf',load:[-48,10],ymax:60,n:'Baumhaus-Dorf',off:1,c:'Verstecken',yaw:16,need:{sofa:2},safe:'Die Böden liegen 28 cm hoch und sind vorn und hinten offen. Die Dächer sind nur angelehnt.',s:[
 ['Zwei Plattformen falten','Beide festen Matratzen zusammenklappen und mit 12 cm Abstand hinlegen.',[-48,48].flatMap(x=>[['G',x,0,0],['G',x,14,0]])],
 ['Dächer aufsetzen','Je eine dünne Matratze mit dem Knick nach oben auf eine Plattform stellen.',[-48,48].flatMap(x=>[['D',x+17.9,66,0,0,0,-64.8],['D',x-17.9,66,0,0,0,64.8]])],
 ['Stufen bauen','Vor jede Hütte ein Dreieckskissen stellen und das zweite umgedreht dazwischenklemmen.',[-48,48].flatMap(x=>[['W',x,33,57.7,0,H,180],['W',x,0,76.2,0,H]])]]},
{id:'riesenzelt',adr:1,load:[0,6],ymax:60,n:'Riesenzelt',off:1,c:'Verstecken',yaw:16,need:{sofa:2},tip:'Der First liegt gut 1,60 m hoch, drinnen können größere Kinder stehen.',safe:'Nur mit Erwachsenen bauen. Das Dach steht lose auf den Kanten der Wände, nicht daran ziehen und nicht hochklettern.',s:[
 ['Boden auslegen','Eine dünne Matratze ganz ausklappen.',[['D',-42,0,0],['D',42,0,0]]],
 ['Schräge Wände aufstellen','Beide festen Matratzen auflegen: je eine Hälfte liegt innen flach, die andere steht außen und lehnt nach innen. Eine zweite Person hält fest.',[['G',42,7,0],at('G',-42,14,84,21,118),['G',-42,7,0],at('G',42,14,-84,21,-118)]],
 ['Wände abstützen','Je zwei Dreieckskissen hintereinander innen in die Schräge schieben.',[-65.5,65.5].flatMap(x=>[-27,27].map(z=>['W',x,21,z]))],
 ['Dach aufsetzen','Die zweite dünne Matratze mit dem Knick nach oben auf die Oberkanten stellen.',spitz('D',55.1,97.1)]]},
{id:'langhaus',weit:1,load:[-58,-16],ymax:70,n:'Langhaus',off:1,c:'Verstecken',yaw:-52,need:{sofa:2},safe:'Das Dach liegt nur auf den Kissen und hängt hinten am Knick. Nicht daraufklettern.',s:[
 ['Boden stapeln','Beide festen Matratzen ausgeklappt übereinanderlegen. Der Boden ist 28 cm hoch.',[...G,['G',-42,14,0],['G',42,14,0]]],
 ['Säulen aufstellen','Alle vier Dreieckskissen hochkant an die vordere Kante stellen, die breite Fläche nach außen.',[-63,-21,21,63].map(x=>['W',x,55,42,-H])],
 ['Rückwand und Dach','Beide dünnen Matratzen im rechten Winkel knicken: eine Hälfte steht hinten auf dem Boden, die andere liegt als Dach auf den Säulen.',[-42,42].flatMap(x=>[['D',x,42,-42,H,180],['D',x,83,0,1.4]])]]},
{id:'cafe',load:[0,68],n:'Café',off:1,c:'Ausruhen',yaw:8,need:{sofa:2},tip:'Zum Hinsetzen den Tisch etwas nach vorn ziehen, dann sind die Kissen Rückenlehnen.',safe:'Der Tisch ist weich. Keine heißen Getränke daraufstellen.',s:[
 ['Boden auslegen','Eine dünne Matratze ganz ausklappen.',[['D',-42,0,0],['D',42,0,0]]],
 ['Wände aufstellen','Beide festen Matratzen hochkant im rechten Winkel aufstellen, als Rückwand und Seiten.',[['G',-84,42,0,H,-H],['G',-42,42,-42,H,180],['G',42,42,-42,H,180],['G',84,42,0,H,H]]],
 ['Tisch und Lehnen','Zwei Dreieckskissen als Tischfuß gegeneinanderlegen, eines davon umgedreht. Die anderen beiden an die Seiten setzen.',[['W',0,7,-9.8,0,H],['W',0,40,9.8,0,H,180],['W',-65.5,7,0],['W',65.5,7,0]]],
 ['Tischplatte auflegen','Die zweite dünne Matratze falten und auf den Tischfuß legen.',[['D',0,40,0],['D',0,47,0]]]]},
{id:'wolkenkratzer',adr:1,load:[2,36],ymax:60,n:'Wolkenkratzer',c:'Verstecken',yaw:18,need:{sofa:2},tip:'Vorher die Deckenhöhe messen und Lampen im Blick behalten.',safe:'Mit 2,11 m ist das der höchste Aufbau. Zwei Erwachsene bauen ihn auf. Kinder sitzen nur unten, niemand klettert oder rüttelt daran.',s:[
 ['Zwei Wände aufstellen','Die erste feste Matratze hochkant im rechten Winkel aufstellen.',[['G',-30,42,12,H,-H],['G',12,42,-30,H,180]]],
 ['Dritte Wand anstellen','Die zweite feste Matratze falten und hochkant gegenüber hinstellen.',[['G',30,42,12,H,H],['G',44,42,12,H,H]]],
 ['Decke auflegen','Eine dünne Matratze falten und auf die Wände legen. Oben sind es jetzt 98 cm.',[['D',2,84,12],['D',2,91,12]]],
 ['Turmdach aufstellen','Die zweite dünne Matratze mit dem Knick nach oben auf die Decke stellen.',spitz('D',66,98,2,12)],
 ['Spitze und Eingang','Ein Dreieckskissen auf den First legen, zwei hochkant neben den Eingang stellen, eines innen als Lehne.',[['W',2,98+spitzTop('D',66),12],['W',-37,27,87,-H],['W',44,27,87,-H],['W',0,0,-3,0,H]]]]},
{id:'riesenrutsche',adr:1,load:[10,0],n:'Riesenrutsche',off:1,c:'Rutschen',yaw:-32,need:{sofa:2},ramp:{t:'G',h:47,span:84},tip:'Hinauf geht es über die Rutsche selbst.',safe:'Der Start liegt 68 cm hoch und ist an den Seiten offen. Ein Erwachsener steht daneben. Rutscht der Turm auf dem Boden, nicht benutzen.',s:[
 ['Bahn auslegen','Eine dünne Matratze ganz ausklappen.',[['D',-36,0,0],['D',-120,0,0]]],
 ['Turm stellen','Alle vier Dreieckskissen hochkant an das Ende stellen, die breiten Flächen nach außen.',[26.5,64.5].flatMap(x=>[['W',x,27,42,-H],['W',x,27,-42,H]])],
 ['Rutsche auflegen','Eine feste Matratze auflegen: eine Hälfte liegt auf dem Turm, die andere führt auf die Bahn.',[['G',42,54,0],at('G',42,0,0,54,34.02)]],
 ['Auslauf anlegen','Die zweite dünne Matratze ans Ende der Rutsche legen, der Rest liegt auf dem Boden aus.',[['D',-120,7,0],at('D',42,0,-162,7,4.78)]],
 ['Dach aufstellen','Die zweite feste Matratze mit dem Knick nach oben auf den Turm stellen, die Öffnung zeigt zur Rutsche.',spitz('G',66,68).map(p=>[p[0],46,p[2],-p[1],0,H,p[6]])]]},
{id:'doppelrampe',adr:1,aus:1,load:[78,0],n:'Riesenbrücke',off:1,c:'Rutschen',yaw:22,need:{sofa:2},ramp:{t:'G',h:54,span:84},tip:'Links hinauf, rechts herunter.',safe:'Oben sind es 82 cm ohne Rand. Es ist immer nur ein Kind oben und ein Erwachsener steht daneben.',s:[
 ['Pfeiler stellen','Alle vier Dreieckskissen hochkant zu einem Block stellen, die breiten Flächen nach außen.',[23,61].flatMap(x=>[['W',x,27,42,-H],['W',x,27,-42,H]])],
 ['Landematten legen','Beide dünnen Matratzen falten und links und rechts hinlegen.',[['D',-102,0,0],['D',-102,7,0],['D',180,0,0],['D',180,7,0]]],
 ['Aufgang auflegen','Eine feste Matratze auflegen: eine Hälfte liegt auf den Pfeilern, die andere führt nach links auf die Matte.',[['G',42,54,0],at('G',42,0,0,54,28.44)]],
 ['Rutsche auflegen','Die zweite feste Matratze daraufsetzen, ihre freie Hälfte führt nach rechts herunter.',[['G',42,68,0],at('G',-42,0,84,68,-40.01)]]]},
{id:'kletterland',adr:1,load:[42,0],n:'Kletterlandschaft',off:1,c:'Bewegen',yaw:20,need:{sofa:2},tip:'Unter dem Zelt ist die geheime Zentrale.',safe:'Die linke Rampe liegt nur auf einer Kissenspitze und wippt nach. Das Zelt trägt niemanden.',s:[
 ['Sockel falten','Eine dünne Matratze falten und hinlegen.',[['D',42,0,0],['D',42,7,0]]],
 ['Rampe auflegen','Ein Dreieckskissen gut 60 cm entfernt aufstellen. Eine feste Matratze liegt halb auf dem Sockel, halb auf dem Kissen.',[['W',-65,0,0],['G',42,14,0],at('G',42,14,0,28,-17)]],
 ['Zweite Stütze bauen','Zwei Dreieckskissen auf der anderen Seite gegeneinanderstellen, eines umgedreht.',[['W',130.2,0,0],['W',150,33,0,0,0,180]]],
 ['Oberes Deck auflegen','Die zweite feste Matratze ausgeklappt auf Sockel und Stütze legen. Sie steigt rechts leicht an.',[['G',42,28,0],at('G',-42,14,84,42,6.28)]],
 ['Zelt aufstellen','Die zweite dünne Matratze mit dem Knick nach oben auf das rechte Ende stellen.',spitz('D',66,0).map(p=>{const w=6.28*Math.PI/180,c=Math.cos(w),i=Math.sin(w);return[p[0],84+42*c+p[1]*c-p[2]*i,42+42*i+p[1]*i+p[2]*c,0,0,0,p[6]+6.28]})]]},
{id:'kartenhaus',adr:1,load:[-50,14],ymax:50,n:'Kartenhaus',off:1,c:'Verstecken',yaw:14,need:{sofa:2},tip:'Wer schafft es, ohne dass etwas umfällt? Einstürzen lassen gehört dazu.',safe:'Fast 2 m hoch und nur gestapelt. Erwachsene bauen die obere Etage, Kinder bleiben unten und ziehen an nichts.',s:[
 ['Zwei Zelte aufstellen','Beide festen Matratzen mit dem Knick nach oben dicht nebeneinander aufstellen.',[...spitz('G',65,0,-50),...spitz('G',65,0,50)]],
 ['Keil einsetzen','Ein Dreieckskissen mit der Spitze nach unten zwischen die Zelte klemmen.',[['W',0,41.8,0,0,0,180]]],
 ['Zwischendecke auflegen','Eine dünne Matratze ausgeklappt über beide Zelte legen, 89 cm hoch.',[['D',-42,82.05,0],['D',42,82.05,0]]],
 ['Obere Etage aufstellen','Die zweite dünne Matratze mit dem Knick nach oben in die Mitte stellen. Ihre Füße stehen genau über den Zelten.',spitz('D',55,89.05)],
 ['Türme aufsetzen','Je ein Dreieckskissen auf die Enden und eines ganz oben auf den First.',[['W',-73,89.05,0],['W',73,89.05,0],['W',0,89.05+spitzTop('D',55),0]]]]},
{id:'hochhaus',weit:1,adr:1,load:[-43,10],ymax:60,n:'Haus mit Obergeschoss',off:1,c:'Verstecken',yaw:16,need:{sofa:2},tip:'Unten wohnen die Kinder, oben die Kuscheltiere.',safe:'Rund 1,70 m hoch. Das Obergeschoss ist nur für Kuscheltiere, das Dach trägt kein Kind.',s:[
 ['Rechte Wand aufstellen','Eine feste Matratze falten und hochkant hinstellen.',[['G',54,42,0,H,H],['G',68,42,0,H,H]]],
 ['Mittelwand und rechtes Dach','Die zweite feste Matratze im rechten Winkel knicken: eine Hälfte steht in der Mitte, die andere liegt auf der rechten Wand.',[['G',0,42,0,H,-H],['G',42,84,0]]],
 ['Linke Wand und linkes Dach','Eine dünne Matratze genauso knicken und auf der Mittelwand auflegen.',[['D',-85,42,0,H,-H],['D',-43,84,0]]],
 ['Dachzelt aufstellen','Die zweite dünne Matratze mit dem Knick nach oben auf das linke Dach stellen.',spitz('D',64,91,-43)],
 ['Pyramide bauen','Zwei Dreieckskissen auf das rechte Dach stellen, eines umgedreht dazwischen, das letzte obendrauf.',[['W',23.5,98,0],['W',60.5,98,0],['W',42,131,0,0,0,180],['W',42,131,0]]]]},
{id:'doppelburg',load:[-42,12],ymax:70,n:'Doppelburg',off:1,c:'Verstecken',yaw:12,need:{sofa:2},safe:'1,31 m hoch. Das Dach hängt durch und trägt nur die Kissen, kein Kind.',s:[
 ['Boden auslegen','Eine dünne Matratze ganz ausklappen.',[['D',-42,0,0],['D',42,0,0]]],
 ['Linke Ecke aufstellen','Eine feste Matratze hochkant im rechten Winkel aufstellen, als linke Wand und Rückwand.',[['G',-70,49,14,H,-H],['G',-28,49,-28,H,180]]],
 ['Rechte Ecke aufstellen','Die zweite feste Matratze gegenüber aufstellen, als rechte Wand und Vorderwand.',[['G',70,49,-14,H,H],['G',28,49,28,H,0]]],
 ['Dach auflegen','Die zweite dünne Matratze ausgeklappt über alle Wände legen.',[['D',-42,91,0],['D',42,91,0]]],
 ['Zinnen aufsetzen','Alle vier Dreieckskissen nebeneinander auf das Dach stellen.',[-63,-21,21,63].map(x=>['W',x,98,0])]]},
{id:'pfauenrad',starr:1,load:[0,72],n:'Pfauenrad',off:1,c:'Verstecken',yaw:8,need:{sofa:2},tip:'Eine Kulisse für Fotos und Theater: davorsetzen und König sein.',safe:'Alles klemmt nur gegenseitig. Zieht man ein Teil heraus, klappt der Fächer auf. Davor sitzen, nicht hineinklettern.',s:[
 ['Füße auslegen','Beide festen Matratzen spiegelbildlich hinlegen: eine Hälfte liegt außen flach, die andere klappt schräg darüber. Eine zweite Person hält fest.',[['G',65.1,0,0],at('G',-42,0,23.1,14,50),['G',-65.1,0,0],at('G',42,0,-23.1,14,-50)]],
 ['Schrägen abstützen','Je ein Dreieckskissen unter die schrägen Hälften schieben.',[['W',50.8,14,0],['W',-50.8,14,0]]],
 ['Mittelfedern einhängen','Beide dünnen Matratzen auf die Schrägen legen. Ihre freien Hälften stehen in der Mitte Rücken an Rücken.',[at('D',-42,0,12.38,23,50),['D',7,69.5,0,0,0,H],at('D',42,0,-12.38,23,-50),['D',-7,69.5,0,0,0,-H]]],
 ['Keile einsetzen','Je ein Dreieckskissen mit der Spitze nach unten in die Spalten klemmen.',[['W',24.5,75.4,0,0,0,160],['W',-24.5,75.4,0,0,0,-160]]]]},
{id:'langeszelt',load:[0,52],ymax:20,n:'Langes Zelt',c:'Verstecken',yaw:22,need:{sofa:2},safe:'Die Dächer sind nur angelehnt. Niemals darauf klettern oder springen, sie klappen sonst zusammen.',s:[
 ['Boden auslegen','Beide festen Matratzen ausklappen und mit den langen Seiten aneinanderlegen.',[['G',-42,0,-42.1],['G',42,0,-42.1],['G',-42,0,42.1],['G',42,0,42.1]]],
 ['Hinteres Dach aufstellen','Eine dünne Matratze mit dem Knick nach oben auf die hintere Hälfte stellen.',[['D',20.45,50.7,-42.1,0,0,-60.86],['D',-20.45,50.7,-42.1,0,0,60.86]]],
 ['Hintere Füße abstützen','Je ein Dreieckskissen außen gegen die Dachenden schieben.',[['W',65.5,14,-42.1],['W',-65.5,14,-42.1]]],
 ['Vorderes Dach aufstellen','Die zweite dünne Matratze bündig davorstellen.',[['D',20.45,50.7,42.1,0,0,-60.86],['D',-20.45,50.7,42.1,0,0,60.86]]],
 ['Vordere Füße abstützen','Auch hier je ein Dreieckskissen außen anschieben.',[['W',65.5,14,42.1],['W',-65.5,14,42.1]]]]},
{id:'kino',load:[0,14],n:'Kinolandschaft',c:'Ausruhen',yaw:-22,need:{sofa:2,rocker:2},tip:'Ein Dreieckskissen bleibt frei und wird zum Tisch für Snacks.',safe:'Die Matratzen fest zusammenschieben. Die Armlehnen sind nur angestellt.',s:[
 ['Fläche auslegen','Beide festen Matratzen nebeneinander ausklappen. Die Fläche misst 168 x 168 cm.',[['G',-42,0,-42],['G',42,0,-42],['G',-42,0,42],['G',42,0,42]]],
 ['Auflagen darüberlegen','Beide dünnen Matratzen bündig darauflegen, zusammen 21 cm hoch.',[['D',-42,14,-42],['D',42,14,-42],['D',-42,14,42],['D',42,14,42]]],
 ['Rückenlehne setzen','Drei Dreieckskissen nebeneinander an die hintere Kante stellen.',[['W',-55,21,-64,0,H],['W',0,21,-64,0,H],['W',55,21,-64,0,H]]],
 ['Armlehnen anstellen','Je einen Rocker hinten an die Seiten schieben.',[['R',-94.7,0,-42,0,H],['R',94.7,0,-42,0,H]]]]},
{id:'zug',load:[25,0],n:'Zug mit Waggon',c:'Fahren',yaw:24,need:{sofa:1,rocker:1,mini:1,button:6},safe:'Schornstein und Räder stehen lose. Nicht darauf abstützen. Braucht rund 3,5 m Länge.',s:[
 ['Lok auslegen','Beide Matratzen des großen Sofas ausgeklappt übereinanderlegen.',[...G,...D]],
 ['Kessel und Schornstein','Den Rocker auf die halbrunde Seite legen und vorn anschieben. Zwei Buttons daraufstapeln.',[['R',84,10.5,0,-H,-H],['B',103,21,0],['B',103,28,0]]],
 ['Sitzbänke setzen','Ein großes Dreieckskissen ganz nach hinten, eines in die Mitte.',seats],
 ['Räder anlehnen','Vier Buttons hochkant an die langen Seiten lehnen.',[wheel(50,1,42),wheel(-50,1,42),wheel(50,-1,42),wheel(-50,-1,42)]],
 ['Waggon anhängen','Das Mini Spielsofa mit etwa 7 cm Abstand dahinter auslegen, beide Matratzen übereinander.',[['g',-188.5,0,0],['g',-123.5,0,0],['g',-188.5,10.5,0],['g',-123.5,10.5,0]]],
 ['Sitze im Waggon','Beide kleinen Dreieckskissen als Rückenlehnen daraufstellen.',[['w',-202,21,0],['w',-140,21,0]]]]},
{id:'donutrutsche',load:[0,0],n:'Donut-Rutschturm',c:'Rutschen',yaw:28,need:{donut:1,sofa:1,pouf:1,slide:2,button:8},tip:'Beide Dreieckskissen bleiben frei.',safe:'Donut und Podest fest zusammenschieben. Der Pouf ist schmal, dort ein Kind an die Hand nehmen.',s:[
 ...podest,['Donut anstellen','Den geschlossenen Donut mit Deckel rechts an das Podest schieben, 35 cm hoch.',[['O',84,0,0],['K',84,0,0],['K',84,14,0],['U',84,28,0]]],
 ['Erste Stufe stapeln','Zwei Buttons rechts vor dem Donut stapeln.',[['B',142,0,0],['B',142,7,0]]],
 ['Zweiten Aufstieg bauen','Hinten den Pouf an das Podest schieben und davor zwei Buttons stapeln.',[['P',0,0,-58],['B',0,0,-90],['B',0,7,-90]]],
 ['Rutsche ansetzen','Vorn beide Slides nebeneinander anschieben, sie sind genau 42 cm hoch.',[['S',21,0,42,0,-H],['S',-21,0,42,0,-H]]],
 ['Rückweg legen','Vier Buttons in einer Reihe vom Ende der Rutsche nach rechts legen.',[25.6,67.2,108.8,150.4].map(x=>['B',x,0,148.5])]]},
{id:'minirutschrunde',load:[0,0],n:'Mini-Rutschrunde',c:'Rutschen',yaw:30,need:{mini:1,rocker:1,button:6},ramp:{t:'g',h:21,span:43},tip:'Eine dünne Decke über dem Knick macht den Übergang glatt.',safe:'Alle laufen in dieselbe Richtung. Oben immer nur ein Kind.',s:[
 ['Podest falten','Eine Mini-Matratze zusammenklappen, 21 cm hoch.',[['g',0,0,0],['g',0,10.5,0]]],
 ['Stützen legen','Zwei Buttons nebeneinander vor das Podest legen.',[['B',57.3,0,-16.3],['B',57.3,0,16.3]]],
 ['Rutsche auflegen','Die zweite Matratze halb auf das Podest legen, die andere Hälfte führt nach unten.',rampe('g',32.5,21)],
 ['Aufstieg anlegen','Den Rocker auf die halbrunde Seite legen und vorn anschieben. Er steht auf beiden Seiten etwa 10 cm über.',[['R',0,10.5,32.5,-H,180]]],
 ['Rückweg legen','Vier Buttons vom Ende der Rutsche zurück zum Rocker legen.',[['B',122,0,49.3],['B',119.9,0,92.5],['B',74.6,0,92.5],['B',29.3,0,92.5]]]]},
{id:'huepfarena',load:[0,0],n:'Hüpfarena',c:'Bewegen',yaw:30,need:{lkissen:4,huepf:1},tip:'Ohne Hüpfpolster und mit weichen Bällen wird daraus ein Bällebad.',safe:'Der Rand hält keinen Sturz auf. Laut Hersteller bis 40 kg, immer nur ein Kind auf dem Polster.',s:[
 ['Rand auslegen','Vier L-Kissen zu einem Quadrat zusammenschieben, die Ecken nach außen. Es misst 168 x 168 cm.',[['N',-42,0,-42],['N',42,0,-42,0,-H],['N',42,0,42,0,180],['N',-42,0,42,0,H]]],
 ['Hüpfpolster hineinlegen','Das Polster in die Mitte legen. Rundherum bleiben mindestens 20 cm Platz.',[['H',0,0,0]]]]},
{id:'donutrunde',par:1,load:[-111.6,-23.5],n:'Donutrunde',c:'Bewegen',yaw:28,need:{donut:1,cube:2,pouf:2,button:4},safe:'Cubes und Poufs sind schmal, der Donut-Ring ist nur 14 cm breit. Anfangs an die Hand nehmen. Braucht rund 3 x 2,6 m.',s:[
 ['Donut verteilen','Ring, Deckel und beide Innenkissen auf einem großen Kreis auslegen.',[['O',103.1,0,-48.8],['K',-84.9,0,-76.2],['U',-103.1,0,48.8],['K',47,0,104]]],
 ['Hohe Steine setzen','Zwei Cubes und zwei Poufs dazwischenstellen.',[['Q',9.3,0,-113.7,0,85.3],['P',-111.6,0,-23.5],['Q',-9.3,0,113.7,0,-94.7],['P',92.7,0,66.6]]],
 ['Lücken schließen','Mit vier Buttons auffüllen, bis überall rund 15 cm Abstand ist.',[['B',52.5,0,-101.3],['B',-35.5,0,-108.4],['B',-52.5,0,101.3],['B',111.6,0,23.5]]]]},
{id:'poufkreis',load:[-11.8,66.8],n:'Poufkreis',c:'Bewegen',yaw:28,need:{pouf:3,button:6},safe:'Poufs sind schmal und kippen, wenn man am Rand auftritt. Ein Kind an die Hand nehmen.',s:[
 ['Poufs aufstellen','Drei Poufs im gleichen Abstand auf einem Kreis von etwa 1,4 m verteilen.',[['P',63.8,0,-23.2],['P',-52,0,-43.6],['P',-11.8,0,66.8]]],
 ['Buttons dazwischen','Je zwei Buttons zwischen die Poufs legen, mit etwa 14 cm Abstand.',[['B',33.9,0,-58.8],['B',-11.8,0,-66.8],['B',-67.9,0,0],['B',-52,0,43.6],['B',33.9,0,58.8],['B',63.8,0,23.2]]]]},
{id:'baumstamm',load:[28.3,57.3],n:'Baumstammrunde',c:'Bewegen',yaw:28,need:{roll:3,button:6},safe:'Die Rolls können wegrollen. Nur darübersteigen, nicht darauftreten, und ein Kind an die Hand nehmen.',s:[
 ['Baumstämme legen','Drei Rolls im gleichen Abstand quer auf einen Kreis legen, sodass man darübersteigen muss.',[['L',61,0,-19.3,0,107.5],['L',-47.2,0,-43.2,0,227.5],['L',-13.8,0,62.4,0,-12.5]]],
 ['Steine dazwischen','Je zwei Buttons zwischen die Rolls legen.',[['B',35.5,0,-53.2],['B',-9.7,0,-63.2],['B',-63.8,0,-4.1],['B',-49.8,0,40],['B',28.3,0,57.3],['B',59.6,0,23.2]]]]},
{id:'pouftafel',load:[33,57.2],n:'Pouf-Tafel',c:'Ausruhen',yaw:28,need:{rocker:2,pouf:6},safe:'Der Tisch ist weich. Keine heißen Getränke und keine vollen Gläser darauf.',s:[
 ['Tisch legen','Beide Rocker auf die halbrunde Seite legen und zu einem Kreis zusammenschieben. Er ist 21 cm hoch.',[['R',0,10.5,0,-H],['R',0,10.5,0,-H,180]]],
 ['Hocker aufstellen','Sechs Poufs rundherum stellen.',[['P',66,0,0],['P',33,0,57.2],['P',-33,0,57.2],['P',-66,0,0],['P',-33,0,-57.2],['P',33,0,-57.2]]]]},
{id:'cubeburg',load:[-24,2],n:'Cube-Burg',c:'Verstecken',yaw:-35,need:{miniarches:1,cube:4,button:2},safe:'Die Türme stehen lose und kippen leicht. Nicht an den Bögen hochklettern.',s:[
 ['Tore im Winkel aufstellen','Die Mini Arches verbunden lassen und auf 90 Grad öffnen.',[['a',0,0,-25.5],['a',39.5,0,0,0,H]]],
 ['Türme stapeln','Je zwei Cubes an die äußeren Enden stapeln, 50 cm hoch.',[['Q',-47,0,-25.5],['Q',-47,25,-25.5],['Q',39.5,0,46],['Q',39.5,25,46]]],
 ['Hof auspolstern','Beide Einsätze nebeneinander in den Hof legen.',[['c',-24,7,26,-H],['c',14,7,26,-H]]],
 ['Trittsteine legen','Vor jedes Tor einen Button legen.',[['B',0,0,-52],['B',68,0,0]]]]},
// Ideen mit dem Hüpfpolster (hup = Kind hüpft auf der Stelle)
{id:'huepfoval',hup:1,load:[0,0],n:'Hüpfoval',c:'Bewegen',yaw:28,need:{huepf:1,rocker:2},tip:'Alles liegt auf einer Höhe. Wer beim Hüpfen verrutscht, landet auf dem weichen Rand.',safe:'Laut Hersteller bis 40 kg. Immer nur ein Kind auf dem Hüpfpolster.',s:[
 ['Hüpfpolster hinlegen','Das Polster auf rutschfesten Boden legen.',[['H',0,0,0]]],
 ['Rand anlegen','Beide Rocker flach hinlegen und mit der geraden Kante an die langen Seiten schieben. Sie sind genauso hoch wie das Polster.',[['R',0,10.5,-32.5,-H],['R',0,10.5,32.5,-H,180]]]]},
{id:'froschteich',load:[0,0],n:'Froschteich',c:'Bewegen',yaw:26,need:{huepf:1,button:6},tip:'Das Hüpfpolster ist der große Stein, die Buttons sind Seerosen. Wer den Boden berührt, ist nass.',safe:'Zwischen den Buttons sind rund 40 cm frei, für Kleine enger legen. Buttons nur auf rutschfesten Boden.',s:[
 ['Stein in die Mitte','Das Hüpfpolster auf rutschfesten Boden legen.',[['H',0,0,0]]],
 ['Seerosen verteilen','Sechs Buttons gleichmäßig rundherum legen.',[['B',72,0,0],['B',36,0,60],['B',-36,0,60],['B',-72,0,0],['B',-36,0,-60],['B',36,0,-60]]]]},
{id:'huepftal',par:1,load:[0,0],n:'Hüpftal',c:'Bewegen',yaw:26,need:{huepf:1,rocker:2,button:4},tip:'Hinauf, ins Tal springen, hüpfen und auf der anderen Seite wieder hinüber.',safe:'Die Hügel sind oben nur 21 cm breit und 42 cm hoch. Ein Kind an die Hand nehmen, bis der Weg klappt.',s:[
 ['Tal auslegen','Das Hüpfpolster auf rutschfesten Boden legen.',[['H',0,0,0]]],
 ['Hügel anstellen','Beide Rocker mit der flachen Seite nach unten an die kurzen Seiten schieben.',[['R',-52.5,0,0,0,H],['R',52.5,0,0,0,H]]],
 ['Stufen stapeln','Vor jeden Hügel zwei Buttons stapeln, 14 cm hoch.',[-79.5,79.5].flatMap(x=>[['B',x,0,0],['B',x,7,0]])]]},
{id:'weitsprung',load:[-84,0],n:'Weitsprunganlage',c:'Bewegen',yaw:22,need:{sofa:1,huepf:1},tip:'Die Dreieckskissen markieren die Weite. Nach jedem Sprung ein Stück verschieben.',safe:'Braucht rund 3,4 x 1,3 m und dahinter freien Boden. Laut Hersteller bis 40 kg, immer nur ein Kind.',s:[
 ['Start falten','Die feste Matratze zusammenklappen. Der Start ist 28 cm hoch.',[['G',-84,0,0],['G',-84,14,0]]],
 ['Hüpfpolster anlegen','Das Polster mit der kurzen Seite an den Start schieben.',[['H',0,0,0]]],
 ['Landebahn auslegen','Die dünne Matratze ausgeklappt dahinterlegen.',[['D',84,0,0],['D',168,0,0]]],
 ['Weite markieren','Beide Dreieckskissen neben die Landebahn stellen.',[['W',84,0,-60.5,0,H],['W',168,0,-60.5,0,H]]]]},
{id:'huepfnest',hup:1,load:[0,0],n:'Hüpfnest',c:'Bewegen',yaw:30,need:{sofa:1,huepf:1},tip:'Rundherum ist alles weich: links die hohe Bank zum Zuschauen, rechts die niedrige zum Einsteigen.',safe:'Der Rand hält keinen Sturz auf. Laut Hersteller bis 40 kg, immer nur ein Kind auf dem Polster.',s:[
 ['Bank falten','Die feste Matratze zusammenklappen und hinlegen, 28 cm hoch.',[['G',-84,0,0],['G',-84,14,0]]],
 ['Einstieg falten','Die dünne Matratze zusammenklappen und mit 84 cm Abstand gegenüber hinlegen, 14 cm hoch.',[['D',84,0,0],['D',84,7,0]]],
 ['Hüpfpolster einlegen','Das Polster genau in die Lücke schieben.',[['H',0,0,0]]],
 ['Rand schließen','Je ein Dreieckskissen an die langen Seiten schieben.',[['W',0,0,-51,0,H],['W',0,0,51,0,H]]]]},
{id:'trampolinrutsche',load:[0,0],n:'Trampolinrutsche',c:'Rutschen',yaw:35,need:{sofa:1,huepf:1,button:6},ramp:{t:'D',h:28,span:42},tip:'Hüpfen, hochsteigen, rutschen. Beide Dreieckskissen bleiben frei. Eine dünne Decke über dem Knick macht den Übergang glatt.',safe:'Nie ohne die Stützen rutschen. Vom Hüpfpolster hochsteigen, nicht hochspringen. Unten Platz frei halten.',s:[basis,stuetzen,matte,
 ['Hüpfstufe anstellen','Das Hüpfpolster mit der langen Seite hinten an das Podest schieben, davor den letzten Button als Tritt legen.',[['H',-74.5,0,0,0,H],['B',-123.5,0,0]]]]},
{id:'planetenbahn',par:1,load:[40,32],n:'Planetenbahn',c:'Bewegen',yaw:30,need:{huepf:1,donut:1,rocker:2},tip:'Jede Insel ist ein Planet mit anderer Höhe: 7, 21 und 28 cm. Auf dem Hüpfpolster ist die Schwerkraft am kleinsten.',safe:'Alle Inseln fest zusammenschieben. In der Mitte bleibt eine Lücke, dort kann ein Fuß hineinrutschen.',s:[
 ['Hüpfpolster hinlegen','Das Polster auf rutschfesten Boden legen.',[['H',42,0,32.5]]],
 ['Rocker-Scheibe legen','Beide Rocker flach zu einer runden Scheibe zusammenschieben und an die lange Seite legen.',scheibe(42,0,-42)],
 ['Großen Planeten füllen','Den Donut-Ring mit beiden Innenkissen füllen, 28 cm hoch.',[['O',-42,0,-42],['K',-42,0,-42],['K',-42,14,-42]]],
 ['Kleinen Planeten legen','Den Donut-Deckel in die letzte Ecke legen.',[['U',-42,0,42]]]]},
{id:'kaenguru',par:1,load:[0,0],n:'Känguru-Runde',c:'Bewegen',yaw:30,need:{sofa:1,donut:1,rocker:2,button:1,huepf:1},tip:'Die ganze Runde geht, ohne den Boden zu berühren.',safe:'Erst vom Podest springen, wenn das Hüpfpolster frei ist. Alle laufen in dieselbe Richtung.',s:[
 ...podest,['Aufstieg bauen','Ein Dreieckskissen aufstellen und das zweite umgedreht zwischen Podest und erstes Kissen klemmen.',stufe(1)],
 ['Hüpfpolster anstellen','Das Polster mit der langen Seite an die andere Seite des Podests schieben.',[['H',-74.5,0,0,0,H]]],
 ['Rocker-Scheibe legen','Beide Rocker flach zu einer runden Scheibe zusammenlegen, direkt neben das Hüpfpolster.',scheibe(-74.5,0,84)],
 ['Donut füllen','Den Ring mit beiden Innenkissen füllen und vor das Podest schieben.',[['O',9.5,0,84],['K',9.5,0,84],['K',9.5,14,84]]],
 ['Rückweg legen','Erst den Donut-Deckel, dann den Button zurück zum Aufstieg legen.',[['U',93.5,0,84],['B',128,0,28]]]]},
{id:'klippensprung',adr:1,load:[0,0],n:'Klippensprung',c:'Bewegen',yaw:32,need:{sofa:1,donut:1,rocker:2,button:2,huepf:1},tip:'Beide Dreieckskissen bleiben frei. Wer mag, hält sie als Zielscheibe hoch.',safe:'Der Absprung liegt 63 cm hoch, das Polster federt nach. Ein Erwachsener steht direkt an der Landung, dahinter liegt weicher Boden. Laut Hersteller bis 40 kg, immer nur ein Kind.',s:[
 ...podest,['Donut anstellen','Den geschlossenen Donut mit Deckel an das Podest schieben, 35 cm hoch.',[['O',84,0,0],['K',84,0,0],['K',84,14,0],['U',84,28,0]]],
 ['Erste Stufe stapeln','Zwei Buttons vor dem Donut stapeln.',[['B',142.5,0,0],['B',142.5,7,0]]],
 ['Klippe auflegen','Beide Rocker flach als runde Scheibe auf das Podest legen.',scheibe(0,42,0)],
 ['Landung anstellen','Das Hüpfpolster mit der langen Seite an die andere Seite des Podests schieben.',[['H',-74.5,0,0,0,H]]]]},
{id:'huepfschloss',hup:1,load:[0,4.5],n:'Hüpfschloss',c:'Bewegen',yaw:-32,need:{arches:1,huepf:1,rocker:1,button:6},tip:'Eintritt gibt es nur mit Parole.',safe:'Nur in der Mitte hüpfen und nicht gegen die Bögen springen, sie kippen. Laut Hersteller bis 40 kg, immer nur ein Kind.',s:[
 ['Tore im Winkel aufstellen','Die Arches am Reißverschluss verbunden lassen und auf 90 Grad öffnen.',[['A',0,0,-35],['A',49,0,0,0,H]]],
 ['Hüpfboden einlegen','Das Hüpfpolster in den Winkel schieben.',[['H',0,0,4.5]]],
 ['Mauer anstellen','Einen Rocker mit der flachen Seite nach unten an die offene Seite schieben.',[['R',-52.5,0,0,0,H]]],
 ['Vorhof auslegen','Beide Bogen-Einsätze nebeneinander vor das Hüpfpolster legen.',[['C',-24,7,91,-H],['C',24,7,91,-H]]],
 ['Türme stapeln','Je drei Buttons links und rechts vom Vorhof stapeln.',[0,7,14].flatMap(y=>[['B',-66,y,64],['B',66,y,64]])]]},
{id:'doppelhuepfer',hup:1,load:[-32.5,0],n:'Doppelhüpfer',c:'Bewegen',yaw:26,need:{huepf:2,rocker:2},tip:'Zu zweit im Takt: abwechselnd hüpfen oder beide gleichzeitig.',safe:'Ein Kind je Polster, laut Hersteller bis 40 kg. Auf der eigenen Seite bleiben, damit niemand zusammenstößt.',s:[
 ['Polster zusammenschieben','Beide Hüpfpolster mit den langen Seiten aneinanderlegen.',[['H',-32.5,0,0,0,H],['H',32.5,0,0,0,H]]],
 ['Enden abrunden','Je einen Rocker flach mit der geraden Kante an die Außenseiten schieben.',[['R',65,10.5,0,-H,-H],['R',-65,10.5,0,-H,H]]]]},
{id:'gelaendewagen',load:[-4,0],n:'Geländewagen',c:'Fahren',yaw:35,need:{huepf:1,rocker:2,button:5},tip:'Das Hüpfpolster ist die Federung. Bei jedem Schlagloch einmal wippen.',safe:'Räder und Seitenteile lehnen nur an. Nicht darauf klettern, sondern von vorn einsteigen.',s:[
 ['Federung hinlegen','Das Hüpfpolster auf rutschfesten Boden legen.',[['H',0,0,0]]],
 ['Türen anstellen','Je einen Rocker mit der flachen Seite nach unten an die langen Seiten schieben.',[['R',0,0,-43],['R',0,0,43]]],
 ['Räder anlehnen','Vier Buttons hochkant außen an die Rocker stellen, zwei je Seite.',[wheel(-23,1,53.5),wheel(23,1,53.5),wheel(-23,-1,53.5),wheel(23,-1,53.5)]],
 ['Lenkrad übergeben','Den fünften Button hält das Kind in den Händen.',[steer(17)]]]},
{id:'pickup',load:[25,0],n:'Pick-up',c:'Fahren',yaw:35,need:{sofa:1,huepf:1,button:5},tip:'Auf die Ladefläche passen Kuscheltiere, Kisten oder ein zweites Kind.',safe:'Auf der Ladefläche sitzen, solange vorn jemand mitfährt. Die Räder lehnen nur an.',s:[
 ['Fahrgestell auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Ladefläche anhängen','Das Hüpfpolster hinten mit der kurzen Seite anschieben. Es ist genauso hoch.',[['H',-126,0,0]]],
 ['Sitze setzen','Ein Dreieckskissen vor die Ladefläche, eines in die Mitte.',seats],
 ['Räder anlehnen','Vier Buttons hochkant an die langen Seiten stellen.',[wheel(-52,1,42),wheel(52,1,42),wheel(-52,-1,42),wheel(52,-1,42)]],
 ['Lenkrad übergeben','Den fünften Button hält das Kind in den Händen.',[steer(46)]]]},
{id:'sofaliege',load:[-51,62],n:'Sofa mit Liege',c:'Ausruhen',yaw:-25,need:{sofa:1,huepf:1},tip:'Das Hüpfpolster ist genauso hoch wie die Sitzfläche und verlängert sie zum Liegen.',safe:'Die Kissen liegen lose auf. Mit dem Rücken an die Wand stellen, dann rutscht nichts.',s:[
 ['Sitzfläche auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten.',[...G,...D]],
 ['Liege anstellen','Das Hüpfpolster links mit der kurzen Seite an die Vorderkante schieben.',[['H',-51.5,0,84,0,H]]],
 ['Rückenlehne setzen','Beide Dreieckskissen nebeneinander an die hintere lange Kante.',[['W',27,21,-23.5,0,H],['W',-27,21,-23.5,0,H]]]]},
{id:'filmabend',load:[0,12],n:'Filmabend-Insel',c:'Ausruhen',yaw:-24,need:{sofa:1,huepf:1,rocker:2},tip:'Platz für die ganze Familie. Alles liegt auf 21 cm Höhe.',safe:'Mit dem Rücken an die Wand stellen. Kleine Kinder nicht allein darauf schlafen lassen.',s:[
 ['Sitzfläche auslegen','Beide Matratzen ausgeklappt übereinanderlegen.',[...G,...D]],
 ['Hüpfpolster davorlegen','Das Polster mittig mit der langen Seite an die Vorderkante schieben. Dort liegen die Beine.',[['H',0,0,74.5]]],
 ['Seiten abrunden','Je einen Rocker flach mit der geraden Kante an die kurzen Seiten schieben.',[['R',84,10.5,0,-H,-H],['R',-84,10.5,0,-H,H]]],
 ['Rückenlehne setzen','Beide Dreieckskissen nebeneinander an die hintere lange Kante.',[['W',27,21,-23.5,0,H],['W',-27,21,-23.5,0,H]]]]},
{id:'lesemuschel',load:[0,2],n:'Lesemuschel',c:'Ausruhen',yaw:-26,need:{huepf:1,rocker:2},tip:'Ein kleiner Leseplatz, der in jede Ecke passt.',safe:'Die Lehne steht lose. An die Wand schieben, dann kippt sie nicht nach hinten.',s:[
 ['Sitz hinlegen','Das Hüpfpolster vor eine Wand legen.',[['H',0,0,0]]],
 ['Lehne aufstellen','Einen Rocker mit der flachen Seite nach unten zwischen Polster und Wand stellen.',[['R',0,0,-43]]],
 ['Fußteil anlegen','Den zweiten Rocker flach mit der geraden Kante vorn anlegen.',[['R',0,10.5,32.5,-H,180]]]]},
{id:'terrasse',load:[0,70],n:'Zelt mit Terrasse',c:'Verstecken',yaw:22,need:{sofa:1,huepf:1},tip:'Drinnen schlafen, draußen frühstücken. Eine Taschenlampe gehört dazu.',safe:'Das Dach ist nur angelehnt. Niemals darauf klettern oder vom Hüpfpolster dagegenspringen.',s:[
 ['Boden auslegen','Die feste Matratze ganz ausklappen.',G],
 ['Dach aufstellen','Die dünne Matratze mit dem Knick nach oben auf die Basis stellen. Die Dachenden stehen innen etwa 82 cm auseinander.',[['D',20.45,50.7,0,0,0,-60.86],['D',-20.45,50.7,0,0,0,60.86]]],
 ['Füße abstützen','Je ein Dreieckskissen außen gegen die Dachenden schieben.',[['W',65.5,14,0],['W',-65.5,14,0]]],
 ['Terrasse anlegen','Das Hüpfpolster mittig vor den Eingang schieben.',[['H',0,0,74.5]]]]},
// Zwanzig Ideen quer durch alle Teile, mit statik.py auf Gleichgewicht gerechnet
{id:'feuerwehr',load:[17,0],n:'Feuerwehr',c:'Fahren',yaw:35,need:{sofa:1,slide:1,button:5},tip:'Die Slide ist die Drehleiter. Das zweite Dreieckskissen bleibt frei und ist das brennende Haus.',safe:'Während der Fahrt klettert niemand auf die Leiter. Sie ist nur 42 cm breit.',s:[
 ['Fahrgestell auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Leiter aufsetzen','Die Slide mittig auf die hintere Hälfte legen, die hohe Seite nach vorn. Sie ist zugleich die Rückenlehne.',[['S',0,21,0,0,180]]],
 ['Motorhaube setzen','Ein Dreieckskissen ganz nach vorn stellen.',[['W',65.5,21,0]]],
 ['Räder anlehnen','Vier Buttons hochkant an die langen Seiten stellen.',[wheel(-52,1,42),wheel(52,1,42),wheel(-52,-1,42),wheel(52,-1,42)]],
 ['Lenkrad übergeben','Den fünften Button hält das Kind in den Händen.',[steer(38)]]]},
{id:'uboot',load:[0,0],n:'U-Boot',c:'Fahren',yaw:30,need:{sofa:1,donut:1,rocker:2},tip:'Eine Papprolle wird zum Sehrohr. Deckel und Innenkissen sind Inseln zum Auftauchen.',safe:'Der Turm liegt nur auf. Beim Einsteigen festhalten.',s:[
 ['Rumpf auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Bug und Heck ansetzen','Je einen Rocker flach mit der geraden Kante an die kurzen Seiten schieben.',[['R',84,10.5,0,-H,-H],['R',-84,10.5,0,-H,H]]],
 ['Turm aufsetzen','Den Donut-Ring genau in die Mitte legen. Dort steigt das Kind ein.',[['O',0,21,0]]],
 ['Inseln verteilen','Den Deckel und beide Innenkissen neben das Boot legen.',[['U',0,0,100],['K',-84,0,84],['K',84,0,84]]]]},
{id:'rutschstern',load:[0,0],n:'Rutschstern',c:'Rutschen',yaw:28,need:{sofa:1,slide:3},tip:'Drei Rutschen, drei Richtungen: Wer oben sitzt, sagt vorher an, wohin es geht.',safe:'Oben sitzt immer nur ein Kind. Neben den schmalen Slides weichen Boden freihalten.',s:[
 ...podest,['Slides ansetzen','Je eine Slide mittig an drei Seiten schieben. Sie sind genauso hoch wie das Podest.',[['S',42,0,0],['S',0,0,42,0,-H],['S',0,0,-42,0,H]]],
 ['Aufstieg bauen','An der vierten Seite ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)]]},
{id:'rutschnest',load:[0,0],n:'Rutsche ins Nest',c:'Rutschen',yaw:30,need:{sofa:1,slide:2,lkissen:2},tip:'Mit Decken oder weichen Bällen wird das Nest zum Auffangbecken.',safe:'Erst rutschen, wenn das Nest leer ist.',s:[
 ...podest,['Slides ansetzen','Beide Slides nebeneinander an das Podest schieben.',[['S',42,0,-21],['S',42,0,21]]],
 ['Nest auslegen','Die L-Kissen am Ende der Rutsche zusammenschieben, die offene Seite zeigt zur Rutsche.',[['N',168,0,42,0,180],['N',168,0,-42,0,-H]]],
 ['Aufstieg bauen','Hinten ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)]]},
{id:'sternwarte',load:[-34,0],n:'Sternwarte',c:'Ausruhen',yaw:-30,need:{sofa:1,roll:1},tip:'Licht aus und Leuchtsterne an die Decke: Wer findet den Großen Wagen?',safe:'Die Roll liegt nur in der Rinne. Nicht darauf setzen.',s:[
 ['Dachterrasse auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten.',[...G,...D]],
 ['Stativ bauen','Beide Dreieckskissen dicht nebeneinander auf die vordere Hälfte stellen. Zwischen den Spitzen entsteht eine Rinne.',[['W',50,21,-18.5,0,H],['W',50,21,18.5,0,H]]],
 ['Fernrohr einlegen','Die Roll in die Rinne legen. Sie kann dort nicht wegrollen.',[['L',50,31.95,0,0,H]]]]},
{id:'holzlaster',load:[52,0],n:'Holzlaster',c:'Fahren',yaw:35,need:{sofa:1,rocker:2,roll:3,button:5},tip:'Abladen, stapeln, wieder aufladen. Das zweite Dreieckskissen bleibt frei.',safe:'Rolls rollen weg, wenn man darauftritt. Nicht auf die Ladung klettern.',s:[
 ['Fahrgestell auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Bordwände aufstellen','Beide Rocker mit der flachen Seite nach unten auf die hintere Hälfte stellen, 42 cm Platz dazwischen.',[['R',-42,21,-31.5],['R',-42,21,31.5]]],
 ['Stämme aufladen','Zwei Rolls nebeneinander zwischen die Bordwände legen, die dritte obendrauf.',[['L',-42,21,-10.5,0,H],['L',-42,21,10.5,0,H],['L',-42,39.19,0,0,H]]],
 ['Fahrersitz bauen','Ein Dreieckskissen als Lehne vor die Ladung stellen.',[['W',19,21,0]]],
 ['Räder anlehnen','Vier Buttons hochkant an die langen Seiten stellen.',[wheel(-52,1,42),wheel(52,1,42),wheel(-52,-1,42),wheel(52,-1,42)]],
 ['Lenkrad übergeben','Den fünften Button hält das Kind in den Händen.',[steer(73)]]]},
{id:'wuerfeltreppe',load:[0,0],n:'Würfeltreppe',c:'Bewegen',yaw:30,need:{sofa:1,cube:4},tip:'Hoch, oben drehen und auf der anderen Seite wieder herunter. Beide Dreieckskissen bleiben frei.',safe:'Die Würfel fest an das Podest schieben. Oben immer nur ein Kind.',s:[
 ...podest,['Aufstieg stellen','Zwei Cubes nebeneinander an das Podest schieben. Die Stufe ist 25 cm hoch und 50 cm breit.',[['Q',54.5,0,-12.5],['Q',54.5,0,12.5]]],
 ['Abstieg stellen','Die anderen beiden Cubes auf der Gegenseite anstellen.',[['Q',-54.5,0,-12.5],['Q',-54.5,0,12.5]]]]},
{id:'wuerfelbruecke',load:[0,0],n:'Würfelbrücke',c:'Bewegen',yaw:28,need:{sofa:1,cube:4,pouf:2},span:.34,tip:'Unter der Brücke ist eine Durchfahrt für Spielzeugautos, 34 cm breit.',safe:'Die Brücke ist 53 cm hoch. Kein Kind darunter, oben immer nur eines.',s:[
 ['Pfeiler stellen','Vier Cubes im Quadrat aufstellen. Außen gemessen sind es 84 x 84 cm.',[-29.5,29.5].flatMap(x=>[-29.5,29.5].map(z=>['Q',x,0,z]))],
 ['Brücke auflegen','Die feste Matratze zusammenklappen und bündig auf die Pfeiler legen.',[['G',0,25,0],['G',0,39,0]]],
 ['Stufen stellen','Je einen Pouf links und rechts anstellen.',[['P',58,0,0],['P',-58,0,0]]],
 ['Landematte falten','Die dünne Matratze falten und vor die Brücke legen.',[['D',0,0,84],['D',0,7,84]]]]},
{id:'stufenpyramide',load:[0,0],n:'Stufenpyramide',c:'Bewegen',yaw:30,need:{sofa:1,donut:1},tip:'Jede Stufe ist genau 14 cm hoch, das schaffen auch die Kleinen.',safe:'Auf der Spitze ist Platz für ein Kind.',s:[
 ['Erste Ebene auslegen','Die feste Matratze ausklappen, 14 cm hoch.',G],
 ['Zweite Ebene auflegen','Die dünne Matratze falten und genau in die Mitte legen, jetzt sind es 28 cm.',[['D',0,14,0],['D',0,21,0]]],
 ['Spitze aufsetzen','Ein Innenkissen in die Mitte legen. Die Spitze ist 42 cm hoch.',[['K',0,28,0]]],
 ['Wege anlegen','Links den Deckel, rechts den Ring mit dem zweiten Innenkissen anschieben.',[['U',-126,0,0],['O',126,0,0],['K',126,0,0]]]]},
{id:'slalom',par:1,load:[-150,0],n:'Slalomlauf',c:'Bewegen',yaw:20,need:{sofa:1,button:6},tip:'Zeit stoppen und die Tore bei jeder Runde enger stellen.',safe:'Braucht rund 3,8 x 1,7 m. Auf glattem Boden barfuß laufen.',s:[
 ['Startblock falten','Die feste Matratze zusammenklappen.',[['G',-150,0,0],['G',-150,14,0]]],
 ['Zielmatte falten','Die dünne Matratze falten und mit 2,5 m Abstand gegenüber hinlegen.',[['D',184,0,0],['D',184,7,0]]],
 ['Stangen aufstellen','Im Wechsel ein Dreieckskissen und einen Turm aus drei Buttons dazwischen in eine Reihe stellen.',[['W',-66,0,0,0,H],...[0,7,14].map(y=>['B',-6,y,0]),['W',54,0,0,0,H],...[0,7,14].map(y=>['B',114,y,0])]]]},
{id:'teestube',load:[70,0],n:'Teestube',c:'Ausruhen',yaw:28,need:{donut:1,pouf:4},tip:'Zwei Kinder, zwei Kissen, eine Kanne Luft-Tee.',safe:'Der Tisch ist weich. Keine heißen Getränke darauf abstellen.',s:[
 ['Tischbeine stellen','Vier Poufs dicht zusammen aufstellen.',[-17,17].flatMap(x=>[-17,17].map(z=>['P',x,0,z]))],
 ['Tischplatte auflegen','Den Donut-Deckel mittig darauflegen. Der Tisch ist 32 cm hoch.',[['U',0,25,0]]],
 ['Sitzkissen legen','Je ein Innenkissen links und rechts an den Tisch legen.',[['K',70,0,0],['K',-70,0,0]]],
 ['Teeküche einrichten','Der Ring ist der Ofen und liegt hinter dem Tisch.',[['O',0,0,-90]]]]},
{id:'eckbank',load:[-58,14],n:'Eckbank mit Tisch',c:'Ausruhen',yaw:-28,need:{lounger:1,cube:4},tip:'Malen, puzzeln, frühstücken: Der Tisch passt genau in die Ecke.',safe:'Die Lehnen liegen nur auf. In eine Zimmerecke schieben, dann rutscht nichts.',s:[
 ['Erste Bank falten','Eine Matratze zusammenklappen, 28 cm hoch.',[['G',-67,0,0],['G',-67,14,0]]],
 ['Zweite Bank falten','Die zweite Matratze falten und im rechten Winkel daneben aufstellen.',[['G',17,0,-84],['G',17,14,-84]]],
 ['Lehnen auflegen','Auf jede Bank ein L-Kissen legen, die langen Seiten nach außen.',[['N',-67,28,0],['N',17,28,-84,0,-H]]],
 ['Tisch zusammenstellen','Vier Cubes zu einem Tisch von 50 x 50 cm zusammenschieben.',[7.5,32.5].flatMap(x=>[-12.5,12.5].map(z=>['Q',x,0,z+8]))]]},
{id:'ohrensessel',aus:1,load:[8,8],n:'Ohrensessel',c:'Ausruhen',yaw:-28,need:{sofa:1,lkissen:1},tip:'Mit einer Decke wird daraus der beste Vorleseplatz im Haus.',safe:'Das L-Kissen liegt nur auf. In eine Zimmerecke schieben, dann rutscht nichts.',s:[
 ['Fußteil anlegen','Die dünne Matratze falten und hinlegen, 14 cm hoch.',[['D',0,0,84],['D',0,7,84]]],
 ['Sitz falten','Die feste Matratze zusammenklappen und dahinterschieben, 28 cm hoch.',[['G',0,0,0],['G',0,14,0]]],
 ['Lehne auflegen','Das L-Kissen bündig darauflegen, die Ecke nach hinten.',[['N',0,28,0]]],
 ['Tischchen stellen','Beide Dreieckskissen nebeneinander an die offene Seite stellen, sie halten Bücher und Kuscheltiere.',[['W',60.5,0,-15],['W',60.5,0,39]]]]},
{id:'judomatte',hup:1,load:[0,0],n:'Judomatte',c:'Bewegen',yaw:30,need:{lounger:1},tip:'Vor dem Kampf verbeugen, wer die Matte verlässt, verliert den Punkt.',safe:'Den Platz ringsum freiräumen. Die Matte dämpft, ersetzt aber keine Turnmatte.',s:[
 ['Matte auslegen','Beide Matratzen ausklappen und mit den langen Seiten aneinanderschieben. Es entsteht eine Fläche von 168 x 168 cm.',[['G',-42,0,-42],['G',42,0,-42],['G',-42,0,42],['G',42,0,42]]],
 ['Ecken setzen','Die L-Kissen in zwei gegenüberliegende Ecken legen. Dort warten die Kämpfer.',[['N',-42,14,-42],['N',42,14,42,0,180]]]]},
{id:'angelsteg',load:[0,24],n:'Angelsteg',c:'Ausruhen',yaw:-28,need:{sofa:1,donut:1,button:3},tip:'Ein Stock, ein Band und eine Wäscheklammer sind die Angel. Die Buttons sind die Fische.',safe:'Der Steg ist 21 cm hoch und ringsum offen.',s:[
 ['Steg auslegen','Beide Matratzen ausgeklappt übereinanderlegen, die feste unten.',[...G,...D]],
 ['Lehne setzen','Beide Dreieckskissen nebeneinander an die hintere Kante.',[['W',27,21,-23.5,0,H],['W',-27,21,-23.5,0,H]]],
 ['Teich anlegen','Den Donut-Deckel vor den Steg legen, zwei Buttons schwimmen darauf, einer daneben.',[['U',0,0,86],['B',-17,7,86],['B',18,7,94],['B',62,0,86]]],
 ['Baumstumpf bauen','Den Ring mit beiden Innenkissen füllen und neben den Teich legen.',[['O',-88,0,90],['K',-88,0,90],['K',-88,14,90]]]]},
{id:'pony',load:[-4,0],n:'Pony',c:'Fahren',yaw:32,need:{sofa:1,rocker:1,button:1},tip:'Eine Decke als Sattel, Ohren aus Papier, fertig ist der Reitstall.',safe:'Der Rücken ist 42 cm hoch und 21 cm breit. Ein Erwachsener bleibt daneben, die Matten liegen auf beiden Seiten.',s:[
 ['Weichen Boden legen','Beide Matratzen falten und mit 95 cm Abstand hinlegen.',[['D',0,0,89.5],['D',0,7,89.5],['G',0,0,-89.5],['G',0,14,-89.5]]],
 ['Pony aufstellen','Den Rocker mit der flachen Seite nach unten genau in die Mitte stellen.',[['R',0,0,0]]],
 ['Steigbügel anschieben','Je ein Dreieckskissen dicht an beide Seiten schieben. Zusammen mit den Matten halten sie das Pony aufrecht.',[['W',0,0,-29,0,H],['W',0,0,29,0,H]]],
 ['Zügel übergeben','Den Button hält das Kind in den Händen.',[['B',17,58,0,0,0,H,'hand']]]]},
{id:'kutsche',load:[8,0],n:'Kutsche',c:'Fahren',yaw:32,need:{sofa:1,rocker:1,button:5},tip:'Wohin soll es gehen? Ein Kind lenkt, eines ist der Fahrgast.',safe:'Räder und Pony stehen lose. Während der Fahrt bleiben alle sitzen.',s:[
 ['Wagen auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Sitze setzen','Ein Dreieckskissen ganz nach hinten, eines vor die Mitte.',[['W',-65.5,21,0],['W',-18.5,21,0]]],
 ['Räder anlehnen','Vier Buttons hochkant an die langen Seiten stellen.',[wheel(-52,1,42),wheel(52,1,42),wheel(-52,-1,42),wheel(52,-1,42)]],
 ['Pony anspannen','Den Rocker mit der flachen Seite nach unten vor den Wagen stellen.',[['R',130,0,0]]],
 ['Zügel übergeben','Den fünften Button hält das Kind in den Händen.',[steer(29)]]]},
{id:'wikinger',load:[88,0],n:'Wikingerschiff',c:'Fahren',yaw:28,need:{sofa:2,rocker:2,button:1},tip:'Vier Reihen, eine Mannschaft: Alle rudern im gleichen Takt.',safe:'An Deck sitzen oder knien. Braucht rund 4,2 m Länge.',s:[
 ['Kiel auslegen','Beide festen Matratzen ausgeklappt hintereinanderlegen.',[['G',-126,0,0],['G',-42,0,0],['G',42,0,0],['G',126,0,0]]],
 ['Deck auflegen','Beide dünnen Matratzen bündig darauflegen.',[['D',-126,14,0],['D',-42,14,0],['D',42,14,0],['D',126,14,0]]],
 ['Bug und Heck ansetzen','Je einen Rocker flach mit der geraden Kante an die Enden schieben.',[['R',168,10.5,0,-H,-H],['R',-168,10.5,0,-H,H]]],
 ['Ruderbänke setzen','Alle vier Dreieckskissen mit gleichem Abstand als Lehnen aufstellen.',[-140,-73,-6,61].map(x=>['W',x,21,0])],
 ['Steuerrad übergeben','Den Button hält das Kind in der ersten Reihe.',[steer(109)]]]},
{id:'baellebad',load:[0,0],n:'Bällebad',c:'Ausruhen',yaw:30,need:{sofa:1,rocker:2},tip:'Bälle hinein und los. Ohne Bälle ist es eine Leseecke. Beide Dreieckskissen bleiben frei.',safe:'Die Rocker stehen nur dazwischen. Nicht daran hochziehen.',s:[
 ['Rand falten','Die feste Matratze zusammenklappen, 28 cm hoch.',[['G',-84,0,0],['G',-84,14,0]]],
 ['Einstieg falten','Die dünne Matratze falten und mit 84 cm Abstand gegenüber hinlegen, 14 cm hoch.',[['D',84,0,0],['D',84,7,0]]],
 ['Seiten schließen','Beide Rocker mit der flachen Seite nach unten zwischen die Matratzen schieben.',[['R',0,0,-31.5],['R',0,0,31.5]]]]},
{id:'ausguck',load:[13,0],n:'Ausguck',c:'Bewegen',yaw:30,need:{mini:1,cube:2},tip:'Von hier oben sieht man jedes Piratenschiff zuerst.',safe:'Die Fläche ist mit 65 x 65 cm klein. Immer nur ein Kind oben.',s:[
 ['Turm stapeln','Beide Matratzen zusammenklappen und stapeln, 42 cm hoch.',[['g',0,0,0],['g',0,10.5,0],['g',0,21,0],['g',0,31.5,0]]],
 ['Stufe stellen','Zwei Cubes nebeneinander an den Turm schieben, 25 cm hoch.',[['Q',45,0,-12.5],['Q',45,0,12.5]]],
 ['Brüstung aufsetzen','Ein Dreieckskissen hinten auf den Turm stellen, das zweite daneben auf den Boden.',[['w',-18.5,42,0],['w',-46.5,0,0]]]]},
// Dreizehn Ideen bis zur 200
{id:'krokodil',load:[16,0],n:'Krokodil',c:'Fahren',yaw:32,need:{sofa:1,rocker:2,button:6},tip:'Zähne aus Papier unter die Schnauze klemmen. Wer hat Angst vor dem Krokodil?',safe:'Der Rücken ist 21 cm hoch. Während des Ritts bleibt das Kind sitzen.',s:[
 ['Bauch auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Schnauze und Schwanz ansetzen','Je einen Rocker flach mit der geraden Kante an die kurzen Seiten schieben.',[['R',84,10.5,0,-H,-H],['R',-84,10.5,0,-H,H]]],
 ['Rückenzacken aufsetzen','Beide Dreieckskissen hintereinander auf die hintere Hälfte stellen.',[['W',-65.5,21,0],['W',-28,21,0]]],
 ['Beine und Augen legen','Vier Buttons liegen als Beine neben dem Bauch, zwei als Augen vorn auf dem Kopf.',[['B',-50,0,-58],['B',-50,0,58],['B',50,0,-58],['B',50,0,58],['B',67,21,-23],['B',67,21,23]]]]},
{id:'marienkaefer',load:[24,0],n:'Marienkäfer',c:'Fahren',yaw:32,need:{donut:1,rocker:2,button:5},tip:'Mit roten Tüchern unter den Punkten sieht er noch echter aus. Der Ring und ein Innenkissen bleiben frei.',safe:'Die Rocker sind nicht verbunden. Vor dem Aufsteigen fest zusammenschieben.',s:[
 ['Körper legen','Beide Rocker flach zu einer runden Scheibe zusammenschieben.',scheibe(0,0,0)],
 ['Flügel auflegen','Den Donut-Deckel bündig darauflegen. Der Käfer ist jetzt 28 cm hoch.',[['U',0,21,0]]],
 ['Kopf anschieben','Ein Innenkissen vorn anlegen.',[['K',70,0,0]]],
 ['Punkte und Augen legen','Drei Buttons sind die Punkte auf dem Rücken, zwei die Augen auf dem Kopf.',[['B',-25,28,0],['B',2,28,-26],['B',2,28,26],['B',70,14,-16.5],['B',70,14,16.5]]]]},
{id:'schmetterling',load:[40,0],n:'Schmetterling',c:'Fahren',yaw:25,need:{sofa:1,donut:1,rocker:2},tip:'Beide Matratzen und der Ring bleiben frei. Fühler aus Pfeifenputzern ans Stirnband kleben.',safe:'Die Flügel liegen lose an. Auf glattem Boden rutschen sie auseinander.',s:[
 ['Körper legen','Beide Dreieckskissen mit den schmalen Seiten hintereinanderstellen.',[['W',0,0,-27],['W',0,0,27]]],
 ['Große Flügel anlegen','Je einen Rocker flach mit der geraden Kante an beide Seiten schieben.',[['R',18.5,10.5,0,-H,-H],['R',-18.5,10.5,0,-H,H]]],
 ['Kleine Flügel anlegen','Die beiden Innenkissen links und rechts hinten anlegen.',[['K',50,0,72],['K',-50,0,72]]],
 ['Blüte hinlegen','Der Donut-Deckel ist die Blüte, auf der er landet.',[['U',0,0,-98]]]]},
{id:'piratenschiff',load:[34,0],n:'Piratenschiff',c:'Fahren',yaw:30,need:{sofa:1,arches:1,rocker:2,button:1},tip:'Ein Tuch über den Bögen ist das Segel. Das zweite Dreieckskissen bleibt frei als Schatzkiste.',safe:'Die Bögen stehen nur im Winkel sicher. Nicht daran hochklettern oder sich hineinlehnen.',s:[
 ['Deck auslegen','Die feste Matratze ausklappen, die dünne bündig darauflegen.',[...G,...D]],
 ['Bug und Heck ansetzen','Je einen Rocker flach mit der geraden Kante an die kurzen Seiten schieben.',[['R',84,10.5,0,-H,-H],['R',-84,10.5,0,-H,H]]],
 ['Kajüte aufstellen','Die Arches am Reißverschluss verbunden lassen, auf 90 Grad öffnen und hinten auf das Deck stellen.',[['A',-28,21,-35],['A',-77,21,0,0,H]]],
 ['Bank setzen','Ein Dreieckskissen als Lehne in die Mitte stellen.',[['W',4,21,0]]],
 ['Landungssteg legen','Beide Bogen-Einsätze nebeneinander an die offene Seite legen.',[['C',-24,7,96,-H],['C',24,7,96,-H]]],
 ['Steuerrad übergeben','Den Button hält das Kind in den Händen.',[steer(55)]]]},
{id:'zugabteil',aus:1,load:[-50,0],dir:0,n:'Zugabteil',c:'Ausruhen',yaw:32,need:{sofa:1,button:4},tip:'Fahrkarten malen, Durchsagen machen, aus dem Fenster schauen.',safe:'Die Lehnen liegen nur auf. Beide Bänke mit dem Rücken an eine Wand oder ein Möbel schieben.',s:[
 ['Große Bank falten','Die feste Matratze zusammenklappen, 28 cm hoch.',[['G',-72,0,0],['G',-72,14,0]]],
 ['Kleine Bank falten','Die dünne Matratze falten und mit 60 cm Abstand gegenüber hinlegen, 14 cm hoch.',[['D',72,0,0],['D',72,7,0]]],
 ['Lehnen aufsetzen','Je ein Dreieckskissen außen auf die Bänke stellen.',[['W',-95.5,28,0],['W',95.5,14,0]]],
 ['Klapptisch stapeln','Vier Buttons genau in der Mitte stapeln.',[0,7,14,21].map(y=>['B',0,y,0])]]},
{id:'buckelpiste',par:1,aus:1,load:[-105,0],n:'Buckelpiste',c:'Bewegen',yaw:26,need:{sofa:1,rocker:2},tip:'Auf und ab wie ein Kamelrücken. Wer schafft es ohne Hände?',safe:'Die Buckel sind oben 21 cm breit und 42 cm hoch. Anfangs an die Hand nehmen, alle laufen in dieselbe Richtung.',s:[
 ['Tal falten','Die dünne Matratze zusammenklappen, 14 cm hoch.',[['D',0,0,0],['D',0,7,0]]],
 ['Buckel anstellen','Beide Rocker mit der flachen Seite nach unten links und rechts an das Tal schieben.',[['R',-52.5,0,0,0,H],['R',52.5,0,0,0,H]]],
 ['Aufstieg falten','Die feste Matratze zusammenklappen und links anschieben, 28 cm hoch.',[['G',-105,0,0],['G',-105,14,0]]],
 ['Abstieg bauen','Rechts ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',[['W',81.5,33,0,0,0,180],['W',100,0,0]]]]},
{id:'schatzinsel',par:1,load:[-130,0],n:'Schatzinsel',c:'Bewegen',yaw:26,need:{sofa:1,donut:1,button:6},tip:'Den Schatz in den Ring legen. Der Rückweg führt über Sandbank und Steine. Die Dreieckskissen bleiben frei.',safe:'Buttons nur auf rutschfesten Boden legen. Braucht rund 3,8 x 2,1 m.',s:[
 ['Schiff falten','Die feste Matratze zusammenklappen. Hier geht die Reise los.',[['G',-130,0,0],['G',-130,14,0]]],
 ['Sandbank falten','Die dünne Matratze falten und auf den Rückweg legen.',[['D',81,0,-84],['D',81,7,-84]]],
 ['Schatztruhe bauen','Den Ring mit einem Innenkissen als Boden neben die Sandbank legen, den Deckel davor.',[['O',165,0,-84],['K',165,0,-84],['U',165,0,0]]],
 ['Steine legen','Fünf Buttons führen im Zickzack hin, einer und das zweite Innenkissen zurück.',[['B',-70,0,0],['B',-27,0,14],['B',16,0,-2],['B',59,0,14],['B',102,0,0],['B',18,0,-84],['K',-34,0,-84]]]]},
{id:'torwand',load:[-46,100],n:'Torwand',c:'Bewegen',yaw:24,need:{sofa:1,donut:1},tip:'Drei Abwurfstellen, drei Würfe. Nur weiche Bälle nehmen.',safe:'Der Ring rollt ohne die Keile. Erst die Dreieckskissen anschieben, dann loslassen. Nicht hindurchspringen.',s:[
 ['Ballfang falten','Die dünne Matratze falten und hinter das Tor legen.',[['D',0,0,-84],['D',0,7,-84]]],
 ['Tribüne falten','Die feste Matratze zusammenklappen und als Bank an die Seite legen.',[['G',-140,0,20],['G',-140,14,20]]],
 ['Tor aufstellen','Den Donut-Ring hochkant stellen und mit beiden Dreieckskissen verkeilen.',[['O',0,42,-14,H],['W',43.2,0,0],['W',-43.2,0,0]]],
 ['Abwurfstellen legen','Beide Innenkissen liegen nah am Tor, der Deckel weiter hinten.',[['K',-46,0,100],['K',34,0,100],['U',-6,0,164]]]]},
{id:'basketball',load:[-50,84],n:'Basketballkorb',c:'Bewegen',yaw:26,need:{sofa:1,donut:1,button:3},tip:'Von den Buttons zählt jeder Treffer drei Punkte. Den Deckel als Anzeigetafel nehmen, die Dreieckskissen bleiben frei.',safe:'Der Ring liegt nur auf. Nicht daran hochziehen und nur mit weichen Bällen werfen.',s:[
 ...podest,['Korb auflegen','Den Donut-Ring mittig auf das Podest legen. Der Rand ist 70 cm hoch.',[['O',0,42,0]]],
 ['Nahe Wurfplätze legen','Beide Innenkissen mit etwas Abstand davorlegen.',[['K',-50,0,84],['K',50,0,84]]],
 ['Dreierlinie legen','Drei Buttons im Bogen dahinterlegen.',[['B',-50,0,144],['B',0,0,158],['B',50,0,144]]]]},
{id:'minigolf',load:[-150,0],n:'Minigolf',c:'Bewegen',yaw:22,need:{arches:1,rocker:1,button:6},tip:'Eine Papprolle ist der Schläger. Wer braucht die wenigsten Schläge um den Hügel und durch das Tor ins Ziel?',safe:'Nur weiche Bälle nehmen. Nicht an den Bögen hochklettern.',s:[
 ['Abschlag legen','Beide Bogen-Einsätze nebeneinander an den Start legen.',[['C',-150,7,30,-H,0],['C',-102,7,30,-H,0]]],
 ['Tor aufstellen','Die Arches verbunden lassen und auf 90 Grad öffnen. Der Ball muss durch den ersten Bogen.',[['A',49,0,-35],['A',0,0,0,0,H]]],
 ['Hügel aufstellen','Den Rocker mit der flachen Seite nach unten als Hindernis zwischen Abschlag und Tor stellen.',[['R',-46,0,10,0,H]]],
 ['Ziel legen','Sechs Buttons zu einem offenen Hufeisen legen.',[-100,-60,-20,20,60,100].map(a=>['B',150+50*Math.cos(a*Math.PI/180),0,50*Math.sin(a*Math.PI/180)])]]},
{id:'elefant',load:[0,0],n:'Elefantenrutsche',c:'Rutschen',yaw:32,need:{sofa:1,slide:1,rocker:2,button:2},tip:'Gerutscht wird über den Rüssel. Vorher einmal laut tröten.',safe:'Die Slide ist nur 42 cm breit, daneben weichen Boden freihalten. Die Ohren sind keine Tritte.',s:[
 ...podest,['Rüssel ansetzen','Die Slide mittig an das Podest schieben. Sie ist genauso hoch.',[['S',42,0,0]]],
 ['Ohren anstellen','Je einen Rocker mit der flachen Seite nach unten links und rechts an das Podest schieben.',[['R',0,0,-52.5],['R',0,0,52.5]]],
 ['Augen auflegen','Je einen Button auf die vorderen Ecken legen.',[['B',25,42,-26],['B',25,42,26]]],
 ['Aufstieg bauen','Hinten ein Dreieckskissen aufstellen und das zweite umgedreht dazwischenklemmen.',stufe(-1)]]},
{id:'hundehuette',load:[0,84],n:'Hundehütte',c:'Verstecken',yaw:24,need:{sofa:1,button:2},tip:'Die Buttons sind Futter- und Wassernapf. Eine Decke darüber macht es innen dunkel.',safe:'Das Dach trägt kein Kind. Nicht daraufklettern.',s:[
 ['Hütte aufstellen','Die feste Matratze mit dem Knick nach oben aufstellen, eine zweite Person hält kurz fest.',spitz('G',61,0)],
 ['Wände abstützen','Je ein Dreieckskissen außen gegen die Füße schieben.',[['W',67.8,0,0],['W',-67.8,0,0]]],
 ['Vorplatz falten','Die dünne Matratze falten und vor den Eingang legen.',[['D',0,0,84],['D',0,7,84]]],
 ['Näpfe hinstellen','Beide Buttons neben den Vorplatz legen.',[['B',60,0,68],['B',60,0,102]]]]},
{id:'puppentheater',load:[-32,66],n:'Puppentheater',c:'Ausruhen',yaw:-32,need:{miniarches:1,pouf:2},tip:'Gespielt wird durch den Bogen, das Publikum sitzt auf den Poufs. Ein Tuch davor ist der Vorhang.',safe:'Die Mini Arches stehen nur im Winkel sicher. Spieler bleiben dahinter und lehnen sich nicht an.',s:[
 ['Bühne aufstellen','Die Mini Arches verbunden lassen und auf 90 Grad öffnen.',[['a',0,0,-25.5],['a',39.5,0,0,0,H]]],
 ['Bühnenboden auslegen','Beide Einsätze nebeneinander in den Winkel legen.',[['c',-24,7,26,-H],['c',14,7,26,-H]]],
 ['Plätze hinstellen','Beide Poufs davorstellen.',[['P',-32,0,66],['P',12,0,66]]]]},
// Parcours wie im Indoor-Spielplatz (par = eigene Reihe, 'k' im Weg = krabbeln)
{id:'grosserparcours',par:1,aus:1,load:[28,-70],n:'Großer Parcours',c:'Bewegen',yaw:24,need:{sofa:1,rocker:1,button:6,arches:1,donut:1},tip:'Sieben Stationen: Hügel, Hochplatte, Tor, Trittsteine, Matte, Rundtor, Start. Zeit stoppen und jede Runde schneller werden.',safe:'Braucht rund 3,8 x 2,5 m. Alle laufen in dieselbe Richtung. Die Bögen und der Ring sind zum Durchkrabbeln, nicht zum Klettern.',s:[
 ['Hochplatte falten','Die feste Matratze zusammenklappen, 28 cm hoch.',[['G',28,0,-70],['G',28,14,-70]]],
 ['Zielmatte falten','Die dünne Matratze falten und in die Ecke gegenüber legen.',[['D',-140,0,88],['D',-140,7,88]]],
 ['Hügel und Landung anlegen','Links den Rocker mit der flachen Seite nach unten anstellen, davor den Donut-Deckel. Rechts ein Innenkissen anlegen.',[['R',-56,0,-70],['U',-140,0,-70],['K',98,0,-70]]],
 ['Krabbeltor aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und rechts in den Weg stellen.',[['A',110,0,-15],['A',159,0,20,0,H]]],
 ['Trittsteine legen','Beide Bogen-Einsätze, dann sechs Buttons im Zickzack zur Zielmatte legen.',[['C',110,7,100,-H],['C',62,7,100,-H],['B',20,0,60],['B',-1,0,96],['B',-22,0,60],['B',-43,0,96],['B',-64,0,60],['B',-79,0,98]]],
 ['Rundtor aufstellen','Den Donut-Ring hochkant zwischen Zielmatte und Start stellen und mit beiden Dreieckskissen verkeilen.',[['O',-140,42,-10,H],['W',-96.8,0,4],['W',-183.2,0,4]]]]},
{id:'tunnelrunde',par:1,load:[100,0],n:'Tunnelrunde',c:'Bewegen',yaw:26,need:{sofa:1,button:6},tip:'Eine Decke über dem Zelt macht den Tunnel richtig dunkel.',safe:'Nicht gegen die Tunnelwände drücken und nicht daraufklettern. Braucht rund 3,1 x 2,3 m.',s:[
 ['Brücke auslegen','Die feste Matratze ganz ausklappen, 14 cm hoch.',[['G',100,0,-42,0,H],['G',100,0,42,0,H]]],
 ['Tunnel aufstellen','Die dünne Matratze mit dem Knick nach oben aufstellen, die Öffnungen zeigen in Laufrichtung.',spitz('D',61,0,-80,0)],
 ['Tunnel abstützen','Je ein Dreieckskissen außen gegen die Füße schieben.',[['W',-16.6,0,0],['W',-143.4,0,0]]],
 ['Trittsteine legen','Auf jeder Seite drei Buttons vom Tunnel zur Brücke legen.',[-1,1].flatMap(d=>[['B',-42,0,d*82],['B',-2,0,d*96],['B',38,0,d*100]])]]},
{id:'burggraben',par:1,load:[30,92],n:'Burggraben-Parcours',c:'Bewegen',yaw:-30,need:{arches:1,rocker:2,button:4},tip:'Durch das erste Tor hinein, durch das zweite wieder hinaus. Im Graben schwimmen Krokodile.',safe:'Nicht an den 84 cm hohen Bögen hochklettern. Die Hügel sind oben 21 cm breit.',s:[
 ['Burgtore aufstellen','Die Arches am Reißverschluss verbunden lassen und auf 90 Grad öffnen.',[['A',0,0,-35],['A',49,0,0,0,H]]],
 ['Hügel aufstellen','Beide Rocker mit der flachen Seite nach unten hinstellen, einen vorn, einen links.',[['R',30,0,92],['R',-96,0,0,0,H]]],
 ['Inseln legen','Beide Bogen-Einsätze in die Ecke zwischen den Hügeln legen.',[['C',-40,7,119,-H],['C',-92,7,104,-H]]],
 ['Trittsteine legen','Je zwei Buttons rechts und hinten legen.',[['B',104,0,34],['B',96,0,78],['B',-92,0,-66],['B',-50,0,-84]]]]},
{id:'drachenruecken',par:1,load:[0,0],n:'Drachenrücken',c:'Bewegen',yaw:22,need:{sofa:1,rocker:2,button:6},tip:'Über zwei Buckel balancieren, dann über die Steine zurück zum Kopf.',safe:'Die Buckel sind oben 21 cm breit und 42 cm hoch. Anfangs an die Hand nehmen. Braucht rund 3,5 x 1,4 m.',s:[
 ...podest,['Aufstieg bauen','Ein Dreieckskissen aufstellen und das zweite umgedreht zwischen Podest und erstes Kissen klemmen.',stufe(-1)],
 ['Buckel anreihen','Beide Rocker mit der flachen Seite nach unten hintereinander in einer Linie anstellen.',[['R',84,0,0],['R',168,0,0]]],
 ['Steine legen','Am Ende zwei Buttons stapeln, die übrigen vier führen zurück.',[['B',227,0,0],['B',227,7,0],['B',196,0,48],['B',150,0,66],['B',104,0,56],['B',58,0,70]]]]},
{id:'lava',par:1,load:[-90,-80],n:'Der Boden ist Lava',c:'Bewegen',yaw:26,need:{sofa:1,donut:1,rocker:2,button:5},tip:'Die ganze Runde geht, ohne den Boden zu berühren. Wer daneben tritt, fängt von vorn an.',safe:'Buttons nur auf rutschfesten Boden legen. Braucht rund 2,9 x 2,4 m.',s:[
 ['Große Insel falten','Die feste Matratze zusammenklappen, 28 cm hoch.',[['G',-90,0,-80],['G',-90,14,-80]]],
 ['Flache Insel falten','Die dünne Matratze falten und mit 16 cm Abstand daneben legen.',[['D',10,0,-80],['D',10,7,-80]]],
 ['Runde Insel legen','Beide Rocker flach zu einer Scheibe zusammenschieben.',scheibe(110,0,-80)],
 ['Vulkan füllen','Den Donut-Ring mit beiden Innenkissen füllen, der Deckel kommt auf die andere Seite.',[['O',110,0,60],['K',110,0,60],['K',110,14,60],['U',-56,0,76]]],
 ['Steine legen','Fünf Buttons schließen die Lücken.',[['B',118,0,-10],['B',44,0,80],['B',4,0,62],['B',-110,0,20],['B',-96,0,-22]]]]},
{id:'rutschparcours',par:1,load:[0,0],n:'Rutsch- und Krabbelrunde',c:'Rutschen',yaw:-32,need:{sofa:1,arches:1,button:6},ramp:{t:'D',h:28,span:42},tip:'Hochsteigen, rutschen, durchkrabbeln und gleich noch einmal. Eine dünne Decke über dem Knick macht die Rutsche glatt.',safe:'Nie ohne die Stützen rutschen. Unten Platz frei halten, alle laufen in dieselbe Richtung.',s:[basis,stuetzen,matte,auf(),
 ['Krabbeltor aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und auf den Rückweg stellen.',[['A',50,0,100,0,H],['A',15,0,149]]],
 ['Rückweg legen','Beide Bogen-Einsätze und den letzten Button zum Aufstieg legen.',[['C',-36,7,127,-H],['C',-92,7,110,-H],['B',-122,0,32]]]]},
{id:'dschungel',par:1,aus:1,load:[90,10],n:'Dschungelpfad',c:'Bewegen',yaw:26,need:{sofa:1,donut:1},tip:'Tiere spielen: durch das Rundtor schleichen wie ein Tiger, über die Inseln hüpfen wie ein Frosch.',safe:'Der Ring rollt ohne die Keile. Erst die Dreieckskissen anschieben, dann loslassen.',s:[
 ['Felsen falten','Die feste Matratze zusammenklappen, 28 cm hoch.',[['G',90,0,-10],['G',90,14,-10]]],
 ['Lichtung falten','Die dünne Matratze falten und vor den Felsen legen.',[['D',84,0,74],['D',84,7,74]]],
 ['Rundtor aufstellen','Den Donut-Ring hochkant stellen und mit beiden Dreieckskissen verkeilen.',[['O',-90,42,-14,H],['W',-46.8,0,0],['W',-133.2,0,0]]],
 ['Inseln legen','Beide Innenkissen liegen vorn, der Deckel hinten.',[['K',-70,0,92],['K',2,0,86],['U',6,0,-66]]]]},
{id:'kletterhalle',par:1,load:[0,0],n:'Kletterhalle',c:'Rutschen',yaw:28,need:{sofa:1,slide:2,cube:2,pouf:2},tip:'Der ganze Rückweg liegt 25 cm hoch. Beide Dreieckskissen bleiben frei.',safe:'Poufs und Cubes sind schmal. Beim ersten Mal an die Hand nehmen.',s:[
 ...podest,['Slides ansetzen','Beide Slides nebeneinander an das Podest schieben.',[['S',42,0,-21],['S',42,0,21]]],
 ['Aufstieg anstellen','Einen Cube an die lange Vorderseite des Podests schieben.',[['Q',-10,0,54.5]]],
 ['Hochweg legen','Abwechselnd Pouf, Cube und Pouf bis zum Aufstieg stellen, mit etwa 18 cm Abstand.',[['P',130,0,78],['Q',84,0,86],['P',36,0,84]]]]},
{id:'krabbelstrasse',par:1,load:[-42,-50],n:'Krabbelstraße',c:'Bewegen',yaw:26,need:{sofa:1,donut:1},tip:'Für die Kleinsten: höchstens 14 cm hoch und überall weich. Die Dreieckskissen und der Ring bleiben frei.',safe:'Krabbelkinder nicht allein lassen. In der Mitte bleibt ein schmaler Spalt.',s:[
 ['Dicke Straße auslegen','Die feste Matratze ganz ausklappen, 14 cm hoch.',[['G',-42,0,-50],['G',42,0,-50]]],
 ['Dünne Straße auslegen','Die dünne Matratze parallel dazu ausklappen, 7 cm hoch.',[['D',-42,0,50],['D',42,0,50]]],
 ['Kurven legen','Rechts beide Innenkissen, links den Donut-Deckel anlegen.',[['K',112.5,0,-28],['K',112.5,0,29],['U',-126,0,0]]]]},
{id:'duell',par:1,load:[-130,40],n:'Parcours-Duell',c:'Bewegen',yaw:24,need:{sofa:1,rocker:2,button:6},tip:'Zwei gleiche Bahnen, zwei Kinder, ein Startkommando. Die Dreieckskissen markieren das Ziel oder bleiben frei.',safe:'Jedes Kind bleibt auf seiner Bahn. Braucht rund 3,8 x 1,7 m.',s:[
 ['Start auslegen','Die feste Matratze quer ausklappen. Beide starten nebeneinander.',[['G',-130,0,-42,0,H],['G',-130,0,42,0,H]]],
 ['Ziel auslegen','Die dünne Matratze mit rund 2 m Abstand parallel dazu ausklappen.',[['D',166,0,-42,0,H],['D',166,0,42,0,H]]],
 ['Hügel aufstellen','Auf jede Bahn einen Rocker stellen, flache Seite nach unten.',[['R',-44,0,-40],['R',-44,0,40]]],
 ['Trittsteine legen','Auf jede Bahn drei Buttons legen, mit rund 10 cm Abstand.',[-40,40].flatMap(z=>[22,64,106].map(x=>['B',x,0,z]))]]},
{id:'trampolinparcours',par:1,load:[0,0],n:'Trampolin-Parcours',c:'Bewegen',yaw:28,need:{sofa:1,huepf:1,arches:1,button:6},tip:'Vom Podest auf das Hüpfpolster, dreimal hüpfen, dann durch das Tor. Die Bogen-Einsätze bleiben frei.',safe:'Erst springen, wenn das Hüpfpolster frei ist. Laut Hersteller bis 40 kg. Nicht gegen die Bögen springen.',s:[
 ...podest,['Aufstieg bauen','Ein Dreieckskissen aufstellen und das zweite umgedreht zwischen Podest und erstes Kissen klemmen.',stufe(1)],
 ['Hüpfpolster anstellen','Das Polster mit der langen Seite an die andere Seite des Podests schieben.',[['H',-74.5,0,0,0,H]]],
 ['Krabbeltor aufstellen','Die Arches verbunden lassen, auf 90 Grad öffnen und mit etwas Abstand vor das Hüpfpolster stellen.',[['A',-74.5,0,84],['A',-123.5,0,119,0,H]]],
 ['Trittsteine legen','Sechs Buttons im Bogen vom Tor zurück zum Aufstieg legen.',[['B',-40,0,136],['B',4,0,124],['B',48,0,130],['B',92,0,116],['B',124,0,84],['B',122,0,40]]]]},
{id:'megaparcours',par:1,aus:1,load:[0,-90],n:'Mega-Parcours',c:'Bewegen',yaw:22,need:{sofa:2,rocker:1,button:6,arches:1,donut:1},tip:'Das ganze Wohnzimmer wird zur Spielhalle. Eine Decke über dem Zelt macht den Tunnel dunkel.',safe:'Braucht rund 4,2 x 3,1 m. Alle laufen in dieselbe Richtung. Zelt und Bögen sind zum Durchkrabbeln, nicht zum Klettern.',s:[
 ['Turm falten','Eine feste und eine dünne Matratze falten und stapeln, 42 cm hoch.',[['G',0,0,-90],['G',0,14,-90],['D',0,28,-90],['D',0,35,-90]]],
 ['Aufstieg bauen','Links ein Dreieckskissen aufstellen und ein zweites umgedreht dazwischenklemmen.',[['W',-60.5,33,-90,0,0,180],['W',-79,0,-90]]],
 ['Hügel und Donut anreihen','Rechts den Rocker mit der flachen Seite nach unten anstellen, dahinter den Donut mit beiden Innenkissen.',[['R',84,0,-90],['O',168,0,-90],['K',168,0,-90],['K',168,14,-90]]],
 ['Krabbeltor aufstellen','Die Arches verbunden lassen und auf 90 Grad öffnen.',[['A',168,0,-10],['A',217,0,25,0,H]]],
 ['Zwischenmatte falten','Die zweite dünne Matratze falten und vorn in die Mitte legen.',[['D',-6,0,100],['D',-6,7,100]]],
 ['Tunnel aufstellen','Die zweite feste Matratze mit dem Knick nach oben dahinterstellen.',spitz('G',61,0).map(p=>[p[0],-104,p[2],100-p[1],0,H,p[6]])],
 ['Tunnel abstützen','Die letzten beiden Dreieckskissen außen gegen die Füße schieben.',[['W',-104,0,32.2,0,H],['W',-104,0,167.8,0,H]]],
 ['Trittsteine legen','Sechs Buttons im Zickzack vom Tor zur Matte, der Donut-Deckel liegt zwischen Tunnel und Aufstieg.',[['B',168,0,70],['B',146,0,108],['B',122,0,74],['B',98,0,110],['B',74,0,76],['B',56,0,112],['U',-172,0,0]]]]}
];

/* ---------- Geometrie und Physik, gemeinsam für Seite und Prüfskript ---------- */
const op=(x,y)=>y>=0&&Math.abs(x)<=23&&(y<=31||x*x+(y-31)**2<=529);
const op2=(x,y)=>y>=0&&Math.abs(x)<=18&&(y<=24||x*x+(y-24)**2<=324);
globalThis.INSIDE={R:(x,y,z)=>y>=0&&x*x+y*y<=1764&&Math.abs(z)<=10.5,B:(x,y,z)=>y>=0&&y<=7&&x*x+z*z<=256,
G:(x,y,z)=>y>=0&&y<=14&&Math.abs(x)<=42&&Math.abs(z)<=42,D:(x,y,z)=>y>=0&&y<=7&&Math.abs(x)<=42&&Math.abs(z)<=42,
W:(x,y,z)=>y>=0&&Math.abs(x)/18.5+y/33<=1&&Math.abs(z)<=27,Q:(x,y,z)=>y>=0&&y<=25&&Math.abs(x)<=12.5&&Math.abs(z)<=12.5,P:(x,y,z)=>y>=0&&y<=25&&x*x+z*z<=256,A:(x,y,z)=>y>=0&&y<=84&&Math.abs(x)<=42&&Math.abs(z)<=7&&!op(x,y),
C:(x,y,z)=>op(x,y)&&Math.abs(z)<=7,
O:(x,y,z)=>y>=0&&y<=28&&x*x+z*z<=1764&&x*x+z*z>=784,K:(x,y,z)=>y>=0&&y<=14&&x*x+z*z<=784,U:(x,y,z)=>y>=0&&y<=7&&x*x+z*z<=1764,
H:(x,y,z)=>y>=0&&y<=21&&Math.abs(x)<=42&&Math.abs(z)<=32.5,N:(x,y,z)=>y>=0&&y<=20&&Math.abs(x)<=42&&Math.abs(z)<=42&&(x<=-20||z<=-20),
g:(x,y,z)=>y>=0&&y<=10.5&&Math.abs(x)<=32.5&&Math.abs(z)<=32.5,w:(x,y,z)=>y>=0&&Math.abs(x)/14+y/25<=1&&Math.abs(z)<=27,
a:(x,y,z)=>y>=0&&y<=65&&Math.abs(x)<=32.5&&Math.abs(z)<=7&&!op2(x,y),c:(x,y,z)=>op2(x,y)&&Math.abs(z)<=7,S:(x,y,z)=>x>=0&&y>=0&&x/84+y/42<=1&&Math.abs(z)<=21,L:(x,y,z)=>x*x+(y-10.5)**2<=110.3&&Math.abs(z)<=32.5};
// Welt -> Teil, Drehreihenfolge YXZ
const loc=(q,x,y,z)=>{const r=i=>(q[i]||0)*Math.PI/180;x-=q[1];y-=q[2];z-=q[3];
 let a=r(5),c=Math.cos(a),s=Math.sin(a);[x,z]=[c*x-s*z,s*x+c*z];a=r(4);c=Math.cos(a);s=Math.sin(a);[y,z]=[c*y+s*z,-s*y+c*z];
 a=r(6);c=Math.cos(a);s=Math.sin(a);[x,y]=[c*x+s*y,-s*x+c*y];return[x,y,z]};
globalThis.hit=(q,x,y,z)=>INSIDE[q[0]](...loc(q,x,y,z));
const g=9.81,RHO=43;            // kg/m³ inkl. Bezug: 15,7 kg Sofa / 0,363 m³ Volumen
// Wirksamer Biegemodul in Pa samt straffem Bezug. D am Herstellerfoto des Zelts kalibriert (ca. 1 bis 1,5 cm auf 84 cm),
// G daraus abgeleitet: Bezug wirkt mit h², Schaum (48 kPa, geschätzt) mit h³.
const E={G:154e3,D:250e3},SHEAR=16e3;
const S40={G:4e3,D:3.2e3,B:5e3}; // Stauchhärte in Pa: 4,0 kPa laut Händlervergleich, D weicher und B fester geschätzt
const EI0=.84*E.D*.07**3/12;
// Messung: Auflage gefaltet (2 Lagen) über 60 cm, 5 kg in der Mitte, Durchhang in cm
globalThis.CAL0=100*(5*RHO*.07*.84*g*.6**4/(384*EI0)+5*g*.6**3/(48*2*EI0));
const strain=(p,s)=>p<.65*s?.1*p/(.65*s):p<s?.1+.3*(p-.65*s)/(.35*s):.4+.4*(1-Math.exp(-(p-s)/s));
// k = Steifigkeitsfaktor aus der Messung, kg = Gewicht des Kindes
globalThis.physics=(b,kg,k=1)=>{
 const ps=b.s.flatMap(s=>s[2]),out={rows:[],sink:0,bend:0,top:0},f=n=>n.toFixed(n<9.95?1:0).replace('.',',');
 const [lx,lz]=b.load;let side=.24,y=b.ymax||100,run=null;const layers=[];
 for(;y>=0;y-=.5){const h=ps.find(q=>q[7]!='hand'&&hit(q,lx+.01,y+.01,lz+.01));
  if(h){if(!out.top)out.top=y+.5;if(run&&run[0]==h)run[1]+=.5;else layers.push(run=[h,.5])}else run=null}
 // Zelt: nur die Lagen unter dem Dach zählen
 if(b.id=='zelt'){while(layers.length&&layers[0][0][0]=='D')layers.shift();out.top=14}
 for(const[q,h]of layers){const p=kg*g/(side*side);out.sink+=h*strain(p,(S40[q[0]]||4e3));side+=h/100}
 if(!layers.length)out.top=.01;
 const seat=(max,low)=>low<max*.2?'ok':low<max*.4?'warn':'bad';
 if(b.id=='garage'||b.span){const L=b.span||.44,I=.84*.14**3/12,EI=2*E.G*k*I,GA=2*SHEAR*.84*.14,w=2*RHO*.14*.84*g,F=kg*g;
  const own=100*(5*w*L**4/(384*EI)+w*L*L/(8*.833*GA)),all=own+100*(F*L**3/(48*EI)+F*L/(4*.833*GA));out.bend=all;
  out.rows.push([all<2?'ok':all<4?'warn':'bad',b.span?'Durchhang der Brücke':'Durchhang der Bank',f(all)+' cm',`Ohne Kind sind es ${f(own)} cm. Frei überbrückt werden ${Math.round(L*100)} cm. Doppelte Lücke würde rund achtmal so viel Durchbiegung unter Gewicht bedeuten.`])}
 if(b.id=='zelt'){const w=RHO*.07*g*Math.cos(60.86*Math.PI/180),d=100*5*w*.84**4/(384*E.D*k*.07**3/12);out.bend=d;out.tent={hump:d};
  out.rows.push([d<4?'ok':d<8?'warn':'bad','Durchhang je Dachseite',f(d)+' cm','Am Herstellerfoto abgeglichen. Der straffe Bezug hält die Dachseite fast gerade.']);
  out.rows.push(['ok','Halt der Dachenden','Reibwert 0,28','So viel Haftung brauchen die Dachenden auf der Basis. Laut Hersteller rutscht Cord kaum, die Kissen sichern zusätzlich.']);
  out.rows.push(['bad','Auf das Dach klettern','nicht möglich','Der Knick trägt nichts. Schon ein abgestütztes Kind drückt das Dach auseinander.'])}
 if(b.id=='haengematte'){const c=Math.cos(28.07*Math.PI/180),L=.7015,I=.07**3/12,EI=E.D*k*I,own=100*5*RHO*.07*g*c*L**4/(384*EI),a=.3025,q=L-a,
   free=own+100*kg*g*c*a*a*q*q/(3*EI*.84*L),room=14.2*c,all=Math.min(free,room);out.bend=all;out.own=Math.min(own,room);out.top-=all/c;
  out.rows.push([own<8?'ok':'warn','Durchhang leer',f(own)+' cm','Über 70 cm zwischen Knick und Kissenspitze.']);
  if(kg)out.rows.push([free>room?'warn':'ok','Durchhang mit Kind',free>room?'liegt auf':f(all)+' cm',free>room?'Die dünne Matratze gibt so weit nach, dass das Kind auf der Basis aufliegt. Es hängt nicht frei, liegt aber gut gestützt.':'Die Matratze trägt frei.'])}
 if(kg&&layers.length)out.rows.push([seat(out.top,out.sink),'Einsinken',f(out.sink)+' cm',`Bei ${kg} kg bleiben von ${f(out.top)} cm Höhe noch ${f(out.top-out.sink-(b.id=='garage'?out.bend:0))} cm.`]);
 if(b.id=='minizelt')out.rows.push(['ok','Halt der Dachenden','Reibwert 0,23','Das Dach steht steil, die Kissen sichern zusätzlich. Mit 10,5 cm sind die Matten steif genug, um kaum durchzuhängen.'],['bad','Auf das Dach klettern','nicht möglich','Der Knick trägt nichts.']);
 if(ps.some(q=>'Ww'.includes(q[0])&&Math.abs(q[6])==180&&q[2]<34))out.rows.push(['warn','Stufe aus zwei Kissen','mittig betreten','Tritt ein Kind auf die äußere Kante, schiebt es das stehende Kissen weg. Auf glattem Boden gehört eine rutschfeste Unterlage darunter.']);
 if(b.ramp){const R=b.ramp,w=R.t=='g'?.65:.84,h={D:.07,G:.14,g:.105}[R.t],an=Math.asin(R.h/100/w),L=R.span/100,EI=E[R.t=='D'?'D':'G']*k*w*h**3/12,GA=.833*SHEAR*w*h,F=kg*g*Math.cos(an),q=RHO*h*w*g*Math.cos(an),
   d=100*(5*q*L**4/(384*EI)+q*L*L/(8*GA)+F*L**3/(48*EI)+F*L/(4*GA)),deg=Math.round(an*180/Math.PI);
  out.rows.push([R.auf?'ok':deg<22||deg>32?'warn':'ok',R.auf?'Steigung der Rampe':'Gefälle',deg+' Grad',R.auf?'Zum Hochkrabbeln. Etwas flacher als die Slide mit 27 Grad.':deg<22?'Flacher als die Slide mit 27 Grad. Auf Cord rutscht man langsam und braucht etwas Schwung.':deg>32?'Deutlich steiler als die Slide mit 27 Grad. Das wird schnell.':'Fast wie die Slide mit 27 Grad.']);
  out.rows.push([d<4?'ok':d<10?'warn':'bad','Durchhang der Rampe',f(d)+' cm',`Größte freie Strecke: ${R.span} cm.`+(b.need.button?' Ohne die Buttons wäre es ein Vielfaches.':'')])}
 if(b.id=='ballrampe')out.rows.push(['bad','Auf der Rampe rutschen','nicht möglich','Die dünne Matratze überbrückt 84 cm ohne Stütze und sinkt unter einem Kind bis zum Boden. Für Bälle reicht sie.']);
 if(b.id=='haus'||b.id=='schloss'){const EI=2*E.D*k*.07**3/12*.84,L=.7,d=100*(5*2*RHO*.07*.84*g*L**4/(384*EI)+4*g*L**3/(48*EI));out.rows.push([d<4?'ok':'warn','Durchhang des Dachs',f(d)+' cm','Zwei Lagen dünne Matratze überbrücken 70 cm und tragen die beiden Kissen.'],['warn','Halt der Wände','durch die Ecken','Die Wände stützen sich gegenseitig. Fehlt eine, kippen die übrigen leicht.'],['bad','Auf das Dach klettern','verboten','Fläche in 98 cm Höhe.'])}
 if(b.id=='langeszelt')out.rows.push(['ok','Halt der Dachenden','Reibwert 0,28','Beide Dächer stehen wie beim einzelnen Zelt, die Kissen sichern zusätzlich.'],['bad','Auf das Dach klettern','nicht möglich','Der Knick trägt nichts.']);
 if(b.id=='brueckenpark'){const L=.44,EI=2*E.D*k*.84*.07**3/12,GA=2*.833*SHEAR*.84*.07,F=kg*g,d=100*(F*L**3/(48*EI)+F*L/(4*GA));out.bend=d;out.rows.push([d<3?'ok':d<7?'warn':'bad','Durchhang der Brücke',f(d)+' cm','Zwei Lagen dünne Matratze überbrücken 44 cm. Der Knick liegt auf dem Turm und nicht über der Lücke.'])}
 // Aufbauten nur mit dem Spielsofa
 {const no=t=>out.rows.push(['bad','Auf das Dach klettern','nicht möglich',t||'Der Knick trägt nichts.']),flex=(L,w,extra)=>100*(5*RHO*.07*.84*g*Math.cos(w)*L**4/(384*EI0)+extra*g*L**3/(48*EI0));
 if(b.id=='liegesofa'||b.id=='sonnenliege'){const d=flex(.62,.48,0),m=d+100*kg*.35*g*.62**3/(48*EI0);out.rows.push([m<4?'ok':m<9?'warn':'bad','Lehne beim Anlehnen',f(m)+' cm','Gerechnet mit einem Drittel des Gewichts. Mehr gibt die dünne Matratze zwischen Knick und Kissenspitze nicht her.'])}
 if(b.id=='eckburg')out.rows.push(['warn','Halt der Rückwand','nur im Winkel','Die Matratze ist 84 cm hoch und 7 cm dick. Gerade ausgeklappt fällt sie sofort um.']);
 if(b.id=='raute'){const d=flex(.84,.69,0);out.rows.push([d<4?'ok':'warn','Durchhang je Dachseite',f(d)+' cm','Auf dem Foto des Herstellers biegen sich die Dachseiten ebenfalls leicht nach innen.'],['warn','Halt des Dachs','nur auf den Kanten','Das Dach steht auf den hohen Enden der Mulde. Schaukeln bringt es zum Einsturz.']);no()}
 if(b.id=='spitzhuette'||b.id=='berghuette'){out.rows.push(['warn','Oberes Kissen','steht auf der Spitze','Allein fällt es um. Erst das Dach hält es mit wenigen Zentimetern Spiel fest.']);no('Es ist nicht belegt, dass die Kissen im Inneren ein Kind tragen.')}
 if(b.id=='tannenbaum'){const h=1.545,w=.33;out.rows.push(['bad','Umkippen','sehr leicht',`${Math.round(h*100)} cm hoch, aber nur rund ${Math.round(2*w*100)} cm breit. Das ist eine Figur zum Anschauen.`])}
 if(b.id=='theke'){const d=flex(.73,0,0);out.rows.push(['warn','Durchhang der Platte','am Knick',`Als Fläche wären es ${f(d)} cm auf 73 cm. In der Mitte liegt aber der Knick, dort sackt sie wie auf dem Foto sichtbar ab.`],['bad','Auf die Platte klettern','verboten','Fläche in 75 cm Höhe.'])}
 if(b.id=='zinnenzelt'){out.rows.push(['ok','Halt der Füße','Reibwert 0,28','So viel Haftung brauchen die Füße auf dem Boden. Teppich schafft das, glattes Laminat nicht sicher.']);no()}
 if(b.id=='ritterburg'||b.id=='zwillingsturm'){const L=b.id=='ritterburg'?.76:.57,d=flex(L,0,b.id=='ritterburg'?2.8:1.4);out.rows.push([d<4?'ok':d<8?'warn':'bad','Durchhang des Dachs',f(d)+' cm',`Eine Lage dünne Matratze überbrückt ${Math.round(L*100)} cm und trägt die Kissen. Auf dem Foto des Herstellers hängt sie ebenfalls durch.`],['warn','Rechte Seite','hält über den Knick','Das Dach liegt nur links richtig auf.']);no()}
 const tall=(cm,t)=>out.rows.push(['bad','Umkippen',cm+' cm hoch',t]);
 if(b.id=='roboter'){tall(185,'Der Körper steht auf 28 cm Tiefe. Der Kopf balanciert auf einer Fläche von 37 x 33 cm.')}
 if(b.id=='wolkenkratzer'){tall(211,'Die Wände stehen im Winkel und gut. Ab 98 cm ist alles nur aufgelegt.');no()}
 if(b.id=='riesenrutsche')out.rows.push(['warn','Halt des Turms','4 lose Kissen','Die Kissen stehen einzeln. Erst das Gewicht der Matratzen hält sie zusammen. Seitliches Rütteln schiebt sie weg.']);
 if(b.id=='doppelrampe')out.rows.push(['warn','Halt der Pfeiler','4 lose Kissen','Die beiden Matratzen drücken von oben und ziehen nach links und rechts. Auf Teppich hält das besser als auf Laminat.'],['bad','Fallhöhe','82 cm','Neben der Brücke liegt nichts Weiches. Decken oder Kissen auslegen.']);
 if(b.id=='kletterland'){out.rows.push(['warn','Linke Rampe','wippt','Sie liegt am Knick und auf einer Kissenspitze, dazwischen sind gut 60 cm frei.']);no()}
 if(b.id=='kartenhaus'){tall(195,'Jede Etage steht nur auf der darunter. Das ist wie bei echten Karten.');no()}
 if(b.id=='hochhaus'){const d=flex(.71,0,3.2);tall(171,'Die beiden Dächer halten die Wände zusammen, das Obergeschoss steht lose darauf.');out.rows.push([d<4?'ok':'warn','Durchhang links',f(d)+' cm','Eine Lage dünne Matratze überbrückt 71 cm und trägt das Dachzelt.']);no()}
 if(b.id=='doppelburg'){const d=flex(.7,0,1.4);out.rows.push(['ok','Halt der Wände','durch die Ecken','Beide Matratzen stehen im rechten Winkel.'],[d<4?'ok':'warn','Durchhang des Dachs',f(d)+' cm','Zwischen Vorder- und Rückwand.']);no()}
 if(b.id=='pfauenrad')out.rows.push(['warn','Halt des Fächers','Reibwert 0,5','Die Teile drücken gegeneinander und brauchen viel Haftung, also nur auf Teppich bauen. Beide Seiten müssen gleich weit von der Mitte liegen.']);
 if(b.id=='ufo')out.rows.push(['ok','Aufeinander','84 cm rund','Rocker-Scheibe, Deckel und Ring haben denselben Durchmesser und liegen bündig.'],['warn','Fuge der Rocker','nicht verbunden','Der Deckel überdeckt die Fuge. Auf glattem Boden rutschen die Hälften trotzdem auseinander.']);
 if(b.id=='raketexxl'){tall(187,'Bis 56 cm ist der Turm rund und stabil. Kapsel und Spitze stehen nur lose darauf.');no()}
 if(b.id=='torte')out.rows.push(['warn','Auf die Torte klettern','nicht gedacht','Die Rocker-Hälften sind nicht verbunden und liegen in 28 cm Höhe.']);
 if(b.id=='donutsessel')out.rows.push(['warn','Lehnen','nur angestellt','Ohne Wand dahinter rutschen die Rocker weg.']);
 if(b.id=='rundtor'){out.rows.push(['ok','Halt des Rings','2 Keile','Die Schräge der Kissen berührt den Ring auf rund 21 cm Höhe.'],['ok','Halt der Zelte','Reibwert 0,28','Auf Teppich bauen.']);no()}
 if(b.id=='schnecke')out.rows.push(['warn','Schneckenhaus','2 Keile nötig','Der Ring steht nur auf einer Linie. Seitlich ist er 28 cm breit und 84 cm hoch.']);
 if(b.id=='traktor')out.rows.push(['warn','Räder','lehnen nur an','Ein Stoß von innen drückt sie weg.']);
 if(b.id=='burgbrunnen')out.rows.push(['ok','Bögen im Winkel','stützen sich','Der Ring im Hof hält sie zusätzlich an ihrem Platz.']);
 if(b.id=='rennstrecke')out.rows.push(['bad','Auf der Rampe rutschen','nicht möglich','Die dünne Matratze überbrückt 84 cm ohne Stütze und sinkt unter einem Kind bis zum Boden. Für Autos reicht sie.']);
 if(b.id=='wackelturm')tall(138,'Bis 63 cm steht der Turm breit. Der Stapel aus Buttons ist nur 32 cm breit.');
 if(b.id=='kegelbahn')out.rows.push(['warn','Ballfang','durch die Ecke','Die Matratze steht nur, weil sie im rechten Winkel geknickt ist.']);
 if(b.id=='theater'||b.id=='fensterbett')out.rows.push(['ok','Bögen im Winkel','stützen sich','Gerade ausgeklappt kippen sie leicht um.']);
 if(b.id=='vulkan')out.rows.push(['warn','Kraterring','liegt nur auf','Er wiegt laut Maßen gut 4 kg und verrutscht, wenn sich ein Kind am Rand hochzieht.']);
 if(b.id=='dino')out.rows.push(['warn','Rückenkamm','steht nur auf','Der Rocker ist 21 cm breit und kippt zur Seite, wenn man daran zieht.']);
 if(b.id=='siegerpodest')out.rows.push(['warn','Platz eins','25 cm breit','Zwei lose Cubes übereinander. Seitlich kippen sie leicht.']);
 if(b.id=='loungerburg'){out.rows.push(['warn','Rechte Seite','hält über den Knick','Das Dach liegt nur links richtig auf und wiegt rund 4 kg.']);no()}
 if(b.id=='segelflieger'){const d=100*RHO*.07*g*.42**4/(8*E.D*.07**3/12);out.rows.push(['ok','Flügel hängen',f(d)+' cm','Ohne Last ragt jede Seite 42 cm frei heraus.'],['bad','Auf die Flügel setzen','nicht möglich','Die dünne Matratze klappt am Rand nach unten.'])}
 if(b.id=='hausboot'){out.rows.push(['ok','Halt der Kajüte','Reibwert 0,22','Das Dach steht steil, Cord auf Cord rutscht laut Hersteller kaum.']);no()}
 if(b.id=='waschstrasse')out.rows.push(['ok','Dach über der Durchfahrt','20 cm frei','Zwei Lagen dünne Matratze hängen auf dieser Strecke praktisch nicht durch.'],['bad','Auf das Dach klettern','verboten','Fläche in 82 cm Höhe.']);
 if(b.id=='baumhausdorf'){out.rows.push(['warn','Halt der Dachenden','Reibwert 0,24','Wie beim einzelnen Baumhaus: nicht von innen gegen das Dach drücken.']);no()}
 if(b.id=='riesenzelt'){const d=flex(.84,.96,0);out.rows.push([d<4?'ok':'warn','Durchhang je Dachseite',f(d)+' cm','Auf dem Foto des Herstellers biegen sich die Dachseiten ebenfalls nach innen.'],['warn','Halt der Wände','durch Kissen und Dach','Die Wände lehnen auf den Kissen nach innen. Ohne Kissen klappen sie zusammen.']);no()}
 if(b.id=='langhaus'){const d=flex(.66,0,0);out.rows.push([d<4?'ok':'warn','Durchhang des Dachs',f(d)+' cm','Von der Rückwand bis zu den Säulen, plus 2 cm, weil die Säulen etwas niedriger sind als die Rückwand.']);no()}
 if(b.id=='cafe')out.rows.push(['ok','Halt der Wände','durch die Ecken','Beide Matratzen stehen im rechten Winkel.'],['warn','Auf den Tisch klettern','wackelig','Die Platte steht auf jeder Seite über. Der Fuß ist nur rund 55 cm lang.']);
 if(b.id=='leseecke'||b.id=='hoehle')out.rows.push(['warn','Halt der Wände','durch die Ecken','Jede Matratze steht nur, weil sie im rechten Winkel geknickt ist.']);
 if(b.id=='zweiberge')out.rows.push(['ok','Lücke zwischen den Bergen','30 cm','Ein großer Schritt. Der kleine Berg liegt 14 cm tiefer.'])}
 if(b.id=='burghof')out.rows.push(['warn','Halt der Bögen','nur im Winkel','Jedes Paar steht frei. Gerade ausgeklappt kippt es leicht um.']);
 if(b.id=='cubeburg')out.rows.push(['warn','Türme aus Cubes','stehen lose','Zwei Cubes übereinander sind 50 cm hoch und nur 25 cm breit.']);
 if(b.id=='baumhaus')out.rows.push(['warn','Halt der Dachenden','Reibwert 0,24','Cord rutscht laut Hersteller kaum, von außen stützt hier aber nichts. Nicht von innen gegen das Dach drücken.'],['bad','Auf das Dach klettern','nicht möglich','Der Knick trägt nichts.']);
 if(b.id=='donutring')out.rows.push(['warn','Wegrollen','2 Keile nötig','Der Ring liegt nur auf einer Linie auf. Ohne die Innenkissen rollt er sofort los.']);
 if(ps.some(q=>q[0]=='H'))out.rows.push([kg<=40?'ok':'bad','Zulässiges Gewicht','bis 40 kg','Herstellerangabe für das Hüpfpolster.']);
 if(b.id=='miniburg'){const m=3.6/2*(1-(.36*.24+Math.PI*.18**2/2)/.65**2);out.rows.push(['ok','Bögen im Winkel',f(2*m*.277/.65)+' kg Druck',`So viel Druck an der Oberkante kippt die Bögen. Ein einzelner fällt schon ab ${f(m*.07/.65)} kg.`])}
 if(b.id=='burg'){ // Schwerpunkt der L-Form bis zur Kippkante: 34,5 cm
  const m=6/2*(1-(.46*.31+Math.PI*.23**2/2)/.84**2), // Set wiegt ca. 6 kg, Einsatz abgezogen
   one=m*g*.07/.84/g,two=2*m*g*.345/.84/g;
  out.rows.push(['ok','Bögen im Winkel',f(two)+' kg Druck',`So viel Druck an der Oberkante kippt die Bögen. Ein einzelner Bogen fällt schon ab ${f(one)} kg.`])}
 if(b.id.startsWith('wippe')){const w={'wippe':21,'wippe-donut':31.5}[b.id]||10.5,a=Math.atan(w/(42+25))*180/Math.PI;
  out.rows.push([w>11?'warn':'bad','Seitlich kippen','ab '+Math.round(a)+' Grad',`Weiter darf der Schwerpunkt nicht zur Seite wandern. Die Standfläche ist ${w*2} cm breit.`])}
 if(b.id!='haengematte'&&ps.some(q=>q[0]=='R'&&!q[4]&&!q[6])){const m=2; // kg laut Hersteller
  out.rows.push(['warn','Stehende Rocker',f(m*.105/.42)+' kg Druck','So viel seitlicher Druck an der Oberkante reicht zum Umkippen, wenn nichts dagegensteht.'])}
 return out};
}
// Größe in cm: Breite, Tiefe, Höhe (erzeugt mit size.js)
globalThis.SIZE={"auto":[168,140,54],"boot":[252,84,54],"burg":[220,206,84],"zelt":[168,84,91],"haengematte":[168,84,60],"klassik":[168,84,54],"sessel":[84,121,75],"liegesofa":[168,84,60],"sonnenliege":[168,121,60],"eckburg":[168,84,98],"raute":[164,84,108],"spitzhuette":[168,84,87],"berghuette":[204,84,77],"tannenbaum":[94,84,154],"theke":[168,84,75],"zinnenzelt":[106,168,113],"ritterburg":[98,98,124],"zwillingsturm":[155,84,120],"bus":[168,84,54],"schlafwiese":[168,168,47],"hoehle":[142,124,84],"zweiberge":[250,84,33],"treppenberg":[220,84,33],"rutschberg":[242,168,56],"segelflieger":[168,168,67],"hausboot":[201,84,94],"waschstrasse":[168,86,82],"leseecke":[98,104,84],"roboter":[84,84,185],"dino":[247,98,63],"rennstrecke":[324,106,35],"kegelbahn":[248,157,84],"kueche":[84,117,53],"superparcours":[332,182,42],"wackelturm":[84,121,138],"theater":[181,250,84],"fensterbett":[181,154,84],"vulkan":[229,252,56],"autokino":[275,158,84],"podest":[139,84,42],"runde":[262,146,42],"rundkurs":[208,120,42],"tisch":[160,143,21],"lounge":[209,130,54],"garage":[128,84,49],"wippe":[128,66,42],"wippe-klein":[128,32,42],"inseln":[282,136,13],"steinweg":[176,56,7],"rutsche":[223,84,42],"mattenrutsche":[221,84,35],"steilrutsche":[211,84,56],"breitrutsche":[221,84,49],"rutschburg":[306,112,84],"krabbelberg":[168,84,40],"ballrampe":[370,97,84],"zweiseiten":[252,139,42],"rutschhuegel":[168,40,42],"rampenrutsche":[247,84,42],"huepfrutsche":[233,139,42],"loungerrutsche":[252,168,42],"minirutsche":[171,65,31],"rennwagen":[252,125,54],"auto-haube":[168,98,63],"treppe":[196,84,42],"aufundab":[224,80,25],"donutnest":[113,91,84],"donutring":[175,127,84],"donutinsel":[252,138,28],"donuttisch":[162,162,35],"donutpodest":[256,84,42],"ufo":[140,140,56],"wippe-donut":[180,84,49],"donutsessel":[105,189,42],"torte":[84,84,81],"halbmond":[225,250,28],"huepfinsel":[252,84,28],"wendeltreppe":[282,227,42],"traktor":[168,126,84],"rundtor":[122,286,84],"schnecke":[253,84,105],"lagerfeuer":[216,264,53],"burgbrunnen":[244,218,84],"raketexxl":[84,121,187],"pizza":[84,84,42],"schildkroete":[132,115,35],"krake":[165,165,35],"manege":[180,160,35],"schlagzeug":[144,68,25],"siegerpodest":[82,32,50],"huepfbahn":[276,64,21],"breithuegel":[168,82,42],"minisessel":[65,93,67],"loungerburg":[104,198,118],"huepfen":[164,64,21],"sprungturm":[204,84,42],"kuschelnest":[168,84,41],"loungersofa":[168,84,48],"liegewiese":[168,168,34],"minisofa":[129,65,46],"minizelt":[130,64,73],"minipodest":[107,64,42],"miniburg":[122,108,65],"haus":[170,158,131],"baumhaus":[137,84,107],"thron":[253,125,61],"dampflok":[210,98,54],"rakete":[217,157,33],"flugzeug":[168,168,54],"laden":[107,168,84],"gaestebett":[168,105,42],"seeschlange":[286,40,42],"schlangenweg":[248,90,21],"wuerfelweg":[238,42,25],"park":[288,244,42],"bastion":[210,139,84],"rutschrunde":[171,176,35],"kletterrunde":[176,160,42],"ovaleinsel":[188,154,28],"stufenberg":[84,168,42],"rutschschloss":[179,210,84],"rutschrundegross":[210,187,49],"brueckenpark":[268,240,84],"rutschental":[336,139,42],"schloss":[208,208,131],"burghof":[150,178,84],"ecksofa":[252,168,54],"baumhausdorf":[180,136,107],"riesenzelt":[193,106,170],"langhaus":[168,91,91],"cafe":[196,98,84],"wolkenkratzer":[117,131,211],"riesenrutsche":[334,94,150],"doppelrampe":[366,84,82],"kletterland":[253,84,126],"kartenhaus":[196,84,195],"hochhaus":[176,84,170],"doppelburg":[168,112,131],"pfauenrad":[214,84,112],"langeszelt":[168,168,91],"kino":[209,168,54],"zug":[347,98,54],"donutrutsche":[208,271,42],"minirutschrunde":[180,141,31],"huepfarena":[168,168,21],"donutrunde":[290,259,28],"poufkreis":[164,166,25],"baumstamm":[174,175,21],"pouftafel":[164,146,25],"cubeburg":[143,126,65],"huepfoval":[84,149,21],"froschteich":[176,152,21],"huepftal":[191,84,42],"weitsprung":[336,121,33],"huepfnest":[252,138,33],"trampolinrutsche":[263,84,35],"planetenbahn":[168,168,28],"kaenguru":[261,168,42],"klippensprung":[265,84,63],"huepfschloss":[164,133,84],"doppelhuepfer":[214,84,21],"gelaendewagen":[84,121,53],"pickup":[252,98,54],"sofaliege":[168,168,54],"filmabend":[252,149,54],"lesemuschel":[84,128,42],"terrasse":[168,149,91],"feuerwehr":[168,98,63],"uboot":[252,184,49],"rutschstern":[223,252,42],"rutschnest":[307,168,42],"sternwarte":[168,84,54],"holzlaster":[168,98,63],"wuerfeltreppe":[133,84,42],"wuerfelbruecke":[148,168,53],"stufenpyramide":[336,84,42],"slalom":[418,84,33],"teestube":[196,174,32],"eckbank":[168,168,48],"ohrensessel":[121,168,48],"judomatte":[168,168,34],"angelsteg":[214,174,54],"pony":[84,263,74],"kutsche":[256,98,54],"wikinger":[420,84,54],"baellebad":[252,84,42],"ausguck":[118,64,67],"krokodil":[252,148,54],"marienkaefer":[140,84,35],"schmetterling":[156,240,33],"piratenschiff":[252,138,105],"zugabteil":[228,84,61],"buckelpiste":[265,84,42],"schatzinsel":[379,168,28],"torwand":[244,332,84],"basketball":[156,216,70],"minigolf":[385,130,84],"elefant":[223,125,49],"hundehuette":[172,168,80],"puppentheater":[94,114,65],"grosserparcours":[366,242,84],"tunnelrunde":[303,232,77],"burggraben":[234,219,84],"drachenruecken":[340,128,42],"lava":[284,240,28],"rutschparcours":[262,197,84],"dschungel":[283,228,84],"kletterhalle":[188,142,42],"krabbelstrasse":[309,184,14],"duell":[380,168,42],"trampolinparcours":[270,203,84],"megaparcours":[437,318,84]};
