/* Notas de postulación 2027 — buscador por carrera.
   Estimación propia del Preuniversitario Equinoccio con datos públicos a diciembre de 2026. */
(function () {
"use strict";
var T = {A:"Media-alta", M:"Media", B:"Baja", X:"Muy baja"};
var TD = {A:"Hay un dato oficial publicado, o dos fuentes que coinciden.", M:"Hay un dato oficial vigente, pero es un piso o no se puede contrastar.", B:"Sale de una lista no oficial o de un dato antiguo, o las fuentes discrepan.", X:"Referencia de 2020 a 2022, quizá muy desactualizada. Confírmala antes de decidir."};

var U = [
{id:"uce",short:"UCE",name:"Universidad Central del Ecuador",kind:"cohort",
 cLabel:"Cohorte oficial UCE, 2.º periodo 2025",dLabel:"Referencia externa 2026",
 base:"Puntaje de cohorte oficial de la UCE + referencia externa",year:"2025 y 2026",gen:"Media-alta",
 note:"La UCE publica el puntaje de cohorte de cada carrera: el mínimo de quienes ya tienen un cupo aceptado. Es el dato más cercano a un corte real de toda esta página. Las filas en confianza Baja son las que tienen una diferencia de más de 80 puntos entre las dos fuentes.",
 rows:[
"Matemática — Presencial|565|1000","Sistemas de Información — Presencial|808|974","Medicina — Presencial|936|940",
"Pedagogía de los Idiomas (Español-Francés-Inglés) — Presencial|853|936","Pedagogía de los Idiomas (Inglés) — Presencial|834|936",
"Obstetricia — Presencial|936|922","Odontología — Presencial|934|935","Atención Prehospitalaria — Presencial|935|871",
"Imagenología y Radiología — Presencial|933|880","Enfermería — Presencial|931|894","Fisioterapia — Presencial|931|901",
"Psicología Clínica — Presencial|931|904","Laboratorio Clínico — Presencial|930|873","Fonoaudiología — Presencial|916|859",
"Medicina Veterinaria — Presencial|903|916","Terapia Ocupacional — Presencial|914|861","Psicología Educativa — Presencial|910|",
"Derecho — Presencial|881|852","Arquitectura — Presencial|852|871","Ingeniería Ambiental — Presencial|755|869",
"Ingeniería Civil — Presencial|799|861","Pedagogía de la Actividad Física y Deporte — Presencial|858|828",
"Educación Básica — En línea|855|","Entrenamiento Deportivo — Presencial|855|","Psicopedagogía — Presencial|855|818",
"Educación Inicial — Presencial|854|831","Ciencias Políticas — Presencial|852|824","Finanzas — Presencial|783|851",
"Ingeniería Química — Presencial|812|849","Biología — Presencial|848|815","Educación Inicial — En línea|840|",
"Educación Básica — Presencial|839|806","Administración de Empresas — Presencial|817|837","Economía — Presencial|790|837",
"Contabilidad y Auditoría — Presencial|773|833","Turismo — Presencial|741|833","Bioquímica y Farmacia — Presencial|831|794",
"Trabajo Social — Presencial|831|825","Química — Presencial|638|830","Pedagogía de la Lengua y la Literatura — Presencial|821|801",
"Administración Pública — Presencial|737|815","Agronomía — Presencial|815|769","Diseño Industrial — Presencial|814|750",
"Sociología — Presencial|796|811","Pedagogía de la Historia y las Ciencias Sociales — Presencial|790|803",
"Computación — Presencial|801|780","Mecánica — Presencial|801|","Comunicación — Presencial|780|800",
"Educación Básica — Semipresencial|798|","Petróleos — Presencial|797|753","Educación Inicial — Semipresencial|796|",
"Comunicación — En línea|794|","Estadística — Presencial|628|786","Artes Plásticas — Presencial|554|782",
"Minas — Presencial|779|694","Historia — Presencial|777|","Recursos Naturales Renovables — Presencial|771|691",
"Geología — Presencial|679|770","Pedagogía Técnica de la Mecatrónica — Presencial|620|760","Artes Musicales — Presencial|651|757",
"Administración de Empresas — Distancia|753|","Bioprocesos — Presencial|737|","Danza — Presencial|617|720",
"Filosofía — Presencial|710|","Contabilidad y Auditoría — Distancia|704|",
"Pedagogía de las Ciencias Experimentales (Matemáticas y Física) — Presencial|641|701","Artes Escénicas — Presencial|566|694",
"Pedagogía de las Ciencias Experimentales (Química y Biología) — Presencial|681|616","Administración Pública — Distancia|671|",
"Pedagogía de las Ciencias Experimentales (Informática) — Presencial|616|616","Antropología — Presencial|579|"]},

{id:"epn",short:"EPN",name:"Escuela Politécnica Nacional",kind:"epn",
 cLabel:"Mínimo oficial 2026-A",dLabel:"Referencia externa",
 base:"Mínimo oficial 2026-A + referencia externa + cupos reales",year:"2026",gen:"Media",
 note:"La EPN no publica puntajes reales de corte por carrera. Publica un mínimo oficial, que es un piso y casi siempre queda por debajo de la nota con la que realmente se consigue el cupo. Postulación = 75 % evaluación EPN + 25 % antecedentes académicos.",
 rows:[
"Ingeniería Civil|690|920|120|13","Software|770|908|80|5","Ingeniería Química|750|894|50|5","Ingeniería Ambiental|690|850|74|33",
"Física|690|841|25|9","Electrónica y Automatización|730|833|110|20","Economía|690|826|60|18","Petróleos|730|821|50|12",
"Geología|690|816|50|30","Telecomunicaciones|690|794|100|51","Matemática|690|790|35|13","Agroindustria|690|783|100|36",
"Matemática Aplicada|690|779|35|17","Ciencia de Datos e Inteligencia Artificial|770||70|10","Sistemas de Información|770||45|5",
"Computación|770|742|100|38","Electricidad|690|767|100|20","Tecnología Superior en Desarrollo de Software|690|765|90|25",
"Tecnología Superior en Redes y Telecomunicaciones|650|760|90|64","Ingeniería de la Producción|690|757|100|19",
"Tecnología Superior en Electromecánica|650|751|85|39","Tecnologías de la Información|690|749|100|32","Mecánica|710|689|130|28",
"Materiales|710||40|29","Mecatrónica|710||105|26","Administración de Empresas|690||120|44","Seguridad de Redes de Información|690||115|14",
"Tecnología Superior en Agua y Saneamiento Ambiental|650||25|17"]},

{id:"usecipol",short:"USECIPOL",name:"Universidad de Seguridad Ciudadana y Ciencias Policiales",kind:"floor",
 cLabel:"Mínimo oficial 2026",dLabel:"Referencia externa",
 base:"Mínimo oficial de la Guía del Postulante (800 sobre 1000)",year:"2026",gen:"Media-alta (piso)",
 note:"La Guía del Postulante 2026 fija 800 sobre 1000 para aprobar la evaluación de capacidades y competencias. Es el único mínimo expreso del documento. La USECIPOL no publica cortes ni cupos por carrera, así que el corte real puede ser mayor si hay más postulantes que cupos.",
 rows:["Seguridad Ciudadana y Ciencias Policiales (carrera focalizada)|800|","Gestión de Seguridad Ciudadana|800|","Gestión de Seguridad y Orden Público|800|","Inteligencia Estratégica y Prospectiva|800|","Investigación Criminal y Forense|800|"]},

{id:"espoch",short:"ESPOCH",name:"Escuela Superior Politécnica de Chimborazo",kind:"ref",conf:"B",
 cLabel:"Dato oficial",dLabel:"Referencia externa 2026",
 base:"Solo referencia externa (la ESPOCH declara que no hay mínimos)",year:"2026",gen:"Baja",
 note:"La ESPOCH declara que no existen puntajes mínimos ni referenciales oficiales: ingresan los mejores puntuados hasta llenar los cupos. La nota de postulación combina nota de grado y examen en partes iguales. Una nota de prensa de 2026 da cifras distintas para siete carreras (por ejemplo Minas 808 frente a 659).",
 rows:[
"Medicina — Riobamba||913","Bioquímica y Farmacia — Riobamba||832","Nutrición y Dietética — Riobamba||810","Ingeniería Química — Riobamba||796",
"Ingeniería Industrial — Riobamba||777","Diseño Gráfico — Riobamba||773","Administración de Empresas — Riobamba||771","Finanzas — Riobamba||757",
"Promoción de la Salud — Riobamba||757","Medicina Veterinaria — Riobamba||748","Contabilidad y Auditoría — Riobamba||745",
"Contabilidad y Auditoría — Morona Santiago||745","Gastronomía — Riobamba||744","Ingeniería Forestal — Riobamba||742",
"Ingeniería Automotriz — Riobamba||696","Turismo — Riobamba||694","Turismo — Orellana||694","Zootecnia — Riobamba||690",
"Zootecnia — Morona Santiago||690","Zootecnia — Orellana||690","Telecomunicaciones — Riobamba||687","Software — Riobamba||682",
"Gestión del Transporte — Riobamba||680","Matemática — Riobamba||680","Mecánica — Riobamba||677","Mercadotecnia — Riobamba||667",
"Agroindustria — Riobamba||665","Agronomía — Riobamba||659","Agronomía — Orellana||659","Minas — Morona Santiago||659",
"Estadística — Riobamba||658","Tecnologías de la Información — Riobamba||656","Tecnologías de la Información — Morona Santiago||656",
"Tecnologías de la Información — Orellana||656","Electrónica y Automatización — Riobamba||652","Mantenimiento Industrial — Riobamba||648",
"Ingeniería Ambiental — Riobamba||627","Ingeniería Ambiental — Morona Santiago||627","Ingeniería Ambiental — Orellana||627",
"Química — Riobamba||610","Recursos Naturales Renovables — Riobamba||610","Física — Riobamba||605"]},

{id:"utn",short:"UTN",name:"Universidad Técnica del Norte",kind:"ref",conf:"B",
 cLabel:"Dato oficial",dLabel:"Referencia externa",
 base:"Solo referencia externa",year:"2026 (periodo no declarado)",gen:"Baja",
 note:"La UTN no publica puntajes mínimos ni de corte por carrera. La lista viene de un sitio de terceros publicado en diciembre de 2026, sin periodo ni modalidad declarados. Sede Ibarra.",
 rows:[
"Medicina||928","Economía||916","Enfermería||860","Psicología||847","Fisioterapia||843","Ingeniería Industrial||832","Derecho||831",
"Nutrición y Dietética||826","Administración de Empresas||813","Biotecnología||811","Contabilidad y Auditoría||806",
"Pedagogía de los Idiomas Nacionales y Extranjeros (Inglés)||804","Ingeniería Automotriz||799","Psicopedagogía||796","Ingeniería Forestal||792",
"Mercadotecnia||792","Turismo||791","Educación Inicial||790","Software||788","Pedagogía de la Actividad Física y Deporte||782",
"Entrenamiento Deportivo||781","Pedagogía de las Artes y las Humanidades (Artes)||781","Mecatrónica||780","Gastronomía||779",
"Publicidad||778","Diseño Gráfico||773","Comunicación||772","Electricidad||769","Recursos Naturales Renovables||763","Educación Básica||761",
"Artes Plásticas||760","Agropecuaria||756","Textiles||755","Pedagogía de las Ciencias Experimentales (Matemáticas y Física)||725",
"Telecomunicaciones||718","Agroindustria||685","Tecnologías de la Información||670"]},

{id:"unach",short:"UNACH",name:"Universidad Nacional de Chimborazo",kind:"ref",conf:"B",
 cLabel:"Dato oficial",dLabel:"Referencia externa 2023",
 base:"Solo referencia externa",year:"2023",gen:"Baja",
 note:"La guía de oferta académica de la UNACH indica que ni la Subsecretaría de Acceso ni la universidad determinan puntajes de ingreso: entran los mejores puntajes. La lista viene de un sitio de terceros con fecha de 2023. Todas las carreras se dictan en Riobamba.",
 rows:[
"Medicina||933","Odontología||885","Enfermería||878","Psicología Clínica||871","Ingeniería Civil||847","Derecho||832","Laboratorio Clínico||827",
"Fisioterapia||819","Pedagogía de las Ciencias Experimentales (Informática)||811","Pedagogía de las Ciencias Experimentales (Matemáticas y Física)||811",
"Ingeniería Ambiental||781","Pedagogía de las Ciencias Experimentales (Química y Biología)||781","Arquitectura||750","Tecnologías de la Información||729",
"Psicopedagogía||723","Pedagogía de la Lengua y la Literatura||719","Pedagogía de las Artes y las Humanidades (Artes)||717",
"Pedagogía de la Historia y las Ciencias Sociales||716","Ingeniería Industrial||715","Diseño Gráfico||712","Educación Básica||712",
"Contabilidad y Auditoría||705","Pedagogía de la Actividad Física y Deporte||705","Telecomunicaciones||705","Economía||700","Educación Inicial||700",
"Comunicación||692","Pedagogía de los Idiomas Nacionales y Extranjeros (Inglés)||689","Agroindustria||676","Administración de Empresas||670","Turismo||670"]},

{id:"espe",short:"ESPE",name:"Universidad de las Fuerzas Armadas ESPE",kind:"ref",conf:"X",
 cLabel:"Dato oficial",dLabel:"Referencia externa 2020",
 base:"Solo referencia externa",year:"2020",gen:"Muy baja",
 note:"La ESPE no publica puntajes mínimos ni de corte por carrera. La única lista por carrera que se pudo verificar es de un sitio de terceros y remite a la oferta de 2020. Son los valores menos confiables de la página: úsalos solo como orden de magnitud.",
 rows:[
"Educación Básica — En línea (Rumiñahui)||913","Ingeniería Civil — Presencial (Rumiñahui)||883","Biotecnología — Presencial (Rumiñahui)||881",
"Biotecnología — Presencial (Santo Domingo)||881","Educación Inicial — Presencial (Rumiñahui)||854","Educación Inicial — En línea (Rumiñahui)||854",
"Administración de Empresas — Presencial (Rumiñahui)||826","Ingeniería Automotriz — Presencial (Latacunga)||822",
"Tecnologías de la Información — En línea (Rumiñahui)||822","Mercadotecnia — Presencial (Rumiñahui)||811","Electromecánica — Presencial (Latacunga)||762",
"Tecnología Superior en Automatización e Instrumentación — Presencial (Latacunga)||747","Economía — En línea (Rumiñahui)||737",
"Comercio Exterior — Presencial (Rumiñahui)||728","Contabilidad y Auditoría — Presencial (Latacunga)||722","Contabilidad y Auditoría — Presencial (Rumiñahui)||722",
"Mecatrónica — Presencial (Latacunga)||693","Mecatrónica — Presencial (Rumiñahui)||693","Tecnologías de la Información — Presencial (Santo Domingo)||681",
"Tecnología Superior en Electromecánica — Presencial (Latacunga)||679","Petroquímica — Presencial (Latacunga)||671",
"Tecnología Superior en Redes y Telecomunicaciones — Presencial (Latacunga)||658","Turismo — Presencial (Latacunga)||658","Turismo — Presencial (Rumiñahui)||658",
"Tecnología Superior en Mecánica Automotriz — Presencial (Latacunga)||648","Tecnología Superior en Seguridad y Prevención de Riesgos Laborales — Presencial (Latacunga)||648",
"Tecnologías Geoespaciales — Presencial (Rumiñahui)||645","Tecnología Superior en Logística y Transporte — Presencial (Latacunga)||643",
"Tecnología Superior en Mecánica Aeronáutica — Presencial (Latacunga)||640","Telecomunicaciones — Presencial (Rumiñahui)||635",
"Agropecuaria — Presencial (Rumiñahui)||617","Agropecuaria — Presencial (Santo Domingo)||617","Turismo — En línea (Rumiñahui)||615",
"Pedagogía de los Idiomas Nacionales y Extranjeros (Inglés) — En línea (Rumiñahui)||613","Software — Presencial (Latacunga)||598",
"Software — Presencial (Rumiñahui)||598","Mecánica — Presencial (Rumiñahui)||589","Pedagogía de la Actividad Física y Deporte — Presencial (Rumiñahui)||577"]},

{id:"espol",short:"ESPOL",name:"Escuela Superior Politécnica del Litoral",kind:"ref",conf:"X",
 cLabel:"Dato oficial",dLabel:"Referencia externa 2022",
 base:"Solo referencia externa; por reglamento no hay puntaje mínimo",year:"2022",gen:"Muy baja",
 note:"La ESPOL no tiene puntaje mínimo de postulación en ninguna carrera: asigna los cupos por mérito, de mayor a menor puntaje. Postulación = 75 % evaluación + 25 % nota de grado + acción afirmativa. La lista es de un sitio de terceros de 2022 y cubre solo 15 carreras; la ESPOL oferta más.",
 rows:["Telecomunicaciones||969","Ingeniería Civil||831","Mecatrónica||806","Matemática||792","Diseño Gráfico||767","Economía||766","Mecánica||726",
"Ingeniería Agrícola y Biológica||721","Minas||690","Geología||689","Alimentos||677","Oceanografía||673","Acuicultura||658","Arqueología||638","Logística y Transporte||628"]},

{id:"uta",short:"UTA",name:"Universidad Técnica de Ambato",kind:"uta",conf:"X",
 cLabel:"Dato oficial",dLabel:"Referencia externa 2022",
 base:"Solo referencia externa (2.ª etapa de postulación)",year:"2022",gen:"Muy baja",
 note:"La UTA no publica puntajes mínimos ni de corte por carrera. La lista viene de un sitio de terceros, que la declara como proyección estimada no oficial, y corresponde a una segunda etapa de 2022: los cupos mostrados son remanentes de esa etapa, no la oferta total. La prensa reportó Medicina con 856, frente a los 967 de la lista.",
 rows:["Medicina||967|1","Software||940|2","Enfermería||893|4","Fisioterapia||877|1","Derecho||872|1","Nutrición y Dietética||854|4",
"Administración de Empresas||827|4","Trabajo Social||820|2","Biotecnología||811|2","Diseño Gráfico||804|3","Contabilidad y Auditoría||803|3",
"Diseño Industrial||802|2","Ingeniería Industrial||788|1","Economía||787|1","Mercadotecnia||787|2","Psicopedagogía||786|1",
"Diseño Textil e Indumentaria||786|3","Medicina Veterinaria||771|2","Tecnologías de la Información||763|1","Alimentos||761|1",
"Pedagogía de los Idiomas Nacionales y Extranjeros||760|1","Educación Inicial||755|1","Turismo||743|3","Pedagogía de la Actividad Física y Deporte||740|2",
"Mecánica||728|4","Telecomunicaciones||715|5","Agronomía||707|4","Comunicación||667|40"]},

{id:"yachay",short:"Yachay",name:"Yachay Tech",kind:"ref",conf:"X",
 cLabel:"Dato oficial",dLabel:"Referencia externa 2022",
 base:"Solo referencia externa",year:"2022",gen:"Muy baja",
 note:"Yachay Tech no publica puntajes mínimos ni de corte por carrera en las fuentes consultadas. La única lista por carrera verificable es de un sitio de terceros de 2022: trátala como orden de magnitud. Todas las carreras se dictan en Urcuquí.",
 rows:["Agroindustria Alimentaria||968","Biomedicina||872","Geología||745","Biología||707","Química||699","Nanotecnología||691","Física||672"]}
];

function num(s){return s===""||s===undefined?null:Number(s)}
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9ñ ]+/g," ").replace(/\s+/g," ").trim()}
function median(a){var s=a.slice().sort(function(x,y){return x-y}),m=Math.floor(s.length/2);return s.length%2?s[m]:Math.round((s[m-1]+s[m])/2)}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function $(id){return document.getElementById(id)}
function each(list,fn){Array.prototype.forEach.call(list,fn)}
if(!$("np-app"))return;

