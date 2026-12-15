// Original closed-region illustrations. Coordinates are in a 900 × 680 artboard.
export const W=900, H=680;
const C={coral:'#ff7486',pink:'#fa9ecc',purple:'#ab89f4',teal:'#62d5c0',blue:'#7bc8fa',gold:'#ffd468',green:'#a0db7c',brown:'#ae724b',skin:'#ffd0ab',cream:'#fff2bf'};
const shape=(name,d,color=C.teal)=>({name,d,color});
const line=(d,width=3.5)=>({d,ink:true,width});
const solid=(d,color='#34324c')=>({d,ink:true,solid:color});
export const ellipse=(x,y,rx,ry=rx)=>`M ${x-rx} ${y} a ${rx} ${ry} 0 1 0 ${rx*2} 0 a ${rx} ${ry} 0 1 0 ${-rx*2} 0 Z`;
const E=(name,x,y,rx,ry,color)=>shape(name,ellipse(x,y,rx,ry),color);
const star=(x,y,r=28)=>Array.from({length:10},(_,i)=>{let a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;return `${i?'L':'M'} ${(x+Math.cos(a)*rr).toFixed(1)} ${(y+Math.sin(a)*rr).toFixed(1)}`}).join(' ')+' Z';
const at=(x,y,s,parts)=>parts.map(p=>({...p,m:[s,0,0,s,x,y]}));
function eyes(x,y,gap=37,r=7){return [solid(ellipse(x-gap/2,y,r,r*1.25)),solid(ellipse(x+gap/2,y,r,r*1.25)),solid(ellipse(x-gap/2+2,y-3,2.2),'white'),solid(ellipse(x+gap/2+2,y-3,2.2),'white')];}
function girl(who='Layla',pose='wave'){
 const layla=who==='Layla',dress=layla?C.teal:C.coral;
 return [
  shape(who,'M -42 165 Q -64 186 -71 226 Q -74 240 -58 242 Q -45 241 -39 214 L -20 190 Z',C.skin),
  shape(who,pose==='wave'?'M 35 171 Q 61 162 72 131 L 75 108 Q 69 97 76 91 Q 82 88 87 105 Q 93 87 99 91 Q 103 97 96 113 Q 109 105 113 112 Q 114 118 99 125 Q 100 174 65 197 L 37 195 Z':'M 38 169 Q 65 186 76 218 Q 86 231 76 239 Q 62 248 53 225 L 28 196 Z',C.skin),
  shape(who,'M -37 281 L -39 321 Q -24 337 -10 322 L -6 281 Z',C.skin),
  shape(who,'M 8 281 L 13 321 Q 28 333 40 320 L 35 279 Z',C.skin),
  shape(who,'M -41 313 Q -61 324 -49 339 L -6 339 Q 2 329 -10 314 Z',C.purple),
  shape(who,'M 11 313 Q 3 328 14 338 L 57 338 Q 66 323 40 313 Z',C.gold),
  shape(who,'M -37 155 Q -56 157 -61 182 L -38 196 L -33 228 L 36 228 L 42 196 L 65 181 Q 52 154 34 155 Z',layla?C.purple:C.cream),
  shape(who,'M -28 157 L -11 158 L -10 187 L 12 187 L 13 158 L 30 157 L 34 219 Q 54 252 44 283 L 4 283 L 0 255 L -4 283 L -45 283 Q -48 249 -33 219 Z',dress),
  E(who,0,210,15,14,C.gold),line('M -23 237 Q 0 252 24 237 M -18 328 L -35 328 M 22 327 L 42 327',2.7),
  shape(who,'M -18 130 L -18 161 Q 0 181 20 160 L 20 128 Z',C.skin),
  E(who,-55,91,13,19,C.skin),E(who,55,91,13,19,C.skin),
  shape(who,'M -54 78 C -60 27 54 19 55 79 L 52 115 Q 41 150 0 153 Q -41 149 -52 116 Z',C.skin),
  shape(who,layla?'M -56 101 Q -80 79 -63 61 Q -77 37 -47 28 Q -51 3 -23 10 Q -7 -14 11 6 Q 44 -8 46 19 Q 78 17 68 46 Q 83 59 61 92 L 48 79 Q 45 54 25 49 Q 10 69 -13 56 Q -25 81 -48 72 Z':'M -55 103 Q -79 99 -67 79 Q -86 65 -67 49 Q -81 29 -56 24 Q -57 0 -34 9 Q -22 -13 -4 2 Q 11 -16 25 4 Q 50 -10 53 14 Q 79 10 73 36 Q 91 49 72 64 Q 87 89 59 102 L 48 74 Q 32 82 25 61 Q 5 78 -9 60 Q -32 81 -46 67 Z',C.brown),
  line(layla?'M -37 40 C -56 21 -20 13 -21 34 Q -17 51 -36 55 M -3 26 C -21 5 17 -2 15 18 Q 18 32 3 39 M 28 30 C 21 8 57 14 46 35 Q 44 48 33 47 M -48 63 Q -60 50 -48 42 M 51 62 Q 65 49 54 42':'M -50 45 C -68 28 -39 19 -35 32 Q -32 46 -47 48 M -23 27 C -42 6 -10 0 -7 16 Q -3 30 -20 32 M 8 18 C -6 -4 25 -8 27 9 Q 32 24 14 27 M 42 33 C 24 14 59 5 61 27 Q 63 42 45 46 M -56 75 Q -67 57 -52 54 M -28 60 Q -44 43 -28 40 M -4 49 Q -16 32 -1 30 M 27 56 Q 12 39 28 36 M 55 74 Q 43 56 60 52',2.8),
  ...eyes(0,103,38,6),line('M -27 94 L -31 90 M 28 94 L 32 90 M -8 119 Q 0 125 8 119 M -18 132 Q 0 147 18 131',3),
  E(who,-32,119,9,5,'#ffabb5'),E(who,32,119,9,5,'#ffabb5'),
  ...(layla?[shape(who,'M -44 30 Q -60 13 -64 31 Q -64 43 -48 42 Q -37 54 -30 43 Q -23 27 -44 30 Z',C.gold)]:[shape(who,star(45,28,16),C.purple)])
 ];
}
function cloud(x,y,s=.8){return at(x,y,s,[shape('Cloud','M -65 20 Q -93 18 -88 -5 Q -86 -28 -61 -26 Q -64 -60 -31 -63 Q -7 -66 2 -44 Q 29 -62 44 -38 Q 76 -41 80 -13 Q 106 7 81 24 Z','#d9efff')]);}
function sun(x=761,y=103){const rays=Array.from({length:24},(_,i)=>{let a=i*Math.PI/12,r=i%2?42:58;return `${i?'L':'M'} ${x+Math.sin(a)*r} ${y+Math.cos(a)*r}`;}).join(' ')+' Z';return [shape('Sun',rays,C.gold),E('Sun',x,y,34,34,C.gold),...eyes(x,y-2,23,3.5),line(`M ${x-10} ${y+11} Q ${x} ${y+21} ${x+11} ${y+11}`,2.8)];}
function ground(theme){return [shape(theme==='ocean'?'Sand':'Grass','M 38 555 Q 190 515 359 554 Q 565 518 861 556 L 861 640 L 38 640 Z',theme==='ocean'?C.cream:C.green),line('M 110 596 Q 114 582 120 596 Q 125 578 132 595 M 729 609 Q 735 595 741 608 Q 747 590 752 607',2.5)];}
function leaf(x,y,s=1){return at(x,y,s,[shape('Leaf','M 0 30 Q -44 -4 -30 -46 Q 23 -44 25 -6 Q 24 16 0 30 Z',C.green),line('M 0 26 L -13 -24',2.5)]);}
function flower(x,y,s=1){return at(x,y,s,[shape('Flower','M -5 8 L 5 8 L 6 103 L -6 103 Z',C.green),shape('Leaf','M 2 72 Q 8 31 39 43 Q 32 74 2 72 Z',C.green),...Array.from({length:6},(_,i)=>{let a=i*Math.PI/3;return E('Flower',Math.sin(a)*26,Math.cos(a)*26,18,22,C.pink)}),E('Flower',0,0,18,18,C.gold)]);}
function elephant(){return [
 shape('Elephant','M -111 38 L -100 151 Q -78 167 -54 150 L -47 73 L 42 72 L 46 151 Q 69 167 92 149 L 103 23 Z','#91b5fa'),
 shape('Elephant','M -123 -33 Q -196 -4 -177 54 Q -155 81 -142 57 Q -173 43 -154 13 L -110 0 Z','#91b5fa'),
 shape('Elephant','M -126 -40 C -143 -132 58 -157 100 -75 Q 135 -58 135 -7 Q 143 47 90 73 Q 24 96 -70 73 Q -122 62 -126 -40 Z','#91b5fa'),
 shape('Elephant','M 74 -65 Q 100 -141 152 -105 Q 190 -66 157 -10 Q 173 8 198 -11 Q 218 -2 209 20 Q 180 59 143 44 Q 116 26 119 -9 L 115 -31 Z','#91b5fa'),
 shape('Elephant','M 51 -74 Q 15 -133 -24 -89 Q -57 -42 -12 8 Q 31 40 58 -7 Q 76 -39 51 -74 Z',C.purple),
 solid(ellipse(135,-68,6,8)),solid(ellipse(137,-71,2),'white'),line('M 157 -40 Q 174 -32 183 -40 M -91 142 L -91 153 M -76 142 L -76 155 M 58 142 L 58 155 M 74 142 L 74 155',3),
 shape('Elephant','M 123 -12 Q 113 7 129 17 Q 142 21 150 9 Q 130 12 131 -3 Z',C.cream)
 ];}
