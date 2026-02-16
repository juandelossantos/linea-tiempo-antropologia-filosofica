# PROMPT: Línea del Tiempo Interactiva – Concepciones Filosóficas del Ser Humano

## INSTRUCCIONES GENERALES

Crea una página web estática (HTML + CSS + JS en un solo archivo `index.html`) lista para desplegar en GitHub Pages. La página debe presentar una **línea del tiempo crítica y comentada** con cinco concepciones filosóficas del ser humano a lo largo de la historia, organizadas en cuatro épocas: Antigüedad, Edad Media, Modernidad y Contemporaneidad.

---

## ESTILO VISUAL: Anthropic

Replica el estilo visual de la marca Anthropic (claude.ai / anthropic.com):

### Tipografía
- **Títulos**: familia sans-serif moderna y limpia (Inter, Söhne, o system-ui como fallback). Peso bold (700). Tamaño grande para el título principal (48-56px), mediano para subtítulos (24-32px).
- **Cuerpo de texto**: mismo stack tipográfico. Peso regular (400). Tamaño 16-18px. Interlineado 1.6.
- **Citas textuales**: itálica, con borde izquierdo de acento (#D97706 ámbar/tierra).

### Colores (paleta Anthropic)
- **Fondo principal**: `#FAF9F7` (crema cálido, casi blanco)
- **Fondo de tarjetas**: `#FFFFFF` con sombra sutil (`box-shadow: 0 1px 3px rgba(0,0,0,0.08)`)
- **Texto principal**: `#1A1A1A` (negro suave)
- **Texto secundario**: `#6B6B6B`
- **Acento primario**: `#D97706` (ámbar/tierra — el tono cálido característico de Anthropic)
- **Acento secundario**: `#1E40AF` (azul profundo, para enlaces)
- **Colores por época** (para badges y bordes laterales de tarjetas):
  - Antigüedad: `#1a73e8` (azul clásico)
  - Edad Media: `#e65100` (naranja profundo)
  - Modernidad: `#7b1fa2` (púrpura)
  - Contemporaneidad: `#2e7d32` (verde)

### Layout
- Máximo ancho de contenido: 900px, centrado
- Espaciado generoso: padding 32-48px entre secciones
- Bordes redondeados suaves en tarjetas: `border-radius: 12px`
- Sin bordes duros; separación mediante espaciado y color de fondo
- Responsive: stack vertical en móvil

### Animaciones
- Transiciones suaves al hacer hover sobre tarjetas (scale 1.01, sombra más pronunciada)
- Aparición progresiva (fade-in) al hacer scroll (opcional, con IntersectionObserver)

---

## ESTRUCTURA DE LA PÁGINA

### 1. Header / Hero
- Título: **"Concepciones Filosóficas del Ser Humano a lo Largo de la Historia"**
- Subtítulo: *"Línea del tiempo crítica y comentada — Antropología Filosófica (UNAD)"*
- Nombre del estudiante: [NOMBRE DEL ESTUDIANTE]
- Curso: Antropología Filosófica – Código 407011
- Fecha: Febrero 2026

### 2. Barra de filtros
Implementar **dos grupos de filtros** que funcionan como toggles:

**Filtro por época** (botones tipo chip/pill):
- Todas (activo por defecto)
- Antigüedad
- Edad Media
- Modernidad
- Contemporaneidad

**Filtro por filósofo** (botones tipo chip/pill):
- Todos (activo por defecto)
- Aristóteles
- Tomás de Aquino
- Descartes
- Pascal
- Foucault

Al seleccionar un filtro, las tarjetas que no coincidan deben ocultarse con una transición suave (fade-out/fade-in o slide). Ambos filtros deben funcionar de forma combinada (intersección). Cuando se filtra por un filósofo, la época se selecciona automáticamente, y viceversa.

### 3. Línea del tiempo (eje visual)
- Una línea vertical (o horizontal en desktop) que conecta las tarjetas cronológicamente
- Cada tarjeta se conecta a un nodo/punto en la línea con el año
- Las épocas se distinguen por color (ver colores arriba)

### 4. Tarjetas de filósofo (×5)
Cada tarjeta debe contener las siguientes secciones:

### 5. Reflexión final personal situada
Sección al final de la línea del tiempo (ver contenido abajo).

### 6. Footer
- Referencias bibliográficas en formato APA 7ma edición
- Licencia y créditos

---

## CONTENIDO DE CADA TARJETA

---

### TARJETA 1: ARISTÓTELES
- **Época**: Antigüedad
- **Color de época**: `#1a73e8`
- **Fechas**: 384 – 322 a.C.
- **Ubicación histórica**: Grecia clásica, periodo helenístico temprano. Discípulo de Platón, fundador del Liceo en Atenas.
- **Frase o idea central**: *"El alma es aquello por lo cual vivimos, sentimos, nos movemos y entendemos."* (De Anima, Libro II)

**Concepción del ser humano:**

Aristóteles concibe al ser humano como un compuesto inseparable de cuerpo y alma, siguiendo su doctrina del hilemorfismo: todo ser está compuesto de materia (hyle) y forma (morfé). El alma no es una sustancia separada del cuerpo (como sostenía Platón), sino el principio vital que da forma y actividad al cuerpo. En este sentido, el alma es al cuerpo lo que la visión es al ojo: su función, su acto.

Aristóteles distingue tres tipos de alma: la vegetativa (nutrición y reproducción, compartida con las plantas), la sensitiva (percepción y movimiento, compartida con los animales) y la racional (pensamiento abstracto y deliberación, exclusiva del ser humano). Es esta última la que define al hombre como *animal racional* (zoon logikon): un ser que comparte su animalidad con otras criaturas pero que se distingue por su capacidad de logos — razón y lenguaje.

Para Aristóteles, el alma racional proviene "de fuera", no de la materia, y es la que nos permite conocer, deliberar y elegir. La felicidad (eudaimonía) consiste en el ejercicio virtuoso de esta racionalidad a lo largo de toda la vida.

**Contexto histórico-cultural:**

La Grecia del siglo IV a.C. vivía el apogeo y declive de la polis democrática ateniense. Aristóteles fue tutor de Alejandro Magno, lo cual lo situó en la intersección entre el mundo griego clásico y la expansión helenística. En un contexto de florecimiento del pensamiento filosófico y científico, Aristóteles sistematizó prácticamente todo el saber de su época. Su concepción del ser humano refleja la valoración griega de la razón como lo más elevado del ser humano, y de la vida en comunidad (el hombre como *zoon politikon*) como condición necesaria para alcanzar la virtud.

**Comentario crítico (cambios y continuidades):**

Aristóteles representa una ruptura parcial con su maestro Platón. Mientras Platón concebía el alma como una realidad separada y preexistente, prisionera en el cuerpo, Aristóteles insiste en la unidad sustancial cuerpo-alma: no hay alma sin cuerpo ni cuerpo humano sin alma. Esta visión unitaria fue revolucionaria y anticipó debates contemporáneos sobre la relación mente-cerebro. Sin embargo, Aristóteles mantiene la jerarquía griega que sitúa la razón por encima de los sentidos y las emociones, una herencia que será retomada y transformada por la filosofía medieval y moderna.

---

### TARJETA 2: TOMÁS DE AQUINO
- **Época**: Edad Media
- **Color de época**: `#e65100`
- **Fechas**: 1225 – 1274
- **Ubicación histórica**: Europa medieval, apogeo de la escolástica. Fraile dominico. Contexto de las universidades medievales y el redescubrimiento de Aristóteles vía traducciones árabes.
- **Frase o idea central**: *"El hombre es el único animal capaz de elegir sus propios fines."*

**Concepción del ser humano:**

Tomás de Aquino realiza una síntesis monumental entre la filosofía aristotélica y la teología cristiana. Retoma de Aristóteles la idea del ser humano como compuesto de cuerpo y alma, y la noción de alma racional, pero la transforma profundamente al insertarla en el marco de la creación divina.

Para Aquino, el alma racional es creada directamente por Dios para cada ser humano individual, lo cual le confiere una dignidad inherente. A diferencia de los animales, el ser humano tiene la capacidad de conocer a Dios y de orientar libremente su vida hacia el bien. Aquino concede a la razón humana un poder mucho más grande que Agustín de Hipona, pero está convencido de que el ser humano no hará uso justo de estos poderes si no está guiado e iluminado por la gracia de Dios.

Se produce así lo que Cassirer describe como una "subversión completa de los valores griegos": lo que en la Antigüedad parecía ser el privilegio supremo del hombre — su razón autónoma — aparece ahora como su peligro y tentación. La soberbia de la razón autosuficiente es el pecado; la humildad ante Dios es la virtud.

**Contexto histórico-cultural:**

El siglo XIII europeo está marcado por el dominio de la Iglesia católica sobre la vida intelectual, las cruzadas, el sistema feudal y el nacimiento de las universidades (París, Oxford, Bolonia). El redescubrimiento de las obras de Aristóteles, traducidas del árabe y del griego, generó una crisis intelectual: ¿cómo conciliar la filosofía pagana con la fe cristiana? Aquino responde con una síntesis ambiciosa que otorga un lugar legítimo a la razón dentro de la fe. Su obra refleja una época donde todo conocimiento debía ultimadamente justificarse ante la autoridad teológica.

**Comentario crítico (cambios y continuidades):**

Aquino mantiene continuidad con Aristóteles en la estructura hilemórfica del ser humano y en la valoración de la razón, pero introduce una ruptura fundamental: el ser humano ya no se basta a sí mismo. La razón griega, autónoma y soberana, queda subordinada a la gracia divina. El ser humano medieval es una criatura dependiente, cuya grandeza procede no de sí mismo sino de su relación con Dios. Esta tensión entre razón y fe será precisamente lo que la Modernidad intentará resolver eliminando la dependencia teológica.

---

### TARJETA 3: RENÉ DESCARTES
- **Época**: Modernidad
- **Color de época**: `#7b1fa2`
- **Fechas**: 1596 – 1650
- **Ubicación histórica**: Francia, siglo XVII. Revolución científica, nacimiento del racionalismo moderno. Contexto de las guerras de religión europeas y la búsqueda de certezas universales.
- **Frase o idea central**: *"Cogito, ergo sum"* — Pienso, luego existo. (Discurso del método, 1637)

**Concepción del ser humano:**

Descartes inaugura la Modernidad filosófica al colocar al sujeto pensante como fundamento de todo conocimiento. Mediante la duda metódica, Descartes descubre que puede dudar de todo — del mundo exterior, de su propio cuerpo, incluso de las verdades matemáticas — excepto del hecho mismo de que está dudando, es decir, pensando. De ahí su célebre *cogito ergo sum*: la certeza del yo pensante como primera verdad indubitable.

Esto conduce a un dualismo radical: el ser humano está compuesto de dos sustancias completamente distintas — la *res cogitans* (sustancia pensante, el alma/mente) y la *res extensa* (sustancia material, el cuerpo). A diferencia de Aristóteles, para quien alma y cuerpo eran inseparables, Descartes los separa ontológicamente. El ser humano se define esencialmente por su pensamiento, por su conciencia; el cuerpo es una máquina que funciona según leyes mecánicas.

Descartes es considerado padre del idealismo cognoscitivo: no conocemos las cosas directamente, sino las ideas que nos formamos de ellas — los reflejos de las cosas en nuestra mente. El ser humano queda así definido como un sujeto de conocimiento, un yo autónomo que puede, mediante el correcto uso de la razón, alcanzar verdades universales sin necesidad de recurrir a la autoridad religiosa.

**Contexto histórico-cultural:**

El siglo XVII europeo está marcado por la revolución científica (Galileo, Kepler, Newton), las guerras de religión que devastaron Europa, y la creciente desconfianza hacia las autoridades tradicionales (Iglesia, escolástica). En este contexto, Descartes busca un método universal que proporcione certeza al margen de las disputas teológicas. Su filosofía refleja el espíritu de una época que apuesta por la razón individual como fundamento del conocimiento y la autonomía del sujeto.

**Comentario crítico (cambios y continuidades):**

Descartes opera una ruptura radical con la tradición medieval: el fundamento ya no es Dios sino el Yo pensante. La razón se emancipa de la teología. Sin embargo, introduce un problema que perseguirá a toda la filosofía moderna: el dualismo mente-cuerpo. Si mente y cuerpo son sustancias distintas, ¿cómo interactúan? Además, al reducir el ser humano a su pensamiento, Descartes inaugura una tradición que hipertrofia la dimensión racional e ignora las dimensiones corporales, emocionales y sociales del ser humano — dimensiones que la filosofía contemporánea recuperará con fuerza.

---

### TARJETA 4: BLAISE PASCAL
- **Época**: Modernidad
- **Color de época**: `#9c27b0`
- **Fechas**: 1623 – 1662
- **Ubicación histórica**: Francia, siglo XVII. Contemporáneo de Descartes. Genio matemático, físico y filósofo. Contexto de la revolución científica y el jansenismo.
- **Frase o idea central**: *"El hombre no es más que una caña, la más frágil de la naturaleza, pero es una caña pensante."* (Pensamientos, §347)

**Concepción del ser humano:**

Pascal representa la contracara del racionalismo cartesiano desde dentro de la Modernidad misma. Siendo uno de los más grandes geómetras de su época (a los 16 años escribió su tratado sobre las secciones cónicas), Pascal conocía mejor que nadie el poder de la razón matemática. Pero precisamente por ello, fue el pensador más lúcido sobre sus límites.

Pascal introduce una distinción fundamental entre el *espíritu geométrico* (l'esprit géometrique) y el *espíritu de fineza* (l'esprit de finesse). El espíritu geométrico opera con axiomas claros y deducciones lógicas; funciona para las matemáticas y las ciencias naturales. Pero el ser humano, por su sutileza, variedad y versatilidad, escapa a todo análisis lógico. Una "ética demostrada al modo geométrico" (como la de Spinoza) es, para Pascal, un absurdo.

El ser humano es, para Pascal, una paradoja viviente: una contradicción irresoluble. Es grandeza y miseria al mismo tiempo. Es capaz de conocer el universo, pero un gas o una gota de agua bastan para matarlo. Sabe que muere — y en eso supera infinitamente a todo el universo, que no sabe nada. Según Cassirer, para Pascal "el hombre no posee naturaleza, un ser simple u homogéneo; es una extraña mezcla de ser y no ser."

Para Pascal, ni la lógica ni la metafísica pueden resolver el enigma humano. Solo la religión puede acercarse, no mediante una explicación racional, sino reconociendo la condición paradójica del hombre: creado para lo más alto, pero caído y pervertido por el pecado original. El ser humano "sobrepasa infinitamente al hombre", y por eso necesita escuchar una voz superior a su propia razón.

**Contexto histórico-cultural:**

Pascal vivió en la Francia del siglo XVII, en plena revolución científica, pero también en el seno del jansenismo — un movimiento católico riguroso que enfatizaba la gracia divina y la corrupción de la naturaleza humana tras la caída. Esta doble pertenencia (científico brillante y creyente apasionado) marca toda su antropología. Mientras Descartes confiaba en que la razón podía alcanzar la verdad por sí sola, Pascal —igualmente racional— insistía en que el corazón tiene razones que la razón no conoce.

**Comentario crítico (cambios y continuidades):**

Pascal es, dentro de la Modernidad, el gran crítico del optimismo racionalista. Mientras Descartes funda el sujeto sobre la certeza del pensamiento, Pascal lo desestabiliza mostrando su fragilidad constitutiva. En cierto sentido, Pascal anticipa temas de la filosofía contemporánea: la angustia existencial (Kierkegaard, Heidegger), los límites de la razón instrumental, y la idea de que el ser humano no es un problema a resolver sino un misterio a habitar. Su insistencia en la contradicción y la paradoja lo convierte en un puente entre la tradición medieval (la dependencia de Dios) y la modernidad crítica.

---

### TARJETA 5: MICHEL FOUCAULT
- **Época**: Contemporaneidad
- **Color de época**: `#2e7d32`
- **Fechas**: 1926 – 1984
- **Ubicación histórica**: Francia, siglo XX. Postestructuralismo. Contexto de Mayo del 68, Guerra Fría, movimientos de liberación, crisis del sujeto moderno, surgimiento del neoliberalismo.
- **Frase o idea central**: *"Mi papel consiste en mostrar a las personas que pueden ser mucho más libres de lo que creen."* (Vérité, pouvoir et soi, 1982)

**Concepción del ser humano:**

Foucault representa la ruptura más radical con la tradición filosófica sobre el ser humano. Su tesis central: el sujeto no es constituyente (como creía Descartes) sino que está constituido. Es decir, lo que somos no procede de una esencia humana universal, sino de prácticas históricas de subjetivación y relaciones de poder que nos han formado.

Según el análisis de Ibáñez Gracia, el procedimiento fundamental de Foucault consiste en "dinamitar espejismos para posibilitar insumisiones": destruir las evidencias que nos mantienen presos para abrir paso a transformaciones. Foucault no pretende negar la existencia del sujeto, sino mostrar que nuestra subjetividad es el producto de determinadas prácticas históricas — y que, por lo tanto, puede ser transformada.

Foucault revoluciona la comprensión del poder: el poder no es algo que se posee, no es una sustancia localizada; es una relación dinámica que circula, que produce realidad. El poder no solo reprime: incita, crea, fabrica subjetividades. Además, donde hay poder hay necesariamente resistencia, y donde hay libertad hay poder. El poder se suicida tan pronto como aniquila la libertad, porque no puede existir sin ella.

En su etapa final, Foucault se centra en la ética como práctica de libertad. Inspirándose en los griegos, estudia las "prácticas de sí" — técnicas mediante las cuales los sujetos se transforman a sí mismos. La ética es la condición ontológica de la libertad: la capacidad de darse sus propias reglas, de no ser el juguete de los apetitos ni de las instituciones. La libertad no es un estado que se alcanza, sino una práctica continua de insumisión.

Como señala Foucault: "Todas las cosas han sido hechas, y pueden ser desechas a condición de que sepamos cómo han sido hechas." La genealogía — hacer la historia de cómo las cosas llegaron a ser como son — es el instrumento para comprender el presente y transformarlo.

**Contexto histórico-cultural:**

La Francia de la segunda mitad del siglo XX vivió intensas transformaciones: la descolonización, Mayo del 68, el auge y crisis del marxismo, el surgimiento de los movimientos feministas, LGBTQ+ y antipsiquiátricos, y la expansión del neoliberalismo. Foucault participó activamente en luchas políticas (prisiones, psiquiatría, derechos de los homosexuales). Su pensamiento refleja una época que cuestionó todas las instituciones y evidencias heredadas de la Modernidad: el Estado, la familia, la sexualidad, la locura, la prisión, la medicina. Foucault también anticipó con notable lucidez la mercantilización neoliberal de todos los ámbitos sociales: la extensión de la lógica del mercado, la competitividad y el "empresario de sí mismo" a toda la vida.

**Comentario crítico (cambios y continuidades):**

Foucault rompe radicalmente con la tradición cartesiana del sujeto autónomo y transparente a sí mismo. Donde Descartes encontraba certeza (el cogito), Foucault encuentra construcción histórica y efectos de poder. Donde Kant veía un sujeto moral universal, Foucault ve una producción contingente que puede ser transformada. Pero también hay una continuidad paradójica con la tradición ilustrada: como Kant, Foucault se pregunta "¿qué somos en este momento presente?" y apuesta por la autonomía — solo que la autonomía foucaultiana no es un dato de la razón sino una práctica de resistencia y creación permanente. Foucault no es un pesimista ni un determinista: su obra entera está orientada a mostrar que podemos ser diferentes de lo que somos, que podemos subvertir el a priori histórico que conforma nuestra experiencia.

---

## SECCIÓN: REFLEXIÓN FINAL PERSONAL SITUADA

**Título**: "Reflexión personal: ¿Qué concepción del ser humano dialoga con mi presente?"

**Instrucciones de diseño**: Esta sección va después de la última tarjeta, con un fondo ligeramente diferenciado (`#F5F0EB` o similar). Formato de texto corrido (párrafo), 10-15 líneas visibles.

**Contenido (PLACEHOLDER — el estudiante debe personalizar esto):**

> [NOTA: El estudiante debe reescribir esta reflexión en primera persona, situándola en su propio contexto colombiano. Lo siguiente es una guía/borrador que debe ser personalizado:]
>
> De las cinco concepciones filosóficas exploradas, la que más interpela mi experiencia como estudiante universitario/a en Colombia es la de Michel Foucault. Su idea de que el sujeto no es una esencia fija sino un producto de prácticas históricas me resulta especialmente relevante en un contexto donde las instituciones educativas, los medios de comunicación y las dinámicas económicas moldean constantemente lo que se espera de nosotros. La noción foucaultiana de que "todas las cosas han sido hechas, y pueden ser deshechas" abre una posibilidad emancipadora: si nuestra forma de pensar y de ser es el resultado de procesos históricos contingentes, entonces podemos transformarla.
>
> Al mismo tiempo, encuentro limitada la concepción cartesiana que reduce al ser humano a su pensamiento. En mi contexto cotidiano — marcado por desigualdades sociales, violencias estructurales y la urgencia de la supervivencia material — definir al ser humano solo como "cosa que piensa" resulta insuficiente. Somos cuerpo, emoción, historia, territorio. La advertencia de Pascal sobre la fragilidad humana y los límites de la razón también resuena con fuerza en una sociedad que a menudo confía ciegamente en soluciones técnicas o económicas sin atender las dimensiones éticas y existenciales de los problemas.
>
> Estas reflexiones filosóficas no son abstractas: se reflejan en debates actuales sobre salud mental, educación, derechos humanos y modelos de desarrollo en Colombia y América Latina.

---

## SECCIÓN: REFERENCIAS BIBLIOGRÁFICAS (APA 7ma edición)

**Diseño**: Formato de lista con sangría francesa (hanging indent). Tipografía más pequeña (14px).

**Contenido (en orden alfabético, con sangría francesa en la web)**:

Aristóteles. (1978). *Acerca del alma* (T. Calvo Martínez, Trad., pp. 35–75). Editorial Gredos. https://eltalondeaquiles.pucp.edu.pe/wp-content/uploads/2015/09/Aristoteles-Acerca-del-alma.-Gredos.-Trad-Tomas-Calvo.pdf (Obra original ca. 350 a.C.)

Ayllón, J. R. (2011). *Antropología filosófica*. Editorial Ariel / Planeta.

Ballén Rodríguez, J. S. (2024). *Otras lógicas de comprensión en la filosofía contemporánea: estética, lenguaje e historia*. https://research-ebsco-com.bibliotecavirtual.unad.edu.co/linkprocessor/plink?id=b796aba1-84c2-3ff6-8afa-27a486268c9d

Cassirer, E. (1967). *Antropología filosófica: Introducción a una filosofía de la cultura* (E. Ímaz, Trad., pp. 1–80). Fondo de Cultura Económica. https://raularagon.com.ar/biblioteca/libros/Cassirer/Ernst%20Cassirer%20-%20Antropologia%20Filosofica.pdf (Obra original publicada en 1944)

Descartes, R. (2010). *Discurso del método* (M. García Morente, Trad.). Espasa-Calpe. (Obra original publicada en 1637)

Erazo, M. (2024). *Acercamiento a la naturaleza y la esencia del ser humano: recorrido histórico* [Objeto Virtual de Aprendizaje]. Repositorio Institucional UNAD. https://repository.unad.edu.co/handle/10596/62169

Foucault, M. (1984). L'éthique du souci de soi comme pratique de liberté. En D. Defert y F. Ewald (Eds.), *Dits et écrits* (Vol. IV, pp. 708–729). Gallimard.

Foucault, M. (2004). *Naissance de la biopolitique: Cours au Collège de France 1978–1979*. Gallimard. (Curso dictado en 1979)

García Valverde, J. M. (Il.). (2019). *Aristóteles: sobre el alma* (pp. 197–230). Editorial CSIC. https://elibro-net.bibliotecavirtual.unad.edu.co/es/ereader/unad/123711?page=197

Ibáñez Gracia, T. (2014). Foucault o la ética y la práctica de la libertad. Dinamitar espejismos y propiciar insumisiones. *Athenea Digital (Revista de Pensamiento e Investigación Social)*, *14*(2), 3–19. https://doi.org/10.5565/rev/athenea.1390

Pascal, B. (2012). *Pensamientos* (C. R. de Dampierre, Trad.). Gredos. (Obra original publicada póstumamente en 1670)

Tomás de Aquino. (1988). *Suma teológica* (Trad. de los padres dominicos). Biblioteca de Autores Cristianos. (Obra original ca. 1265–1274)

---

## FUNCIONALIDAD JAVASCRIPT

### Filtros
- Al cargar la página, todas las tarjetas son visibles.
- Los filtros por época y por filósofo funcionan como toggles mutuamente exclusivos dentro de su grupo (solo uno activo a la vez, más la opción "Todos/Todas").
- Al seleccionar un filósofo, su época se resalta automáticamente.
- Al seleccionar una época, se muestran solo los filósofos de esa época.
- Las tarjetas se ocultan/muestran con transición CSS (`opacity` + `max-height` o `display` con `transition`).

### Data attributes
Cada tarjeta debe tener:
```html
<div class="timeline-card" data-epoch="antiguedad" data-philosopher="aristoteles">
```

Valores de `data-epoch`: `antiguedad`, `edad-media`, `modernidad`, `contemporaneidad`
Valores de `data-philosopher`: `aristoteles`, `tomas-de-aquino`, `descartes`, `pascal`, `foucault`

### Scroll suave
Al hacer clic en un filtro de filósofo, hacer scroll suave hasta la tarjeta correspondiente.

---

## NOTAS TÉCNICAS

- Todo en un solo archivo `index.html` (CSS y JS inline/embedded).
- No depender de frameworks ni CDNs externos (excepto Google Fonts para Inter si se desea).
- Compatible con GitHub Pages (contenido estático puro).
- Meta tags para SEO básico y Open Graph.
- Favicon opcional con emoji 📜 o similar.
- Etiqueta `lang="es"` en el HTML.
- La página debe ser completamente funcional sin JavaScript (los filtros son mejora progresiva; sin JS, todas las tarjetas deben ser visibles).