var ALIAS={
 "pedagogia de los idiomas nacionales y extranjeros ingles":"Pedagogía de los Idiomas (Inglés)",
 "pedagogia de los idiomas nacionales y extranjeros":"Pedagogía de los Idiomas (Inglés)",
 "seguridad ciudadana y ciencias policiales carrera focalizada":"Seguridad Ciudadana y Ciencias Policiales"
};
var FAM=[
 ["Educación",/educacion|pedagogia|psicopedagogia|entrenamiento deportivo|psicologia educativa/],
 ["Salud",/medicina(?! veterinaria)|enfermeria|odontologia|obstetricia|fisioterapia|laboratorio clinico|nutricion|imagenologia|fonoaudiologia|terapia ocupacional|prehospitalaria|promocion de la salud|bioquimica|biomedicina|psicologia clinica/],
 ["Agro y veterinaria",/agronomia|agropecuaria|veterinaria|zootecnia|acuicultura|agricola/],
 ["Computación y telecomunicaciones",/software|computacion|sistemas de informacion|tecnologias de la informacion|ciencia de datos|telecomunicaciones|redes|electronica/],
 ["Artes, arquitectura y diseño",/diseno|artes|danza|textil|arquitectura/],
 ["Química, ambiente y recursos",/quimica|ambiental|recursos naturales|forestal|petroleos|petroquimica|minas|geologia|oceanografia|agua y saneamiento|bioprocesos|biotecnologia|alimentos|agroindustria|nanotecnologia/],
 ["Ingeniería y producción",/civil|industrial|produccion|mecanica|mecatronica|electricidad|electromecanica|automotriz|materiales|mantenimiento|automatizacion|aeronautica|logistica|transporte|geoespaciales|riesgos laborales/],
 ["Ciencias exactas y naturales",/matematica|fisica|estadistica|biologia/],
 ["Negocios y economía",/economia|administracion|finanzas|contabilidad|mercadotecnia|comercio|turismo|gastronomia/],
 ["Sociales, derecho y comunicación",/derecho|politicas|sociologia|trabajo social|comunicacion|publicidad|antropologia|historia|filosofia|arqueologia|psicologia|seguridad|criminal|inteligencia estrategica/]
];
var SYN={medico:"medicina",doctor:"medicina",sistemas:"sistemas informacion computacion software",informatica:"computacion software informacion",programacion:"software",programador:"software",ingles:"idiomas ingles",idiomas:"idiomas",profesor:"pedagogia educacion",docente:"pedagogia educacion",maestro:"pedagogia educacion",abogado:"derecho",leyes:"derecho",psicologo:"psicologia",enfermero:"enfermeria",dentista:"odontologia",contador:"contabilidad",veterinario:"veterinaria",policia:"seguridad policiales",arquitecto:"arquitectura",ia:"inteligencia artificial datos",negocios:"administracion empresas",marketing:"mercadotecnia",robotica:"mecatronica",nutricionista:"nutricion",periodismo:"comunicacion",ambiente:"ambiental",petroleo:"petroleos",carros:"automotriz",autos:"automotriz"};
var STOP={de:1,la:1,las:1,los:1,y:1,e:1,en:1,el:1,del:1,a:1};