function giraffe(){return [
 shape('Giraffe','M -94 42 L -91 161 L -66 161 L -56 56 L 31 58 L 36 161 L 61 161 L 78 33 Z',C.gold),
 shape('Giraffe','M 49 24 L 43 -139 L 87 -151 L 99 45 Q 71 95 -44 78 Q -95 74 -103 32 Q -118 -35 -38 -40 Q 14 -46 49 24 Z',C.gold),
 shape('Giraffe','M 48 -147 Q 20 -160 29 -183 Q 45 -195 61 -176 L 77 -180 Q 88 -206 104 -197 Q 119 -181 97 -165 Q 141 -166 143 -139 Q 153 -112 122 -107 L 76 -113 Q 46 -121 48 -147 Z',C.gold),
 shape('Giraffe','M 63 -177 L 57 -205 L 67 -209 L 75 -178 Z',C.brown),E('Giraffe',60,-210,9,8,C.brown),
 E('Giraffe',-56,12,19,23,C.brown),E('Giraffe',-1,46,16,20,C.brown),E('Giraffe',68,-62,13,23,C.brown),E('Giraffe',64,-117,10,15,C.brown),
 solid(ellipse(96,-150,5,7)),line('M 117 -128 Q 127 -120 136 -129 M -90 151 L -67 151 M 37 151 L 62 151',3),
 shape('Giraffe','M -99 15 Q -144 -10 -143 28 L -131 38 Q -134 6 -102 30 Z',C.brown)
 ];}
