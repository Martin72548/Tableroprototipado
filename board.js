const $ = id => document.getElementById(id);
const view = $('view'), world = $('world');
const navy = '#0c1729', blue = '#15324b', cream = '#fff8f1', orange = '#ff976d', pale = '#e4ebf3', mint = '#97e0d5', sky = '#a6c7fb', white = '#ffffff';
const initial = {items: [], edges: []};
const add = (type,x,y,w,h,text='',fill=white,ink='#172638') => {
  const item = {id:crypto.randomUUID(),type,x,y,w,h,text,fill,ink};
  initial.items.push(item);
  return item.id;
};
const panel = (x,y,w,h,t='',fill=cream,ink='#172638') => add('panel',x,y,w,h,t,fill,ink);
const box = (x,y,w,h,t='',fill=white,ink='#172638') => add('box',x,y,w,h,t,fill,ink);
const frame = (x,y,w,h,fill=cream) => add('frame',x,y,w,h,'',fill);
const bar = (x,y,w,h,t='',fill=navy) => box(x,y,w,h,t,fill,fill===navy||fill===blue?white:'#172638');

panel(155,28,228,145,'Proyecto',navy,white);
bar(170, 70,198,31,'Escriban acá el nombre de su proyecto',blue);
bar(170,120,198,23,'Integrantes del equipo',blue);

panel(410,28,490,275,'FICHA PEDAGÓGICA');
box(418,54,475,17,'Lo fundamental de la propuesta: qué enseñar, a quién y para qué.',cream);
const columns = [
  ['Contenido y propósito','🔍','Situación actual'],
  ['Objetivos de aprendizaje','📝','Situación deseada'],
  ['Perfil del estudiante','🧰','Para quién'],
  ['Desafío inmersivo','🚀','Cómo se atraviesa la brecha'],
  ['Lo que vemos','🗂','Diseño visual']
];
columns.forEach(([title,icon,label],i) => {
  const x=418+i*96;
  bar(x,73,93,24,title);
  box(x,97,93,179,icon+'\n\nEscribí aquí');
  bar(x,276,93,20,label,orange);
});

panel(1130,28,110,275,'Cómo usarla\n\nEditá los textos y uní las formas para representar el recorrido.',navy,white);
panel(1256,28,505,275,'Flujo de navegación');
const node = (type,x,y,w,h,t,c) => add(type,x,y,w,h,t,c);
const flow = [
  node('terminal',1325,80,67,25,'Inicio',orange),
  node('action',1435,80,94,29,'Explorar',mint),
  node('action',1295,142,108,30,'Acción',mint),
  node('decision',1440,130,77,58,'¿Decisión?','#ffe390'),
  node('decision',1540,130,77,58,'¿Decisión?','#ffe390'),
  node('box',1640,145,81,27,'Pantalla',mint),
  node('data',1308,217,71,44,'Base de datos','#c5d6e5'),
  node('box',1434,228,83,27,'Pregunta',sky),
  node('box',1540,228,77,27,'Pantalla',mint),
  node('terminal',1640,228,74,27,'Fin',orange)
];
[[0,1],[1,3],[3,2],[3,4],[4,5],[2,6],[7,8],[4,8],[8,9],[5,9]].forEach(([a,b])=>initial.edges.push([flow[a],flow[b]]));
frame(1778,28,83,275);
[['terminal','Inicio / fin',orange],['action','Acción',mint],['decision','Decisión','#ffe390'],['data','Datos','#c5d6e5'],['box','Proceso',sky],['box','Pantalla',mint]].forEach(([type,label,c],i)=>node(type,1784,41+i*42,71,type==='decision'?39:28,label,c));

panel(22,492,150,111,'Moodboard espacial y narrativo\n\nReuní referencias de ambientes y escenas.',white);
frame(174,492,190,192);
[[242,498],[288,542],[210,586]].forEach(([x,y])=>add('note',x,y,63,42,'Nota',sky));
panel(389,427,185,44,'Moodboard',white);
frame(389,492,545,192,white);
panel(403,506,155,157,'Paleta de colores',navy,orange);
[navy,blue,pale,orange,mint,sky,'#726145','#99714f','#ebd5b4',cream].forEach((fill,i)=>box(411+i%5*28,540+Math.floor(i/5)*49,24,34,'',fill));
panel(573,506,164,157,'Imágenes de referencia');
panel(750,506,170,165,'Sonidos, ritmos y referencias',navy,orange);
for(let i=0;i<9;i++){
  const col=i%3, row=Math.floor(i/3);
  box(579+col*51,536+row*39,48,36,'',pale);
  box(757+col*52,536+row*42,49,39);
}
add('data',1130,492,134,129,'',blue);
add('data',1130,516,116,119,'',sky);
panel(1175,514,117,105,'Descripción\n\nEscribí aquí.');
bar(1300,532,72,21,'Tarjetas');
for(let i=0;i<5;i++){
  const x=1378+i%4*99,y=531+Math.floor(i/4)*157;
  bar(x,y,93,17,'Escena',orange);
  box(x,y+17,93,90,'',pale);
  bar(x,y+107,93,16,'Descripción');
  box(x,y+123,93,28,'Escribí aquí');
}

const fichaUpdates = [
  [
    155,
    28,
    "Proyecto",
    "MÓDULO 4 · PROTOTIPADO INMERSIVO · TRABAJO FINAL"
  ],
  [
    170,
    70,
    "Escriban acá el nombre de su proyecto",
    "El prisionero del castillo. Una aventura del caballero del cisne (2)"
  ],
  [
    170,
    120,
    "Integrantes del equipo",
    "Martín Barrangou"
  ],
  [
    418,
    54,
    "Lo fundamental de la propuesta: qué enseñar, a quién y para qué.",
    "La fundamentación de la propuesta: qué enseñar, a quién y para qué."
  ],
  [
    418,
    73,
    "Contenido y propósito",
    "Contenido y problema"
  ],
  [
    706,
    73,
    "Desafío inmersivo",
    "Elección tecnológica"
  ],
  [
    802,
    73,
    "Lo que vemos",
    "Lo que retomo"
  ],
  [
    706,
    276,
    "Cómo se atraviesa la brecha",
    "Cómo cerramos la brecha"
  ],
  [
    802,
    276,
    "Diseño visual",
    "De dónde venimos"
  ],
  [
    418,
    97,
    "🔍\n\nEscribí aquí",
    "🔍\n\nElementos de codicología · Cantar de gesta (El cantar de Rolando) · Lírica profana (trovadores) · Novela cortés · Lengua francesa (comprensión lectora, comprensión auditiva y práctica del oral situado). Cuesta acercar a los estudiantes a los contenidos relacionados con sociedades, ideas, comportamientos y modos de expresión que deben tratar de comprender sin juzgar desde su posición de sujetos del siglo XXI. Es necesario poder profundizar el conocimiento de la lengua en la que se dicta la materia y la del corpus literario (francés), y para la comunicación y el intercambio dentro del aula. Otro desafío es el acto de lectura en sí mismo: lograr mayor motivación para la lectura, comprensión y análisis de textos. Ayudar a que interioricen informaciones que aparecen en principio desconectadas de su cotidianeidad."
  ],
  [
    514,
    97,
    "📝\n\nEscribí aquí",
    "📝\n\n• Relacionar los contenidos estudiados con las pistas para avanzar dentro del castillo. Por ejemplo, identificar distintos tipos de soporte de escritura medievales y materiales de producción, identificar las distintas partes de la página de un manuscrito, reconocer un cantar de gesta y distinguir géneros de la lírica profana a través de sus aspectos formales y temáticos.\n• Saber buscar ayuda dentro de las cápsulas y lograr conectarlas con las pistas.\n• Interactuar y cooperar con otros participantes.\n• Justificar sus tomas de decisiones para convencer a los otros miembros del grupo de tomar una decisión."
  ],
  [
    610,
    97,
    "🧰\n\nEscribí aquí",
    "🧰\n\nEstudiante en formación profesional para ser profesor de francés, asistente al segundo año de la carrera en la materia Literatura francesa I. El estudiante sabe algunas cosas sobre la Edad Media pero ignora qué tan fiables son. Tiene algunas referencias provenientes de textos o películas pero desconectadas de la época histórica real. Piensa que lo que conoce a través de esas manifestaciones culturales son mundos ficticios y no sabe que está inspirado en elementos sacados de la Edad Media (recreaciones y reinterpretaciones de una época histórica puntual)."
  ],
  [
    706,
    97,
    "🚀\n\nEscribí aquí",
    "🚀\n\nDe momento es un Web sim que integra distintos elementos: imágenes 360, audio, video y una narrativa guía. El objetivo a mediano o largo plazo sería hacerlo realidad virtual o si no encuentra encaje, que sirva de modelo para otros trabajos en RV."
  ],
  [
    802,
    97,
    "🗂\n\nEscribí aquí",
    "🗂\n\n¿Qué materiales de los Módulos 1, 2 y 3 y del cuadro de proyecto recuperás para esta ficha? Peguen enlaces o capturas."
  ]
];
function updateFicha(data){
  for(const [x,y,before,after] of fichaUpdates){
    const item=data.items.find(item=>item.x===x && item.y===y && item.text===before);
    if(item)item.text=after;
  }
  const current=data.items.find(item=>item.x===418&&item.y===276&&item.text==='Situación actual');
  if(current)Object.assign(current,{x:345,y:323});
  const additions=[
    [170,56,198,12,'Nombre del proyecto',navy,white],
    [170,106,198,12,'Nombre y apellido',navy,white],
    [680,36,211,16,'Proyecto: El prisionero del castillo · Autor: Martín Barrangou',white,'#172638'],
    [808,150,77,32,'Castillo · pasadizo',pale,'#172638'],
    [808,188,77,32,'Portal Intermundos',pale,'#172638'],
    [808,226,77,32,'Castillo · galería',pale,'#172638']
  ];
  for(const [x,y,w,h,text,fill,ink] of additions){
    data.items.push({id:crypto.randomUUID(),type:'box',x,y,w,h,text,fill,ink});
  }
}

function updateFlow(data){
  const at=(x,y)=>data.items.find(item=>item.x===x&&item.y===y);
  const set=(x,y,before,update)=>{
    const item=at(x,y);
    if(item?.text===before)Object.assign(item,update);
  };
  set(1130,28,'Cómo usarla\n\nEditá los textos y uní las formas para representar el recorrido.',{text:'Cómo usarla',ink:orange});
  set(1435,80,'Explorar',{text:'Escriban acá',fill:'#c6eee9'});
  set(1295,142,'Acción',{text:'Escriban acá',fill:'#c6eee9'});
  set(1640,145,'Pantalla',{text:'Escriban acá'});
  set(1540,228,'Pantalla',{text:'Escriban acá'});
  set(1784,83,'Acción',{fill:'#c6eee9'});
  set(1784,167,'Datos',{text:'Base de datos'});
  set(1784,209,'Proceso',{text:'Pregunta',type:'question'});
  set(1784,251,'Pantalla',{text:'Proceso'});
  set(1434,228,'Pregunta',{type:'question'});
  const start=at(1325,80), firstAction=at(1435,80);
  if(start&&firstAction)data.edges=data.edges.filter(([a,b])=>a!==start.id||b!==firstAction.id);
  data.items.push(
    {id:crypto.randomUUID(),type:'guide',x:1135,y:65,w:100,h:225,text:"Armen el recorrido del estudiante del inicio al cierre. Modifiquen, agreguen o borren formas según su proyecto.\n\n1. Inicio: forma redondeada durazno (orientación, consigna).\n2. Acción: paralelogramo celeste para lo que hace el estudiante (mirar, tocar, elegir, responder).\n3. Decisión: rombo amarillo donde el camino se divide.\n4. Proceso: rectángulo verde agua para escenas y respuestas del entorno (información, sonido, cambio de escena, retroalimentación ante un error).\n5. Base de datos: cilindro cuando se guarda o se recupera información.\n6. Fin: cierren cada camino con la forma durazno.\n\nConsejos\n• Flujo de izquierda a derecha o de arriba hacia abajo.\n• Cada decisión, al menos dos flechas de salida.\n• Usen la leyenda de la derecha.\n• Marquen las señales que orientan la mirada.\n• Retomen las pestañas B y C del Insumo 1.",fill:navy,ink:white},
    {id:crypto.randomUUID(),type:'guide',x:1266,y:58,w:472,h:20,text:"Es el mapa del recorrido del estudiante dentro de la experiencia: por dónde entra, qué escenas atraviesa, qué decisiones puede tomar y cómo responde el entorno. Tiene que entenderse sin que lo expliquen.",fill:cream,ink:blue}
  );
}

function updateMood(data){
  const at=(x,y)=>data.items.find(i=>i.x===x&&i.y===y);
  const update=(x,y,before,props)=>{
    const item=at(x,y);
    if(item?.text===before)Object.assign(item,props);
    return item;
  };
  const add=(type,x,y,w,h,text,fill,ink='#172638')=>{
    const id=crypto.randomUUID();
    data.items.push({id,type,x,y,w,h,text,fill,ink});
    return id;
  };
  update(22,492,'Moodboard espacial y narrativo\n\nReuní referencias de ambientes y escenas.',{text:'Moodboard espacial y narrativo',h:45});
  add('guide',30,541,130,130,'1. Armen su moodboard\nCompleten los espacios con imágenes, colores, sonidos, videos y referencias.\n\n2. Escriban el tono narrativo\nUna o dos frases sobre el clima que buscan y por qué ayuda al aprendizaje.',white);
  update(174,492,'',{h:348});
  const encierro=update(242,498,'Nota',{x:209,y:566,w:42,h:52,text:'ENCIERRO'});
  const peligro=update(288,542,'Nota',{x:302,y:538,w:46,h:52,text:'PELIGRO'});
  const liberacion=update(210,586,'Nota',{x:182,y:704,w:43,h:52,text:'LIBERACIÓN'});
  const investigacion=add('note',266,684,62,52,'INVESTIGACIÓN / DEDUCCIÓN',sky);
  const references=[
    [179,497,43,60,'Castillo de noche',encierro?.id],
    [232,506,60,43,'Pasadizo en penumbra',encierro?.id],
    [257,600,57,62,'Grupo en el castillo',peligro?.id],
    [322,496,37,36,'Antorchas',peligro?.id],
    [319,597,39,56,'Personajes medievales',peligro?.id],
    [180,640,43,51,'Pradera',liberacion?.id],
    [231,714,36,63,'Abrazo',liberacion?.id],
    [182,782,43,50,'Castillo al aire libre',liberacion?.id],
    [271,761,47,45,'Manuscrito en mano',investigacion],
    [331,680,28,44,'Libro abierto',investigacion],
    [322,774,37,56,'Pergamino',investigacion]
  ];
  references.forEach(([x,y,w,h,text,from])=>{
    const to=add('reference',x,y,w,h,text,pale);
    if(from)data.edges.push([from,to]);
  });
  update(403,506,'Paleta de colores',{fill:'#e7e7e7'});
  const palette=[
    ['#141C2B','Azul medianoche'],['#626866','Gris piedra'],['#493226','Roble'],
    ['#713343','Borgoña'],['#48563B','Verde musgo'],['#D88B3D','Ámbar'],
    ['#B69856','Oro viejo'],['#E7D5AF','Marfil'],['#F5F2E8','Blanco margarita']
  ];
  [navy,blue,pale,orange,mint,sky,'#726145','#99714f','#ebd5b4',cream].forEach((fill,i)=>{
    const x=411+i%5*28,y=540+Math.floor(i/5)*49;
    const item=at(x,y);
    if(item?.text!==''||item.fill!==fill)return;
    if(!palette[i]){data.items=data.items.filter(i=>i!==item);data.edges=data.edges.filter(edge=>!edge.includes(item.id));return;}
    const [color,name]=palette[i];
    item.fill=color;
    add('swatch-label',x-2,y+34,28,15,color+'\n'+name,'#e7e7e7');
  });
  add('guide',403,666,339,48,'Tono narrativo: En un castillo del siglo XII, entre pasadizos en penumbra y manuscritos a la luz de las antorchas, cada pista ayuda al prisionero a acceder al estadio de preux chevalier. El misterio de los enigmas les da a los estudiantes un motivo para leer y escuchar en francés atentamente e interpretar referencias a la literatura medieval y poner en común sus hipótesis para resolver los enigmas.',blue,white);
}