/* ---------- datos ---------- */
var ALL=[],CAR={},CARL=[];
U.forEach(function(u){
  u.items=u.rows.map(function(r){
    var p=r.split("|"),c=num(p[1]),d=num(p[2]),x=num(p[3]),y=num(p[4]),parts=p[0].split(" — ");
    var est=Math.max(c===null?-1:c,d===null?-1:d),conf,why;
    if(u.kind==="epn"){
      if(d===null){conf="B";why="Solo se conoce el mínimo oficial 2026-A, que es un piso. El corte real suele ser más alto."}
      else if(d<c){conf="B";why="La referencia externa queda por debajo del mínimo vigente, por eso se usa el mínimo."}
      else{conf="M";why="Se usa la referencia externa porque supera el mínimo oficial 2026-A."}
    }else if(u.kind==="cohort"){
      if(d===null){conf="M";why="Solo hay puntaje de cohorte oficial (2.º periodo 2025), sin otra fuente para contrastar."}
      else if(Math.abs(d-c)>80){conf="B";why="El cohorte oficial ("+c+") y la referencia externa ("+d+") difieren en más de 80 puntos.";if(d>=1000&&c<700)why+=" Un 1000 es poco verosímil: el cohorte oficial es la referencia más sólida."}
      else{conf="A";why="El cohorte oficial y la referencia externa son cercanos."}
    }else if(u.kind==="floor"){conf="A";why="800 es el mínimo oficial para aprobar la evaluación. Es un piso, no el corte real."}
    else{conf=u.conf;why=TD[conf]}
    var title=parts[0],cname=ALIAS[norm(title)]||title,ck=norm(cname);
    var it={u:u,title:title,det:parts[1]||"",c:c,d:d,x:x,y:y,est:est,conf:conf,why:why,ck:ck};
    if(!CAR[ck]){var fam="Otras";for(var i=0;i<FAM.length;i++){if(FAM[i][1].test(ck)){fam=FAM[i][0];break}}CAR[ck]={key:ck,name:cname,fam:fam,items:[],words:ck.split(" ")};CARL.push(CAR[ck])}
    CAR[ck].items.push(it);
    return it;
  });
  u.items.forEach(function(i){ALL.push(i)});
});
CARL.forEach(function(c){c.unis={};c.items.forEach(function(i){c.unis[i.u.id]=1});c.nu=Object.keys(c.unis).length;var v=c.items.map(function(i){return i.est});c.min=Math.min.apply(null,v);c.max=Math.max.apply(null,v)});
function uconf(u){var c={};u.items.forEach(function(i){c[i.conf]=(c[i.conf]||0)+1});return Object.keys(c).sort(function(a,b){return c[b]-c[a]})[0]}
function uniById(id){return U.filter(function(x){return x.id===id})[0]}