function lion(){return [
 shape('Lion','M 69 35 Q 154 10 136 -51 Q 112 -77 111 -47 Q 133 1 60 9 Z',C.gold),E('Lion',17,61,94,73,C.gold),
 shape('Lion','M -29 60 L -37 143 Q -29 160 4 151 L 14 70 Z',C.gold),shape('Lion','M 52 62 L 58 145 Q 76 158 96 146 L 83 65 Z',C.gold),
 shape('Lion','M -84 -130 Q -55 -169 -25 -149 Q 15 -174 43 -145 Q 85 -144 86 -106 Q 125 -75 96 -40 Q 106 1 68 18 Q 41 51 4 27 Q -38 47 -54 13 Q -95 9 -93 -24 Q -128 -49 -100 -84 Q -116 -110 -84 -130 Z',C.brown),
 E('Lion',-60,-107,20,21,C.gold),E('Lion',52,-105,20,21,C.gold),E('Lion',-5,-64,69,70,C.gold),...eyes(-5,-73,44,7),E('Lion',-24,-38,24,21,C.cream),E('Lion',17,-38,24,21,C.cream),
 solid('M -15 -50 Q -4 -61 7 -50 L -4 -39 Z'),line('M -4 -39 L -4 -29 M -4 -29 Q -17 -17 -29 -31 M -4 -29 Q 12 -17 24 -31 M -26 142 L -26 153 M -13 143 L -13 153 M 68 141 L 68 151 M 81 140 L 81 151',3)
 ];}
