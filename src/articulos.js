/* ---------- textos del blog: borradores con fuentes, para revisión profesional ----------
   Marcas de cita: {n} = n-ésima referencia de refs (empieza en 1).
   Ningún dato de El Legado (procesos, vida útil, registros) se afirma aquí: lo que depende del negocio va como [PENDIENTE]. */
const R={
 who23:['Organización Mundial de la Salud (2023). Saturated fatty acid and trans-fatty acid intake for adults and children: WHO guideline. Ginebra: OMS.','https://www.who.int/publications/i/item/9789240073630'],
 whoNews:['Organización Mundial de la Salud (17 de julio de 2023). WHO updates guidelines on fats and carbohydrates [comunicado].','https://www.who.int/news/item/17-07-2023-who-updates-guidelines-on-fats-and-carbohydrates'],
 codexList:['Codex Alimentarius FAO/OMS. CXS 211-1999, Norma para grasas animales especificadas (última revisión 2024). Lista de normas.','https://www.fao.org/fao-who-codexalimentarius/codex-texts/list-standards/en/'],
 codexLard:['FAO. Codex Alimentarius, volumen 8: Grasas, aceites y productos relacionados, sección de grasas animales especificadas (manteca de cerdo).','https://www.fao.org/4/y2774e/y2774e05.htm'],
 usda:['USDA, Agricultural Research Service. FoodData Central, registro 171401 "Lard" (SR Legacy).','https://fdc.nal.usda.gov/fdc-app.html#/food-details/171401/nutrients'],
 ift:['Institute of Food Technologists (2004). Decreasing trans and saturated fatty acid content in food oils. Food Technology, 58(1).','https://www.ift.org/news-and-publications/food-technology-magazine/issues/2004/january/features/decreasing-trans-and-saturated-fatty-acid-content-in-food-oils'],
 ketoMA:['Metaanálisis de ensayos clínicos aleatorizados: dieta cetogénica y factores de riesgo cardiovascular (2024). PubMed 39097343.','https://pubmed.ncbi.nlm.nih.gov/39097343/'],
 ketoUmb:['Revisión paraguas de metaanálisis de ensayos clínicos sobre dietas cetogénicas (BMC Medicine, 2023). PMC10210275.','https://pmc.ncbi.nlm.nih.gov/articles/PMC10210275/'],
 lowCho:['Revisión sistemática: restricción de carbohidratos, grasa saturada y colesterol LDL. PMC7230871.','https://pmc.ncbi.nlm.nih.gov/articles/PMC7230871/'],
 mpob:['Malaysian Palm Oil Board. Palm Oil Developments 38: estabilidad y punto de humo de aceites en fritura continua.','https://palmoilis.mpob.gov.my/publications/POD/pod38-p11.pdf'],
 aocs:['AOCS. Determination of polar compounds in used frying oils and fats by adsorption chromatography.','https://www.aocs.org/resource/determination-of-polar-compounds-in-used-frying-oils-and-fats-by-adsorption-chromatography/'],
 fsm:['Food Safety Magazine. Monitoring polar compounds in fryer oil.','https://www.food-safety.com/articles/5522-monitoring-polar-compounds-in-fryer-oil'],
 fssai:['FSSAI, India. RUCO: Repurpose Used Cooking Oil (límite de 25 % de compuestos polares totales).','https://www.fssai.gov.in/ruco'],
 smoke:['Wikipedia. Smoke point (tabla comparativa de grasas; fuente secundaria).','https://en.wikipedia.org/wiki/Smoke_point'],
 gcca:['Global Cold Chain Alliance (2024). Rancidity and Antioxidants. Commodity Storage Manual.','https://www.gcca.org/wp-content/uploads/2024/07/Rancidity-and-Antioxidants-2024.pdf'],
 kshelf:['Estudio de vida útil de manteca de cerdo almacenada a 10, 25, 35 y 45 °C. PMC6131378.','https://pmc.ncbi.nlm.nih.gov/articles/PMC6131378/'],
 atk:['America\'s Test Kitchen. Lard: taste test y notas técnicas sobre cristalización.','https://www.americastestkitchen.com/taste_tests/2035-lard'],
 bakerp:['BAKERpedia. Lard (manteca de cerdo) en panificación.','https://bakerpedia.com/ingredients/lard/'],
 asbe:['American Society of Baking. Pastry shortening.','https://asbe.org/?p=14527'],
 osu:['Oklahoma State University Extension. Shortenings (hoja técnica FAPC).','https://extension.okstate.edu/fact-sheets/shortenings'],
 crys:['Estudio sobre la influencia del pretratamiento en la cristalización de la grasa de cerdo (AGRIS, FAO).','https://agris.fao.org/search/en/records/65df82d60f3e94b9e5d951a1'],
 annatto:['FAO (2006). Annatto extracts: monografía de especificaciones (JECFA).','https://www.fao.org/3/a-at973e.pdf'],
 onion:['Estudio sobre el aroma de la cebolla cocinada: sudada, salteada y frita. Flavour, 4 (2015).','https://flavourjournal.biomedcentral.com/articles/10.1186/s13411-015-0034-0'],
 primicias:['Primicias (Ecuador). Mapahuira, hornado y oca, las delicias del mercado de Ambato.','https://primicias.ec/noticias/el-chat/mapahuira-hornado-y-oca-las-delicias-del-mercado-de-ambato'],
 telegrafo:['El Telégrafo (Ecuador). Receta: locro de cuero.','https://www.eltelegrafo.com.ec/noticias/recetas/206/locro-de-cueros'],
 eufic:['EUFIC. Short food supply chains: reconnecting producers and consumers.','https://www.eufic.org/en/food-production/article/short-food-supply-chains-reconnecting-producers-and-consumers'],
 sfscRev:['Revisión sistemática sobre cadenas cortas de suministro de alimentos. Agriculture and Human Values (2024).','https://link.springer.com/article/10.1007/s10460-024-10601-3'],
 faoUrban:['FAO (2019). Programa de sistemas alimentarios urbanos: cadenas cortas y distribución eficiente.','https://www.fao.org/3/ca3849en/ca3849en.pdf']
};
const ART={
b01:{sum:'Qué exigen las normas internacionales para que una manteca de cerdo sea apta para el consumo, y qué controles de proceso reducen la rancidez y la contaminación.',
refs:['codexList','codexLard','gcca','kshelf'],
body:`<p>La manteca de cerdo es uno de los alimentos más antiguos de la cocina andina, pero hoy se vende con exigencias de inocuidad iguales a las de cualquier alimento procesado. Esta guía resume qué piden las normas internacionales y qué controles de proceso marcan la diferencia.</p>
<h2>Qué es, según la norma internacional</h2>
<p>El Codex Alimentarius, el conjunto de normas alimentarias de la FAO y la OMS, regula la manteca en su norma CXS 211-1999 para grasas animales especificadas{1}. Define la manteca de cerdo fundida como la grasa obtenida de tejidos grasos frescos y limpios de cerdos sanos al momento del sacrificio, aptos para el consumo humano{2}. Si la manteca se refina, se fracciona o se hidrogena, la norma exige que la etiqueta lo diga claramente{2}.</p>
<h2>Indicadores de calidad que se pueden medir</h2>
<p>La norma fija límites para dos indicadores de deterioro{2}:</p>
<ul><li><b>Índice de acidez</b>: mide los ácidos grasos libres que se forman cuando la grasa se degrada. Para la manteca, el límite es de 1,3 mg KOH/g (equivale a 0,65 % de ácidos grasos libres).</li><li><b>Índice de peróxidos</b>: mide la oxidación inicial, la primera etapa de la rancidez. Las versiones de la norma consultadas lo fijan en 5 miliequivalentes de oxígeno activo por kg.</li></ul>
<p>Estos valores sirven de referencia. Conviene confirmarlos en el texto vigente de la norma, porque se revisó por última vez en 2024{1}.</p>
<h2>Por qué la temperatura, el aire y la luz importan</h2>
<p>La oxidación de las grasas se acelera con el calor, el oxígeno, la luz y el contacto con metales como el cobre o el hierro{3}. Por eso las buenas prácticas incluyen envases herméticos y opacos y almacenamiento a temperatura baja y estable{3}. Un estudio de almacenamiento de manteca a 10, 25, 35 y 45 °C concluyó que controlar la temperatura durante la distribución es clave para su vida útil{4}.</p>
<h2>¿Y los conservantes?</h2>
<p>Una manteca bien fundida, filtrada y envasada tiene muy poca agua, y eso limita el crecimiento de microorganismos. La rancidez, en cambio, es química y no se evita solo con higiene: se controla con materia prima fresca, procesos limpios y buen envase{3}. Cuando un fabricante dice que su producto no tiene conservantes, la etiqueta debe poder demostrarlo.</p>
<h2>Cómo lo hacemos en El Legado</h2>
<p class="pend">[PENDIENTE: describir el proceso real de la planta de Ambato (temperatura de fundido, filtrado, envasado), los análisis de laboratorio disponibles y el número de notificación sanitaria ARCSA de cada producto.]</p>`},
b02:{sum:'Por qué la estructura cristalina de la manteca la hace buena para masas quebradizas y hojaldradas, y en qué preparaciones conviene combinarla con otras grasas.',
refs:['atk','crys','asbe','osu','bakerp'],
body:`<p>En panadería, la grasa no solo aporta sabor. Su forma de cristalizar decide si una masa queda hojaldrada, quebradiza o esponjosa. La manteca de cerdo tiene un comportamiento particular que conviene conocer antes de usarla en producción.</p>
<h2>Cristales: la clave invisible</h2>
<p>Las grasas sólidas forman cristales de distintos tipos. La manteca enfriada lentamente forma sobre todo cristales β (beta), más grandes y estables y con un punto de fusión más alto. Si se enfría rápido, predominan los β′ (beta prima), más pequeños{1}. Según pruebas comparativas, los cristales grandes producen masas más hojaldradas{1}.</p>
<h2>Punto de fusión</h2>
<p>El punto de fusión de la manteca varía según la parte del cerdo de la que proviene y según el proceso. Un estudio de cristalización encontró valores de 39 a 48 °C según la forma del producto, y de 48 a 51 °C en la grasa de riñonada{2}. Las grasas para hojaldre suelen buscar un punto de fusión al menos unos 5 °C por encima de la temperatura de fermentación de la masa, para que la grasa no se derrita antes de entrar al horno{3}.</p>
<h2>Dónde funciona mejor</h2>
<ul><li><b>Masas quebradizas y empanadas</b>: la manteca separa las capas de gluten y da una textura tierna y crujiente{5}.</li><li><b>Hojaldres y masas laminadas</b>: necesitan una grasa plástica, que se estire sin romperse al doblar la masa. La plasticidad depende de la temperatura de trabajo{3}.</li><li><b>Bizcochos batidos</b>: aquí la manteca rinde menos. Sus cristales retienen poco aire durante el cremado, por eso se recomienda combinarla con mantequilla u otras grasas para cremar{5}.</li></ul>
<h2>Cuidar la temperatura en el taller</h2>
<p>Los cambios bruscos de temperatura transforman los cristales β′ en β, y eso reduce la capacidad de la grasa para incorporar aire{4}. Guardar la manteca a temperatura estable ayuda a que cada lote se comporte igual.</p>
<p class="pend">[PENDIENTE: punto de fusión medido en laboratorio de la manteca El Legado y fichas técnicas para panaderías.]</p>`},
b03:{sum:'Cómo la grasa, el calor y el tiempo convierten el ajo, la cebolla y el achiote en la base aromática de la cocina andina.',
refs:['onion','annatto'],
body:`<p>El refrito, también llamado sofrito o aliño, es el punto de partida de locros, secos, menestras y fritadas. Es una técnica sencilla, pero detrás hay química que explica por qué el orden y el fuego importan.</p>
<h2>Calor y tiempo: el aroma se construye</h2>
<p>Al cocinar la cebolla, sus compuestos de azufre se transforman y aparecen nuevos aromas. Un estudio comparó cebolla sudada, salteada y frita. La salteada tuvo mayor intensidad aromática, con aporte de pirazinas, compuestos asociados a notas tostadas. La frita a fuego alto y por más tiempo desarrolló más compuestos de la reacción de Maillard{1}. Por eso un refrito a fuego medio y con paciencia sabe distinto a uno apurado.</p>
<h2>El achiote necesita grasa</h2>
<p>El color del achiote proviene de la bixina, un pigmento soluble en grasa y no en agua{2}. Por eso el achiote se "fríe" en manteca o aceite: la grasa extrae el pigmento y lo reparte en toda la preparación. La industria usa el mismo principio y frota las semillas en aceite tibio para extraer el color{2}.</p>
<h2>¿Qué aporta la manteca?</h2>
<p>La manteca de cerdo aporta un sabor propio, muy ligado a la cocina tradicional de la Sierra. Como cualquier grasa, permite alcanzar temperaturas más altas que el agua, y eso hace posibles el dorado y la reacción de Maillard. La ciencia del sabor no indica que una grasa "atrape" mejor los aromas que otra. La diferencia está sobre todo en el sabor de la propia grasa y en la técnica{1}.</p>
<h2>Consejos prácticos</h2>
<ul><li>Empieza con la grasa a fuego medio. Si humea, está demasiado caliente.</li><li>Agrega primero la cebolla, luego el ajo (se quema más rápido) y al final el achiote y el comino.</li><li>Cocina hasta que la cebolla esté traslúcida y dorada en los bordes.</li></ul>
<p class="pend">[PENDIENTE: receta de refrito de El Legado con cantidades y producto recomendado.]</p>`},
b04:{sum:'Qué dicen las bases de datos de composición: cerca de 40 % de grasa saturada y alrededor de 45 % de monoinsaturada, y cómo encaja la manteca en las recomendaciones de la OMS.',
refs:['usda','ift','who23','whoNews'],
body:`<p>La manteca de cerdo tiene fama de ser "pura grasa saturada". Los datos de composición muestran un perfil más mixto, y también límites que conviene conocer.</p>
<h2>Composición de referencia</h2>
<p>Según la base de datos del Departamento de Agricultura de EE. UU. (USDA), 100 g de manteca de cerdo contienen aproximadamente{1}:</p>
<ul><li><b>39 g de grasa saturada</b>, principalmente ácido palmítico y esteárico.</li><li><b>45 g de grasa monoinsaturada</b>, en su mayoría ácido oleico, el mismo ácido graso predominante del aceite de oliva.</li><li><b>11 g de grasa poliinsaturada</b>, sobre todo ácido linoleico.</li></ul>
<p>Estos valores varían según la alimentación del cerdo y la parte del animal de la que proviene la grasa. Solo un análisis de laboratorio del producto confirma su perfil real.</p>
<h2>¿Tiene grasas trans?</h2>
<p>La manteca sin hidrogenar contiene pequeñas cantidades de grasas trans de origen natural{2}. Las grasas parcialmente hidrogenadas, en cambio, han llegado a contener cantidades mucho mayores{2}. Por eso es más preciso decir "sin grasas trans añadidas" o "no hidrogenada" que "0 % de grasas trans", salvo que un análisis lo respalde.</p>
<h2>Lo que recomienda la OMS</h2>
<p>La Organización Mundial de la Salud recomienda que las grasas saturadas no superen el 10 % de la energía diaria y las trans no superen el 1 %{3}{4}. También sugiere reemplazar parte de las saturadas por grasas insaturadas, de preferencia vegetales, o por carbohidratos de alimentos ricos en fibra{4}.</p>
<p>Esto no significa que la manteca deba desaparecer de la cocina. Significa usarla con moderación, como parte de una dieta variada con verduras, legumbres, granos integrales y grasas vegetales.</p>
<h2>En resumen</h2>
<p>La manteca de cerdo no hidrogenada tiene más grasa monoinsaturada que saturada. No es un alimento "saludable" en sí mismo ni un enemigo: su lugar está en la cantidad y en el resto de la dieta.</p>
<p class="pend">[PENDIENTE: análisis de laboratorio del perfil lipídico de la manteca El Legado.]</p>
<p class="disc">Información general con fines educativos. No sustituye la consulta con un médico o nutricionista, sobre todo si tienes colesterol alto o enfermedad cardiovascular.</p>`},
b05:{sum:'Cómo saber cuándo cambiar la grasa de la freidora, qué son los compuestos polares y qué prácticas alargan su vida útil sin riesgos.',
refs:['smoke','mpob','aocs','fsm','fssai','gcca'],
body:`<p>En un restaurante o en un servicio de catering, la grasa de fritura es un costo diario. Hacerla durar más ahorra dinero, pero alargarla demasiado afecta el sabor y la calidad. Esta guía explica cómo encontrar el punto justo.</p>
<h2>Punto de humo: útil, pero no suficiente</h2>
<p>Las tablas de cocina sitúan el punto de humo de la manteca de cerdo alrededor de 180–190 °C, aunque los valores varían según la pureza y el proceso{1}. Más importante: el punto de humo baja a medida que la grasa se usa. En un estudio de fritura continua con oleína de palma, bajó de 212 a 184 °C en 56 horas, mientras aumentaban los compuestos polares{2}.</p>
<h2>Compuestos polares: el indicador que se usa en la industria</h2>
<p>Al freír, la grasa se oxida y se descompone, y forma lo que se conoce como compuestos polares totales (CPT). Existe un método oficial de laboratorio para medirlos{3}. En la cocina se usan medidores portátiles{4}. Varios países fijan límites de entre 24 y 27 % de CPT para desechar la grasa{4}. India, por ejemplo, prohíbe usar aceite por encima del 25 %{5}.</p>
<p>Ninguna grasa es inmune a este desgaste. Freír siempre genera compuestos de degradación, y por eso la grasa debe cambiarse a tiempo.</p>
<h2>Prácticas que alargan la vida de la grasa</h2>
<ul><li><b>No sobrecalentar</b>: freír entre 170 y 180 °C es suficiente para la mayoría de alimentos.</li><li><b>Filtrar a diario</b>: los restos de comida aceleran la degradación.</li><li><b>Tapar y dejar enfriar</b>: el oxígeno y la luz aceleran la oxidación{6}.</li><li><b>Evitar el cobre y el hierro sin recubrir</b>: estos metales aceleran la rancidez{6}.</li><li><b>No salar sobre la freidora</b>: la sal y el agua dañan la grasa.</li><li><b>Medir y registrar</b>: anotar la lectura de CPT de cada día permite saber cuántas jornadas rinde la grasa.</li></ul>
<h2>¿Ahorra dinero la manteca?</h2>
<p>El rendimiento real depende del tipo de producto que se fríe, del equipo y de la rutina de cuidado. La forma honesta de compararla con otra grasa es medir los CPT y los días de uso en la propia cocina.</p>
<p class="pend">[PENDIENTE: pruebas de rendimiento con clientes de El Legado, si se realizan.]</p>`},
b06:{sum:'Qué es la mapahuira, cómo se usa en la cocina de la Sierra ecuatoriana y qué debe informar una etiqueta honesta.',
refs:['primicias','telegrafo','annatto'],
body:`<p>En los mercados de Ambato, Pelileo y otras ciudades de la Sierra centro, la mapahuira es un producto conocido por generaciones. Fuera de la región, en cambio, muchos no saben qué es.</p>
<h2>¿Qué es la mapahuira?</h2>
<p>La palabra viene del quichua: <i>wira</i> significa grasa o manteca. En el Mercado Central de Ambato se la describe como una manteca blanca, fresca y de aspecto cremoso, obtenida al fundir la grasa del cerdo{1}. En algunas cocinas se distingue entre manteca blanca y manteca roja. La roja se colorea con achiote y se cocina lentamente con cebolla{1}. El nombre y la preparación varían de una familia o comunidad a otra.</p>
<h2>Usos tradicionales</h2>
<ul><li>Como grasa base de refritos para locros, menestras y secos.</li><li>Como acompañamiento: en algunas recetas de locro se sirve una porción encima del plato{2}.</li><li>Para dar sabor a tortillas de tiesto, empanadas y masas típicas.</li></ul>
<h2>El achiote y el color</h2>
<p>Cuando la mapahuira se prepara con achiote, el color viene de la bixina. Este pigmento es soluble en grasa, y por eso pasa de la semilla a la manteca durante la cocción{3}.</p>
<h2>Qué debería decir la etiqueta</h2>
<p>Como la mapahuira no tiene una definición única, una etiqueta honesta debe explicar qué contiene: tipo de grasa, si lleva cebolla, achiote u otros ingredientes, cómo conservarla y su fecha de vencimiento.</p>
<h2>La mapahuira de El Legado</h2>
<p class="pend">[PENDIENTE: describir la receta y el proceso propios de la mapahuira El Legado (ingredientes, si incluye residuos de la paila, color), su vida útil y sus condiciones de conservación.]</p>`},
b07:{sum:'Temperatura, cristalización y técnica de cremado: qué controlar para que cada lote de bizcocho salga igual al anterior.',
refs:['osu','atk','bakerp','asbe'],
body:`<p>En una panadería, el mayor reto no es que un bizcocho salga bien una vez, sino que salga igual cada día. La grasa es una de las variables que más cambian el resultado, y también una de las más fáciles de controlar.</p>
<h2>La temperatura de la grasa</h2>
<p>Una grasa sólida es una mezcla de cristales y aceite líquido. La proporción entre ambos cambia con la temperatura: más fría, más dura; más tibia, más blanda. Si la manteca llega al cremado a una temperatura distinta cada día, la masa también cambiará. Las variaciones bruscas de temperatura incluso transforman los cristales y reducen la capacidad de la grasa para incorporar aire{1}.</p>
<h2>Cómo cristaliza la manteca</h2>
<p>La manteca de cerdo tiende a formar cristales grandes (tipo β), sobre todo si se enfría lentamente{2}. Esos cristales son buenos para masas quebradizas, pero retienen menos aire al batir. Por eso la manteca sola crema menos que la mantequilla o las grasas para batir{3}.</p>
<h2>Estandarizar el proceso</h2>
<ul><li><b>Atemperar</b>: sacar la grasa del frío con tiempo y trabajarla siempre a la misma temperatura. Un termómetro de sonda cuesta poco y evita adivinar.</li><li><b>Pesar, no medir por volumen</b>: la densidad de una grasa cambia según cuánto aire tiene.</li><li><b>Mezclar grasas</b>: en bizcochos batidos, combinar manteca con mantequilla u otra grasa para cremar une el sabor de la manteca con una buena incorporación de aire{3}.</li><li><b>Controlar el almacén</b>: guardar la grasa a temperatura estable mantiene su estructura cristalina{1}.</li><li><b>Registrar</b>: anotar la temperatura de la grasa, el tiempo de batido y la densidad de la masa permite encontrar la causa cuando un lote sale distinto.</li></ul>
<h2>Plasticidad: cuando la masa se lamina</h2>
<p>Si el bizcocho lleva capas o láminas, la grasa debe ser plástica: estirarse sin romperse ni derretirse{4}. Trabajar en un ambiente fresco ayuda.</p>
<p class="pend">[PENDIENTE: recomendaciones de uso para panaderías, validadas con clientes de El Legado.]</p>`},
b08:{sum:'Luz, oxígeno, temperatura y metales: los cuatro factores que aceleran la rancidez de la manteca, y cómo controlarlos en casa y en la tienda.',
refs:['gcca','kshelf','codexLard'],
body:`<p>La manteca de cerdo no se "pudre" como la carne fresca, porque tiene muy poca agua. Su principal problema es la rancidez: la oxidación de la grasa, que produce olores y sabores desagradables. Saber qué la acelera permite conservarla mejor.</p>
<h2>Los cuatro enemigos de la manteca</h2>
<ul><li><b>Temperatura</b>: es el factor principal. Bajar la temperatura de almacenamiento mejora mucho la estabilidad, y conviene evitar los cambios bruscos{1}.</li><li><b>Oxígeno</b>: los envases herméticos frenan la rancidez{1}.</li><li><b>Luz</b>: los envases opacos protegen la grasa de la oxidación{1}.</li><li><b>Metales</b>: el cobre, el hierro y el manganeso aceleran la oxidación{1}.</li></ul>
<p>Además, la manteca es más propensa a oxidarse que muchos aceites vegetales, porque casi no tiene antioxidantes naturales{1}.</p>
<h2>¿Cuánto dura?</h2>
<p>Depende del proceso, del envase y del almacenamiento. Un estudio que guardó manteca a 10, 25, 35 y 45 °C confirmó que la temperatura es decisiva para su vida útil{2}. No existe una cifra válida para toda manteca: la fecha de vencimiento de cada producto debe salir de pruebas de estabilidad del propio fabricante.</p>
<h2>En casa</h2>
<ul><li>Guarda el envase cerrado, en un lugar fresco y oscuro, o en el refrigerador.</li><li>Usa siempre una cuchara limpia y seca: el agua y los restos de comida aceleran el deterioro.</li><li>Si huele a rancio o tiene un sabor amargo, deséchala.</li></ul>
<h2>En la tienda</h2>
<ul><li>Exhibe el producto lejos de vitrinas con sol directo y de fuentes de calor.</li><li>Rota el inventario: lo primero que entra es lo primero que sale.</li><li>Respeta la fecha de vencimiento de la etiqueta.</li></ul>
<h2>Indicadores de calidad</h2>
<p>En laboratorio, la rancidez se mide con el índice de peróxidos y el índice de acidez. El Codex Alimentarius fija límites de referencia para ambos{3}.</p>
<p class="pend">[PENDIENTE: vida útil, temperatura de almacenamiento y tipo de envase de cada producto El Legado, según sus propias pruebas.]</p>`},
b09:{sum:'Qué muestran los ensayos clínicos sobre las dietas cetogénicas y el colesterol LDL, y por qué la manteca no es un "súper alimento".',
refs:['ketoUmb','ketoMA','lowCho','who23'],
body:`<p>Las dietas cetogénicas, o keto, reducen mucho los carbohidratos y aumentan las grasas. Con su popularidad, las grasas animales como la manteca de cerdo volvieron a las cocinas. Esto es lo que dice la evidencia.</p>
<h2>Qué es una dieta cetogénica</h2>
<p>Es una dieta muy baja en carbohidratos (en general, menos de 50 g al día) en la que el cuerpo pasa a usar grasas y cuerpos cetónicos como fuente principal de energía. Se usa en medicina para ciertos casos de epilepsia, y en los últimos años también para bajar de peso.</p>
<h2>Lo que muestran los ensayos clínicos</h2>
<ul><li>Una revisión paraguas de metaanálisis, publicada en BMC Medicine en 2023, encontró evidencia de alta calidad de que las dietas cetogénicas <b>aumentan el colesterol LDL</b> ("malo") de forma clínicamente relevante. También pueden mejorar los triglicéridos y el peso{1}.</li><li>Un metaanálisis de ensayos aleatorizados de 2024 halló un aumento medio del LDL de 0,35 mmol/L frente a dietas de control, junto con mejoras en triglicéridos, presión arterial y glucosa. Los autores recomiendan cautela{2}.</li><li>Cuando los carbohidratos se reemplazan sobre todo por grasa saturada, el colesterol total y el LDL suben{3}.</li></ul>
<p>El efecto a largo plazo de estas dietas sobre infartos y accidentes cerebrovasculares todavía no está claro{1}.</p>
<h2>¿Súper alimento?</h2>
<p>No. La manteca de cerdo no tiene carbohidratos, como cualquier grasa, pero eso no la convierte en un alimento con beneficios especiales para la salud. Tiene cerca de 40 % de grasa saturada, y la OMS recomienda que las grasas saturadas no superen el 10 % de la energía diaria{4}.</p>
<h2>Si sigues una dieta keto</h2>
<ul><li>Hazlo con acompañamiento médico, sobre todo si tienes diabetes, colesterol alto, enfermedad renal o cardiovascular, o estás embarazada.</li><li>Controla tu perfil de lípidos antes y durante la dieta.</li><li>Varía las fuentes de grasa: incluye aguacate, frutos secos, semillas y aceites vegetales, además de las grasas animales.</li></ul>
<p class="disc">Información general con fines educativos. No sustituye la consulta con un médico o nutricionista.</p>`},
b10:{sum:'Ventajas y límites de comprar directo al productor para panaderías y restaurantes, según la investigación sobre cadenas cortas de suministro.',
refs:['eufic','sfscRev','faoUrban'],
body:`<p>Una panadería o un restaurante puede comprar sus insumos a un distribuidor o directamente al productor. Esta segunda opción tiene un nombre en la literatura técnica: cadenas cortas de suministro de alimentos.</p>
<h2>¿Qué es una cadena corta?</h2>
<p>Es un esquema de venta con pocos intermediarios, o ninguno, entre quien produce y quien compra o consume. Incluye la venta directa en mercados, los pedidos por WhatsApp y los acuerdos de suministro entre productor y negocio.</p>
<h2>Beneficios documentados</h2>
<ul><li><b>Para el productor</b>: mejores ingresos, más autonomía y mejor uso de sus recursos{1}. La investigación reciente confirma mejoras en sus medios de vida{2}.</li><li><b>Para el territorio</b>: la FAO promueve las cadenas cortas para reducir las distancias de transporte y conectar a los pequeños productores con los mercados locales{3}.</li><li><b>Para el comprador</b>: trato directo, información sobre el origen y el proceso, y posibilidad de acordar presentaciones y frecuencias.</li></ul>
<h2>Los límites</h2>
<p>La evidencia no respalda todas las promesas de las cadenas cortas. La misma revisión sistemática de 2024 advierte sobre condiciones de trabajo exigentes y cargas de trabajo poco visibles para los productores{2}. Comprar directo tampoco garantiza un precio menor: eso depende de volúmenes, logística y acuerdos.</p>
<h2>Qué pedir a un proveedor directo</h2>
<ul><li>Notificación sanitaria vigente y fichas técnicas de cada producto.</li><li>Condiciones claras de pedido mínimo, precio, entrega y pago.</li><li>Trazabilidad: lote y fecha de elaboración en cada entrega.</li><li>Un canal de atención para reclamos y cambios.</li></ul>
<h2>Distribución de El Legado</h2>
<p class="pend">[PENDIENTE: zonas de entrega, frecuencias, pedido mínimo, condiciones de transporte y cadena de frío, y precios mayoristas confirmados.]</p>`}
};