/* ---------- búsqueda ---------- */
function tokens(q){return norm(q).split(" ").filter(function(t){return t&&!STOP[t]})}
function scoreCareer(c,qn,toks){
  if(!toks.length)return 0;
  if(c.key===qn)return 1000;
  var s=0,hit=0,soft=0;
  if(c.key.indexOf(qn)===0)s+=500;
  toks.forEach(function(t){
    if(c.words.some(function(w){return w.indexOf(t)===0||(t.length>=5&&w.indexOf(t.slice(0,5))===0)})){hit++;return}
    var syn=SYN[t];
    if(syn){var k=syn.split(" ").filter(function(sw){return c.words.some(function(w){return w.indexOf(sw)===0})}).length;if(k){soft++;s+=k*15}}
  });
  if(hit+soft===toks.length)s+=200+hit*20+soft*12;
  else if(hit+soft>0)s+=60*(hit+soft)/toks.length;
  if(s>0){s+=c.nu*2;s-=c.key.length*.15}
  return s;
}
function searchCareers(q){
  var qn=norm(q),toks=tokens(q);
  return CARL.map(function(c){return {c:c,s:scoreCareer(c,qn,toks)}}).filter(function(r){return r.s>0}).sort(function(a,b){return b.s-a.s});
}
function similar(c){
  return CARL.filter(function(o){return o!==c&&o.fam===c.fam}).map(function(o){
    var shared=o.words.filter(function(w){return w.length>3&&c.words.indexOf(w)>-1}).length;
    return {o:o,s:shared*10+o.nu-Math.abs(o.max-c.max)/40};
  }).sort(function(a,b){return b.s-a.s}).slice(0,6).map(function(r){return r.o});
}