function monkey(){return [
 shape('Monkey','M 58 57 Q 163 83 167 -21 Q 166 -93 113 -68 Q 96 -47 120 -34 Q 145 -68 143 -15 Q 141 54 69 28 Z',C.brown),
 E('Monkey',0,46,72,91,C.brown),E('Monkey',0,49,47,65,C.cream),
 shape('Monkey','M -49 23 Q -109 29 -123 86 Q -129 112 -103 108 Q -86 65 -39 65 Z',C.brown),
 shape('Monkey','M 44 16 Q 99 -10 96 -61 Q 118 -87 126 -64 Q 135 -8 64 52 Z',C.brown),
 E('Monkey',-74,-85,31,35,C.brown),E('Monkey',74,-85,31,35,C.brown),E('Monkey',0,-87,80,77,C.brown),
 shape('Monkey','M 0 -111 Q -40 -153 -53 -109 Q -76 -65 -41 -36 Q 0 -8 42 -36 Q 78 -72 52 -111 Q 29 -146 0 -111 Z',C.cream),...eyes(0,-91,44,7),line('M -22 -56 Q 0 -29 23 -56',4),
 shape('Monkey','M -53 110 Q -94 132 -74 152 L -15 150 L -11 118 Z',C.brown),shape('Monkey','M 13 114 L 18 150 L 77 151 Q 93 125 52 110 Z',C.brown),
 shape('Banana','M 104 -73 Q 165 -83 159 -133 Q 188 -86 151 -55 Q 118 -38 104 -73 Z',C.gold)
 ];}
function butterfly(){return [
 shape('Butterfly','M -8 -13 Q -80 -176 -160 -115 Q -228 -27 -111 18 Q -201 86 -123 129 Q -52 164 -6 36 Z',C.pink),
 shape('Butterfly','M 8 -13 Q 80 -176 160 -115 Q 228 -27 111 18 Q 201 86 123 129 Q 52 164 6 36 Z',C.purple),
 E('Butterfly',-100,-60,36,40,C.gold),E('Butterfly',100,-60,36,40,C.teal),E('Butterfly',-83,78,28,25,C.teal),E('Butterfly',83,78,28,25,C.pink),
 E('Butterfly',0,16,19,83,C.gold),E('Butterfly',0,-65,29,29,C.gold),...eyes(0,-68,19,4),line('M -9 -52 Q 0 -42 9 -52 M -12 -90 Q -51 -148 -57 -115 M 12 -90 Q 51 -148 57 -115',3.5)
 ];}
function apple(){return [
 shape('Apple','M -4 -89 Q -30 -162 -84 -141 Q -65 -77 -4 -89 Z',C.green),shape('Apple','M -8 -69 Q -7 -118 10 -146 L 24 -137 Q 2 -109 10 -65 Z',C.brown),
 shape('Apple','M 0 -74 C -132 -148 -183 -19 -123 83 Q -66 173 0 137 Q 69 172 125 83 C 187 -29 123 -145 0 -74 Z',C.coral),
 shape('Apple','M -93 -22 Q -115 2 -99 42 Q -86 55 -79 40 Q -93 9 -76 -12 Z','#ffb8bf'),...eyes(0,14,53,8),line('M -22 57 Q 0 80 23 57',4)
 ];}