function updateReferenceGrids(data){
  const labels=[
    'Sonido ambiente (enlace o descripción)',
    'Voces o narración (enlace o descripción)',
    'Música o efectos (enlace o descripción)',
    'Video de referencia (enlace)',
    'Video de referencia (enlace)',
    'Pieza, película o juego que inspira',
    'Iluminación','Texturas','Estilo: realista, ilustrado o abstracto'
  ];
  for(let i=0;i<labels.length;i++){
    const col=i%3,row=Math.floor(i/3);
    const image=data.items.find(item=>item.type==='box'&&item.x===579+col*51&&item.y===536+row*39&&item.text===''&&item.fill===pale);
    if(image)Object.assign(image,{type:'reference',text:'Imagen de referencia'});
    const media=data.items.find(item=>item.type==='box'&&item.x===757+col*52&&item.y===536+row*42&&item.text===''&&item.fill===white);
    if(media)Object.assign(media,{type:'media-reference',text:labels[i]});
  }
  data.items.push({id:crypto.randomUUID(),type:'guide',x:579,y:656,w:151,h:42,text:'Al lado de cada imagen, una nota breve: “Lo elegí porque…”. Puede ser un espacio real, una pieza, una película o un juego.',fill:cream,ink:blue});
}

function polishLayout(data){
  const place=(x,y,props)=>{
    const item=data.items.find(i=>i.x===x&&i.y===y);
    if(item)Object.assign(item,props);
  };
  place(155,28,{fontSize:11});
  place(170,56,{fontSize:8});
  place(170,70,{fontSize:11});
  place(170,106,{fontSize:8});
  place(170,120,{fontSize:10});
  const moodboard=data.items.find(item=>item.x===389&&item.y===427&&item.text==='Moodboard');
  if(moodboard)Object.assign(moodboard,{y:454,h:34});
  place(410,28,{w:615,h:423,fontSize:19});
  place(418,54,{y:62,w:598,h:18,fontSize:10});
  place(680,36,{x:739,w:277,h:19,fontSize:8});
  for(let i=4;i>=0;i--){
    const from=418+i*96,x=418+i*120;
    place(from,73,{x,y:84,w:117,h:27,fontSize:10});
    place(from,97,{x,y:111,w:117,h:312,fontSize:8.5,layout:'reading'});
    const footer=data.items.find(item=>item.fill===orange&&((item.x===from&&item.y===276)||(i===0&&item.x===345&&item.y===323)));
    if(footer)Object.assign(footer,{x,y:423,w:117,h:21,fontSize:9,layout:'caption'});
  }
  for(const y of [150,188,226])place(808,y,{x:906,y:y+46,w:99,h:40,fontSize:9});
  for(let i=0;i<8;i++){
    const x=1378+i%4*99,y=531+Math.floor(i/4)*157;
    place(x,y,{fontSize:9,layout:'caption'});
    place(x,y+107,{fontSize:8,layout:'caption'});
    place(x,y+123,{fontSize:9});
  }
}
function defaultFont(item){
  return {panel:14,guide:8,note:9,reference:8,'media-reference':8,'swatch-label':6.5,text:14}[item.type]??10;
}