/* ---------- utilidades de dibujo ---------- */
var st={mode:"buscar",career:null,mine:null,uni:"uce",conf:"",sort:"desc",limit:40};
function pos(v){return Math.max(0,Math.min(100,(v-500)/5))}
function plural(n,a,b){return n+" "+(n===1?a:b)}
function diffTag(est){
  if(st.mine===null)return "";
  var d=st.mine-est;
  if(d>=40)return '<span class="np-diff up">+'+d+' sobre</span>';
  if(d>=-40)return '<span class="np-diff near">'+(d>=0?"+":"−")+Math.abs(d)+' · al límite</span>';
  return '<span class="np-diff down">−'+Math.abs(d)+' bajo</span>';
}
function detail(i){
  var u=i.u,h='<dl style="display:contents">';
  h+='<div><dt>'+esc(u.cLabel)+'</dt><dd>'+(i.c===null?'No publicado':i.c)+'</dd></div>';
  h+='<div><dt>'+esc(u.dLabel)+'</dt><dd>'+(i.d===null?'Sin referencia':i.d)+'</dd></div>';
  if(u.kind==="epn")h+='<div><dt>Cupos ofertados 2026-A</dt><dd>'+i.x+'</dd></div><div><dt>Cupos remanentes</dt><dd>'+i.y+' · '+Math.round((1-i.y/i.x)*100)+' % ocupados</dd></div>';
  if(u.kind==="uta")h+='<div><dt>Cupos remanentes 2.ª etapa 2022</dt><dd>'+i.x+'</dd></div>';
  h+='<div><dt>Universidad</dt><dd>'+esc(u.name)+'</dd></div><div><dt>Año del dato</dt><dd>'+esc(u.year)+'</dd></div></dl><p>'+esc(i.why)+'</p>';
  return h;
}
var CHEV='<svg class="np-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
function row(i,lead,isUni,t,s){
  var mk=st.mine===null?"":'<span class="np-mark" style="left:'+pos(st.mine)+'%"></span>';
  var reach=st.mine!==null&&st.mine>=i.est?" reach":"";
  return '<details class="np-item c'+i.conf+reach+'"><summary class="np-sum">'+
    '<span class="np-rank'+(isUni?' u':'')+'">'+esc(lead)+'</span>'+
    '<div class="np-nm"><b>'+esc(t)+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</div>'+
    '<div class="np-gauge" aria-hidden="true"><span class="np-fill" style="width:'+pos(i.est)+'%"></span>'+mk+'</div>'+
    '<div class="np-sc">'+i.est+'<small>estimada</small></div>'+
    '<div class="np-tg"><span class="np-conf '+i.conf+'">'+T[i.conf]+'</span>'+diffTag(i.est)+'</div>'+CHEV+
    '</summary><div class="np-det">'+detail(i)+'</div></details>';
}
var SCALE='<div class="np-scale" aria-hidden="true"><span></span><span></span><span class="t"><span>500</span><span>600</span><span>700</span><span>800</span><span>900</span><span>1000</span></span><span></span><span></span><span></span></div>';
function say(html){$("np-say").innerHTML=html}
function bindCareer(scope,sel){each(scope.querySelectorAll(sel),function(b){b.addEventListener("click",function(){var o=CAR[b.getAttribute("data-k")];$("np-q").value=o.name;showCareer(o,true)})})}