function bee(){return [
 E('Bee',-38,-70,45,72,'#d9efff'),E('Bee',49,-69,45,72,'#d9efff'),
 shape('Bee','M -126 6 L -168 24 L -128 41 Z',C.gold),E('Bee',-15,22,116,73,C.gold),
 shape('Bee','M -71 -42 Q -90 22 -64 85 L -29 94 Q -55 19 -36 -50 Z',C.brown),shape('Bee','M -9 -50 Q -24 29 0 95 L 36 87 Q 15 26 26 -45 Z',C.brown),
 E('Bee',95,0,62,64,C.gold),...eyes(101,-8,34,6),line('M 91 21 Q 106 36 123 18 M 65 -52 Q 35 -102 45 -110 M 116 -57 Q 133 -104 149 -98 M -63 83 L -76 119 M -5 96 L -9 127 M 46 85 L 59 116',3.5)
 ];}
function bigFlower(){return [
 shape('Flower','M -9 0 L 10 0 L 11 181 L -11 181 Z',C.green),shape('Leaf','M 4 121 Q 33 52 91 77 Q 82 135 4 145 Z',C.green),shape('Leaf','M -3 91 Q -33 24 -89 61 Q -78 112 -3 115 Z',C.green),
 ...Array.from({length:8},(_,i)=>{let a=i*Math.PI/4;return E('Flower',Math.sin(a)*67,Math.cos(a)*67-42,36,45,i%2?C.pink:C.purple)}),E('Flower',0,-42,50,50,C.gold),...eyes(0,-48,31,5),line('M -18 -22 Q 0 -4 18 -22',3.5)
 ];}
function turtle(){return [
 shape('Turtle','M -83 46 Q -132 63 -123 93 Q -87 120 -49 74 Z',C.green),shape('Turtle','M 37 57 Q 64 111 97 98 Q 123 75 71 38 Z',C.green),
 shape('Turtle','M -104 -3 L -147 -6 L -114 25 Z',C.green),
 shape('Turtle','M -118 29 Q -118 -111 -13 -118 Q 91 -118 103 27 Q 6 69 -118 29 Z',C.teal),
 shape('Turtle','M -34 -111 L 15 -111 L 48 -58 L 16 -7 L -39 -7 L -70 -59 Z',C.green),line('M -70 -59 L -105 -70 M 48 -58 L 85 -70 M -39 -7 L -55 44 M 16 -7 L 35 44',4),
 E('Turtle',124,7,57,46,C.green),solid(ellipse(143,-2,6,7)),line('M 151 27 Q 167 33 174 20',3),E('Turtle',161,12,8,5,C.pink)
 ];}
function fish(){return [
 shape('Fish','M -100 3 L -178 -74 Q -161 -1 -180 83 L -101 41 Z',C.coral),
 shape('Fish','M -50 -54 Q -48 -127 22 -134 L 57 -68 Z',C.gold),shape('Fish','M -26 71 Q 4 127 58 117 L 52 62 Z',C.gold),
 shape('Fish','M -119 15 Q -49 -124 93 -67 Q 152 -41 164 12 Q 147 74 76 91 Q -53 125 -119 15 Z',C.gold),
 shape('Fish','M -51 -55 Q -22 11 -47 84 L -12 94 Q 19 12 -15 -77 Z',C.coral),shape('Fish','M 21 -83 Q 54 -2 27 94 L 61 93 Q 92 8 57 -80 Z',C.coral),
 E('Fish',113,-8,18,23,'#ffffff'),solid(ellipse(118,-9,9,12)),line('M 149 29 L 162 24 M 85 48 Q 59 70 49 40 Q 61 8 86 21 Z',3),
 E('Bubble',174,-103,19,19,'#b8e9ff'),E('Bubble',211,-155,11,11,'#b8e9ff'),E('Bubble',-158,-127,13,13,'#b8e9ff')
 ];}
