// Іспанська A1 для українців — модулі 1–4
window.COURSE_PART_1 = [
  {
    id: 'alfabeto',
    title: 'Алфавіт і вимова',
    es: 'El alfabeto y la pronunciación',
    desc: 'Як читати іспанські слова: 27 літер, прості правила, жодних винятків — майже.',
    vocab: [
      { es: 'hola', tr: 'о́ла', uk: 'привіт (h не читається!)' },
      { es: 'casa', tr: 'ка́са', uk: 'дім (c перед a, o, u = к)' },
      { es: 'cine', tr: 'сі́не', uk: 'кінотеатр (c перед e, i = с)' },
      { es: 'queso', tr: 'ке́со', uk: 'сир (que = ке)' },
      { es: 'gato', tr: 'ґа́то', uk: 'кіт (g перед a, o, u = ґ)' },
      { es: 'gente', tr: 'хе́нте', uk: 'люди (g перед e, i = х)' },
      { es: 'jamón', tr: 'хамо́н', uk: 'хамон, шинка (j завжди = х)' },
      { es: 'guitarra', tr: 'ґіта́рра', uk: 'гітара (gui = ґі, rr — розкотисте)' },
      { es: 'llave', tr: 'йя́ве', uk: 'ключ (ll = й)' },
      { es: 'año', tr: 'а́ньйо', uk: 'рік (ñ = нь)' },
      { es: 'chico', tr: 'чі́ко', uk: 'хлопець (ch = ч)' },
      { es: 'zapato', tr: 'сапа́то', uk: 'черевик (z = с, в Іспанії — міжзубний звук)' },
      { es: 'vino', tr: 'бі́но', uk: 'вино (v звучить як б)' },
      { es: 'perro', tr: 'пе́рро', uk: 'собака (rr — сильне розкотисте р)' },
      { es: 'pero', tr: 'пе́ро', uk: 'але (одна r — м’яке р)' },
      { es: 'taxi', tr: 'та́ксі', uk: 'таксі (x = кс)' },
      { es: 'Ucrania', tr: 'укра́нія', uk: 'Україна' },
      { es: 'España', tr: 'еспа́нья', uk: 'Іспанія' }
    ],
    grammar: `
      <h3>Головна гарна новина</h3>
      <p>Іспанська читається <strong>так, як пишеться</strong>. Вивчивши кілька правил, ви зможете прочитати будь-яке слово. Для українців це легко — більшість звуків майже як наші.</p>
      <h3>Літери, на які варто звернути увагу</h3>
      <table>
        <tr><th>Літера</th><th>Як читається</th><th>Приклад</th></tr>
        <tr><td><b>H h</b></td><td>ніколи не читається</td><td>hola → <i>о́ла</i></td></tr>
        <tr><td><b>J j</b></td><td>як українське <b>х</b></td><td>jamón → <i>хамо́н</i></td></tr>
        <tr><td><b>Ñ ñ</b></td><td><b>нь</b></td><td>año → <i>а́ньйо</i></td></tr>
        <tr><td><b>LL ll</b></td><td><b>й</b> (або м’яке «дж» у Латинській Америці)</td><td>llave → <i>йя́ве</i></td></tr>
        <tr><td><b>C c</b></td><td><b>к</b> перед a/o/u; <b>с</b> перед e/i</td><td>casa, cine</td></tr>
        <tr><td><b>G g</b></td><td><b>ґ</b> перед a/o/u; <b>х</b> перед e/i</td><td>gato, gente</td></tr>
        <tr><td><b>Z z</b></td><td><b>с</b> (в Іспанії — як англ. th)</td><td>zapato</td></tr>
        <tr><td><b>V v</b></td><td>як <b>б</b></td><td>vino → <i>бі́но</i></td></tr>
        <tr><td><b>RR rr</b></td><td>сильне розкотисте <b>р</b></td><td>perro</td></tr>
        <tr><td><b>QU qu</b></td><td><b>к</b> (u не читається)</td><td>queso → <i>ке́со</i></td></tr>
      </table>
      <h3>Наголос — два правила</h3>
      <ul>
        <li>Слово закінчується на <b>голосну, n або s</b> → наголос на <b>передостанньому</b> складі: <i>ca-SA-... ні, CA-sa, ZA-pa-to → za-PA-to</i>.</li>
        <li>Закінчується на <b>іншу приголосну</b> → наголос на <b>останньому</b> складі: <i>espa-ÑOL, ha-BLAR</i>.</li>
        <li>Якщо наголос «порушує» правило — над голосною пишеться значок: <i>jamón, María</i>.</li>
      </ul>
      <h3>Знаки ¿ та ¡</h3>
      <p>Питання і вигуки в іспанській «обгортаються» з обох боків: <b>¿Cómo estás?</b> — Як справи? <b>¡Hola!</b> — Привіт!</p>
    `,
    phrases: [
      { es: '¡Hola!', tr: 'о́ла', uk: 'Привіт!' },
      { es: '¿Qué tal?', tr: 'ке таль', uk: 'Як справи?' },
      { es: '¡Muy bien!', tr: 'муй б’єн', uk: 'Дуже добре!' }
    ],
    quiz: [
      { q: 'Як читається слово «hola»?', o: ['хо́ла', 'о́ла', 'ґо́ла', 'хола́'], a: 1 },
      { q: 'Літера J в слові «jamón» звучить як…', o: ['дж', 'й', 'х', 'ж'], a: 2 },
      { q: 'Як читається «llave»?', o: ['лля́ве', 'йя́ве', 'льа́бе', 'ла́ве'], a: 1 },
      { q: 'Ñ у слові «año» — це…', o: ['н', 'нь', 'ні', 'нг'], a: 1 },
      { q: '«Gente» (люди) читається як…', o: ['ґе́нте', 'же́нте', 'хе́нте', 'ге́нте'], a: 2 },
      { q: 'Де наголос у слові «zapato»?', o: ['ZApato', 'zaPAto', 'zapaTO', 'наголосу немає'], a: 1 },
      { q: '«Queso» (сир) читається…', o: ['куе́со', 'ке́со', 'кве́со', 'че́со'], a: 1 },
      { q: 'Що означає перевернутий знак ¿ на початку речення?', o: ['Помилка друку', 'Початок питання', 'Кінець речення', 'Іронію'], a: 1 }
    ]
  },
  {
    id: 'saludos',
    title: 'Привітання та знайомство',
    es: 'Saludos y presentaciones',
    desc: 'Перші фрази: привітатися, представитися, сказати, звідки ви.',
    vocab: [
      { es: 'hola', tr: 'о́ла', uk: 'привіт' },
      { es: 'buenos días', tr: 'буе́нос ді́ас', uk: 'доброго ранку / добрий день (до обіду)' },
      { es: 'buenas tardes', tr: 'буе́нас та́рдес', uk: 'добрий день (після обіду)' },
      { es: 'buenas noches', tr: 'буе́нас но́чес', uk: 'добрий вечір / на добраніч' },
      { es: 'adiós', tr: 'адьйо́с', uk: 'до побачення' },
      { es: 'hasta luego', tr: 'а́ста луе́ґо', uk: 'до зустрічі' },
      { es: 'hasta mañana', tr: 'а́ста манья́на', uk: 'до завтра' },
      { es: 'por favor', tr: 'пор фабо́р', uk: 'будь ласка (прохання)' },
      { es: 'gracias', tr: 'ґра́сіас', uk: 'дякую' },
      { es: 'muchas gracias', tr: 'му́час ґра́сіас', uk: 'дуже дякую' },
      { es: 'de nada', tr: 'де на́да', uk: 'будь ласка (у відповідь), нема за що' },
      { es: 'perdón', tr: 'пердо́н', uk: 'вибачте' },
      { es: 'sí', tr: 'сі', uk: 'так' },
      { es: 'no', tr: 'но', uk: 'ні' },
      { es: 'el nombre', tr: 'ель но́мбре', uk: 'ім’я' },
      { es: 'el país', tr: 'ель паі́с', uk: 'країна' },
      { es: 'ucraniano / ucraniana', tr: 'украні́ано / украні́ана', uk: 'українець / українка' },
      { es: 'encantado / encantada', tr: 'енканта́до / енканта́да', uk: 'дуже приємно (каже чоловік / жінка)' }
    ],
    grammar: `
      <h3>Знайомство — мінімальний набір</h3>
      <table>
        <tr><th>Іспанською</th><th>Українською</th></tr>
        <tr><td>¿Cómo te llamas? <i>[ко́мо те йя́мас]</i></td><td>Як тебе звати?</td></tr>
        <tr><td>Me llamo Olena. <i>[ме йя́мо]</i></td><td>Мене звати Олена.</td></tr>
        <tr><td>¿De dónde eres? <i>[де до́нде е́рес]</i></td><td>Звідки ти?</td></tr>
        <tr><td>Soy de Ucrania. <i>[сой де укра́нія]</i></td><td>Я з України.</td></tr>
        <tr><td>¿Cómo estás? <i>[ко́мо еста́с]</i></td><td>Як справи?</td></tr>
        <tr><td>Bien, gracias. ¿Y tú? <i>[б’єн ґра́сіас, і ту]</i></td><td>Добре, дякую. А ти?</td></tr>
        <tr><td>Mucho gusto. <i>[му́чо ґу́сто]</i></td><td>Дуже приємно.</td></tr>
      </table>
      <h3>Buenos чи buenas?</h3>
      <p><b>Buenos días</b> — вранці та до ~14:00. <b>Buenas tardes</b> — з обіду до темряви. <b>Buenas noches</b> — увечері та як «на добраніч». Зверніть увагу: días — чоловічий рід (buen<b>os</b>), tardes і noches — жіночий (buen<b>as</b>).</p>
      <h3>Чоловік і жінка кажуть по-різному</h3>
      <p>Слова на <b>-o</b> каже чоловік, на <b>-a</b> — жінка: <i>encantado / encantada</i>, <i>ucraniano / ucraniana</i>. Це загальне правило іспанської, ми розберемо його глибше в модулі про рід.</p>
      <h3>«Ти» і «Ви»</h3>
      <p><b>tú</b> — ти (з друзями, колегами, у кафе — іспанці дуже швидко переходять на «ти»), <b>usted</b> <i>[усте́д]</i> — Ви (офіційно, з літніми людьми). ¿Cómo está usted? — Як Ваші справи?</p>
    `,
    phrases: [
      { es: '¡Hola! ¿Cómo te llamas?', tr: 'о́ла, ко́мо те йя́мас', uk: 'Привіт! Як тебе звати?' },
      { es: 'Me llamo Andriy. Mucho gusto.', tr: 'ме йя́мо андрі́й, му́чо ґу́сто', uk: 'Мене звати Андрій. Дуже приємно.' },
      { es: 'Soy de Ucrania, de Kyiv.', tr: 'сой де укра́нія, де кı́їв', uk: 'Я з України, з Києва.' },
      { es: '¿Hablas español?', tr: 'а́блас еспаньйо́ль', uk: 'Ти говориш іспанською?' },
      { es: 'Un poco.', tr: 'ун по́ко', uk: 'Трохи.' },
      { es: 'No entiendo.', tr: 'но ент’є́ндо', uk: 'Я не розумію.' },
      { es: 'Más despacio, por favor.', tr: 'мас деспа́сіо, пор фабо́р', uk: 'Повільніше, будь ласка.' }
    ],
    quiz: [
      { q: 'Як привітатися о 10-й ранку?', o: ['Buenas noches', 'Buenas tardes', 'Buenos días', 'Hasta luego'], a: 2 },
      { q: '«Як тебе звати?» іспанською:', o: ['¿De dónde eres?', '¿Cómo te llamas?', '¿Cómo estás?', '¿Qué tal?'], a: 1 },
      { q: '«Я з України» —', o: ['Soy de Ucrania', 'Estoy Ucrania', 'Me llamo Ucrania', 'Es de Ucrania'], a: 0 },
      { q: 'Що відповісти на «gracias»?', o: ['Por favor', 'De nada', 'Perdón', 'Sí'], a: 1 },
      { q: 'Жінка каже «дуже приємно» так:', o: ['Encantado', 'Encantada', 'Encanto', 'Encantar'], a: 1 },
      { q: '«Hasta mañana» означає…', o: ['На добраніч', 'До завтра', 'Доброго ранку', 'Прощавай назавжди'], a: 1 },
      { q: '«Повільніше, будь ласка»:', o: ['Más despacio, por favor', 'No entiendo, gracias', 'Un poco, por favor', 'Hasta luego'], a: 0 },
      { q: 'Звертання «usted» використовують…', o: ['З дітьми', 'З близькими друзями', 'У ввічливому/офіційному спілкуванні', 'Лише письмово'], a: 2 }
    ]
  },
  {
    id: 'numeros',
    title: 'Числа, дні тижня, місяці',
    es: 'Los números, los días y los meses',
    desc: 'Рахуємо до 100, називаємо дні тижня, місяці та дату.',
    vocab: [
      { es: 'cero', tr: 'се́ро', uk: '0' },
      { es: 'uno', tr: 'у́но', uk: '1' },
      { es: 'dos', tr: 'дос', uk: '2' },
      { es: 'tres', tr: 'трес', uk: '3' },
      { es: 'cuatro', tr: 'куа́тро', uk: '4' },
      { es: 'cinco', tr: 'сі́нко', uk: '5' },
      { es: 'seis', tr: 'се́йс', uk: '6' },
      { es: 'siete', tr: 'с’є́те', uk: '7' },
      { es: 'ocho', tr: 'о́чо', uk: '8' },
      { es: 'nueve', tr: 'нуе́ве', uk: '9' },
      { es: 'diez', tr: 'д’єс', uk: '10' },
      { es: 'once', tr: 'о́нсе', uk: '11' },
      { es: 'doce', tr: 'до́се', uk: '12' },
      { es: 'quince', tr: 'кı́нсе', uk: '15' },
      { es: 'veinte', tr: 'ве́йнте', uk: '20' },
      { es: 'treinta', tr: 'тре́йнта', uk: '30' },
      { es: 'cincuenta', tr: 'сінкуе́нта', uk: '50' },
      { es: 'cien', tr: 'с’єн', uk: '100' },
      { es: 'el lunes', tr: 'ель лу́нес', uk: 'понеділок' },
      { es: 'el martes', tr: 'ель ма́ртес', uk: 'вівторок' },
      { es: 'el miércoles', tr: 'ель м’є́рколес', uk: 'середа' },
      { es: 'el jueves', tr: 'ель хуе́вес', uk: 'четвер' },
      { es: 'el viernes', tr: 'ель в’є́рнес', uk: 'п’ятниця' },
      { es: 'el sábado', tr: 'ель са́бадо', uk: 'субота' },
      { es: 'el domingo', tr: 'ель домı́нґо', uk: 'неділя' },
      { es: 'hoy', tr: 'ой', uk: 'сьогодні' },
      { es: 'mañana', tr: 'манья́на', uk: 'завтра; ранок' },
      { es: 'ayer', tr: 'айє́р', uk: 'вчора' }
    ],
    grammar: `
      <h3>Числа 11–29</h3>
      <p>11–15 — окремі слова: <i>once, doce, trece, catorce, quince</i>. 16–19 — «десять і…»: <i>dieciséis (16), diecisiete (17), dieciocho (18), diecinueve (19)</i>. 21–29 — «двадцять і…» одним словом: <i>veintiuno (21), veintidós (22), veintitrés (23)…</i></p>
      <h3>Числа 31–99</h3>
      <p>Після 30 — просто «десяток + y + одиниця» (трьома словами): <i>treinta y uno (31), cuarenta y dos (42), sesenta y cinco (65), noventa y nueve (99)</i>.</p>
      <table>
        <tr><th>10</th><th>20</th><th>30</th><th>40</th><th>50</th><th>60</th><th>70</th><th>80</th><th>90</th></tr>
        <tr><td>diez</td><td>veinte</td><td>treinta</td><td>cuarenta</td><td>cincuenta</td><td>sesenta</td><td>setenta</td><td>ochenta</td><td>noventa</td></tr>
      </table>
      <h3>Дні тижня</h3>
      <p>Усі дні — чоловічого роду і пишуться з малої літери. «У понеділок» = <b>el lunes</b>, «щопонеділка» = <b>los lunes</b>. Тиждень в Іспанії починається з понеділка — як у нас.</p>
      <h3>Місяці</h3>
      <p><i>enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre</i> — теж із малої літери. Дата: <b>Hoy es el 5 de mayo</b> — сьогодні 5 травня.</p>
      <h3>Скільки тобі років?</h3>
      <p>Іспанці «мають» роки: <b>¿Cuántos años tienes?</b> <i>[куа́нтос а́ньйос т’є́нес]</i> — Скільки тобі років? <b>Tengo treinta años</b> — мені 30 (дослівно «я маю 30 років»).</p>
    `,
    phrases: [
      { es: '¿Qué día es hoy?', tr: 'ке ді́а ес ой', uk: 'Який сьогодні день?' },
      { es: 'Hoy es viernes.', tr: 'ой ес в’є́рнес', uk: 'Сьогодні п’ятниця.' },
      { es: '¿Cuántos años tienes?', tr: 'куа́нтос а́ньйос т’є́нес', uk: 'Скільки тобі років?' },
      { es: 'Tengo veinticinco años.', tr: 'те́нґо вейнтісі́нко а́ньйос', uk: 'Мені 25 років.' },
      { es: '¿Cuánto cuesta?', tr: 'куа́нто куе́ста', uk: 'Скільки коштує?' },
      { es: 'Cuesta diez euros.', tr: 'куе́ста д’єс е́урос', uk: 'Коштує 10 євро.' }
    ],
    quiz: [
      { q: '«Сім» іспанською —', o: ['seis', 'siete', 'ocho', 'nueve'], a: 1 },
      { q: 'Число 15:', o: ['cinco', 'cincuenta', 'quince', 'diecicinco'], a: 2 },
      { q: 'Як сказати 42?', o: ['cuatro y dos', 'cuarenta y dos', 'veintidós', 'cuarenta dos'], a: 1 },
      { q: '«Середа» —', o: ['el martes', 'el jueves', 'el miércoles', 'el viernes'], a: 2 },
      { q: '«Щосуботи» —', o: ['el sábado', 'los sábados', 'la sábada', 'en sábado'], a: 1 },
      { q: '«Мені 30 років» —', o: ['Soy treinta años', 'Estoy treinta', 'Tengo treinta años', 'Hay treinta años'], a: 2 },
      { q: 'Що означає «mañana»?', o: ['Вчора', 'Сьогодні', 'Завтра або ранок', 'Вечір'], a: 2 },
      { q: '«Скільки коштує?» —', o: ['¿Cuántos años?', '¿Cuánto cuesta?', '¿Qué día es?', '¿Cómo estás?'], a: 1 }
    ]
  },
  {
    id: 'ser-estar',
    title: 'Займенники та ser / estar / tener',
    es: 'Los pronombres y los verbos ser, estar y tener',
    desc: 'Три найважливіші дієслова іспанської та як сказати «я є», «я перебуваю», «я маю».',
    vocab: [
      { es: 'yo', tr: 'йо', uk: 'я' },
      { es: 'tú', tr: 'ту', uk: 'ти' },
      { es: 'él / ella', tr: 'ель / е́йя', uk: 'він / вона' },
      { es:'usted', tr: 'усте́д', uk: 'Ви (ввічливо, однина)' },
      { es: 'nosotros / nosotras', tr: 'носо́трос / носо́трас', uk: 'ми (чол. / жін.)' },
      { es: 'vosotros / vosotras', tr: 'босо́трос / босо́трас', uk: 'ви (множина, Іспанія)' },
      { es: 'ellos / ellas', tr: 'е́йос / е́йяс', uk: 'вони (чол. / жін.)' },
      { es: 'ser', tr: 'сер', uk: 'бути (постійна ознака)' },
      { es: 'estar', tr: 'еста́р', uk: 'бути, перебувати (стан, місце)' },
      { es: 'tener', tr: 'тене́р', uk: 'мати' },
      { es: 'el médico / la médica', tr: 'ель ме́діко', uk: 'лікар / лікарка' },
      { es: 'el profesor / la profesora', tr: 'ель професо́р', uk: 'викладач / викладачка' },
      { es: 'el estudiante / la estudiante', tr: 'ель естудія́нте', uk: 'студент / студентка' },
      { es: 'el programador / la programadora', tr: 'ель проґрамадо́р', uk: 'програміст / програмістка' },
      { es: 'cansado / cansada', tr: 'канса́до', uk: 'втомлений / втомлена' },
      { es: 'contento / contenta', tr: 'конте́нто', uk: 'задоволений / задоволена' },
      { es: 'alto / alta', tr: 'а́льто', uk: 'високий / висока' },
      { es: 'simpático / simpática', tr: 'сімпа́тіко', uk: 'приємний, милий / мила' }
    ],
    grammar: `
      <h3>Відмінювання — головна таблиця A1</h3>
      <table>
        <tr><th></th><th>SER<br><i>бути (хто? який?)</i></th><th>ESTAR<br><i>бути (де? як?)</i></th><th>TENER<br><i>мати</i></th></tr>
        <tr><td>yo</td><td>soy <i>[сой]</i></td><td>estoy <i>[есто́й]</i></td><td>tengo <i>[те́нґо]</i></td></tr>
        <tr><td>tú</td><td>eres <i>[е́рес]</i></td><td>estás <i>[еста́с]</i></td><td>tienes <i>[т’є́нес]</i></td></tr>
        <tr><td>él / ella / usted</td><td>es <i>[ес]</i></td><td>está <i>[еста́]</i></td><td>tiene <i>[т’є́не]</i></td></tr>
        <tr><td>nosotros/-as</td><td>somos <i>[со́мос]</i></td><td>estamos <i>[еста́мос]</i></td><td>tenemos <i>[тене́мос]</i></td></tr>
        <tr><td>vosotros/-as</td><td>sois <i>[сойс]</i></td><td>estáis <i>[еста́йс]</i></td><td>tenéis <i>[тене́йс]</i></td></tr>
        <tr><td>ellos / ellas / ustedes</td><td>son <i>[сон]</i></td><td>están <i>[еста́н]</i></td><td>tienen <i>[т’є́нен]</i></td></tr>
      </table>
      <h3>SER чи ESTAR? Обидва означають «бути»!</h3>
      <ul>
        <li><b>SER</b> — постійні речі: хто ти, звідки, професія, характер, зовнішність.<br><i>Soy ucraniana. Soy programadora. Iván es alto.</i></li>
        <li><b>ESTAR</b> — тимчасові стани і місцезнаходження.<br><i>Estoy cansado. — Я втомлений (зараз). Estoy en Madrid. — Я в Мадриді.</i></li>
      </ul>
      <p>Лайфхак: <b>SER = паспорт</b> (хто ви є), <b>ESTAR = GPS і настрій</b> (де ви і як ви).</p>
      <h3>Займенники можна опускати</h3>
      <p>Закінчення дієслова вже показує особу, тому «yo» зазвичай не кажуть: <i>Soy de Kyiv</i> замість <i>Yo soy de Kyiv</i>. Кажуть займенник лише для контрасту: <i>Yo soy de Lviv y ella es de Odesa.</i></p>
      <h3>TENER — мати</h3>
      <p><i>Tengo dos hermanos.</i> — У мене два брати. Також з віком (<i>tengo 30 años</i>), голодом (<i>tengo hambre</i> — я голодний) і спрагою (<i>tengo sed</i>).</p>
    `,
    phrases: [
      { es: 'Soy de Ucrania y soy programador.', tr: 'сой де укра́нія і сой проґрамадо́р', uk: 'Я з України і я програміст.' },
      { es: '¿Dónde estás?', tr: 'до́нде еста́с', uk: 'Де ти?' },
      { es: 'Estoy en casa.', tr: 'есто́й ен ка́са', uk: 'Я вдома.' },
      { es: 'Ella es muy simpática.', tr: 'е́йя ес муй сімпа́тіка', uk: 'Вона дуже мила.' },
      { es: 'Estamos cansados.', tr: 'еста́мос канса́дос', uk: 'Ми втомлені.' },
      { es: 'Tengo hambre.', tr: 'те́нґо а́мбре', uk: 'Я голодний / голодна.' }
    ],
    quiz: [
      { q: '«Я з України» — яке дієслово?', o: ['Estoy de Ucrania', 'Soy de Ucrania', 'Tengo de Ucrania', 'Es de Ucrania'], a: 1 },
      { q: '«Я в Барселоні» —', o: ['Soy en Barcelona', 'Tengo Barcelona', 'Estoy en Barcelona', 'Eres en Barcelona'], a: 2 },
      { q: 'Доповніть: Ella ___ médica.', o: ['está', 'es', 'tiene', 'eres'], a: 1 },
      { q: 'Доповніть: Nosotros ___ cansados.', o: ['somos', 'tenemos', 'estamos', 'sois'], a: 2 },
      { q: '«tú» з дієсловом tener — це…', o: ['tengo', 'tiene', 'tenemos', 'tienes'], a: 3 },
      { q: '«Я голодний» —', o: ['Soy hambre', 'Estoy hambre', 'Tengo hambre', 'Hay hambre'], a: 2 },
      { q: 'SER використовують для…', o: ['Місцезнаходження', 'Тимчасового настрою', 'Професії та походження', 'Погоди'], a: 2 },
      { q: '«Вони (жінки)» іспанською —', o: ['ellos', 'ellas', 'vosotras', 'ustedes'], a: 1 }
    ]
  }
];