/* ---------- vista: buscar ---------- */
function renderCareer(){
  var res=$("np-results"),simEl=$("np-similar");
  if(!st.career){res.innerHTML="";simEl.innerHTML="";return}
  var c=st.career,its=c.items.slice().sort(function(a,b){return b.est-a.est});
  var v=its.map(function(i){return i.est}),avg=Math.round(v.reduce(function(a,b){return a+b},0)/v.length);
  var high=its[0],low=its[its.length-1];
  var reach=st.mine===null?null:its.filter(function(i){return st.mine>=i.est}).length;
  var weak=its.filter(function(i){return i.conf==="X"||i.conf==="B"}).length;
  var h='<div class="np-rhead"><div class="np-title"><h2 class="h2">'+esc(c.name)+'</h2><span class="np-fam">'+esc(c.fam)+'</span></div>'+
    '<p class="np-sub">Se ofrece en <b>'+plural(c.nu,"universidad","universidades")+'</b>'+(its.length>c.nu?' ('+its.length+' opciones entre sedes y modalidades)':'')+'. Ordenadas de la nota más alta a la más baja.</p>'+
    '<div id="np-also"></div>'+
    '<div class="np-kpis">'+
      '<div class="np-kpi"><span>Más exigente</span><b>'+high.est+'</b><small>'+esc(high.u.short)+(high.det?' · '+esc(high.det):'')+'</small></div>'+
      '<div class="np-kpi"><span>Más accesible</span><b>'+low.est+'</b><small>'+esc(low.u.short)+(low.det?' · '+esc(low.det):'')+'</small></div>'+
      '<div class="np-kpi"><span>Promedio</span><b>'+avg+'</b><small>de '+plural(its.length,"opción","opciones")+'</small></div>'+
      (reach===null?'<div class="np-kpi"><span>Tu nota</span><b>—</b><small>Escríbela arriba para comparar</small></div>':'<div class="np-kpi hl"><span>Con '+st.mine+' alcanzas</span><b>'+reach+' de '+its.length+'</b><small>'+(reach?'opciones de esta carrera':'Te faltan '+(low.est-st.mine)+' para la más accesible')+'</small></div>')+
    '</div>';
  if(weak)h+='<p class="np-warn">Compara con cuidado: '+(weak===its.length?'todas estas opciones tienen':weak+' de estas opciones tienen')+' confianza baja o muy baja (datos no oficiales, antiguos o con fuentes que no coinciden).</p>';
  h+='</div>'+SCALE+'<div class="np-list">'+its.map(function(i){return row(i,i.u.short,true,i.u.name,i.det)}).join("")+'</div>';
  res.innerHTML=h;
  var sims=similar(c);
  if(sims.length){
    simEl.innerHTML='<div class="np-sim"><h3>Carreras similares</h3><p>Del área de '+esc(c.fam)+'. Toca una para ver en qué universidades está.</p><div class="np-simgrid">'+
      sims.map(function(o){
        var k=st.mine===null?0:o.items.filter(function(i){return st.mine>=i.est}).length;
        return '<button type="button" class="np-simcard" data-k="'+esc(o.key)+'"><b>'+esc(o.name)+'</b><span class="r">Desde <strong>'+o.min+'</strong>'+(o.max!==o.min?' hasta '+o.max:'')+'</span><span class="unis">'+Object.keys(o.unis).map(function(id){return '<i>'+esc(uniById(id).short)+'</i>'}).join("")+'</span>'+(k?'<span class="fit">Alcanzas '+k+' de '+o.items.length+'</span>':'')+'</button>';
      }).join("")+'</div></div>';
    bindCareer(simEl,".np-simcard");
  }else simEl.innerHTML="";
  if(st.mine===null)say('Encontré <b>'+esc(c.name)+'</b> en '+plural(c.nu,"universidad","universidades")+'. Escribe tu nota para saber dónde llegas.');
  else if(reach===its.length)say('Con <b>'+st.mine+'</b> alcanzas la estimación de <b>'+esc(c.name)+'</b> en todas sus opciones. ¡Vas muy bien! Igual revisa la confianza.');
  else if(reach)say('Con <b>'+st.mine+'</b> alcanzas <b>'+esc(c.name)+'</b> en <b>'+reach+' de '+its.length+'</b> opciones. Las verdes son las que cubres.');
  else say('Con <b>'+st.mine+'</b> todavía no alcanzas <b>'+esc(c.name)+'</b>. Mira las carreras similares, o ¡a seguir subiendo!');
}
function showCareer(c,scroll){
  if(st.mode!=="buscar")setMode("buscar");
  st.career=c;hideSugg();$("np-err").hidden=true;renderCareer();
  if(scroll)$("np-results").scrollIntoView({behavior:"smooth",block:"start"});
}
function runSearch(){
  var q=$("np-q").value.trim(),err=$("np-err");
  if(st.mode!=="buscar")setMode("buscar");
  if(!q){err.textContent="Escribe el nombre de una carrera, por ejemplo Medicina o Software.";err.hidden=false;$("np-q").focus();return}
  var r=searchCareers(q);
  if(!r.length){
    st.career=null;renderCareer();err.hidden=true;
    $("np-results").innerHTML='<div class="np-empty"><img src="assets/img/matty-observando.png" alt=""><span>No encontré «'+esc(q)+'» en estas diez universidades. Prueba con otra palabra (por ejemplo «salud», «sistemas» o «profesor») o elige una de las más buscadas.</span></div>';
    say('No encontré «'+esc(q)+'». Prueba con otra palabra.');return;
  }
  showCareer(r[0].c,true);
  var others=r.slice(1).filter(function(x){return x.s>=150}).slice(0,6);
  if(others.length){
    var box=$("np-also");box.className="np-also";
    box.innerHTML='<span>¿Buscabas otra? También coincide:</span>'+others.map(function(x){return '<button type="button" class="np-chip" data-k="'+esc(x.c.key)+'">'+esc(x.c.name)+'</button>'}).join("");
    bindCareer(box,".np-chip");
  }
}