function dolphin(){return [
 shape('Dolphin','M -51 -32 Q -94 -113 -45 -150 L -15 -79 Z',C.blue),
 shape('Dolphin','M -160 33 Q -76 -115 56 -70 Q 104 -54 125 -15 L 192 2 Q 207 21 181 28 L 117 21 Q 56 103 -65 77 Q -124 67 -161 76 Q -178 133 -224 115 Q -239 86 -198 58 Q -240 44 -228 12 Q -193 -6 -160 33 Z',C.blue),
 shape('Dolphin','M -89 49 Q 1 76 82 29 Q 28 105 -65 77 Z','#c4e9ff'),shape('Dolphin','M 7 25 Q 31 83 -6 115 Q -35 86 -39 47 Z',C.blue),
 solid(ellipse(100,-13,7,9)),solid(ellipse(102,-16,2),'white'),line('M 139 25 Q 126 37 114 31',3.5)
 ];}
function boat(){return [
 shape('Sailboat','M -8 -168 L 3 -168 L 3 60 L -8 60 Z',C.brown),
 shape('Sailboat','M -22 -155 L -22 16 L -171 16 Z',C.coral),shape('Sailboat','M 14 -134 Q 84 -64 124 16 L 14 16 Z',C.gold),
 shape('Sailboat','M -174 48 L 169 48 Q 131 142 30 142 L -59 142 Q -137 130 -174 48 Z',C.teal),
 shape('Sailboat','M -145 92 L 144 92 Q 136 104 127 111 L -132 111 Z',C.purple),E('Sailboat',-63,69,11,11,C.cream),E('Sailboat',0,69,11,11,C.cream),E('Sailboat',63,69,11,11,C.cream),
 shape('Flag','M 4 -168 L 74 -150 L 4 -131 Z',C.pink)
 ];}
function rocket(){return [
 shape('Rocket','M -56 37 Q -138 58 -121 130 L -61 107 Z',C.coral),shape('Rocket','M 57 37 Q 138 58 121 130 L 61 107 Z',C.coral),
 shape('Rocket','M -35 117 Q -69 174 0 220 Q 66 171 35 117 Z',C.gold),shape('Rocket','M -18 119 Q -37 161 0 186 Q 38 159 18 119 Z',C.coral),
 shape('Rocket','M 0 -174 Q -96 -102 -64 117 L 64 117 Q 96 -102 0 -174 Z',C.purple),shape('Rocket','M 0 -174 Q -41 -141 -57 -87 L 57 -87 Q 41 -140 0 -174 Z',C.coral),
 E('Rocket',0,-26,40,40,C.gold),E('Rocket',0,-26,29,29,C.blue),shape('Rocket','M -64 80 L 64 80 L 64 117 L -64 117 Z',C.teal),line('M -13 -39 L 10 -21 M 3 -44 L 18 -33',4)
 ];}
function unicorn(){return [
 shape('Unicorn','M -92 22 Q -150 -51 -171 -12 Q -184 20 -137 60 Q -130 86 -101 74 Z',C.pink),
 shape('Unicorn','M -87 36 L -81 149 L -52 149 L -35 60 L 43 59 L 50 148 L 80 148 L 85 24 Z','#efe2ff'),
 shape('Unicorn','M -99 20 Q -101 -48 -29 -41 L 21 -32 Q 19 -111 57 -131 Q 95 -163 127 -122 L 152 -91 Q 172 -62 148 -42 L 89 -43 L 85 30 Q 57 95 -39 76 Q -97 75 -99 20 Z','#efe2ff'),
 shape('Unicorn','M 70 -137 L 83 -210 L 105 -142 Z',C.gold),shape('Unicorn','M 44 -123 Q 8 -140 10 -87 Q -32 -58 9 -30 Q -19 3 20 21 L 43 -23 Q 28 -52 56 -78 Z',C.purple),
 shape('Unicorn','M 104 -142 L 102 -175 Q 139 -166 128 -136 Z',C.pink),solid(ellipse(117,-104,6,8)),line('M 142 -66 Q 151 -60 156 -70 M -78 134 L -54 134 M 52 133 L 79 133',3),
 shape('Star',star(-29,10,24),C.gold)
 ];}
