/* ─────────────────────────────────────────────────────────────
   Laboratorio de enlaces · CONTENIDO DIDÁCTICO
   Aquí están las explicaciones, las preguntas y los dibujos.
   Se pueden editar los textos sin tocar el código del juego.

   · lecciones: tarjetas de explicación (título, texto y dibujo)
   · antes: qué lecciones aparecen al empezar cada reto
            clave 'serie-reto' (0 = Enlaces, 1 = Química orgánica;
            los retos se cuentan desde 0)
   · preguntas: pregunta rápida al superar cada reto
            o = opciones, ok = posición de la correcta (desde 0)
   ───────────────────────────────────────────────────────────── */
(function(){
const E={H:'var(--e-H)',C:'var(--e-C)',N:'var(--e-N)',O:'var(--e-O)',Cl:'var(--e-Cl)',Na:'var(--e-Na)',Ne:'var(--e-Ne)',Mg:'var(--e-Mg)'};
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" class="lt${o.b?' b':''}${o.s?' s':''}" text-anchor="${o.a||'start'}"${o.f?` style="fill:${o.f}"`:''}>${t}</text>`;
const dirs=(n,off=-90)=>Array.from({length:n},(_,i)=>{const a=(off+i*360/n)*Math.PI/180;return[Math.cos(a),Math.sin(a)]});
/* Átomo de Bohr pequeño. sh = electrones por capa; holes = huecos en la última capa */
function bohr(cx,cy,sh,c,o={}){const r0=o.r0||14,st=o.step||11;let h='';
  sh.forEach((n,k)=>{const r=r0+st*(k+1),last=k===sh.length-1,tot=last&&o.holes?n+o.holes:n;
    h+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${last&&o.ok?'var(--ok)':'var(--line)'}" stroke-width="${last&&o.ok?2.5:1.5}"${o.ghost&&last?' stroke-dasharray="3 4"':''}/>`;
    dirs(tot,-90+k*14).forEach(([x,y],i)=>{h+=i<n?`<circle cx="${cx+r*x}" cy="${cy+r*y}" r="${last?3.6:2.6}" fill="${c}"${last?'':' opacity=".55"'}/>`
      :`<circle cx="${cx+r*x}" cy="${cy+r*y}" r="3.6" fill="var(--holefill)" stroke="var(--hole)" stroke-width="1.6" stroke-dasharray="2 1.6"/>`})});
  h+=`<circle cx="${cx}" cy="${cy}" r="${r0-2}" fill="${c}"/><text x="${cx}" y="${cy+4.5}" class="lt nuc" text-anchor="middle">${o.label||''}</text>`;return h}
const arrow=(x1,y,x2)=>`<line x1="${x1}" y1="${y}" x2="${x2-8}" y2="${y}" stroke="var(--soft)" stroke-width="2.5" stroke-linecap="round"/><path d="M${x2} ${y} L${x2-10} ${y-6} L${x2-10} ${y+6}Z" fill="var(--soft)"/>`;
const ball=(x,y,el,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${E[el]}"/><text x="${x}" y="${y+4.5}" class="lt nuc" text-anchor="middle">${el}</text>`;
const stick=(a,b)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--bond)" stroke-width="4" stroke-linecap="round"/>`;

const PICS={
 atomo(){let h=bohr(215,92,[2,4],E.C,{r0:24,step:20,label:''});
  h=h.replace(/<circle cx="215" cy="92" r="22"[^>]*\/><text[^>]*><\/text>/,'');
  const pts=[[-7,-7],[5,-9],[-10,4],[9,3],[-2,0],[3,10],[-6,11],[11,-3],[-12,-4],[1,-13],[7,13],[-11,9]];
  pts.forEach(([x,y],i)=>{h+=`<circle cx="${215+x}" cy="${92+y}" r="5.5" fill="${i%2?'#9aa3b8':'#ff5a5f'}" stroke="var(--paper)" stroke-width="1"/>`});
  return h+`<line x1="203" y1="84" x2="112" y2="52" stroke="var(--soft)"/>`+T(8,38,'Núcleo:',{b:1})+T(8,56,'protones (+)')+T(8,74,'y neutrones')+
   `<line x1="104" y1="146" x2="193" y2="153" stroke="var(--soft)"/>`+T(8,151,'Electrón (−)',{b:1})+T(8,172,'Carbono: capas con 2 y 4',{s:1})},
 numero(){return `<rect x="14" y="30" width="96" height="112" rx="12" fill="var(--cat-nonmetal)" stroke="rgba(0,0,0,.15)"/>`+
   T(24,52,'8',{b:1,f:'#151b36'})+`<text x="62" y="102" text-anchor="middle" class="lt big" style="fill:#151b36">O</text>`+T(62,126,'Oxígeno',{a:'middle',f:'#151b36'})+
   arrow(120,52,150)+T(158,57,'Z = 8 → 8 protones (+)',{b:1})+T(158,85,'Neutro → 8 electrones (−)',{b:1})+
   T(158,118,'A = 16 (número másico)')+T(158,138,'16 − 8 = 8 neutrones')},
 capas(){return bohr(85,92,[2,8,1],E.Na,{label:'Na',r0:16,step:20})+
   T(176,46,'Sodio: Z = 11',{b:1})+T(176,74,'1ª capa: 2')+T(176,96,'2ª capa: 8')+T(176,118,'3ª capa: 1 (caben 8)')+T(176,148,'2 + 8 + 1 = 11',{b:1})},
 valencia(){const rows=[['H','','','','','','','He'],['Li','Be','B','C','N','O','F','Ne'],['Na','Mg','Al','Si','P','S','Cl','Ar']];
  const cat={H:'nonmetal',He:'noble',Li:'alkali',Be:'alkaline',B:'metalloid',C:'nonmetal',N:'nonmetal',O:'nonmetal',F:'halogen',Ne:'noble',Na:'alkali',Mg:'alkaline',Al:'posttrans',Si:'metalloid',P:'nonmetal',S:'nonmetal',Cl:'halogen',Ar:'noble'};
  const g=['1','2','13','14','15','16','17','18'];let h=T(4,30,'Grupo',{s:1});
  g.forEach((n,i)=>h+=T(72+i*31,30,n,{a:'middle',s:1}));
  rows.forEach((r,j)=>{h+=T(4,58+j*32,(j+1)+'',{s:1});r.forEach((s,i)=>{if(!s)return;const x=58+i*31,y=40+j*32,hl=s==='O';
    h+=`<rect x="${x}" y="${y}" width="28" height="28" rx="5" fill="var(--cat-${cat[s]})" stroke="${hl?'var(--sel)':'rgba(0,0,0,.12)'}" stroke-width="${hl?3:1}"/><text x="${x+14}" y="${y+19}" class="lt b" text-anchor="middle" style="fill:#151b36">${s}</text>`})});
  g.forEach((n,i)=>h+=T(72+i*31,156,(i+1)+'',{a:'middle',b:1}));
  return h+T(4,176,'e⁻ de valencia',{s:1})},
 octeto(){return bohr(70,88,[2,6],E.O,{label:'O',holes:2,r0:16,step:22})+arrow(132,88,190)+T(161,76,'+2 e⁻',{a:'middle',b:1})+
   bohr(250,88,[2,8],E.Ne,{label:'Ne',r0:16,step:22,ok:1})+T(70,162,'Oxígeno: 6',{a:'middle'})+T(250,162,'Neón: 8, completo',{a:'middle'})},
 covalente(){let h=`<circle cx="130" cy="88" r="40" fill="none" stroke="var(--ok)" stroke-width="2.5"/><circle cx="190" cy="88" r="40" fill="none" stroke="var(--ok)" stroke-width="2.5"/>`;
  h+=ball(130,88,'H',13)+ball(190,88,'H',13)+`<circle cx="160" cy="80" r="5" fill="${E.H}" stroke="var(--paper)"/><circle cx="160" cy="96" r="5" fill="#7c8496" stroke="var(--paper)"/>`;
  return h+`<line x1="166" y1="88" x2="232" y2="146" stroke="var(--soft)"/>`+T(236,152,'par',{b:1})+T(236,170,'compartido',{b:1})+T(20,40,'H + H → H₂',{b:1})+T(20,160,'Cada H tiene 2:',{s:1})+T(20,176,'su capa está llena',{s:1})},
 multiples(){let h=`<circle cx="118" cy="88" r="46" fill="none" stroke="var(--ok)" stroke-width="2.5"/><circle cx="202" cy="88" r="46" fill="none" stroke="var(--ok)" stroke-width="2.5"/>`;
  h+=ball(118,88,'O',14)+ball(202,88,'O',14);[[154,74],[166,74],[154,102],[166,102]].forEach(([x,y],i)=>h+=`<circle cx="${x}" cy="${y}" r="4.5" fill="${E.O}" opacity="${i%2?1:.7}"/>`);
  [[118,42],[82,72],[82,104],[118,134],[202,42],[238,72],[238,104],[202,134]].forEach(([x,y])=>h+=`<circle cx="${x}" cy="${y}" r="4" fill="${E.O}"/>`);
  return h+T(160,30,'O=O: 2 pares compartidos',{a:'middle',b:1})+T(160,170,'Una línea = un par',{a:'middle',s:1})},
 iones(){return bohr(64,84,[2,8,1],E.Na,{label:'Na',r0:14,step:15})+arrow(120,84,184)+T(152,70,'pierde 1 e⁻',{a:'middle',s:1})+
   bohr(250,84,[2,8],E.Na,{label:'Na',r0:14,step:15,ok:1})+`<circle cx="285" cy="44" r="12" fill="var(--ink)"/><text x="285" y="49" class="lt b" text-anchor="middle" style="fill:var(--bg)">+</text>`+
   T(64,152,'11 protones',{a:'middle',s:1})+T(64,170,'11 electrones',{a:'middle',s:1})+T(250,152,'11 protones',{a:'middle',s:1})+T(250,170,'10 electrones → Na⁺',{a:'middle',s:1,b:1})},
 ionico(){let h='';for(let j=0;j<4;j++)for(let i=0;i<7;i++){const x=58+i*34,y=34+j*34,na=(i+j)%2;
   h+=na?`<circle cx="${x}" cy="${y}" r="10" fill="${E.Na}"/><text x="${x}" y="${y+4.5}" class="lt b" text-anchor="middle" style="fill:#fff">+</text>`
        :`<circle cx="${x}" cy="${y}" r="15" fill="${E.Cl}"/><text x="${x}" y="${y+4.5}" class="lt b" text-anchor="middle" style="fill:#fff">−</text>`}
  return h+T(160,172,'Cristal de sal: Na⁺ y Cl⁻ alternados',{a:'middle',b:1})},
 carbono(){const P=[[60,100],[120,70],[180,100],[240,70]];let h='';for(let i=0;i<3;i++)h+=stick(P[i],P[i+1]);
  P.forEach(p=>h+=ball(p[0],p[1],'C',15));return h+T(160,150,'Cadenas de carbono: C–C–C–C…',{a:'middle',b:1})+T(160,170,'cada C forma 4 enlaces',{a:'middle',s:1})},
 isomeros(){const a=[[22,100],[62,76],[102,100],[142,76]],b=[[200,108],[240,84],[280,108],[240,44]];let h='';
  for(let i=0;i<3;i++)h+=stick(a[i],a[i+1]);h+=stick(b[0],b[1])+stick(b[1],b[2])+stick(b[1],b[3]);
  a.concat(b).forEach(p=>h+=ball(p[0],p[1],'C',13));
  return h+T(82,140,'butano',{a:'middle',b:1})+T(240,140,'metilpropano',{a:'middle',b:1})+T(82,160,'C₄H₁₀',{a:'middle'})+T(240,160,'C₄H₁₀',{a:'middle'})+T(160,180,'(sin dibujar los H)',{a:'middle',s:1})},
 grupos(){const R=[['–OH','alcohol','etanol, CH₃–CH₂–OH'],['C=O','cetona / aldehído','acetona'],['–COOH','ácido','ácido acético (vinagre)'],['–NH₂','amina','metilamina']];
  return R.map(([g,f,e],i)=>`<rect x="10" y="${12+i*42}" width="70" height="32" rx="8" fill="var(--holefill)" stroke="var(--hole)"/>`+T(45,33+i*42,g,{a:'middle',b:1})+T(92,26+i*42,f,{b:1})+T(92,42+i*42,e,{s:1})).join('')}
};

const L=[
 {id:'atomo',grupo:'El átomo',t:'El átomo por dentro',pic:'atomo',
  html:'<p>Todo está hecho de átomos. Cada átomo tiene en el centro un <b>núcleo</b> muy pequeño, con <b>protones</b> (carga +) y <b>neutrones</b> (sin carga).</p><p>Alrededor se mueven los <b>electrones</b> (carga −), colocados en <b>capas</b>. Aquí dibujamos los átomos así: el núcleo en el centro y las capas como anillos (es el <b>modelo de Bohr</b>).</p>'},
 {id:'numero',grupo:'El átomo',t:'El número atómico (Z)',pic:'numero',
  html:'<p>Lo que hace que un átomo sea de un elemento u otro es su número de protones: el <b>número atómico, Z</b>. Todos los átomos de oxígeno tienen 8 protones; con 7 serían nitrógeno.</p><p>Un átomo es <b>neutro</b>: tiene tantos electrones (−) como protones (+). Por eso <b>Z también te dice cuántos electrones tiene</b>.</p><p>El <b>número másico, A</b>, suma protones y neutrones.</p>'},
 {id:'capas',grupo:'El átomo',t:'Cómo se colocan los electrones',pic:'capas',
  html:'<p>Los electrones van llenando las capas <b>de dentro hacia fuera</b>. En los 20 primeros elementos caben:</p><p><b>1ª capa: 2</b> · <b>2ª capa: 8</b> · <b>3ª capa: 8</b> · el resto, en la 4ª.</p><p>El sodio (Z = 11) queda 2 + 8 + 1: su última capa solo tiene un electrón.</p>'},
 {id:'valencia',grupo:'El átomo',t:'Electrones de valencia',pic:'valencia',
  html:'<p>Los electrones de la <b>última capa</b> se llaman <b>electrones de valencia</b>. Son los únicos que participan en los enlaces.</p><p>La tabla periódica te los dice: en los grupos 1 y 2 hay 1 y 2; del grupo 13 al 18, <b>resta 10</b> (oxígeno, grupo 16 → 6). Y la fila, el <b>periodo</b>, dice cuántas capas tiene.</p>'},
 {id:'octeto',grupo:'El átomo',t:'¿Por qué 8?',pic:'octeto',
  html:'<p>Los <b>gases nobles</b> (helio, neón, argón…) casi nunca reaccionan. Su secreto: tienen la última capa <b>llena</b>, con 8 electrones (el helio, con 2). Eso los hace muy estables.</p><p>Los demás átomos se unen ganando, perdiendo o compartiendo electrones para <b>quedar como el gas noble más cercano</b>. Es la <b>regla del octeto</b>. El hidrógeno se conforma con 2, como el helio.</p>'},
 {id:'covalente',grupo:'Enlaces',t:'Enlace covalente: compartir',pic:'covalente',
  html:'<p>Cuando se unen dos <b>no metales</b>, los dos quieren recibir electrones y ninguno quiere soltarlos. La solución es <b>compartir</b>.</p><p>Cada átomo pone un electrón y forman un <b>par compartido</b>, que cuenta para los dos: cada uno rellena un hueco. El grupo de átomos unidos así es una <b>molécula</b>.</p>'},
 {id:'multiples',grupo:'Enlaces',t:'Enlaces dobles y triples',pic:'multiples',
  html:'<p>Si a un átomo le faltan varios electrones, puede compartir <b>más de un par</b> con el mismo vecino.</p><p>Dos pares forman un <b>enlace doble</b> (O=O) y tres, un <b>enlace triple</b> (N≡N). En los dibujos, cada línea es un par compartido.</p>'},
 {id:'iones',grupo:'Enlaces',t:'Iones: átomos con carga',pic:'iones',
  html:'<p>Si un átomo <b>pierde</b> electrones, le sobran cargas +: es un <b>catión</b>, como el Na⁺. Si <b>gana</b> electrones, le sobran cargas −: es un <b>anión</b>, como el Cl⁻.</p><p>El número indica cuántos ha perdido o ganado: el Mg²⁺ ha perdido 2. Los <b>metales</b> tienden a perder electrones y los <b>no metales</b>, a ganarlos.</p>'},
 {id:'ionico',grupo:'Enlaces',t:'Enlace iónico y cristales',pic:'ionico',
  html:'<p>Entre un <b>metal</b> y un <b>no metal</b>, el metal <b>cede</b> sus electrones de valencia y el no metal los recoge. Quedan un ion + y un ion −, que se <b>atraen</b> con fuerza.</p><p>En la sal real no hay parejas sueltas: millones de iones forman un <b>cristal</b>. Por eso NaCl no es una molécula: la fórmula indica la <b>proporción</b>, un sodio por cada cloro.</p>'},
 {id:'carbono',grupo:'Química orgánica',t:'La química del carbono',pic:'carbono',
  html:'<p>El carbono tiene 4 electrones de valencia: le faltan 4, así que forma <b>4 enlaces</b>. Y puede unirse <b>a otros carbonos</b>, formando cadenas largas, con ramas o en anillo.</p><p>Por eso hay millones de compuestos de carbono: es la <b>química orgánica</b>, la de los seres vivos, el petróleo o los plásticos. Los que solo tienen C e H son <b>hidrocarburos</b>.</p>'},
 {id:'isomeros',grupo:'Química orgánica',t:'Isómeros',pic:'isomeros',
  html:'<p>Con los mismos átomos se pueden construir moléculas distintas. El butano y el metilpropano son los dos C₄H₁₀, pero uno es una cadena recta y el otro tiene una rama.</p><p>Son <b>isómeros</b>: misma fórmula molecular, distinta estructura y distintas propiedades. Por eso en orgánica se escriben fórmulas que muestran las uniones, como CH₃–CH₂–CH₂–CH₃.</p>'},
 {id:'grupos',grupo:'Química orgánica',t:'Grupos funcionales',pic:'grupos',
  html:'<p>Si a una cadena de carbonos se le añaden otros átomos, cambia su comportamiento. Ese trozo especial es el <b>grupo funcional</b>, y da nombre a la familia del compuesto.</p>'}
];

const Q=(p,o,why,ok=0)=>({p,o,ok,why});
window.CONTENIDO={PICS,lecciones:L,
 antes:{'0-0':['atomo','covalente'],'0-1':['numero','capas'],'0-2':['valencia','octeto'],'0-5':['multiples'],'0-8':['iones','ionico'],'1-0':['carbono'],'1-3':['isomeros'],'1-6':['grupos']},
 preguntas:{
 '0-0':Q('¿Cuántos electrones tiene un átomo de hidrógeno?',['1','2','0'],'Z = 1: un protón y, como es neutro, un electrón.'),
 '0-1':Q('El cloro tiene Z = 17. ¿Cómo se reparten sus electrones?',['2 · 8 · 7','2 · 15','8 · 8 · 1'],'2 en la 1ª capa, 8 en la 2ª y los 7 que quedan en la 3ª.'),
 '0-2':Q('¿Por qué el oxígeno forma 2 enlaces?',['Tiene 6 electrones de valencia y le faltan 2 para llegar a 8','Porque tiene 2 capas','Porque su Z es 2'],'Con 2 pares compartidos llega a 8, como el neón.'),
 '0-3':Q('El nitrógeno está en el grupo 15. ¿Cuántos electrones de valencia tiene?',['5','15','3'],'Del grupo 13 al 18 se resta 10: 15 − 10 = 5.'),
 '0-4':Q('El carbono tiene Z = 6 y A = 12. ¿Cuántos neutrones tiene?',['6','12','18'],'A − Z = 12 − 6 = 6 neutrones.'),
 '0-5':Q('En un enlace doble, ¿cuántos electrones se comparten en total?',['4','2','1'],'Son 2 pares, y cada par tiene 2 electrones.'),
 '0-6':Q('Al completar su capa, ¿a qué gas noble se parece el oxígeno?',['Neón','Helio','Argón'],'Queda con 2 · 8, igual que el neón (Z = 10).'),
 '0-7':Q('¿Cuántos pares de electrones comparte la molécula N₂?',['3','1','5'],'Cada nitrógeno necesita 3: enlace triple.'),
 '0-8':Q('¿Qué carga tiene el sodio después de ceder su electrón?',['+1','−1','0'],'Le quedan 11 protones y 10 electrones: sobra una carga +.'),
 '0-9':Q('El magnesio ha perdido 2 electrones. ¿Cómo se escribe su ion?',['Mg²⁺','Mg²⁻','Mg⁺'],'Pierde electrones (−), así que queda positivo: +2.'),
 '0-10':Q('¿Por qué hacen falta dos cloros por cada magnesio?',['El Mg cede 2 electrones y cada Cl solo tiene sitio para 1','Porque el cloro es más pequeño','Porque el magnesio tiene 2 capas'],'Las cargas se compensan: +2 −1 −1 = 0.'),
 '0-11':Q('¿La fórmula Na₂O representa una molécula?',['No: indica la proporción de iones en un cristal','Sí: una molécula de 3 átomos'],'Los compuestos iónicos forman cristales; la fórmula da la proporción, 2 Na⁺ por cada O²⁻.'),
 '0-12':Q('En el eteno, contando cada par compartido, ¿cuántos pares tiene cada carbono?',['4','3','6'],'1 doble (2 pares) con el otro C + 2 simples con los H = 4 pares: 8 electrones.'),
 '0-13':Q('¿Cuántos huecos tiene el nitrógeno?',['3','5','1'],'Tiene 5 electrones de valencia: 8 − 5 = 3.'),
 '0-14':Q('¿Qué tipos de enlace hay en el NaOH?',['Covalente (O–H) e iónico (Na⁺ y OH⁻)','Solo iónico','Solo covalente'],'El O y el H comparten un par; el sodio cede un electrón al grupo OH.'),
 '1-0':Q('¿Por qué el carbono forma 4 enlaces?',['Tiene 4 electrones de valencia y le faltan 4','Porque su Z es 4','Porque tiene 4 capas'],'2 · 4: le faltan 4 para llegar a 8.'),
 '1-1':Q('En CH₃–CH₂–CH₃, ¿cuántos hidrógenos lleva el carbono central?',['2','3','4'],'Usa 2 enlaces para sus vecinos de carbono y 2 para hidrógenos.'),
 '1-2':Q('¿Cuál es la fórmula molecular del butano?',['C₄H₁₀','C₄H₈','C₄H₄'],'4 carbonos y 3 + 2 + 2 + 3 = 10 hidrógenos.'),
 '1-3':Q('El butano y el metilpropano son…',['Isómeros: misma fórmula, distinta estructura','La misma sustancia','Iones'],'Tienen los mismos átomos unidos de otra forma.'),
 '1-4':Q('¿Cómo se llaman los hidrocarburos con un enlace doble?',['Alquenos','Alcanos','Alquinos'],'Alcanos: solo simples. Alquenos: algún doble. Alquinos: algún triple.'),
 '1-5':Q('¿Y los que tienen un enlace triple?',['Alquinos','Alquenos','Alcoholes'],'El etino (acetileno) es el alquino más sencillo.'),
 '1-6':Q('¿Qué grupo hace que el etanol sea un alcohol?',['–OH','C=O','–NH₂'],'El grupo hidroxilo, –OH.'),
 '1-7':Q('El etanol y el dimetil éter son C₂H₆O. ¿Son la misma sustancia?',['No, son isómeros','Sí, tienen la misma fórmula'],'Mismos átomos, distinta estructura: uno es líquido y el otro, gas.'),
 '1-8':Q('¿Qué grupo funcional tiene una cetona?',['C=O en mitad de la cadena','–OH','–COOH'],'Si el C=O está al final de la cadena, es un aldehído.'),
 '1-9':Q('¿Qué grupo tienen los ácidos orgánicos?',['–COOH','–OH','C=C'],'El grupo carboxilo, –COOH.'),
 '1-10':Q('¿Qué elemento caracteriza a las aminas?',['Nitrógeno','Oxígeno','Cloro'],'Llevan el grupo –NH₂ o parecidos.'),
 '1-11':Q('¿Cuántos hidrógenos lleva cada carbono del benceno?',['1','2','3'],'Cada C usa 3 pares con sus dos vecinos (un simple y un doble) y le queda sitio para 1 H.')
 }};
})();