/* ---------- sugerencias mientras escribes ---------- */
var sugg=$("np-sugg"),qin=$("np-q"),sel=-1,cur=[];
function hideSugg(){sugg.hidden=true;qin.setAttribute("aria-expanded","false");qin.removeAttribute("aria-activedescendant");sel=-1}
function showSugg(){
  var q=qin.value.trim();
  if(q.length<2){hideSugg();return}
  cur=searchCareers(q).slice(0,8);
  if(!cur.length){hideSugg();return}
  sugg.innerHTML=cur.map(function(r,i){return '<li role="option" id="np-opt'+i+'" aria-selected="false" data-i="'+i+'"><span>'+esc(r.c.name)+'</span><small>'+plural(r.c.nu,"universidad","universidades")+'</small></li>'}).join("");
  sugg.hidden=false;qin.setAttribute("aria-expanded","true");sel=-1;
  each(sugg.children,function(li){li.addEventListener("mousedown",function(e){e.preventDefault();var c=cur[+li.getAttribute("data-i")].c;qin.value=c.name;showCareer(c,true)})});
}
function moveSel(d){
  if(sugg.hidden||!cur.length)return;
  sel=(sel+d+cur.length)%cur.length;
  each(sugg.children,function(li,i){li.setAttribute("aria-selected",i===sel?"true":"false")});
  qin.setAttribute("aria-activedescendant","np-opt"+sel);
}
qin.addEventListener("input",showSugg);
qin.addEventListener("blur",function(){setTimeout(hideSugg,120)});
qin.addEventListener("keydown",function(e){
  if(e.key==="ArrowDown"){e.preventDefault();moveSel(1)}
  else if(e.key==="ArrowUp"){e.preventDefault();moveSel(-1)}
  else if(e.key==="Escape")hideSugg();
  else if(e.key==="Enter"&&sel>-1&&!sugg.hidden){e.preventDefault();var c=cur[sel].c;qin.value=c.name;showCareer(c,true)}
});
$("np-form").addEventListener("submit",function(e){e.preventDefault();runSearch()});