function castle(){return [
 shape('Castle','M -151 -84 L -88 -84 L -88 157 L -151 157 Z',C.purple),shape('Castle','M 87 -84 L 151 -84 L 151 157 L 87 157 Z',C.purple),
 shape('Castle','M -92 -39 L 92 -39 L 92 157 L -92 157 Z',C.pink),shape('Castle','M -55 -39 L -55 -133 L 55 -133 L 55 -39 Z',C.purple),
 shape('Castle','M -174 -84 L -120 -174 L -65 -84 Z',C.coral),shape('Castle','M 65 -84 L 120 -174 L 174 -84 Z',C.coral),shape('Castle','M -77 -133 L 0 -229 L 77 -133 Z',C.teal),
 shape('Door','M -35 157 L -35 88 Q 0 40 35 88 L 35 157 Z',C.gold),line('M 0 77 L 0 157',3),E('Door',11,118,4,4,C.brown),
 shape('Window','M -135 -24 Q -120 -50 -105 -24 L -105 6 L -135 6 Z',C.blue),shape('Window','M 105 -24 Q 120 -50 135 -24 L 135 6 L 105 6 Z',C.blue),E('Window',0,-84,20,22,C.gold),
 shape('Flag','M 2 -227 L 2 -280 L 59 -263 L 2 -245 Z',C.gold),line('M -75 24 L -37 24 M 38 24 L 75 24 M -77 61 L -50 61 M 51 61 L 77 61 M -151 94 L -88 94 M 88 94 L 151 94',3)
 ];}