function refineCover(data){
  const cover=data.items.find(item=>item.type==='panel'&&item.x===155&&item.y===28);
  if(cover)Object.assign(cover,{fontSize:9,layout:'cover'});
  const title=data.items.find(item=>item.type==='box'&&item.x===170&&item.y===70);
  if(title)Object.assign(title,{y:76,w:198,h:34,fontSize:9.5});
  const author=data.items.find(item=>item.type==='box'&&item.x===170&&item.y===120);
  if(author)Object.assign(author,{y:128,h:23,fontSize:9});
  const label=data.items.find(item=>item.x===170&&item.y===106&&item.text==='Nombre y apellido');
  if(label){
    data.items=data.items.filter(item=>item!==label);
    data.edges=data.edges.filter(edge=>!edge.includes(label.id));
  }
}
function addCoverSwan(data){
  const title=data.items.find(item=>item.type==='box'&&item.x===170&&item.y===76);
  if(title)title.icon='swan';
}
function enablePassageImage(data){
  const slot=data.items.find(item=>item.type==='box'&&item.text==='Castillo · pasadizo');
  if(slot)slot.type='reference';
}
function insertPassageImage(data){
  const slot=data.items.find(item=>item.type==='reference'&&item.text==='Castillo · pasadizo');
  if(slot)Object.assign(slot,{type:'image',src:'pasadizocastillo.png'});
}
function enlargePassageImage(data){
  const photo=data.items.find(item=>item.type==='image'&&item.src==='pasadizocastillo.png'&&item.x===906&&item.y===196);
  if(!photo)return;
  Object.assign(photo,{x:900,w:113,h:104});
  const portal=data.items.find(item=>item.x===906&&item.y===234&&item.text==='Portal Intermundos');
  const gallery=data.items.find(item=>item.x===906&&item.y===272&&item.text==='Castillo · galería');
  if(portal)portal.y=306;
  if(gallery)gallery.y=352;
}
function insertPortalVideo(data){
  const portal=data.items.find(item=>item.type==='box'&&item.text==='Portal Intermundos');
  if(!portal)return;
  const gallery=data.items.find(item=>item.x===906&&item.y===352&&item.text==='Castillo · galería');
  if(portal.x===906&&portal.y===306&&gallery){
    Object.assign(portal,{x:900,w:113,h:66});
    gallery.y=378;
  }
  Object.assign(portal,{type:'video',src:'portal-intermundos.mp4'});
}
const galleryUrl='https://panoramic-image-link.netlify.app/';
function addGalleryLink(data){
  const gallery=data.items.find(item=>item.type==='box'&&item.text==='Castillo · galería');
  if(gallery)gallery.href=galleryUrl;
}
function prepareGalleryPreview(data){
  const gallery=data.items.find(item=>item.href===galleryUrl);
  if(!gallery)return;
  Object.assign(gallery,{type:'reference',x:900,w:113,h:86});
  for(const item of data.items){
    if(item.x===410&&item.y===28)item.h+=47;
    if(item.layout==='reading'&&item.y===111)item.h+=47;
    if(item.x<950&&item.y>=454)item.y+=48;
    if(item.layout==='caption'&&item.y===423)item.y+=47;
  }
}
function insertGalleryPreview(data){
  const gallery=data.items.find(item=>item.href===galleryUrl);
  if(gallery)Object.assign(gallery,{type:'image',src:'galeria.png'});
}
function removeMoodInstructions(data){
  const guide=data.items.find(item=>item.type==='guide'&&item.text.startsWith('1. Armen su moodboard')&&item.text.includes('2. Escriban el tono narrativo'));
  if(!guide)return;
  data.items=data.items.filter(item=>item.id!==guide.id);
  data.edges=data.edges.filter(edge=>!edge.includes(guide.id));
}
const moodPhotos=new Map([
  'Castillo de noche','Pasadizo en penumbra','Grupo en el castillo','Antorchas',
  'Personajes medievales','Pradera','Abrazo','Castillo al aire libre',
  'Manuscrito en mano','Libro abierto','Pergamino'
].map(name=>[name,'moodboard/'+name.toLowerCase().replaceAll(' ','-')+'.png']));
const moodPhotoPaths=new Set(moodPhotos.values());
const isUploadedPhoto=src=>/^data:image\/(png|jpeg|webp|gif);base64,/.test(src);
function insertMoodPhotos(data){
  for(const item of data.items){
    const src=moodPhotos.get(item.text);
    if(!src)continue;
    if(item.type==='reference')Object.assign(item,{type:'mood-photo',src});
    else if(item.type==='image'&&isUploadedPhoto(item.src))item.type='mood-photo';
  }
}
function spacePaletteRows(data){
  const panel=data.items.find(item=>item.type==='panel'&&item.text==='Paleta de colores');
  if(!panel)return;
  for(let i=0;i<9;i++){
    const row=Math.floor(i/5),x=panel.x+8+i%5*28,y=panel.y+34+row*49;
    const swatch=data.items.find(item=>item.type==='box'&&item.x===x&&item.y===y&&item.text==='');
    const label=data.items.find(item=>item.type==='swatch-label'&&item.x===x-2&&item.y===y+34);
    if(!swatch||!label)continue;
    swatch.y=y+row*7;
    swatch.h=27;
    Object.assign(label,{y:swatch.y+29,h:22,fontSize:5.5});
  }
}
function reducePaletteType(data){
  for(const item of data.items){
    if(item.type==='panel'&&item.text==='Paleta de colores')item.fontSize=11;
    if(item.type==='swatch-label')item.fontSize=5;
  }
}
function fineTunePaletteType(data){
  for(const item of data.items){
    if(item.type==='panel'&&item.text==='Paleta de colores'&&item.fontSize===11)item.fontSize=10;
    if(item.type==='swatch-label'&&item.fontSize===5)item.fontSize=4.5;
  }
}
function spaceMoodDescriptions(data){
  const prompt=data.items.find(item=>item.type==='guide'&&item.text.startsWith('Al lado de cada imagen'));
  const tone=data.items.find(item=>item.type==='guide'&&item.text.startsWith('Tono narrativo:'));
  if(!prompt||!tone)return;
  const overlaps=prompt.x<tone.x+tone.w&&tone.x<prompt.x+prompt.w&&prompt.y<tone.y+tone.h&&tone.y<prompt.y+prompt.h;
  if(overlaps)tone.y=prompt.y+prompt.h+8;
  tone.h=Math.max(tone.h,58);
}
const moodAudio=[
  ['Ashes of the keep','ashes-of-the-keep.mp3'],
  ['mesage pastorela voix mechant','mesage-pastorela-voix-mechant.wav'],
  ['ambiente','ambiente.mp3']
];
const moodAudioPaths=new Set(moodAudio.map(([,src])=>src));
function insertMoodAudio(data){
  const panel=data.items.find(item=>item.type==='panel'&&/^Sonidos,/.test(item.text));
  if(!panel)return;
  panel.fontSize=9;
  moodAudio.forEach(([text,src],i)=>{
    const slot=data.items.find(item=>item.type==='media-reference'&&item.x===panel.x+7+i*52&&item.y===panel.y+30);
    if(slot)Object.assign(slot,{type:'audio',text,src,fontSize:7});
  });
}
function renameMoodAudio(data){
  const labels=new Map(moodAudio.map(([,src],index)=>[src,['Música','Mensajes','Ambiente'][index]]));
  for(const item of data.items){
    if(item.type==='audio'&&labels.has(item.src))item.text=labels.get(item.src);
  }
}
const moodVideos=[
  ['Bureau','bureau.mp4'],
  ['faucon','faucon.mp4'],
  ['les derniers remparts','les-derniers-remparts.mp4']
];
const moodVideoPaths=new Set(moodVideos.map(([,src])=>src));
function insertMoodVideos(data){
  const panel=data.items.find(item=>item.type==='panel'&&/^Sonidos,/.test(item.text));
  if(!panel)return;
  panel.h=Math.max(panel.h,190);
  moodVideos.forEach(([text,src],i)=>{
    const x=panel.x+7+i*52;
    const middle=data.items.find(item=>item.type==='media-reference'&&item.x===x&&item.y===panel.y+72);
    if(middle)Object.assign(middle,{type:'video',text,src,h:64,fontSize:6});
    const bottom=data.items.find(item=>item.type==='media-reference'&&item.x===x&&item.y===panel.y+114);
    if(bottom)bottom.y=panel.y+140;
  });
}
function renameReferenceVideo(data){
  const video=data.items.find(item=>item.type==='video'&&item.src==='les-derniers-remparts.mp4');
  if(video)video.text='Referencia';
}
function renamePrisonerVideos(data){
  for(const item of data.items){
    if(item.type!=='video')continue;
    if(item.src==='bureau.mp4')item.text='Prisonnier du château 1';
    if(item.src==='faucon.mp4')item.text='Prisonnier du château 2';
  }
}
function revertDungeonAction(data){
  const previous=readBoard('tablero-prototipado-v26');
  for(const item of data.items){
    if(item.type!=='action'||item.layout!=='wide-action')continue;
    const original=previous?.items.find(candidate=>candidate.id===item.id);
    if(original){
      item.x=original.x;
      item.w=original.w;
      item.h=original.h;
    }else{
      const width=item.y===80?94:item.y===142?108:150;
      item.x+=(item.w-width)/2;
      item.w=width;
      item.h=item.y===80?29:item.y===142?30:80;
    }
    for(const property of ['fontSize','layout']){
      if(original?.[property]!==undefined)item[property]=original[property];
      else delete item[property];
    }
  }
}
function reduceDungeonActionType(data){
  const actions=data.items.filter(item=>item.type==='action');
  const action=actions.find(item=>/abrir la puerta del calabozo/i.test(item.text))
    ??actions.find(item=>item.x===1435&&item.y===80);
  if(action)action.fontSize=3.5;
}
function replaceLeftActionWithDecision(data){
  const neighbor=data.items.find(item=>item.type==='decision'&&item.x===1440&&item.y===130);
  const linkedAction=data.edges.filter(([from])=>from===neighbor?.id)
    .map(([,to])=>data.items.find(item=>item.id===to))
    .find(item=>item?.type==='action'&&item.x<neighbor.x);
  const action=linkedAction??data.items.find(item=>item.type==='action'&&item.x===1295&&item.y===142);
  if(!action)return;
  const w=neighbor?.w??77,h=neighbor?.h??58;
  Object.assign(action,{
    type:'decision',fill:neighbor?.fill??'#ffe390',
    x:action.x+(action.w-w)/2,y:neighbor?.y??action.y+(action.h-h)/2,w,h
  });
}
function reviseDecisionSequence(data){
  const decisions=data.items.filter(item=>item.type==='decision');
  const chamber=decisions.find(item=>/rec[aá]mara/i.test(item.text))
    ??decisions.find(item=>item.x===1310.5&&item.y===130);
  const first=decisions.find(item=>/pasillo de las serpientes/i.test(item.text))
    ??decisions.find(item=>item.x===1440&&item.y===130);
  const second=decisions.find(item=>/pasillo bipartito/i.test(item.text))
    ??decisions.find(item=>item.x===1540&&item.y===130);
  if(!first||!second)return;
  const next=data.items.find(item=>item.type==='box'&&data.edges.some(([a,b])=>a===second.id&&b===item.id));
  if(chamber){
    data.items=data.items.filter(item=>item!==chamber);
    data.edges=data.edges.filter(edge=>!edge.includes(chamber.id));
  }
  const w=next?.w??81,h=next?.h??27;
  first.x=Math.min(first.x,second.x-first.w-w-16);
  const x=(first.x+first.w+second.x-w)/2;
  const id=crypto.randomUUID();
  data.items.push({id,type:'box',x,y:first.y+(first.h-h)/2,w,h,text:'Escriban acá',fill:next?.fill??mint,ink:next?.ink??'#172638',fontSize:next?.fontSize??8});
  data.edges=data.edges.filter(([a,b])=>a!==first.id||b!==second.id);
  data.edges.push([first.id,id],[id,second.id]);
}
function addActionBelowOutcome(data){
  const source=data.items.find(item=>item.type==='box'&&/el tiempo corre/i.test(item.text))
    ??data.items.find(item=>item.type==='box'&&item.x===1640&&item.y===145);
  if(!source)return;
  const outgoing=data.edges.find(([from,to])=>{
    const target=data.items.find(item=>item.id===to);
    return from===source.id&&target&&target.y>source.y+source.h;
  });
  const target=outgoing&&data.items.find(item=>item.id===outgoing[1]);
  const w=98,h=24,bottom=source.y+source.h;
  const y=target?bottom+Math.max(7,(target.y-bottom-h)/2):bottom+24;
  const id=crypto.randomUUID();
  data.items.push({id,type:'action',x:source.x+(source.w-w)/2,y,w,h,text:'Escriban ac\u00e1',fill:'#c6eee9',ink:'#172638',fontSize:8});
  const style=outgoing?.[2];
  if(outgoing){
    const index=data.edges.indexOf(outgoing);
    const first=[source.id,id],second=[id,target.id];
    if(style){
      const {startOffset,endOffset,bendOffset,...appearance}=style;
      first.push(startOffset?{...appearance,startOffset}:appearance);
      second.push(endOffset?{...appearance,endOffset}:appearance);
    }
    data.edges.splice(index,1,first,second);
  }else data.edges.push([source.id,id]);
}
function connectOpeningSteps(data){
  const start=data.items.find(i=>i.type==='terminal'&&/puerta principal/i.test(i.text))
    ??data.items.find(i=>i.type==='terminal'&&i.x===1325&&i.y===80);
  const action=data.items.find(i=>i.type==='action'&&/abrir la puerta del calabozo/i.test(i.text))
    ??data.items.find(i=>i.type==='action'&&i.x===1435&&i.y===80);
  if(start&&action&&!data.edges.some(([from,to])=>from===start.id&&to===action.id)){
    data.edges.push([start.id,action.id]);
  }
}
function removeYesBranchLabel(data){
  const isYesLabel=text=>text.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f\s.,:;!?\u00a1\u00bf-]+/g,'')==='sisi';
  const labels=new Set();
  for(const item of data.items){
    if(isYesLabel(item.text)){labels.add(item.id);continue;}
    const lines=item.text.split(/\r?\n/);
    if(lines.length>1&&isYesLabel(lines[0])&&/^es el mapa del recorrido/i.test(lines[1].trim())){
      item.text=lines.slice(1).join('\n');
    }
  }
  data.items=data.items.filter(item=>!labels.has(item.id));
  data.edges=data.edges.filter(([from,to])=>!labels.has(from)&&!labels.has(to));
}
function removeBlankActionNearPadlet(data){
  const actions=data.items.filter(item=>item.type==='action'&&!item.text.trim());
  const padlet=data.items.find(item=>item.type==='data'&&/padlet/i.test(item.text));
  const fight=data.items.find(item=>item.type==='box'&&/lucha contra el mago/i.test(item.text));
  let action;
  if(padlet&&fight){
    const candidates=actions.filter(item=>item.y>=padlet.y+padlet.h-6&&item.x+item.w<=fight.x+10&&item.y<fight.y+fight.h&&item.y+item.h>fight.y);
    action=candidates.sort((a,b)=>Math.abs(fight.x-a.x-a.w)-Math.abs(fight.x-b.x-b.w))[0];
  }else if(actions.length===1)action=actions[0];
  if(!action)return;
  data.items=data.items.filter(item=>item!==action);
  data.edges=data.edges.filter(([from,to])=>from!==action.id&&to!==action.id);
}
function simplifyStudentRoutePanel(data){
  const panel=data.items.find(item=>item.type==='panel'&&/^c[o\u00f3]mo usarla\b/i.test(item.text));
  if(panel)Object.assign(panel,{text:'Recorrido del estudiante',fontSize:12});
  const guide=data.items.find(item=>item.type==='guide'&&/^Armen el recorrido del estudiante/i.test(item.text));
  if(guide){
    data.items=data.items.filter(item=>item!==guide);
    data.edges=data.edges.filter(([from,to])=>from!==guide.id&&to!==guide.id);
  }
}
function fitStudentRouteHeading(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.text==='Recorrido del estudiante');
  if(heading)heading.h=51;
}
function renameStudentRouteHeading(data){
  const heading=data.items.find(item=>item.type==='panel'&&/^recorrido del estu(?:d|c)iante$/i.test(item.text.trim()));
  if(heading)heading.text='Flujo de navegación';
}
function addStoryboardHeading(data){
  const cards=data.items.find(item=>item.type==='box'&&item.text==='Tarjetas');
  if(!cards||data.items.some(item=>item.type==='panel'&&item.text==='Storyboard'))return;
  const heading=data.items.find(item=>item.type==='panel'&&item.text==='Flujo de navegación'&&item.fill===navy)
    ??{w:110,h:51,fill:navy,ink:orange,fontSize:12};
  const {w,h,fill,ink,fontSize}=heading;
  data.items.push({id:crypto.randomUUID(),type:'panel',x:cards.x,y:cards.y-h-8,w,h,text:'Storyboard',fill,ink,fontSize});
}
function styleSpatialMoodboardHeading(data){
  const moodboard=data.items.find(item=>item.type==='panel'&&item.text==='Moodboard espacial y narrativo');
  if(!moodboard)return;
  const heading=data.items.find(item=>item.type==='panel'&&item.text==='Flujo de navegación'&&item.fill===navy)
    ??{fill:navy,ink:orange,fontSize:12};
  const {fill,ink,fontSize}=heading;
  Object.assign(moodboard,{fill,ink,fontSize});
}
const coverNavigationHint='avanzar con la tecla →';
function addCoverNavigationHint(data){
  const cover=data.items.find(item=>item.layout==='cover');
  if(!cover)return;
  data.items.push({id:crypto.randomUUID(),type:'box',x:cover.x+15,y:cover.y+cover.h-20,w:cover.w-30,h:16,text:coverNavigationHint,fill:cover.fill,ink:cover.ink,fontSize:8});
}
function updateCoverNavigationHint(data){
  const hint=data.items.find(item=>item.text==='avanzar con la tecla >');
  if(hint)hint.text=coverNavigationHint;
}
function sectionBounds(items,padding=0){
  const x=Math.min(...items.map(item=>item.x))-padding;
  const y=Math.min(...items.map(item=>item.y))-padding;
  const right=Math.max(...items.map(item=>item.x+item.w))+padding;
  const bottom=Math.max(...items.map(item=>item.y+item.h))+padding;
  return [x,y,right-x,bottom-y];
}
function separateBoardSections(data){
  const groups={cover:[],ped:[],flow:[],mood:[],cards:[]};
  for(const item of data.items){
    const section=item.x>=1050?(item.y<440?'flow':'cards'):
      item.y>=500?'mood':item.x<400?'cover':'ped';
    groups[section].push(item);
  }
  let top=28;
  for(const [section,items] of Object.entries(groups)){
    if(!items.length)continue;
    const [left,y,,height]=sectionBounds(items);
    for(const item of items){
      item.section=section;
      item.x+=28-left;
      item.y+=top-y;
    }
    top+=height+480;
  }
}
function straightenMoodboardArrows(data){
  const moodItems=new Set(data.items.filter(item=>item.section==='mood').map(item=>item.id));
  data.edges=data.edges.map(edge=>{
    const [from,to,style]=edge;
    if(!moodItems.has(from)||!moodItems.has(to))return edge;
    return [from,to,{...style,curved:false,color:'#607b91',width:2}];
  });
}
function fitMoodboardNotes(data){
  const measure=document.createElement('div');
  measure.className='item note';
  Object.assign(measure.style,{visibility:'hidden',width:'max-content',maxWidth:'80px',height:'auto'});
  document.body.append(measure);
  for(const item of data.items){
    if(item.section!=='mood'||item.type!=='note'||item.fill!==sky||!item.text.trim())continue;
    measure.style.fontSize=Math.min(120,Math.max(3.5,item.fontSize??defaultFont(item)))+'px';
    measure.textContent=item.text;
    const w=measure.offsetWidth+1,h=measure.offsetHeight+1;
    Object.assign(item,{x:item.x+(item.w-w)/2,y:item.y+(item.h-h)/2,w,h});
  }
  measure.remove();
}
function removeMoodboardPanel(data){
  const ids=new Set(data.items.filter(item=>item.type==='panel'&&item.text.trim()==='Moodboard'&&item.fill.toLowerCase()===white).map(item=>item.id));
  data.items=data.items.filter(item=>!ids.has(item.id));
  data.edges=data.edges.filter(([from,to])=>!ids.has(from)&&!ids.has(to));
}
function moveMoodboardSounds(data){
  const images=data.items.find(item=>item.type==='panel'&&item.text==='Imágenes de referencia');
  const sounds=data.items.find(item=>item.type==='panel'&&/^Sonidos, ritmos/.test(item.text));
  if(!images||!sounds)return;

  const inside=(item,panel)=>item.x>=panel.x&&item.x<panel.x+panel.w&&item.y>=panel.y&&item.y<panel.y+panel.h;
  const removed=new Set([images.id]);
  for(const item of data.items){
    const placeholder=(item.type==='reference'&&item.text==='Imagen de referencia')||(item.type==='box'&&!item.text.trim());
    if(inside(item,images)&&placeholder&&!item.src){
      removed.add(item.id);
    }
    if(item.type==='guide'&&item.text.startsWith('Al lado de cada imagen'))removed.add(item.id);
  }

  const dx=images.x-sounds.x,dy=images.y-sounds.y;
  const soundItems=data.items.filter(item=>inside(item,sounds));
  for(const item of soundItems){
    item.x+=dx;
    item.y+=dy;
  }
  data.items=data.items.filter(item=>!removed.has(item.id));
  data.edges=data.edges.filter(([from,to])=>!removed.has(from)&&!removed.has(to));
}
function fitMoodboardMediaFrame(data){
  const sounds=data.items.find(item=>item.type==='panel'&&/^Sonidos, ritmos/.test(item.text));
  if(!sounds)return;
  const frame=data.items.find(item=>item.type==='frame'&&item.section===sounds.section&&
    item.x<sounds.x&&item.y<=sounds.y&&item.x+item.w>=sounds.x+sounds.w&&item.y+item.h>sounds.y);
  if(!frame)return;
  const padding=sounds.y-frame.y;
  frame.w=sounds.x+sounds.w-frame.x+padding;
  frame.h=sounds.y+sounds.h-frame.y+padding;
}
function splitMoodboardHeadings(data){
  const spatial=data.items.find(item=>item.type==='panel'&&item.text.split('\n')[0]==='Moodboard espacial y narrativo');
  if(!spatial)return;
  if(spatial.text.includes('\n'))Object.assign(spatial,{h:45,fill:navy,ink:orange,fontSize:12});
  spatial.text='Moodboard espacial';

  const palette=data.items.find(item=>item.type==='panel'&&item.text==='Paleta de colores');
  if(!palette)return;
  const mediaFrame=data.items.find(item=>item.type==='frame'&&item.section===palette.section&&
    item.x<=palette.x&&item.y<=palette.y&&item.x+item.w>=palette.x+palette.w&&item.y+item.h>=palette.y+palette.h);
  const {x,y}=mediaFrame??palette;
  const {w,h,fill,ink,fontSize,section}=spatial;
  data.items.push({id:crypto.randomUUID(),type:'panel',x,y:y-h-8,w,h,fill,ink,fontSize,section,text:'Moodboard narrativo'});
}
const moodboardHeadings=['Moodboard espacial ...','...y narrativo'];
function renameMoodboardHeadings(data){
  const previousHeadings=['Moodboard espacial','Moodboard narrativo'];
  for(const item of data.items){
    const index=previousHeadings.indexOf(item.text);
    if(item.type==='panel'&&index!==-1)item.text=moodboardHeadings[index];
  }
}
const realisticStyleLabel=/^Estilo\s*:?\s+realista\b/i;
function addRealisticStyleCaption(data){
  const sounds=data.items.find(item=>item.type==='panel'&&/^Sonidos, ritmos/.test(item.text));
  if(!sounds||data.items.some(item=>realisticStyleLabel.test(item.text.trim())))return;
  const card=data.items.find(item=>item.type==='box'&&!item.text.trim()&&
    item.x===sounds.x+111&&item.y===sounds.y+114);
  if(card)Object.assign(card,{type:'media-reference',text:'Estilo realista.'});
}
const flowMapPadding=12;
function flowLegendItems(items){
  const start=items.find(item=>item.type==='terminal'&&/^inicio\s*\/\s*fin$/i.test(item.text.trim()));
  if(!start)return [];
  const contains=(frame,item)=>item.x>=frame.x&&item.y>=frame.y&&
    item.x+item.w<=frame.x+frame.w&&item.y+item.h<=frame.y+frame.h;
  const frame=items.find(item=>item.type==='frame'&&contains(item,start));
  return frame?items.filter(item=>contains(frame,item)):[];
}
function moveFlowLegendBesideMap(data){
  const flowItems=data.items.filter(item=>item.section==='flow');
  const legend=flowLegendItems(flowItems);
  if(!legend.length)return;
  const mapItems=flowItems.filter(item=>!legend.includes(item));
  if(!mapItems.length)return;
  const [mapX,,mapWidth]=sectionBounds(mapItems,flowMapPadding);
  const [legendX]=sectionBounds(legend);
  const offset=mapX+mapWidth+8-legendX;
  for(const item of legend)item.x+=offset;
}
const steamshipImage='barco-a-vapor.svg';
const astronautImage='astronauta.svg';
const mapGuideImage='hombre-del-mapa.svg';
const narrativeSceneImage='escena-narrativa.svg';
const coastalStoryImage='relato-costero.svg';
const grandfatherImage='abuelo-narrador.svg';
const storyboardIllustration='ilustracion-storyboard.svg';
function addSteamshipBesideFlowHeading(data){
  const heading=data.items.find(item=>item.type==='panel'&&/^flujo de navegaci[oó]n$/i.test(item.text.trim())&&
    (!item.section||item.section==='flow'&&item.w<=200));
  if(!heading||data.items.some(item=>item.src===steamshipImage))return;
  data.items.push({
    id:crypto.randomUUID(),type:'image',section:heading.section,src:steamshipImage,
    x:heading.x+Math.max(160,heading.section?heading.w:0)+8,y:heading.y,w:96,h:54,
    text:'Barco a vapor de cuatro chimeneas',fill:navy,ink:white
  });
}
function addAstronautBelowSpatialHeading(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.text===moodboardHeadings[0]);
  if(!heading||data.items.some(item=>item.src===astronautImage))return;
  data.items.push({
    id:crypto.randomUUID(),type:'image',section:heading.section,src:astronautImage,
    x:heading.x,y:heading.y+heading.h+8,w:heading.w,h:heading.w*420/460,
    text:'Astronauta con un hilo flotante',fill:navy,ink:white
  });
}
function attachAstronautThread(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.text===moodboardHeadings[0]);
  const astronaut=data.items.find(item=>item.src===astronautImage);
  if(heading&&astronaut)Object.assign(astronaut,{x:heading.x,y:heading.y+heading.h-12});
}
function addMapGuideBelowAstronaut(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.text===moodboardHeadings[0]);
  const astronaut=data.items.find(item=>item.src===astronautImage);
  if(!heading||!astronaut||data.items.some(item=>item.src===mapGuideImage))return;
  const w=Math.min(heading.w,140);
  const astronautScale=Math.min(astronaut.w/460,astronaut.h/420);
  data.items.push({
    id:crypto.randomUUID(),type:'image',section:astronaut.section,src:mapGuideImage,
    x:Math.min(astronaut.x+astronaut.w*.08,heading.x+heading.w-w),
    y:astronaut.y+355*astronautScale+7,w,h:w*355/460,
    text:'Hombre que niega con la cabeza y señala un mapa en el suelo',fill:navy,ink:white
  });
}
function addSceneBesideNarrativeHeading(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.text===moodboardHeadings[1]);
  if(!heading||data.items.some(item=>item.src===narrativeSceneImage))return;
  const h=Math.min(heading.h+6,58);
  data.items.push({
    id:crypto.randomUUID(),type:'image',section:heading.section,src:narrativeSceneImage,
    x:heading.x+heading.w+9,y:heading.y+(heading.h-h)/2,w:h*660/312,h,
    text:'Un músico con laúd cuenta una historia a un grupo de figuras sentadas',fill:navy,ink:white
  });
}
function addCoastalStoryBesideNarrativeScene(data){
  const scene=data.items.find(item=>item.src===narrativeSceneImage);
  if(!scene||data.items.some(item=>item.src===coastalStoryImage))return;
  const h=Math.min(scene.h+4,62);
  data.items.push({
    id:crypto.randomUUID(),type:'image',section:scene.section,src:coastalStoryImage,
    x:scene.x+scene.w+9,y:scene.y+(scene.h-h)/2,w:h*540/416,h,
    text:'Un hombre sentado señala a lo lejos mientras dos chicos lo escuchan',fill:navy,ink:white
  });
}
function keepGrandfatherAsNarrativeScene(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.text===moodboardHeadings[1]);
  if(!heading)return;
  const replaced=new Set(data.items.filter(item=>[narrativeSceneImage,coastalStoryImage].includes(item.src)).map(item=>item.id));
  data.items=data.items.filter(item=>!replaced.has(item.id));
  data.edges=data.edges.filter(([from,to])=>!replaced.has(from)&&!replaced.has(to));
  if(data.items.some(item=>item.src===grandfatherImage))return;
  const h=92;
  data.items.push({
    id:crypto.randomUUID(),type:'image',section:heading.section,src:grandfatherImage,
    x:heading.x+heading.w+9,y:heading.y+heading.h+3-h,w:h*545/365,h,
    text:'El abuelo se mece y cuenta: Había una vez, en un país muy muy lejano...',fill:navy,ink:white
  });
}
function addIllustrationBesideStoryboard(data){
  addStoryboardHeading(data);
  const heading=data.items.find(item=>item.type==='panel'&&item.text==='Storyboard');
  if(!heading||data.items.some(item=>item.src===storyboardIllustration))return;
  const h=heading.h+4;
  data.items.push({
    id:crypto.randomUUID(),type:'image',section:heading.section,src:storyboardIllustration,
    x:heading.x+heading.w+8,y:heading.y-2,w:h*640/370,h,
    text:'Una mano dibuja viñetas junto a una claqueta',fill:navy,ink:white
  });
}
function addAssignmentHeading(data){
  const storyboard=data.items.find(item=>item.type==='panel'&&item.text==='Storyboard');
  if(!storyboard||data.items.some(item=>item.type==='panel'&&item.text==='Consigna'))return;
  const cards=data.items.filter(item=>storyboard.section?item.section===storyboard.section:
    item.x>=1050&&item.y>=440&&!item.section);
  const {x,w,h,fill,ink,fontSize}=storyboard;
  const bottom=Math.max(storyboard.y+h,...cards.map(item=>item.y+item.h));
  data.items.push({id:crypto.randomUUID(),type:'panel',section:'consigna',text:'Consigna',
    x,y:bottom+56,w,h,fill,ink,fontSize});
}
function addAssignmentInstructions(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.section==='consigna'&&item.text==='Consigna');
  if(!heading||data.items.some(item=>item.type==='guide'&&item.section==='consigna'))return;
  data.items.push({
    id:crypto.randomUUID(),type:'guide',section:heading.section,
    x:heading.x,y:heading.y+heading.h+8,w:310,h:40,
    text:'Recorré la escena y encontrá el camino hacia el scriptorium. Anotá en tu pergamino tres cosas que hayas aprendido sobre los soportes de escritura medieval.',
    fill:cream,ink:blue,fontSize:10
  });
}
function fitAssignmentHeading(data){
  const heading=data.items.find(item=>item.type==='panel'&&item.section==='consigna'&&item.text==='Consigna');
  if(!heading)return;
  const instructions=data.items.find(item=>item.type==='guide'&&item.section===heading.section&&
    item.x===heading.x&&item.y===heading.y+heading.h+8);
  Object.assign(heading,{w:76,h:34});
  if(instructions)instructions.y=heading.y+heading.h+8;
}
function addAssignmentLink(data){
  const instructions=data.items.find(item=>item.type==='guide'&&item.section==='consigna');
  const url='https://prisionero-del-castillo.onrender.com';
  if(!instructions||instructions.text.includes(url))return;
  instructions.text=`${instructions.text.trimEnd()}\n\n${url}`;
  instructions.h+=28;
}
function labelAssignmentLink(data){
  const instructions=data.items.find(item=>item.type==='guide'&&item.section==='consigna');
  const url='https://prisionero-del-castillo.onrender.com';
  const label='Link de acceso (activá pantalla completa)';
  if(!instructions?.text.includes(url)||instructions.text.includes(label))return;
  instructions.text=instructions.text.replace(url,`${label}\n${url}`);
  instructions.h+=14;
}
function simplifySequenceEnding(data){
  for(const item of data.items){
    if(item.type!=='terminal'||!/^Fin(?:$| de la secuencia\b)/i.test(item.text.trim()))continue;
    item.text='Fin de la secuencia';
    delete item.pageLink;
  }
}
function finalizeCover(data){
  const label=data.items.find(item=>item.section==='cover'&&item.text==='Nombre del proyecto');
  if(label){
    data.items=data.items.filter(item=>item!==label);
    data.edges=data.edges.filter(([from,to])=>from!==label.id&&to!==label.id);
  }
  const title=data.items.find(item=>item.section==='cover'&&item.icon==='swan');
  if(title)title.text=title.text.replace(/ \(2\)$/,'');
  simplifySequenceEnding(data);
}
function removeStoryboardPlaceholders(data){
  const back=data.items.find(item=>item.type==='data'&&!item.text.trim()&&item.fill===blue&&item.w===134&&item.h===129);
  if(!back)return;
  const front=data.items.find(item=>item.type==='data'&&!item.text.trim()&&item.fill===sky&&item.x===back.x&&item.y===back.y+24&&item.w===116&&item.h===119);
  const panel=data.items.find(item=>item.type==='panel'&&item.x===back.x+45&&item.y===back.y+22&&item.w===117&&item.h===105);
  const removed=new Set([back.id,front?.id,panel?.id]);
  data.items=data.items.filter(item=>!removed.has(item.id));
  data.edges=data.edges.filter(([from,to])=>!removed.has(from)&&!removed.has(to));
}
const storyboardPhotos=['esc1.png','esc2.png','esc3.png','esc4.png','esc5.png'];
function insertStoryboardPhotos(data){
  const headings=data.items.filter(item=>item.type==='box'&&item.text==='Escena'&&
    (item.section==='cards'||(!item.section&&item.w===93&&item.h===17)));
  headings.sort((a,b)=>a.y-b.y||a.x-b.x);
  storyboardPhotos.forEach((src,index)=>{
    const heading=headings[index];
    if(!heading)return;
    const slot=data.items.find(item=>item.type==='box'&&!item.text.trim()&&!item.src&&
      item.x===heading.x&&item.y===heading.y+heading.h&&item.w===heading.w);
    if(slot)Object.assign(slot,{type:'image',src});
  });
}
function removeEmptyStoryboardCards(data){
  const fifthScene=data.items.find(item=>item.type==='image'&&item.src==='esc5.png');
  if(!fifthScene)return;
  const removed=new Set();
  for(const offset of [99,198,297]){
    const parts=[
      [-17,17,'Escena'],
      [0,90,''],
      [90,16,'Descripción'],
      [106,28,'Escribí aquí']
    ].map(([y,h,label])=>data.items.find(item=>item.type==='box'&&!item.src&&!item.href&&
      item.section===fifthScene.section&&item.x===fifthScene.x+offset&&
      item.y===fifthScene.y+y&&item.w===93&&item.h===h&&item.text.trim()===label));
    if(parts.every(Boolean))for(const part of parts)removed.add(part.id);
  }
  data.items=data.items.filter(item=>!removed.has(item.id));
  data.edges=data.edges.filter(([from,to])=>!removed.has(from)&&!removed.has(to));
}
function fillStoryboardDescriptions(data){
  const descriptions=[
    'En en calabozo.',
    'Moviendo objetos en busca de indicios.',
    '¡Acá hay algo!',
    '¡Lo encontré!',
    'Paso a la escena siguiente.'
  ];
  storyboardPhotos.forEach((src,index)=>{
    const photo=data.items.find(item=>item.section==='cards'&&item.type==='image'&&item.src===src);
    if(!photo)return;
    const description=data.items.find(item=>item.section===photo.section&&item.type==='box'&&
      item.x===photo.x&&item.y===photo.y+photo.h+16&&item.w===photo.w&&item.text.trim()==='Escribí aquí');
    if(description)Object.assign(description,{text:descriptions[index],fontSize:8});
  });
}
function addStoryboardSlots(data,positions=[[99,0],[198,0],[297,0],[0,157]]){
  const fifth=data.items.find(item=>item.section==='cards'&&item.src==='esc5.png');
  if(!fifth)return;
  const cards=data.items.filter(item=>item.section==='cards');
  const previousBottom=Math.max(...cards.map(item=>item.y+item.h));
  const parts=[
    [-17,17,'Escena',orange,'#172638',10],
    [0,90,'Agregar imagen',pale,'#172638',8,'storyboard-slot'],
    [90,16,'Descripción',navy,white,10],
    [106,28,'Escribí aquí',white,'#172638',8]
  ];
  let bottom=previousBottom;
  for(const [dx,dy] of positions){
    for(const [offset,h,text,fill,ink,fontSize,layout] of parts){
      const x=fifth.x+dx,y=fifth.y+dy+offset,w=fifth.w;
      if(cards.some(item=>item.x===x&&item.y===y&&item.w===w&&item.h===h))continue;
      data.items.push({id:crypto.randomUUID(),section:'cards',type:'box',x,y,w,h,text,fill,ink,fontSize,layout});
      bottom=Math.max(bottom,y+h);
    }
  }
  const assignment=data.items.filter(item=>item.section==='consigna');
  const assignmentTop=Math.min(...assignment.map(item=>item.y));
  const shift=Math.max(0,bottom+56-assignmentTop);
  if(bottom>previousBottom&&shift)for(const item of assignment)item.y+=shift;
}
function insertSixthStoryboardPhoto(data){
  insertStoryboardSlotPhoto(data,6);
}
function insertSeventhStoryboardPhoto(data){
  insertStoryboardSlotPhoto(data,7);
}
function insertFinalStoryboardPhotos(data){
  addStoryboardSlots(data,[[99,157]]);
  insertStoryboardSlotPhoto(data,9);
  insertStoryboardSlotPhoto(data,10);
}
function moveTenthStoryboardPhoto(data){
  const cards=data.items.filter(item=>item.section==='cards');
  const photo=cards.find(item=>item.layout==='storyboard-slot'&&item.src==='esc10.png');
  const fifth=cards.find(item=>item.src==='esc5.png');
  if(!photo||!fifth)return;
  const slot=cards.find(item=>item.layout==='storyboard-slot'&&item.type==='box'&&!item.src&&
    item.x===fifth.x+297&&item.y===fifth.y);
  if(!slot)return;
  const extraParts=[[-17,17,'Escena'],[90,16,'Descripción'],[106,28,'Escribí aquí']]
    .map(([dy,h,text])=>cards.find(item=>item.type==='box'&&item.x===photo.x&&
      item.y===photo.y+dy&&item.w===photo.w&&item.h===h&&item.text===text));
  Object.assign(slot,{type:'image',src:photo.src,text:photo.text});
  const extraIds=new Set([photo.id,...extraParts.map(item=>item?.id)]);
  if(extraParts.every(Boolean)&&!data.edges.some(([from,to])=>extraIds.has(from)||extraIds.has(to))){
    data.items=data.items.filter(item=>!extraIds.has(item.id));
  }else{
    Object.assign(photo,{type:'box',text:'Agregar imagen'});
    delete photo.src;
  }
}
function insertStoryboardSlotPhoto(data,number,src=`esc${number}.png`){
  const slot=data.items.filter(item=>item.section==='cards'&&item.layout==='storyboard-slot')
    .sort((a,b)=>a.y-b.y||a.x-b.x)[number-6];
  if(slot?.type==='box'&&!slot.src){
    Object.assign(slot,{type:'image',src,text:`Escena ${number}`});
  }
}
function insertStoryboardPhoto8Bis(data){
  insertStoryboardSlotPhoto(data,7,'esc8bis.png');
}
function fillNinthStoryboardCard(data){
  insertStoryboardSlotPhoto(data,9,'esc10-nueva.png');
}
function storyboardCardParts(cards,slot){
  return cards.filter(item=>item===slot||(item.type==='box'&&item.x===slot.x&&
    item.w===slot.w&&[[-17,17],[90,16],[106,28]].some(([dy,h])=>item.y===slot.y+dy&&item.h===h)));
}
function placeFinalStoryboardScene(data){
  const cards=data.items.filter(item=>item.section==='cards');
  const manuscript=cards.find(item=>item.layout==='storyboard-slot'&&item.src==='esc10.png');
  const preceding=cards.find(item=>item.layout==='storyboard-slot'&&item.src==='esc9.png');
  if(!manuscript||!preceding||manuscript.y>=preceding.y)return;
  const manuscriptParts=storyboardCardParts(cards,manuscript),precedingParts=storyboardCardParts(cards,preceding);
  const {x,y}=manuscript;
  const nextX=preceding.x+198,nextY=preceding.y;
  if(cards.some(item=>item.x===nextX&&item.y>=nextY-17&&item.y<nextY+134))return;
  const dx=nextX-manuscript.x,dy=nextY-manuscript.y;
  const priorDx=x-preceding.x,priorDy=y-preceding.y;
  for(const item of manuscriptParts){item.x+=dx;item.y+=dy;}
  for(const item of precedingParts){item.x+=priorDx;item.y+=priorDy;}
  addStoryboardSlots(data,[[0,157],[99,157]]);
}
function placeFaintedPrisonerBeforeManuscript(data){
  const cards=data.items.filter(item=>item.section==='cards');
  const prisoner=cards.find(item=>item.src==='esc9.png');
  const manuscript=cards.find(item=>item.src==='esc10.png');
  if(!prisoner||!manuscript)return;
  const target=cards.find(item=>item.layout==='storyboard-slot'&&item.x===manuscript.x-99&&item.y===manuscript.y);
  if(!target||target===prisoner)return;
  swapStoryboardCards(cards,prisoner,target);
}
function moveClutteredRoomRight(data){
  const cards=data.items.filter(item=>item.section==='cards');
  const room=cards.find(item=>item.src==='esc7.png');
  if(!room)return;
  const target=cards.find(item=>item.layout==='storyboard-slot'&&item.x===room.x+99&&item.y===room.y);
  if(target)swapStoryboardCards(cards,room,target);
}
function swapStoryboardCards(cards,first,second){
  const firstParts=storyboardCardParts(cards,first),secondParts=storyboardCardParts(cards,second);
  const dx=second.x-first.x,dy=second.y-first.y;
  for(const item of firstParts){item.x+=dx;item.y+=dy;}
  for(const item of secondParts){item.x-=dx;item.y-=dy;}
}
function numberStoryboardScenes(data){
  data.items.filter(item=>item.section==='cards'&&item.type==='box'&&item.text==='Escena')
    .sort((a,b)=>a.y-b.y||a.x-b.x)
    .forEach((item,index)=>{item.text=`Escena ${index+1}`;});
}
function completeStoryboardCaptions(data){
  const captions={
    'esc6.png':'Uso mi llave',
    'esc8bis.png':'Un peligro se acerca.',
    'esc7.png':'Algo se esconde en el desorden.',
    'esc10-nueva.png':'La lucha contra Baligant.',
    'esc9.png':'Volviendo en sí.',
    'esc10.png':'El manuscrito final.'
  };
  const cards=data.items.filter(item=>item.section==='cards');
  for(const [src,text] of Object.entries(captions)){
    const photo=cards.find(item=>item.type==='image'&&item.src===src);
    if(!photo)continue;
    const caption=storyboardCardParts(cards,photo).find(item=>item.y===photo.y+106&&item.text==='Escribí aquí');
    if(caption)caption.text=text;
  }
}
function correctTeachingSheet(data){
  for(const item of data.items){
    if(item.section!=='ped'||item.layout!=='reading')continue;
    if(item.text.startsWith('🔍')){
      item.text='🔍\n\nLos contenidos son : elementos de codicología · Cantar de gesta · Lírica profana (trovadores) · Novela cortés · Lengua francesa (comprensión lectora, comprensión auditiva y práctica del oral situado). Las dificultad es la de acercar a los estudiantes a los contenidos relacionados con sociedades, ideas, comportamientos y modos de expresión que deben tratar de comprender sin juzgar desde su posición de sujetos del siglo XXI. Es necesario poder profundizar en el conocimiento de la lengua en la que se dicta la materia y la del corpus literario (francés), y para la comunicación y el intercambio dentro del aula. Otro desafío es el acto de lectura en sí mismo: lograr mayor motivación para la lectura, comprensión y análisis de textos. Ayudar a que interioricen informaciones que aparecen en principio desconectadas de su cotidianeidad.';
      item.fontSize=7.75;
    }else if(item.text.startsWith('📝')){
      item.text=item.text.replace('Justificar sus tomas de decisiones','Justificar oralmente sus tomas de decisiones');
    }else if(item.text.startsWith('🚀')){
      item.text='🚀\n\nDe momento es un Web site interactivo que integra imágenes 360°, audio, video y una narrativa guía. El objetivo a mediano o largo plazo sería hacerlo realidad virtual o que sirva de modelo para otros trabajos en RV.';
    }
  }
}
function matchMoodboardLayout(data){
  const moodItems=data.items.filter(item=>item.section==='mood');
  const spatial=moodItems.find(item=>item.type==='frame'&&item.w===190);
  if(!spatial)return;
  const positions={
    [astronautImage]:[-228,40,120,120*420/460],
    [mapGuideImage]:[-145,64,140,140*355/460],
    'moodboard/libro-abierto.png':[142,225],
    'moodboard/manuscrito-en-mano.png':[96,269],
    'moodboard/pergamino.png':[147,282],
    'ENCIERRO':[37,91,38,19],
    'PELIGRO':[136,65,34,19],
    'LIBERACIÓN':[9,230,42,18],
    'INVESTIGACIÓN / DEDUCCIÓN':[89,189,81,19]
  };
  const bends={
    'castillo-de-noche':[-13,0], 'pasadizo-en-penumbra':[12,0],
    'grupo-en-el-castillo':[-15,-9], 'antorchas':[-19,-2],
    'personajes-medievales':[15,-5], 'abrazo':[-3,-22],
    'manuscrito-en-mano':[-16,5], 'libro-abierto':[12,-7], 'pergamino':[25,0]
  };
  for(const item of moodItems){
    const position=positions[item.src||item.text];
    if(position){
      const [x,y,w=item.w,h=item.h]=position;
      Object.assign(item,{x:spatial.x+x,y:spatial.y+y,w,h});
      if(item.type==='note')item.fontSize=5.5;
    }
    if(item.text==='Iluminación'){
      item.text='Iluminación:\nIntenta recrear una iluminación sombría de interior de castillo, un poco amenazante.';
      item.fontSize=4.5;
    }else if(item.text==='Texturas'){
      item.text='Texturas de piedra para las paredes, ambientes húmedos, texturas de telas, pergaminos.';
      item.fontSize=4.5;
    }else if(item.text==='Estilo: realista, ilustrado o abstracto'){
      item.text='Estilo: realista.';
      item.fontSize=4.5;
    }else if(item.text.startsWith('Tono narrativo:')){
      item.text=item.text.replace('preux chevalier','precador');
    }
  }
  const photos=new Map(moodItems.filter(item=>item.type==='mood-photo').map(item=>[item.id,item.src.split('/').pop().replace(/\.png$/,'')]));
  data.edges=data.edges.map(([from,to,style])=>{
    const bendOffset=bends[photos.get(to)];
    return bendOffset?[from,to,{...style,curved:true,color:'#607b91',width:2,bendOffset}]:style?[from,to,style]:[from,to];
  });
}
function matchFlowLayout(data){
  const flow=data.items.filter(item=>item.section==='flow');
  if(!flow.length)return;
  const legend=flowLegendItems(flow);
  const removed=new Set(flow.filter(item=>!legend.includes(item)).map(item=>item.id));
  data.items=data.items.filter(item=>!removed.has(item.id));
  data.edges=data.edges.filter(([from,to])=>!removed.has(from)&&!removed.has(to));
  const originY=Math.min(...flow.map(item=>item.y));
  const place=(item,x,y,w,h)=>Object.assign(item,{x:(x-26)/2.4,y:originY+(y-8)/2.4,w:w/2.4,h:h/2.4});
  const nodes={};
  const add=(name,type,rect,text,fill,fontSize,ink='#172638',src)=>{
    const item={id:crypto.randomUUID(),type,section:'flow',text,fill,ink,fontSize,src};
    place(item,...rect);
    data.items.push(item);
    nodes[name]=item;
  };
  add('heading','panel',[54,37,382,122],'Flujo de navegación',navy,12,orange);
  add('ship','image',[464,56,218,99],'Barco a vapor de cuatro chimeneas',navy,8,white,steamshipImage);
  add('start','terminal',[61,213,159,58],'Se entra por la puerta principal del castillo y lo sobrevolamos hasta la ventana del calabozo en donde empieza nuestro recorrido.',orange,4);
  add('cell','action',[284,211,222,68],'Intenta abrir la puerta del calabozo, lee y comprende un pergamino, busca la llave escondida en el calabozo, recorre el castillo buscando la salida.','#c6eee9',3.5);
  add('snakes','decision',[568,203,183,138],'Llegada al pasillo de las serpientes. ¿Interpretaste el enigma de la serpiente para saber cuál tiene la clave para continuar?','#ffe390',4);
  add('wrongSnake','box',[819,231,193,66],'La serpiente incorrecta complica el recorrido del jugador.',mint,3.5);
  add('clue','box',[579,407,193,65],'Lee el enigma y toca la serpiente correcta que te va a transmitir un mensaje con la clave.',mint,3.5);
  add('wizard','decision',[806,371,183,137],'Pasillo bipartito. ¿Seguís al mago?','#ffe390',4);
  add('stairs','box',[1043,367,192,65],'Te vas por las escaleras. Retraso del jugador. ¡El tiempo corre!',mint,3.5);
  add('room','box',[1033,485,194,63],'Entrás a la habitación detrás de él.',mint,3.5);
  add('wand','box',[1031,619,193,65],'Tenés que encontrar la varita mágica y descubrir al mago metamorfoseado.',mint,3.5);
  add('fight','box',[745,624,193,65],'Luchás contra el mago con la varita mágica. Desmayo por accidente. Recobrás el conocimiento en el scriptorium. Tenés que reconocer los distintos objetos sobre la mesa.(test)',mint,3.5);
  add('padlet','data',[423,499,168,104],'Las informaciones se pueden guardar en el Padlet que acompaña cada cuestionario o cada cápsula en caso de que se la consulte.','#c7d9e8',4);
  add('end','terminal',[398,638,175,62],'Fin de la secuencia',orange,7.5);
  for(const [x,y,text] of [[762,257,'Si no'],[663,355,'Si si'],[957,384,'Si no'],[982,446,'Si si']]){
    add(text,'text',[x,y,40,15],text,'transparent',4);
  }
  const connect=(from,to,x1,y1,x2,y2)=>{
    const a=nodes[from],b=nodes[to];
    const [ax,ay]=attach(a,b),[bx,by]=attach(b,a);
    const offset=(x,y,baseX,baseY)=>[(x-26)/2.4-baseX,originY+(y-8)/2.4-baseY];
    data.edges.push([a.id,b.id,{curved:false,color:'#607b91',width:1.9,
      startOffset:offset(x1,y1,ax,ay),endOffset:offset(x2,y2,bx,by)}]);
  };
  connect('start','cell',221,242,290,241);
  connect('cell','snakes',492,255,569,258);
  connect('snakes','wrongSnake',750,281,813,279);
  connect('snakes','clue',662,343,663,405);
  connect('clue','wizard',773,439,801,440);
  connect('wizard','stairs',976,414,1010,387);
  connect('wizard','room',970,458,1030,497);
  connect('room','wand',1118,553,1118,613);
  connect('wand','fight',1025,651,942,651);
  connect('fight','padlet',740,650,600,573);
  connect('fight','end',740,679,582,677);
  const legendFrame=legend.find(item=>item.type==='frame');
  if(legendFrame)place(legendFrame,1284,83,197,654);
  for(const [index,label] of ['Inicio / fin','Acción','Decisión','Base de datos','Pregunta','Proceso'].entries()){
    const item=legend.find(item=>item.text===label);
    if(item)place(item,1299,[113,214,314,415,514,615][index],167,index===2?92:66);
  }
}
const key='tablero-prototipado-v91';
const readOnly=document.documentElement.classList.contains('read-only');
if(location.hostname==='127.0.0.1'||location.hostname==='localhost'){
  document.documentElement.classList.add('local-preview');
}
const types=new Set(['panel','frame','box','text','note','decision','action','terminal','data','image','guide','question','reference','swatch-label','media-reference','video','mood-photo','audio']);
function valid(data){
  if(!Array.isArray(data?.items)||!Array.isArray(data.edges))return false;
  const ids=new Set(data.items.map(item=>item?.id));
  return ids.size===data.items.length && data.items.every(item=>item && typeof item.id==='string' && types.has(item.type) && ['x','y','w','h'].every(k=>Number.isFinite(item[k])) && item.w>0 && item.h>0 && ['text','fill','ink'].every(k=>typeof item[k]==='string')) &&
    data.edges.every(edge=>{
      if(!Array.isArray(edge)||edge.length<2||edge.length>3)return false;
      const [from,to,style]=edge;
      return ids.has(from)&&ids.has(to)&&(style===undefined||(style&&typeof style.curved==='boolean'&&/^#[0-9a-f]{6}$/i.test(style.color)&&Number.isFinite(style.width)&&style.width>=.5&&style.width<=6&&['startOffset','endOffset','bendOffset'].every(key=>style[key]===undefined||(Array.isArray(style[key])&&style[key].length===2&&style[key].every(Number.isFinite)))));
    });
}
function readBoard(key){
  try{
    const data=JSON.parse(localStorage.getItem(key));
    return valid(data)?data:null;
  }catch{return null;}
}
const versions=[
  ['tablero-prototipado-v1',updateFicha],
  ['tablero-prototipado-v2',updateFlow],
  ['tablero-prototipado-v3',updateMood],
  ['tablero-prototipado-v4',updateReferenceGrids],
  ['tablero-prototipado-v5',polishLayout],
  ['tablero-prototipado-v6',refineCover],
  ['tablero-prototipado-v7',addCoverSwan],
  ['tablero-prototipado-v8',enablePassageImage],
  ['tablero-prototipado-v9',insertPassageImage],
  ['tablero-prototipado-v10',enlargePassageImage],
  ['tablero-prototipado-v11',insertPortalVideo],
  ['tablero-prototipado-v12',addGalleryLink],
  ['tablero-prototipado-v13',prepareGalleryPreview],
  ['tablero-prototipado-v14',insertGalleryPreview],
  ['tablero-prototipado-v15',removeMoodInstructions],
  ['tablero-prototipado-v16',insertMoodPhotos],
  ['tablero-prototipado-v17',spacePaletteRows],
  ['tablero-prototipado-v18',reducePaletteType],
  ['tablero-prototipado-v19',fineTunePaletteType],
  ['tablero-prototipado-v20',spaceMoodDescriptions],
  ['tablero-prototipado-v21',insertMoodAudio],
  ['tablero-prototipado-v22',renameMoodAudio],
  ['tablero-prototipado-v23',insertMoodVideos],
  ['tablero-prototipado-v24',renameReferenceVideo],
  ['tablero-prototipado-v25',renamePrisonerVideos],
  ['tablero-prototipado-v26',null],
  ['tablero-prototipado-v27',revertDungeonAction],
  ['tablero-prototipado-v28',null],
  ['tablero-prototipado-v29',null],
  ['tablero-prototipado-v30',reduceDungeonActionType],
  ['tablero-prototipado-v31',replaceLeftActionWithDecision],
  ['tablero-prototipado-v32',reviseDecisionSequence],
  ['tablero-prototipado-v33',addActionBelowOutcome],
  ['tablero-prototipado-v34',connectOpeningSteps],
  ['tablero-prototipado-v35',null],
  ['tablero-prototipado-v36',removeYesBranchLabel],
  ['tablero-prototipado-v37',removeBlankActionNearPadlet],
  ['tablero-prototipado-v38',simplifyStudentRoutePanel],
  ['tablero-prototipado-v39',fitStudentRouteHeading],
  ['tablero-prototipado-v40',renameStudentRouteHeading],
  ['tablero-prototipado-v41',addStoryboardHeading],
  ['tablero-prototipado-v42',styleSpatialMoodboardHeading],
  ['tablero-prototipado-v43',addCoverNavigationHint],
  ['tablero-prototipado-v44',updateCoverNavigationHint],
  ['tablero-prototipado-v45',separateBoardSections],
  ['tablero-prototipado-v46',straightenMoodboardArrows],
  ['tablero-prototipado-v47',fitMoodboardNotes],
  ['tablero-prototipado-v48',removeMoodboardPanel],
  ['tablero-prototipado-v49',moveMoodboardSounds],
  ['tablero-prototipado-v50',fitMoodboardMediaFrame],
  ['tablero-prototipado-v51',removeStoryboardPlaceholders],
  ['tablero-prototipado-v52',insertStoryboardPhotos],
  ['tablero-prototipado-v53',removeEmptyStoryboardCards],
  ['tablero-prototipado-v54',splitMoodboardHeadings],
  ['tablero-prototipado-v55',renameMoodboardHeadings],
  ['tablero-prototipado-v56',addRealisticStyleCaption],
  ['tablero-prototipado-v57',moveFlowLegendBesideMap],
  ['tablero-prototipado-v59',addSteamshipBesideFlowHeading],
  ['tablero-prototipado-v60',addAstronautBelowSpatialHeading],
  ['tablero-prototipado-v61',attachAstronautThread],
  ['tablero-prototipado-v62',attachAstronautThread],
  ['tablero-prototipado-v63',addMapGuideBelowAstronaut],
  ['tablero-prototipado-v64',addSceneBesideNarrativeHeading],
  ['tablero-prototipado-v65',addCoastalStoryBesideNarrativeScene],
  ['tablero-prototipado-v66',keepGrandfatherAsNarrativeScene],
  ['tablero-prototipado-v67',addIllustrationBesideStoryboard],
  ['tablero-prototipado-v68',addAssignmentHeading],
  ['tablero-prototipado-v69',addAssignmentInstructions],
  ['tablero-prototipado-v70',fitAssignmentHeading],
  ['tablero-prototipado-v71',addAssignmentLink],
  ['tablero-prototipado-v72',labelAssignmentLink],
  ['tablero-prototipado-v73',simplifySequenceEnding],
  ['tablero-prototipado-v74',finalizeCover],
  ['tablero-prototipado-v75',correctTeachingSheet],
  ['tablero-prototipado-v76',matchMoodboardLayout],
  ['tablero-prototipado-v77',matchFlowLayout],
  ['tablero-prototipado-v78',fillStoryboardDescriptions],
  ['tablero-prototipado-v79',addStoryboardSlots],
  ['tablero-prototipado-v80',insertSixthStoryboardPhoto],
  ['tablero-prototipado-v81',insertSeventhStoryboardPhoto],
  ['tablero-prototipado-v82',insertFinalStoryboardPhotos],
  ['tablero-prototipado-v83',moveTenthStoryboardPhoto],
  ['tablero-prototipado-v84',placeFinalStoryboardScene],
  ['tablero-prototipado-v85',placeFaintedPrisonerBeforeManuscript],
  ['tablero-prototipado-v86',moveClutteredRoomRight],
  ['tablero-prototipado-v87',insertStoryboardPhoto8Bis],
  ['tablero-prototipado-v88',fillNinthStoryboardCard],
  ['tablero-prototipado-v89',numberStoryboardScenes],
  ['tablero-prototipado-v90',completeStoryboardCaptions]
];
let state=readBoard(key);
if(!state){
  let start=versions.length-1;
  for(;start>=0;start--){
    state=readBoard(versions[start][0]);
    if(state)break;
  }
  state??=initial;
  if(state===initial)start=0;
  for(const [,upgrade] of versions.slice(start))upgrade?.(state);
}
state=structuredClone(state);
let selectedEdge=null, textDraft=null;
let boardClipboard=null, pasteCount=0;
let selected=null, origin=null, mode='', editing=null, fileMode='', gesture=null;
let camera={x:0,y:0,s:1};
const past=[], future=[];
const tell = message => $('status').textContent=message;
const find = id => state.items.find(item=>item.id===id);
function persist(){
  try{localStorage.setItem(key,JSON.stringify(state));tell('Guardado en este navegador');}
  catch{tell('El navegador no pudo guardar. Exportá el tablero.');}
}
function record(before){
  past.push(before);
  if(past.length>45)past.shift();
  future.length=0;
  persist();
  render();
}
function change(update){
  if(readOnly)return;
  const before=structuredClone(state);
  update();
  record(before);
}
function history(from,to){
  if(readOnly||!from.length)return;
  to.push(state);
  state=from.pop();
  selected=origin=selectedEdge=null;
  persist();
  render();
}
function attach(a,b){
  const cx=a.x+a.w/2, cy=a.y+a.h/2;
  const dx=b.x+b.w/2-cx, dy=b.y+b.h/2-cy;
  const extent=Math.max(Math.abs(dx)/(a.w/2),Math.abs(dy)/(a.h/2),0.001);
  return [cx+dx/extent,cy+dy/extent];
}
function pageUrl(value){
  if(!value)return '';
  try{
    const url=new URL(value);
    return url.protocol==='https:'||url.protocol==='http:'?url.href:'';
  }catch{return '';}
}
function textWithPageLinks(value){
  const label=document.createElement('span');
  let end=0;
  for(const match of value.matchAll(/https?:\/\/[^\s<>"']+/gi)){
    const href=pageUrl(match[0]);
    if(!href)continue;
    const link=document.createElement('a');
    link.className='gallery-link inline-page-link';
    link.href=href;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.textContent=match[0];
    label.append(value.slice(end,match.index),link);
    end=match.index+match[0].length;
  }
  label.append(value.slice(end));
  return label;
}
const flowMap=document.createElement('div');
flowMap.className='flow-map';
flowMap.setAttribute('aria-hidden','true');
world.prepend(flowMap);

function render(){
  world.querySelectorAll('.item').forEach(el=>el.remove());
  const moodItems=fullscreenMoodItems();
  const visibleIds=moodItems&&new Set(moodItems.map(item=>item.id));
  const views=presentationViews();
  const flowView=views.find(view=>view.name==='flow');
  const legend=flowLegendItems(flowView.items);
  const mapItems=flowView.items.filter(item=>!legend.includes(item));
  const sectionMarkers=new Set(views.map(view=>view.marker?.id));
  const spatialHeading=state.items.find(item=>item.type==='panel'&&item.text===moodboardHeadings[0]);
  if(spatialHeading){
    for(const item of state.items){
      const distance=spatialHeading.y-item.y-item.h;
      const center=item.x+item.w/2;
      if(/^2[.)]?$/.test(item.text.trim())&&distance>=-8&&distance<=72&&
        center>=spatialHeading.x-16&&center<=spatialHeading.x+spatialHeading.w){
        sectionMarkers.add(item.id);
      }
    }
  }
  flowMap.hidden=!!visibleIds||!mapItems.length;
  if(mapItems.length){
    const [x,y,w,h]=sectionBounds(mapItems,flowMapPadding);
    Object.assign(flowMap.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  }
  const fragment=document.createDocumentFragment();
  state.items.forEach(item=>{
    if(sectionMarkers.has(item.id)||(visibleIds&&!visibleIds.has(item.id)))return;
    const el=document.createElement('div');
    el.className='item '+item.type+(selected===item.id||origin===item.id?' selected':'');
    if(item.section==='flow'&&item.fontSize<=4&&item.type!=='text')el.classList.add('flow-route-node');
    const backdrop=item.type==='frame'||item.type==='panel'||
      (!item.text.trim()&&item.fill===cream&&item.w>=150&&item.h>=100);
    if(backdrop)el.classList.add('board-backdrop');
    if(item.section==='flow'&&item.type==='panel'&&/^flujo de navegaci[oó]n$/i.test(item.text.trim())&&item.w>200){
      el.classList.add('flow-map-panel');
    }
    el.dataset.id=item.id;
    if(item.layout==='reading')el.classList.add('ficha-copy');
    if(item.layout==='caption')el.classList.add('caption');
    if(item.layout==='cover')el.classList.add('cover');
    if(item.section==='mood'||(item.type==='panel'&&moodboardHeadings.includes(item.text.trim())))el.classList.add('mood-item');
    if(item.section==='ped'){
      el.classList.add('ficha-item');
      if(item.type==='box'&&item.fill===navy)el.classList.add('ficha-heading');
      if(item.type==='box'&&item.layout!=='reading'&&item.fill===cream)el.classList.add('ficha-intro');
    }
    if(item.section==='cover'&&item.type==='box'){
      if(item.icon==='swan')el.classList.add('cover-title');
      else if(item.text===coverNavigationHint)el.classList.add('cover-hint');
      else el.classList.add('cover-credit');
    }
    const size=Number.isFinite(item.fontSize)?item.fontSize:defaultFont(item);
    el.style.fontSize=Math.min(120,Math.max(3.5,size))+'px';
    Object.assign(el.style,{left:item.x+'px',top:item.y+'px',width:item.w+'px',height:item.h+'px'});
    el.style.setProperty('--fill',item.fill);
    el.style.setProperty('--ink',item.ink);
    const storyboardPhoto=storyboardPhotos.indexOf(item.src);
    const animatedIllustration=[steamshipImage,astronautImage,mapGuideImage,narrativeSceneImage,coastalStoryImage,grandfatherImage,storyboardIllustration].includes(item.src);
    if(item.href!==galleryUrl&&item.type==='image'&&(item.src==='pasadizocastillo.png'||item.layout==='storyboard-slot'||animatedIllustration||storyboardPhoto>=0||/^data:image\/(png|jpeg|webp|gif);base64,/.test(item.src))){
      if(animatedIllustration)el.classList.add('animated-illustration');
      if(item.src===astronautImage){
        el.classList.add('astronaut-illustration');
        el.title='Doble clic para editar el tamaño del astronauta';
      }
      const img=document.createElement('img');
      img.src=item.src===astronautImage?astronautImage+'?v=5':item.src===mapGuideImage?mapGuideImage+'?v=6':item.src===storyboardIllustration?item.src+'?v=4':item.src===grandfatherImage?item.src+'?v=3':animatedIllustration?item.src+'?v=2':item.src==='esc5.png'?'esc5.png?v=2':item.src;
      img.alt=item.src===steamshipImage?'Barco a vapor de cuatro chimeneas':item.text||(storyboardPhoto>=0?'Escena '+(storyboardPhoto+1):'');
      el.append(img);
      if(storyboardPhoto>=0||item.layout==='storyboard-slot'){
        el.classList.add('storyboard-photo');
        const expand=document.createElement('button');
        expand.type='button';
        expand.className='storyboard-expand';
        expand.textContent='⛶';
        expand.title='Ver '+img.alt+' a pantalla completa';
        expand.setAttribute('aria-label',expand.title);
        expand.onclick=()=>{
          const preview=$('storyboard-preview');
          const photo=preview.querySelector('img');
          photo.src=img.src;
          photo.alt=img.alt;
          preview.showModal();
        };
        el.append(expand);
      }
    }else if((item.type==='video'&&(item.src==='portal-intermundos.mp4'||moodVideoPaths.has(item.src)))||(item.type==='audio'&&moodAudioPaths.has(item.src))){
      const player=document.createElement(item.type);
      player.src=item.src==='portal-intermundos.mp4'?item.src+'?v=2':item.src;
      if(item.type==='video')player.playsInline=true;
      player.preload='metadata';
      player.setAttribute('aria-label',item.text);
      const controls=document.createElement('div');
      controls.className='video-controls';
      const play=document.createElement('button');
      play.type='button';
      play.textContent='Play';
      play.setAttribute('aria-label','Reproducir o pausar '+item.text);
      play.onclick=async ()=>{
        try{
          if(player.paused)await player.play();
          else player.pause();
        }catch{tell('No se pudo reproducir la grabación.');}
      };
      const stop=document.createElement('button');
      stop.type='button';
      stop.textContent='Stop';
      stop.setAttribute('aria-label','Detener '+item.text);
      stop.onclick=()=>{
        player.pause();
        if(player.readyState>0)player.currentTime=0;
      };
      player.addEventListener('play',()=>play.textContent='Pause');
      player.addEventListener('pause',()=>play.textContent='Play');
      player.addEventListener('ended',()=>play.textContent='Play');
      controls.append(play,stop);
      if(item.src==='portal-intermundos.mp4'&&el.requestFullscreen){
        const fullscreen=document.createElement('button');
        fullscreen.type='button';
        fullscreen.className='video-fullscreen';
        const updateFullscreen=()=>{
          const active=document.fullscreenElement===el;
          fullscreen.textContent=active?'↙':'⛶';
          const label=active?'Salir de pantalla completa':'Ver video a pantalla completa';
          fullscreen.title=label;
          fullscreen.setAttribute('aria-label',label);
        };
        fullscreen.onclick=async()=>{
          try{
            if(document.fullscreenElement===el)await document.exitFullscreen();
            else await el.requestFullscreen();
          }catch{tell('No se pudo cambiar a pantalla completa.');}
        };
        el.addEventListener('fullscreenchange',updateFullscreen);
        updateFullscreen();
        controls.append(fullscreen);
      }
      if(item.type==='audio'){
        const title=document.createElement('span');
        title.textContent=item.text;
        el.append(player,title,controls);
      }else if(moodVideoPaths.has(item.src)){
        const title=document.createElement('span');
        title.textContent=item.text;
        el.classList.add('mood-video');
        el.append(title,player,controls);
      }else el.append(player,controls);
    }else if(item.type==='mood-photo'&&(moodPhotoPaths.has(item.src)||isUploadedPhoto(item.src))){
      const photo=document.createElement('img');
      photo.src=item.src;
      photo.alt=item.text;
      el.append(photo);
    }else if(item.href===galleryUrl){
      const label=document.createElement('span');
      label.textContent=item.text;
      const link=document.createElement('a');
      link.className='gallery-link';
      link.href=item.href;
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.textContent='Ver imagen 360°';
      el.classList.add('gallery-card');
      if(item.src==='galeria.png'||/^data:image\/(png|jpeg|webp|gif);base64,/.test(item.src)){
        const preview=document.createElement('img');
        preview.alt=item.text;
        preview.src=item.src;
        el.append(preview,link);
      }else el.append(label,link);
    }else if(realisticStyleLabel.test(item.text.trim())){
      const photo=document.createElement('img');
      photo.src='halcon.png';
      photo.alt='Halcón junto a un pergamino en una celda de piedra';
      const caption=document.createElement('span');
      caption.textContent=item.text;
      el.classList.add('realistic-style-card');
      el.append(photo,caption);
    }else if(item.icon==='swan'&&item.section==='cover'){
      const title=document.createElement('strong');
      const subtitle=document.createElement('span');
      const separator=item.text.indexOf('. ');
      title.textContent=separator<0?item.text:item.text.slice(0,separator);
      subtitle.textContent=separator<0?'':item.text.slice(separator+2);
      el.append(title,subtitle);
    }else if(item.icon==='swan'){
      const title=document.createElement('span');
      title.textContent=item.text;
      const icon=document.createElement('img');
      icon.className='swan';
      icon.src='swan.svg?v=4';
      icon.alt='Cisne blanco nadando';
      title.append(' ',icon);
      el.append(title);
    }else if(item.type==='terminal'&&pageUrl(item.pageLink)){
      const label=textWithPageLinks(item.text);
      const link=document.createElement('a');
      link.className='gallery-link terminal-link';
      link.href=pageUrl(item.pageLink);
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.textContent='Abrir página';
      el.classList.add('linked-terminal');
      el.append(label,link);
    }else if(/https?:\/\//i.test(item.text))el.append(textWithPageLinks(item.text));
    else el.textContent=item.text;
    if(item.layout==='cover'){
      const institution=document.createElement('span');
      institution.className='cover-institution';
      const module=document.createElement('span');
      module.className='cover-module';
      module.textContent='- CITEP- UBA · Módulo 4';
      institution.append('Diplomatura en tecnologías inmersivas',document.createElement('br'),module);
      el.textContent=item.text.replace(/^MÓDULO 4\s*·\s*/i,'').replace(/ · TRABAJO FINAL$/,'\n· TRABAJO FINAL');
      el.append(institution);
    }
    const flowHeading=item.type==='panel'&&/^flujo de navegaci[oó]n$/i.test(item.text.trim())&&
      (!item.section||item.section==='flow'&&item.w<=200);
    if(flowHeading)el.classList.add('flow-heading');
    const sectionHeading=item.type==='panel'&&(
      (item.section==='ped'&&/^ficha pedag[oó]gica$/i.test(item.text.trim()))||
      moodboardHeadings.includes(item.text.trim())||flowHeading
    );
    if(sectionHeading&&view.requestFullscreen){
      const fullscreen=document.createElement('button');
      fullscreen.type='button';
      fullscreen.className='section-fullscreen';
      fullscreen.dataset.heading=item.text.trim()===moodboardHeadings[1]?'Moodboard narrativo':item.text.trim();
      updateSectionFullscreenButton(fullscreen);
      fullscreen.onclick=async()=>{
        try{
          if(document.fullscreenElement===view)await document.exitFullscreen();
          else{
            fullscreenSection=flowHeading?'flow':item.section;
            fullscreenMoodHeading=moodboardHeadings.includes(item.text.trim())?item:null;
            moodBoardCamera=fullscreenMoodHeading?camera:null;
            await view.requestFullscreen();
          }
        }catch{
          if(document.fullscreenElement!==view)fullscreenMoodHeading=moodBoardCamera=null;
          tell('No se pudo cambiar a pantalla completa.');
        }
      };
      el.append(fullscreen);
    }
    if(item.type==='text'&&item.id===selected){
      const handle=document.createElement('span');
      handle.className='text-drag-handle';
      handle.title='Arrastrar texto';
      handle.textContent='\u2725';
      el.append(handle);
    }
    fragment.append(el);
  });
  world.append(fragment);
  const links=$('paths');
  links.replaceChildren();
  const astronaut=state.items.find(item=>item.src===astronautImage);
  if(spatialHeading&&astronaut&&(!visibleIds||visibleIds.has(astronaut.id))){
    const scale=Math.min(astronaut.w/460,astronaut.h/420);
    const startX=spatialHeading.x,startY=spatialHeading.y+spatialHeading.h*.72;
    const endX=astronaut.x+215*scale,endY=astronaut.y+171*scale;
    const bendX=Math.min(startX,endX)-29*scale;
    const midY=(startY+endY)/2;
    const shape=(sway,dx,dy)=>`M ${startX} ${startY} C ${bendX+sway} ${startY-9} ${bendX-sway} ${midY+7} ${endX+dx} ${endY+dy}`;
    const resting=shape(0,0,3*scale),drifting=shape(14*scale,5*scale,-4*scale);
    const thread=document.createElementNS('http://www.w3.org/2000/svg','path');
    thread.setAttribute('class','astronaut-thread');
    thread.setAttribute('d',resting);
    thread.setAttribute('stroke-width',Math.max(.65,2.5*scale));
    const wave=document.createElementNS(thread.namespaceURI,'animate');
    wave.setAttribute('attributeName','d');
    wave.setAttribute('values',[resting,drifting,resting].join(';'));
    wave.setAttribute('dur','5.6s');
    wave.setAttribute('repeatCount','indefinite');
    thread.append(wave);
    links.append(thread);
  }
  const handles=[];
  state.edges.forEach(([from,to,style],index)=>{
    const a=find(from),b=find(to);
    if(!a||!b||(visibleIds&&(!visibleIds.has(a.id)||!visibleIds.has(b.id))))return;
    const [baseX1,baseY1]=attach(a,b),[baseX2,baseY2]=attach(b,a);
    const [sx,sy]=style?.startOffset??[0,0], [ex,ey]=style?.endOffset??[0,0];
    const x1=baseX1+sx,y1=baseY1+sy,x2=baseX2+ex,y2=baseY2+ey;
    const curved=style?.curved??(a.type==='note'||b.type==='note');
    const customBend=curved&&style?.bendOffset;
    const mx=(x1+x2)/2,my=(y1+y2)/2;
    let bendOffset=customBend||[0,0];
    const connector=document.createElementNS('http://www.w3.org/2000/svg',curved?'path':'line');
    let attributes={x1,y1,x2,y2,stroke:'#607b91','stroke-width':2,'marker-end':'url(#arrow)'};
    if(customBend){
      const [bx,by]=customBend;
      attributes={d:`M ${x1} ${y1} Q ${mx+2*bx} ${my+2*by} ${x2} ${y2}`,fill:'none','marker-end':'url(#arrow)'};
    }else if(curved){
      const dx=x2-x1,dy=y2-y1;
      const length=Math.hypot(dx,dy)||1;
      const ux=dx/length,uy=dy/length;
      const gap=Math.min(2.5,length*.12);
      const bend=Math.min(10,length*.26);
      bendOffset=[-.75*uy*bend,.75*ux*bend];
      const start=[x1+ux*gap,y1+uy*gap];
      const end=[x2-ux*gap,y2-uy*gap];
      const first=[x1+dx*.33-uy*bend,y1+dy*.33+ux*bend];
      const second=[x1+dx*.67-uy*bend,y1+dy*.67+ux*bend];
      const d='M '+start.join(' ')+' C '+first.join(' ')+' '+second.join(' ')+' '+end.join(' ');
      attributes={d,fill:'none',stroke:'#000',opacity:.68,'stroke-width':.9,'stroke-linecap':'round','marker-end':'url(#mood-arrow)'};
    }
    if(style){
      attributes.stroke=style.color;
      attributes['stroke-width']=style.width;
      if(!customBend&&(curved||a.section!=='mood'||b.section!=='mood'))attributes['marker-end']='url(#mood-arrow)';
    }
    if(a.section==='mood'&&b.section==='mood'&&attributes['marker-end']==='url(#arrow)'){
      attributes['marker-end']='url(#mood-triangle)';
    }
    const hit=connector.cloneNode();
    for(const [key,value] of Object.entries(attributes)){
      connector.setAttribute(key,value);
      hit.setAttribute(key,value);
    }
    hit.setAttribute('stroke-width',9);
    hit.setAttribute('stroke','transparent');
    hit.removeAttribute('marker-end');
    hit.setAttribute('class','connector-hit');
    hit.dataset.edge=index;
    if(selectedEdge===index){
      connector.setAttribute('stroke','#2876e8');
      connector.setAttribute('opacity',1);
      const [bx,by]=bendOffset;
      for(const [name,x,y] of [['startOffset',x1,y1],['endOffset',x2,y2],['bendOffset',mx+bx,my+by]]){
        const handle=document.createElementNS('http://www.w3.org/2000/svg','circle');
        for(const [key,value] of Object.entries({cx:x,cy:y,r:Math.max(2.5,5/camera.s),class:'connector-handle'}))handle.setAttribute(key,value);
        handle.dataset.endpoint=name;
        if(name==='bendOffset'){
          handle.dataset.offset=JSON.stringify(bendOffset);
          const title=document.createElementNS('http://www.w3.org/2000/svg','title');
          title.textContent='Arrastrá para doblar la flecha';
          handle.append(title);
        }
        handles.push(handle);
      }
    }
    links.append(connector,hit);
  });
  links.append(...handles);
  $('undo').disabled=!past.length;
  $('redo').disabled=!future.length;
  for(const id of ['edit','copy-item','duplicate','remove','color'])$(id).disabled=!find(selected);
  if(selectedEdge!==null){$('edit').disabled=false;$('remove').disabled=false;$('copy-item').disabled=false;}
  if(find(selected)?.type==='text')$('color').disabled=true;
  $('paste-item').disabled=!boardClipboard;
  const fill=find(selected)?.fill;
  if(/^#[0-9a-f]{6}$/i.test(fill||''))$('color').value=fill;
}
function drawCamera(){
  const {x,y,s}=camera;
  world.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';
  view.style.backgroundSize=24*s+'px '+24*s+'px';
  view.style.backgroundPosition=x+'px '+y+'px';
  $('zoom').textContent=Math.round(s*100)+' %';
}
function fit(x=0,y=0,w=1880,h=862,maxZoom=2){
  const fullscreen=document.fullscreenElement===view;
  const top=fullscreen?16:view.previousElementSibling.offsetHeight+20;
  const height=Math.max(100,innerHeight-top-(fullscreen?16:54));
  const s=Math.min((innerWidth-32)/w,height/h,maxZoom);
  camera={x:(innerWidth-w*s)/2-x*s,y:top+(height-h*s)/2-y*s,s};
  drawCamera();
}
function zoom(ratio,x=innerWidth/2,y=innerHeight/2){
  const s=Math.max(.08,Math.min(4,camera.s*ratio));
  camera={x:x-(x-camera.x)*s/camera.s,y:y-(y-camera.y)*s/camera.s,s};
  drawCamera();
}
function editEdge(){
  const edge=state.edges[selectedEdge];
  if(!edge)return;
  const [from,to,style]=edge;
  for(const [control,value] of [['edge-from',from],['edge-to',to]]){
    const select=$(control);
    select.replaceChildren();
    const nodes=state.items.filter(item=>item.type!=='frame');
    nodes.forEach((item,index)=>{
      const option=document.createElement('option');
      option.value=item.id;
      option.textContent=item.text.split('\n')[0].slice(0,70)||('Elemento '+(index+1));
      select.append(option);
    });
    select.value=value;
  }
  const curved=find(from)?.type==='note'||find(to)?.type==='note';
  $('edge-color').value=style?.color??(curved?'#000000':'#607b91');
  $('edge-width').value=style?.width??(curved ? .9 : 2);
  $('edge-curve').checked=style?.curved??curved;
  $('edge-editor').returnValue='';
  $('edge-editor').showModal();
}
$('edge-editor').addEventListener('close',()=>{
  if($('edge-editor').returnValue!=='save'||!state.edges[selectedEdge])return;
  const from=$('edge-from').value,to=$('edge-to').value;
  const [currentFrom,currentTo]=state.edges[selectedEdge];
  const sameEndpoints=from===currentFrom&&to===currentTo;
  if(from===to||(!sameEndpoints&&state.edges.some(([a,b])=>a===from&&b===to))){
    tell('Elige dos elementos distintos y una nueva flecha.');
    return;
  }
  change(()=>{
    const [oldFrom,oldTo,oldStyle]=state.edges[selectedEdge];
    const style={color:$('edge-color').value,width:+$('edge-width').value,curved:$('edge-curve').checked};
    if(from===oldFrom&&oldStyle?.startOffset)style.startOffset=oldStyle.startOffset;
    if(to===oldTo&&oldStyle?.endOffset)style.endOffset=oldStyle.endOffset;
    if(style.curved&&from===oldFrom&&to===oldTo&&oldStyle?.bendOffset)style.bendOffset=oldStyle.bendOffset;
    state.edges[selectedEdge]=[from,to,style];
  });
});
function edit(id){
  const item=find(id);
  if(!item)return;
  editing=id;
  openItemEditor(item);
}
function openItemEditor(item){
  $('copy').value=item.text;
  const linkField=$('page-link');
  linkField.disabled=item.type!=='terminal';
  $('page-link-row').hidden=linkField.disabled;
  linkField.value=linkField.disabled?'':item.pageLink??'';
  $('font-size').value=Number.isFinite(item.fontSize)?item.fontSize:defaultFont(item);
  $('copy').disabled=item.type==='image';
  $('width').value=Math.round(item.w);
  $('height').value=Math.round(item.h);
  $('editor').returnValue='';
  $('editor').showModal();
  if(item.src===astronautImage)$('width').select();
  else $('copy').select();
}
$('editor').addEventListener('close',()=>{
  const draft=textDraft;
  const item=find(editing);
  textDraft=null;
  editing=null;
  if($('editor').returnValue!=='save')return;
  const fields={text:$('copy').value,w:+$('width').value,h:+$('height').value,fontSize:+$('font-size').value};
  if(draft&&fields.text.trim()){
    change(()=>{
      state.items.push({...draft,...fields});
      selectedEdge=null;
      selected=draft.id;
    });
  }else if(item){
    if(item.type==='terminal'){
      const value=$('page-link').value.trim();
      fields.pageLink=pageUrl(value);
      if(value&&!fields.pageLink){
        tell('Ingresa una URL que empiece con https:// o http://');
        return;
      }
    }
    change(()=>Object.assign(item,fields));
  }
});
function startText(clientX,clientY){
  const x=(clientX-camera.x)/camera.s,y=(clientY-camera.y)/camera.s;
  textDraft={id:crypto.randomUUID(),type:'text',x,y,w:90,h:30,fontSize:8,text:'',fill:'transparent',ink:'#172638'};
  openItemEditor(textDraft);
}
function setMode(value){
  mode=mode===value?'':value;
  origin=null;
  $('pan').setAttribute('aria-pressed',mode==='pan');
  $('connect').setAttribute('aria-pressed',mode==='connect');
  $('text-tool').setAttribute('aria-pressed',mode==='text');
  view.classList.toggle('placing-text',mode==='text');
  tell(mode==='text'?'Haz clic donde quieras escribir':mode==='connect'?'Seleccioná el origen y luego el destino':'Doble clic para editar');
  render();
}
view.addEventListener('pointerdown',e=>{
  if(!readOnly)return editPointerDown(e);
  if(e.button!==0&&e.button!==1)return;
  if(e.button===0&&e.target.closest('video,.video-controls,.gallery-link,.section-fullscreen,.storyboard-expand'))return;
  gesture={x:e.clientX,y:e.clientY,initialX:camera.x,initialY:camera.y,pointer:e.pointerId};
  view.setPointerCapture(e.pointerId);
});
function editPointerDown(e){
  if(e.button!==0&&e.button!==1)return;
  if(e.button===0&&e.target.closest('video,.video-controls,.gallery-link,.section-fullscreen,.storyboard-expand'))return;
  if(e.button===0&&mode==='text'){
    setMode('text');
    startText(e.clientX,e.clientY);
    return;
  }
  const handle=e.target.closest('.connector-handle');
  if(handle&&selectedEdge!==null&&mode===''&&e.button===0){
    const endpoint=handle.dataset.endpoint;
    const style=state.edges[selectedEdge][2];
    const offset=endpoint==='bendOffset'?JSON.parse(handle.dataset.offset):style?.[endpoint]??[0,0];
    gesture={edgeIndex:selectedEdge,endpoint,offset,x:e.clientX,y:e.clientY,pointer:e.pointerId};
    view.setPointerCapture(e.pointerId);
    return;
  }
  const edge=e.target.closest('.connector-hit');
  if(edge&&mode===''&&e.button===0){
    const index=Number(edge.dataset.edge);
    const alreadySelected=selectedEdge===index;
    selected=null;
    selectedEdge=index;
    render();
    if(alreadySelected)editEdge();
    else tell('Arrastra cualquiera de los dos nodos para ajustar la flecha.');
    return;
  }
  selectedEdge=null;
  const id=e.target.closest('.item')?.dataset.id;
  if(mode==='connect'&&id&&e.button===0){
    if(origin&&origin!==id){
      if(!state.edges.some(([a,b])=>a===origin&&b===id))change(()=>state.edges.push([origin,id]));
      origin=null;
      render();
    }else{
      origin=id;
      render();
    }
    return;
  }
  const textHandle=e.button===0&&e.target.closest('.text-drag-handle');
  if(textHandle&&mode==='pan')setMode('pan');
  const item=mode==='pan'||e.button===1?null:find(id);
  selected=item?.id||null;
  gesture={id:item?.id,x:e.clientX,y:e.clientY,initialX:item?.x??camera.x,initialY:item?.y??camera.y,before:null,handle:!!textHandle,placeText:mode===''&&e.button===0&&(!item||e.target.closest('.board-backdrop'))};
  view.setPointerCapture(e.pointerId);
  render();
}
view.addEventListener('pointermove',e=>{
  if(!gesture||(gesture.pointer!==undefined&&gesture.pointer!==e.pointerId))return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(!gesture.moved&&Math.hypot(dx,dy)<4)return;
  gesture.moved=true;
  if(gesture.edgeIndex!==undefined){
    gesture.before??=structuredClone(state);
    const edge=state.edges[gesture.edgeIndex];
    const curved=find(edge[0])?.type==='note'||find(edge[1])?.type==='note';
    edge[2]??={color:curved?'#000000':'#607b91',width:curved ? .9 : 2,curved};
    if(gesture.endpoint==='bendOffset')edge[2].curved=true;
    edge[2][gesture.endpoint]=[gesture.offset[0]+dx/camera.s,gesture.offset[1]+dy/camera.s];
    render();
  }else if(gesture.id){
    gesture.before??=structuredClone(state);
    Object.assign(find(gesture.id),{x:gesture.initialX+dx/camera.s,y:gesture.initialY+dy/camera.s});
    render();
  }else{
    camera.x=gesture.initialX+dx;
    camera.y=gesture.initialY+dy;
    drawCamera();
  }
});
let lastTap;
view.addEventListener('pointerup',()=>{
  if(gesture?.before)record(gesture.before);
  if(gesture&&!gesture.moved&&!gesture.handle&&(gesture.id||gesture.placeText)){
    const now=Date.now();
    const id=gesture.placeText?null:gesture.id;
    const {x,y}=gesture;
    if(lastTap?.id===id&&now-lastTap.time<400&&Math.hypot(x-lastTap.x,y-lastTap.y)<12){
      lastTap=null;
      if(id)edit(id);
      else startText(x,y);
    }else lastTap={id,time:now,x,y};
  }else lastTap=null;
  gesture=null;
});
view.addEventListener('pointercancel',()=>{
  if(gesture?.before){state=gesture.before;render();}
  gesture=null;
});
view.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014),e.clientX,e.clientY);},{passive:false});
function create(type,src){
  const id=crypto.randomUUID();
  const fill={note:sky,decision:'#ffe390',action:mint,terminal:orange,data:pale,question:sky,text:'transparent'}[type]||white;
  change(()=>{
    state.items.push({id,type,x:(innerWidth/2-camera.x)/camera.s-75,y:(innerHeight/2-camera.y)/camera.s-40,w:150,h:type==='image'?115:80,text:type==='image'?'Imagen':'',fill,ink:'#172638',src});
    selected=id;
  });
  if(type!=='image')edit(id);
}
document.querySelectorAll('[data-add]').forEach(button=>button.onclick=()=>create(button.dataset.add));
$('text-tool').onclick=()=>setMode('text');
$('shape').onchange=e=>{if(e.target.value)create(e.target.value);e.target.value='';};
$('pan').onclick=()=>setMode('pan');
$('connect').onclick=()=>setMode('connect');
$('edit').onclick=()=>selectedEdge===null?edit(selected):editEdge();
$('color').onchange=e=>{if(find(selected))change(()=>find(selected).fill=e.target.value);};
function addItemCopy(item,offset){
  change(()=>{
    const id=crypto.randomUUID();
    state.items.push({...structuredClone(item),id,x:item.x+offset,y:item.y+offset});
    selectedEdge=null;
    selected=id;
  });
}
$('copy-item').onclick=()=>{
  const arrow=state.edges[selectedEdge];
  const item=find(selected);
  if(!arrow&&!item)return;
  boardClipboard=arrow?{arrow:structuredClone(arrow)}:{item:structuredClone(item)};
  pasteCount=0;
  render();
  tell(arrow?'Flecha copiada':'Forma copiada');
};
$('paste-item').onclick=()=>{
  if(!boardClipboard)return;
  if(boardClipboard.item){
    addItemCopy(boardClipboard.item,22*++pasteCount);
    return;
  }
  const [from,to,original]=boardClipboard.arrow;
  const a=find(from),b=find(to);
  if(!a||!b){
    tell('Para pegar la flecha, recupera primero sus dos formas.');
    return;
  }
  const curved=a.type==='note'||b.type==='note';
  const style={color:curved?'#000000':'#607b91',width:curved ? .9 : 2,curved,...original};
  const [x1,y1]=attach(a,b),[x2,y2]=attach(b,a);
  const dx=x2-x1,dy=y2-y1,length=Math.hypot(dx,dy);
  const distance=12*++pasteCount;
  const offset=length?[-dy/length*distance,dx/length*distance]:[0,distance];
  for(const endpoint of ['startOffset','endOffset']){
    const [x,y]=style[endpoint]??[0,0];
    style[endpoint]=[x+offset[0],y+offset[1]];
  }
  change(()=>{
    state.edges.push([from,to,style]);
    selected=null;
    selectedEdge=state.edges.length-1;
  });
};
$('duplicate').onclick=()=>{
  const item=find(selected);
  if(item)addItemCopy(item,22);
};
$('remove').onclick=()=>{
  if(selectedEdge!==null){
    change(()=>{state.edges.splice(selectedEdge,1);selectedEdge=null;});
    return;
  }
  if(!find(selected))return;
  change(()=>{
    state.items=state.items.filter(item=>item.id!==selected);
    state.edges=state.edges.filter(edge=>!edge.includes(selected));
    selected=origin=null;
  });
};
$('undo').onclick=()=>history(past,future);
$('redo').onclick=()=>history(future,past);
$('fit').onclick=()=>{
  activeSection=null;
  $('section-step').textContent='';
  if(!state.items.length){fit();return;}
  fit(...sectionBounds(state.items,24));
};
$('in').onclick=()=>zoom(1.25);
$('out').onclick=()=>zoom(.8);
const sectionViews=[
  ['cover','Portada',[147,20,244,161]],
  ['ped','Ficha pedagógica',[402,20,631,486]],
  ['mood','Moodboard',[10,419,935,480]],
  ['flow','Flujo de navegación',[1118,20,752,300]],
  ['cards','Storyboard',[1118,465,678,380]],
  ['consigna','Consigna',[1300,900,110,51]]
];
let activeSection=null;
function presentationViews(){
  const numberLabel=/^([0-5])[.)]?$/;
  const views=sectionViews.map(([name,label,fallback],number)=>{
    const items=state.items.filter(item=>item.section===name&&!numberLabel.test(item.text.trim()));
    return {name,label,number,fallback,items,bounds:items.length?sectionBounds(items):fallback};
  });
  const markers=new Map();
  for(const item of state.items){
    const match=item.text.trim().match(numberLabel);
    if(!match)continue;
    const center=item.x+item.w/2;
    const candidates=views.filter(view=>view.number===Number(match[1])).map(view=>{
      const [x,y,w]=view.bounds;
      const distance=y-(item.y+item.h);
      const score=distance>=-16&&center>=x-48&&center<=x+w+48?Math.abs(distance):Infinity;
      return {view,score};
    }).sort((a,b)=>a.score-b.score);
    const {view,score}=candidates[0];
    if(score===Infinity||score>200||score>=(markers.get(view)?.score??Infinity))continue;
    markers.set(view,{item,score});
  }
  for(const [view,marker] of markers){
    view.marker=marker.item;
  }
  return views;
}
function showSection(view){
  if(!view)return;
  activeSection=view.name;
  $('section-step').textContent=view.label;
  fit(...(view.items.length?sectionBounds(view.items,12):view.fallback),4);
}
let fullscreenSection=null;
let fullscreenMoodHeading=null, moodBoardCamera=null;
function fullscreenMoodItems(){
  if(document.fullscreenElement!==view||!fullscreenMoodHeading)return null;
  const [spatial,narrative]=moodboardHeadings.map(text=>state.items.find(item=>item.type==='panel'&&item.text===text));
  if(!spatial||!narrative)return [fullscreenMoodHeading];

  const frames=state.items.filter(item=>item.type==='frame'&&item.section===spatial.section);
  const mediaFrame=frames.find(item=>item.x===narrative.x&&item.y>=narrative.y+narrative.h);
  const spatialFrame=frames.find(item=>item.x>=spatial.x+spatial.w&&item.x<narrative.x&&item.y===spatial.y);
  const isNarrative=fullscreenMoodHeading.id===narrative.id;
  return state.items.filter(item=>{
    if(item===spatial||item===narrative)return item.id===fullscreenMoodHeading.id;
    if(item.src===astronautImage||item.src===mapGuideImage)return !isNarrative;
    if([narrativeSceneImage,coastalStoryImage,grandfatherImage].includes(item.src))return isNarrative;
    if(item.section!==spatial.section)return false;
    if(spatial.section==='mood')return (item.x>=(mediaFrame?.x??narrative.x))===isNarrative;
    const frame=isNarrative?mediaFrame:spatialFrame;
    return frame&&item.x>=frame.x&&item.x<frame.x+frame.w&&item.y>=frame.y&&item.y<frame.y+frame.h;
  });
}
function updateSectionFullscreenButton(button){
  const fullscreen=document.fullscreenElement===view;
  const label=fullscreen?'Salir de pantalla completa':'Ver '+button.dataset.heading+' a pantalla completa';
  button.textContent=fullscreen?'↙':'⛶';
  button.title=label;
  button.setAttribute('aria-label',label);
}
document.addEventListener('fullscreenchange',event=>{
  if(event.target!==view)return;
  if(fullscreenMoodHeading){
    const items=fullscreenMoodItems();
    if(items)fit(...sectionBounds(items,12),4);
    else{
      camera=moodBoardCamera;
      fullscreenMoodHeading=moodBoardCamera=null;
      drawCamera();
    }
    render();
    return;
  }
  view.querySelectorAll('.section-fullscreen').forEach(updateSectionFullscreenButton);
  const section=document.fullscreenElement===view?fullscreenSection:activeSection;
  if(section){
    showSection(presentationViews().find(candidate=>candidate.name===section));
  }
});
$('jump').onchange=e=>{
  showSection(presentationViews().find(view=>view.name===e.target.value));
  e.target.value='';
  e.target.blur();
};
$('export').onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=url;
  a.download='tablero-prototipado.json';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
function choose(kind,accept){fileMode=kind;$('file').accept=accept;$('file').click();}
$('import').onclick=()=>choose('board','.json');
$('image').onclick=()=>choose('image','image/png,image/jpeg,image/webp,image/gif');
$('file').onchange=async e=>{
  const file=e.target.files[0],kind=fileMode;
  e.target.value='';
  if(!file)return;
  try{
    if(kind==='image'){
      if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type)||file.size>2500000){tell('Elegí una imagen compatible de hasta 2,5 MB.');return;}
      const selection=find(selected);
      const slot=selection?.type==='reference'||selection?.type==='mood-photo'||selection?.href===galleryUrl?selected:null;
      const reader=new FileReader();
      reader.onload=()=>{
        const item=find(slot);
        if(item?.layout==='storyboard-slot')change(()=>Object.assign(item,{type:'image',src:reader.result,text:'Escena del storyboard'}));
        else if(item?.type==='reference'||item?.type==='mood-photo'||item?.href===galleryUrl)change(()=>Object.assign(item,{type:item.type==='mood-photo'?'mood-photo':'image',src:reader.result}));
        else create('image',reader.result);
      };
      reader.onerror=()=>tell('No se pudo leer la imagen.');
      reader.readAsDataURL(file);
    }else{
      const next=JSON.parse(await file.text());
      if(!valid(next))throw Error();
      change(()=>{state=next;selected=origin=selectedEdge=null;});
      $('fit').click();
    }
  }catch{tell('No se pudo importar el tablero.');}
};
const sectionArrows={ArrowLeft:-1,ArrowRight:1};
const pressedSectionArrows=new Set();
function boardShortcutTarget(e){
  return !e.defaultPrevented&&!e.altKey&&!e.target.isContentEditable&&!$('editor').open&&!$('edge-editor').open&&!$('storyboard-preview').open&&!e.target.matches('input,textarea,select,video');
}
document.addEventListener('keydown',e=>{
  if(!boardShortcutTarget(e))return;
  const modifier=e.ctrlKey||e.metaKey;
  const k=e.key.toLowerCase();
  if(!modifier&&Object.hasOwn(sectionArrows,e.key)){
    e.preventDefault();
    if(!e.repeat)pressedSectionArrows.add(e.key);
    return;
  }
  if(!modifier&&/^\d$/.test(k)){
    e.preventDefault();
    if(!e.repeat)showSection(presentationViews().find(view=>view.number===Number(k)));
    return;
  }
  if(readOnly||e.target.matches('.video-controls button,.gallery-link,.section-fullscreen,.storyboard-expand'))return;
  const action=modifier?{z:e.shiftKey?'redo':'undo',y:'redo',d:'duplicate',c:'copy-item',v:'paste-item'}[k]:{delete:'remove',backspace:'remove',enter:'edit',escape:'clear'}[k];
  if(!action||((action==='copy-item'||action==='paste-item')&&$(action).disabled))return;
  e.preventDefault();
  if(action==='clear'){selected=origin=selectedEdge=null;if(mode)setMode(mode);else render();}
  else $(action).click();
});
document.addEventListener('keyup',e=>{
  if(!pressedSectionArrows.delete(e.key)||!boardShortcutTarget(e)||e.ctrlKey||e.metaKey)return;
  e.preventDefault();
  if(fullscreenMoodItems())return;
  const views=presentationViews();
  const index=views.findIndex(view=>view.name===activeSection);
  showSection(views[index+sectionArrows[e.key]]);
});
window.addEventListener('blur',()=>pressedSectionArrows.clear());
render();
showSection(presentationViews()[0]);