["Medicina","Software","Derecho","Enfermería","Ingeniería Civil","Psicología Clínica","Economía","Administración de Empresas"].forEach(function(n){
  var c=CAR[norm(n)];if(!c)return;
  var b=document.createElement("button");b.type="button";b.className="np-chip";b.textContent=n;
  b.addEventListener("click",function(){qin.value=c.name;showCareer(c,true)});
  $("np-quick").appendChild(b);
});
$("np-mine").addEventListener("input",function(e){var v=parseInt(e.target.value,10);st.mine=(isNaN(v)||v<0||v>1000)?null:v;if(st.mode==="buscar")renderCareer();else renderExplore()});

/* ---------- vista: explorar por universidad ---------- */
var ug=$("np-unigrid");
U.forEach(function(u){
  var v=u.items.map(function(i){return i.est}),c=uconf(u),b=document.createElement("button");
  b.type="button";b.className="np-ucard";b.setAttribute("data-id",u.id);
  b.innerHTML='<b>'+esc(u.short)+'</b><span>'+esc(u.name)+'</span><span class="rng">'+Math.min.apply(null,v)+' – '+Math.max.apply(null,v)+' · '+v.length+' carreras</span><span><span class="np-conf '+c+'">'+esc(u.gen.split(" (")[0])+'</span></span>';
  b.addEventListener("click",function(){st.uni=u.id;st.limit=40;renderExplore();$("np-uinfo").scrollIntoView({behavior:"smooth",block:"start"})});
  ug.appendChild(b);
});
function renderExplore(){
  each(ug.children,function(b){b.setAttribute("aria-pressed",b.getAttribute("data-id")===st.uni?"true":"false")});
  var u=uniById(st.uni),v=u.items.map(function(i){return i.est});
  $("np-uinfo").innerHTML='<div class="np-uinfo"><h3>'+esc(u.name)+'<small>'+esc(u.short)+' · '+v.length+' carreras · de '+Math.min.apply(null,v)+' a '+Math.max.apply(null,v)+' · mediana '+median(v)+' · confianza '+esc(u.gen.toLowerCase())+'</small></h3><p><b>Base:</b> '+esc(u.base)+' ('+esc(u.year)+'). '+esc(u.note)+'</p></div>';
  var rows=u.items.filter(function(i){return !st.conf||i.conf===st.conf}).sort(function(a,b){
    if(st.sort==="az")return a.title.localeCompare(b.title,"es");
    return st.sort==="asc"?a.est-b.est:b.est-a.est;
  });
  $("np-elist").innerHTML=rows.length?SCALE+'<div class="np-list">'+rows.slice(0,st.limit).map(function(i,k){return row(i,String(k+1),false,i.title,i.det)}).join("")+'</div>':'<div class="np-empty"><img src="assets/img/matty-observando.png" alt=""><span>No hay carreras con ese nivel de confianza en esta universidad.</span></div>';
  var m=$("np-more");m.hidden=rows.length<=st.limit;m.textContent="Ver "+Math.min(40,rows.length-st.limit)+" carreras más";
  var k=st.mine===null?null:u.items.filter(function(i){return st.mine>=i.est}).length;
  say(k===null?'En la <b>'+esc(u.short)+'</b> hay '+u.items.length+' carreras. Escribe tu nota para ver cuántas alcanzas.':'Con <b>'+st.mine+'</b> alcanzas <b>'+k+' de '+u.items.length+'</b> carreras de la '+esc(u.short)+'.');
}
$("np-conf").addEventListener("change",function(e){st.conf=e.target.value;st.limit=40;renderExplore()});
$("np-sort").addEventListener("change",function(e){st.sort=e.target.value;renderExplore()});
$("np-more").addEventListener("click",function(){st.limit+=40;renderExplore()});

function setMode(m){
  st.mode=m;
  $("np-tab-buscar").setAttribute("aria-selected",m==="buscar"?"true":"false");
  $("np-tab-explorar").setAttribute("aria-selected",m==="explorar"?"true":"false");
  $("np-view-buscar").hidden=m!=="buscar";$("np-view-explorar").hidden=m!=="explorar";
  if(m==="explorar")renderExplore();else renderCareer();
}
$("np-tab-buscar").addEventListener("click",function(){setMode("buscar")});
$("np-tab-explorar").addEventListener("click",function(){setMode("explorar")});

/* Contadores y estado inicial con un ejemplo real */
$("np-n-ofertas").textContent=ALL.length;$("np-n-carreras").textContent=CARL.length;
$("np-tiers").innerHTML=["A","M","B","X"].map(function(k){return '<div><span class="np-conf '+k+'">'+T[k]+'</span><span>'+TD[k]+'</span></div>'}).join("");
var q0=(location.hash.match(/^#carrera-(.+)$/)||[])[1];
var start=(q0&&searchCareers(decodeURIComponent(q0).replace(/-/g," "))[0])||null;
st.career=start?start.c:CAR[norm("Medicina")];renderCareer();
if(!start)say('¡Hola! Te muestro <b>Medicina</b> como ejemplo. Escribe la carrera que quieres y pulsa <b>Buscar</b>.');
})();