function rainbow(){const p=[];const cols=[C.coral,C.gold,C.green,C.teal,C.blue,C.purple];for(let i=0;i<6;i++){let r=193-i*23,ri=r-23;p.push(shape('Rainbow',`M ${-r} 70 A ${r} ${r} 0 0 1 ${r} 70 L ${ri} 70 A ${ri} ${ri} 0 0 0 ${-ri} 70 Z`,cols[i]));}return [...p,...cloud(-163,75,.65),...cloud(163,75,.65)];}
const heroBuilders={elephant,giraffe,lion,monkey,butterfly,apple,flower:bigFlower,bee,dolphin,turtle,fish,sailboat:boat,rocket,unicorn,castle,rainbow};
export const ALBUMS=[
 {id:'safari',title:'Safari Friends',tag:'A little wild. A lot of color.',color:'#f7bd4a',tint:'#fff2ce',icon:'sun',track:'safari',words:'Elephant · Giraffe · Lion · Monkey'},
 {id:'garden',title:'Garden Party',tag:'Tiny wonders, big imaginations.',color:'#eb739f',tint:'#ffe3ed',icon:'flower',track:'garden',words:'Butterfly · Apple · Flower · Bee'},
 {id:'ocean',title:'Ocean Wonders',tag:'Make a splash of your own.',color:'#36b9c3',tint:'#d6f4f1',icon:'wave',track:'ocean',words:'Dolphin · Turtle · Fish · Sailboat'},
 {id:'dream',title:'Dreamland',tag:'Where every color is possible.',color:'#9c83ed',tint:'#ede5ff',icon:'star',track:'dream',words:'Rocket · Unicorn · Castle · Rainbow'}
];
const specs=[
 ['elephant','Elephant','A very big friend','safari','both',1,1],['giraffe','Giraffe','Hello, up there!','safari','Layla',1.04,2],['lion','Lion','The sunshine king','safari','Layali',1.1,2],['monkey','Monkey','Banana besties','safari','both',.98,3],
 ['butterfly','Butterfly','Wings of wonder','garden','Layla',1.04,2],['apple','Apple','One sweet afternoon','garden','Layali',1.03,1],['flower','Flower','Ready, steady, bloom!','garden','both',1.01,2],['bee','Bee','A buzzy little picnic','garden','both',1,3],
 ['dolphin','Dolphin','Ocean best friends','ocean','both',.96,2],['turtle','Turtle','Take it slow','ocean','Layla',1.12,2],['fish','Fish','A splash of happy','ocean','Layali',.98,1],['sailboat','Sailboat','Little sea explorers','ocean','both',1,3],
 ['rocket','Rocket','Our colorful universe','dream','both',.85,2],['unicorn','Unicorn','A little bit of magic','dream','Layali',1,3],['castle','Castle','A castle full of dreams','dream','Layla',.9,3],['rainbow','Rainbow','Better together','dream','both',1,1]
];
export const PAGES=specs.map(([id,word,title,album,cast,scale,detail])=>{
 let parts=[];
 if(album==='dream' && id!=='rainbow'){
  parts.push(E('Moon',121,112,47,47,C.gold),E('Moon',103,95,9,10,C.cream),E('Moon',136,127,13,12,C.cream),E('Moon',139,88,5,5,C.cream));
  for(const [x,y,r]of [[241,70,17],[688,93,22],[791,207,14],[387,79,14]])parts.push(shape('Star',star(x,y,r),C.gold));
 }else{parts.push(...sun());parts.push(...cloud(203,107,.67),...cloud(539,87,.48));}
 parts.push(...ground(album));
 if(album==='ocean')parts.push(shape('Wave','M 41 512 Q 96 489 150 513 T 260 513 T 370 513 T 480 513 T 590 513 T 700 513 T 859 513 L 859 570 Q 790 545 710 568 T 550 568 T 390 568 T 230 568 T 41 566 Z','#8edfe8'));
 if(cast==='both'){
  parts.push(...at(145,310,.82,girl('Layla')),...at(760,310,.82,girl('Layali','down')));
  parts.push(...at(id==='dolphin'?474:460,id==='giraffe'?365:390,scale,heroBuilders[id]()));
 }else{
  parts.push(...at(198,286,.88,girl(cast)),...at(571,id==='castle'?382:393,scale,heroBuilders[id]()));
 }
 if(album==='garden')parts.push(...flower(378,579,.49),...leaf(805,567,.6));
 else if(album==='safari')parts.push(...leaf(80,580,.65),...flower(815,582,.45));
 else if(album==='ocean'){
  parts.push(shape('Shell','M 369 606 Q 339 584 359 568 Q 364 544 380 557 Q 399 541 404 565 Q 423 580 396 606 Z',C.pink),line('M 380 599 L 366 567 M 384 599 L 382 561 M 388 599 L 400 570',2.5));
 }else parts.push(shape('Star',star(80,554,21),C.gold),shape('Star',star(815,553,22),C.pink));
 const count={};parts=parts.map(p=>{const key=(p.name||'ink').toLowerCase();count[key]=(count[key]||0)+1;return {...p,id:`${id}-${key}-${count[key]}`};});
 return {id,word,title,album,cast,detail,parts};
});
export const FREE_PAGE={id:'free',word:'Imagination',title:'Your little masterpiece',album:'dream',cast:'both',detail:0,parts:[shape('Paper','M 36 36 H 864 V 644 H 36 Z','#ffffff')].map((p,i)=>({...p,id:`free-${i}`}))};
export const ALL_PAGES=[...PAGES,FREE_PAGE];
export const COLORS=[
 ['Coral','#ff617d'],['Pink','#ff9dcb'],['Red','#ec3f43'],['Orange','#ff9c3d'],['Yellow','#ffda4c'],['Cream','#ffedb9'],
 ['Lime','#b5de58'],['Green','#48bc77'],['Mint','#77dfc6'],['Teal','#2cb8b4'],['Blue','#57b9ef'],['Navy','#4263bd'],
 ['Lavender','#b8a0ef'],['Purple','#8a5acd'],['Brown','#a97450'],['Peach','#ffd0ab'],['Gray','#a4acbd'],['White','#ffffff']
].map(([name,hex])=>({name,hex}));
export function pageById(id){return ALL_PAGES.find(p=>p.id===id)||PAGES[0];}
export function thumbnail(page,colored=true){
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect width="900" height="680" rx="25" fill="white"/>${page.parts.map(p=>`<path d="${esc(p.d)}" ${p.m?`transform="matrix(${p.m.join(' ')})"`:''} fill="${p.ink?(p.solid||'none'):(colored?p.color:'#fff')}" stroke="${p.solid?'none':'#39314d'}" stroke-width="${p.width||3.3}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;
}
