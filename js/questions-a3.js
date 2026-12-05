/* PrepEGEL ISOFT — Banco de preguntas
   ÁREA 3: Desarrollo de Sistemas de Software (49 reactivos oficiales — área más grande)
   Subáreas: 3.1 Lenguajes · 3.2 Paradigmas · 3.3 Entornos · 3.4 Gestión de datos · 3.5 Plataformas */
"use strict";

window.QB_A3 = [

  /* ==================== 3.1 LENGUAJES DE DESARROLLO ==================== */
  {
    id: "a3-01", sub: "3.1",
    base: "Un equipo compila su programa Java y obtiene archivos .class que se ejecutan sobre la JVM en Windows, Linux y macOS sin recompilar.",
    stem: "¿Qué modelo de ejecución describe este comportamiento?",
    opts: [
      "Compilación a código nativo distinto para cada sistema operativo",
      "Compilación a bytecode que ejecuta una máquina virtual (JVM)",
      "Interpretación directa del código fuente, línea por línea, en cada equipo"
    ],
    ans: 1,
    exp: "Java compila a BYTECODE neutral; la JVM lo ejecuta (interpretando o con JIT). Esto habilita «write once, run anywhere»: el mismo .class corre en cualquier plataforma con JVM instalada."
  },
  {
    id: "a3-02", sub: "3.1",
    base: "En Python un desarrollador escribe:\n\ndef suma(a, b):\n    return a + b\nsuma(2, \"3\")",
    stem: "El error de tipos aparecerá…",
    opts: [
      "Al compilar, porque el intérprete revisa los tipos antes de iniciar",
      "Al ejecutar la llamada, porque Python verifica tipos dinámicamente",
      "Nunca, porque Python convierte automáticamente el entero a cadena"
    ],
    ans: 1,
    exp: "Python es de TIPADO DINÁMICO: los tipos se resuelven en ejecución, así que errores de tipo emergen al correr (TypeError), no antes. Además es de tipado FUERTE: «2 + \"3\"» no convierte el entero a cadena como haría JavaScript."
  },
  {
    id: "a3-03", sub: "3.1",
    base: "El equipo discute lenguajes para un sistema financiero crítico y prioriza detectar errores de tipo durante la compilación, no en producción.",
    stem: "La característica que deben buscar es…",
    opts: [
      "Tipado estático, verificado por el compilador antes de ejecutar",
      "Tipado dinámico, con inferencia de tipos al momento de ejecutar",
      "Tipado débil, con conversiones implícitas entre tipos compatibles"
    ],
    ans: 0,
    exp: "TIPADO ESTÁTICO (Java, C#, C++, TypeScript): el compilador verifica tipos ANTES de ejecutar, atrapando mismatches temprano. El dinámico (Python, JS, Ruby) los descubre en runtime, y el tipado débil convierte tipos de forma implícita, lo que oculta errores en vez de detectarlos."
  },
  {
    id: "a3-04", sub: "3.1",
    base: "Una variable declarada dentro del cuerpo de una función en Java necesita ser consultada desde otra función distinta.",
    stem: "¿Qué ocurre según las reglas de alcance (scope)?",
    opts: [
      "Es accesible porque toda variable es global por defecto",
      "No es accesible: su alcance es local a la función donde fue declarada",
      "Será accesible únicamente si ambas funciones están en el mismo archivo"
    ],
    ans: 1,
    exp: "Las variables LOCALES viven solo dentro de su bloque/función (y mientras esta ejecuta). Para compartir valores se usan parámetros/retornos, atributos de clase o variables globales/de instancia según el diseño."
  },
  {
    id: "a3-05", sub: "3.1",
    base: "Se implementa la funcionalidad «deshacer» de un editor: la última acción realizada debe ser la primera en revertirse.",
    stem: "La estructura de datos adecuada es una…",
    opts: [
      "Cola (FIFO)",
      "Pila (LIFO)",
      "Lista doblemente ligada ordenada alfabéticamente"
    ],
    ans: 1,
    exp: "PILA = LIFO (Last In, First Out): push/pop en el tope — exactamente el patrón de undo. La COLA es FIFO (primero en llegar, primero atendido) para turnos/buffers."
  },
  {
    id: "a3-06", sub: "3.1",
    base: "Para buscar usuarios por nombre de usuario en un sistema con millones de registros, el equipo quiere acceso promedio prácticamente inmediato por clave.",
    stem: "La estructura ideal y su complejidad promedio son…",
    opts: [
      "Tabla hash — O(1) promedio por clave",
      "Arreglo lineal desordenado — O(n) por clave",
      "Lista ligada simple — O(n log n) por clave"
    ],
    ans: 0,
    exp: "Las TABLAS HASH aplican una función hash a la clave y acceden directo al depósito: O(1) promedio. Arreglos/listas requieren recorridos O(n); árboles balanceados dan O(log n)."
  },
  {
    id: "a3-07", sub: "3.1",
    base: "function factorial(n):\n    si n <= 1: regresa 1\n    regresa n * factorial(n - 1)",
    stem: "Esta técnica de resolución se denomina recursividad y funciona porque…",
    opts: [
      "La función se llama a sí misma con un caso menor hasta llegar al caso base",
      "El compilador duplica el código de la función en memoria para cada llamada",
      "Cada llamada se resuelve en tiempo constante, sin depender del valor de n"
    ],
    ans: 0,
    exp: "RECURSIVIDAD: la función se llama a sí misma reduciendo el problema hacia el CASO BASE (n ≤ 1 → 1), que detiene la cadena. Sin caso base habría desbordamiento de pila; el costo aquí es O(n) llamadas."
  },
  {
    id: "a3-08", sub: "3.1",
    base: "En un programa, una función recibe un arreglo (objeto) y modifica sus elementos internamente; fuera de la función, el arreglo original quedó modificado.",
    stem: "Esto ocurre porque…",
    opts: [
      "Se pasa una referencia: ambos nombres apuntan al mismo arreglo en memoria",
      "Los arreglos se copian completos al pasarlos como argumento a la función",
      "Java clona automáticamente todo argumento de entrada antes de usarlo"
    ],
    ans: 0,
    exp: "Cuando se pasa una REFERENCIA al objeto, la función opera sobre la MISMA memoria: los cambios son visibles afuera (efecto lateral). Los primitivos (int, double) se copian por valor en la mayoría de lenguajes."

  },

  /* ==================== 3.2 PARADIGMAS DE PROGRAMACIÓN ==================== */
  {
    id: "a3-09", sub: "3.2",
    base: "En la clase CuentaBancaria, saldo es privado y solo puede leerse/modificarse mediante métodos depositar(), retirar() y getSaldo() que validan las reglas de negocio.",
    stem: "El principio orientado a objetos aplicado es…",
    opts: [
      "Encapsulamiento: estado oculto y acceso solo por métodos",
      "Herencia múltiple: la clase hereda reglas de varias clases base",
      "Polimorfismo paramétrico: métodos genéricos sobre cualquier tipo"
    ],
    ans: 0,
    exp: "ENCAPSULAMIENTO: atributos privados + interfaz pública de métodos protegen la invariante (saldo nunca negativo) contra manipulación directa, centralizando validaciones."
  },
  {
    id: "a3-10", sub: "3.2",
    base: "class Gerente extends Empleado — Gerente hereda nombre, RFC y calcularSueldo(), añadiendo bonoGerencial().",
    stem: "La relación y beneficio principal ilustrados son…",
    opts: [
      "Herencia: la subclase reutiliza estructura y comportamiento de la base",
      "Composición: Gerente contiene internamente un objeto Empleado",
      "Sobrecarga: Gerente redefine calcularSueldo() con otros parámetros"
    ],
    ans: 0,
    exp: "HERENCIA («es-un»): Gerente ES un Empleado especializado; hereda atributos/métodos evitando duplicación y permite polimorfismo. Composición sería «tiene-un» (Gerente tiene una Cuenta)."
  },
  {
    id: "a3-11", sub: "3.2",
    base: "Figura f = new Circulo(5);\ndouble a = f.area();\nSi f = new Cuadrado(4), la MISMA instrucción devuelve otro cálculo correcto.",
    stem: "La propiedad POO demostrada es…",
    opts: [
      "Polimorfismo: la llamada ejecuta el area() de la clase concreta",
      "Sobrecarga: el compilador elige area() según el tipo de argumento",
      "Abstracción pura: Figura define area() sin ninguna clase concreta"
    ],
    ans: 0,
    exp: "POLIMORFISMO: referencias de tipo Figura invocan area() resuelto DINÁMICAMENTE a la implementación de Circulo/Cuadrado (method overriding). Permite código genérico que funciona con nuevas subclases."
  },
  {
    id: "a3-12", sub: "3.2",
    base: "abstract class Figura { abstract double area(); } — no pueden instanciarse Figuras directamente; cada subclase está obligada a definir area().",
    stem: "El mecanismo descrito corresponde a…",
    opts: [
      "Abstracción con clases abstractas y métodos sin implementación",
      "Interfaces marcadoras que se detectan en ejecución por reflexión",
      "Sobrecarga de métodos estáticos resuelta en tiempo de compilación"
    ],
    ans: 0,
    exp: "La ABSTRACCIÓN captura lo esencial definiendo CONTRATOS incompletos (clase abstracta/interface): obliga a las especializaciones a proveer implementación, permitiendo programar contra conceptos generales."
  },
  {
    id: "a3-13", sub: "3.2",
    base: "En un proyecto Haskell, el analista destaca dos funciones:\ncuadrado x = x * x\nsumarCuadrados xs = sum (map cuadrado xs)\nnunca hay variables modificadas ni impresiones dentro de ellas.",
    stem: "Las características funcionales exhibidas son…",
    opts: [
      "Funciones puras y de orden superior (map recibe una función)",
      "Mutación controlada de estado y uso explícito de punteros",
      "Clases abstractas con métodos virtuales puros sobrescritos"
    ],
    ans: 0,
    exp: "Programación FUNCIONAL: funciones PURAS (mismo input → mismo output, cero efectos colaterales) y ORDEN SUPERIOR (tomar/devolver funciones: map, filter, compose). La inmutabilidad elimina estados compartidos problemáticos."
  },
  {
    id: "a3-14", sub: "3.2",
    base: "El equipo funcional explica: «no modificamos estructuras existentes; cada transformación produce una lista nueva».",
    stem: "Este principio fundamental del paradigma funcional se llama…",
    opts: [
      "Inmutabilidad de datos",
      "Encapsulamiento defensivo",
      "Normalización estructural"
    ],
    ans: 0,
    exp: "INMUTABILIDAD: los valores no cambian tras crearse; las operaciones devuelven NUEVAS estructuras. Elimina efectos laterales, simplifica concurrencia y razonamiento, y facilita memoización."
  },
  {
    id: "a3-15", sub: "3.2",
    base: "Base de conocimiento Prolog:\npadre(juan, maria).\nabuelo(X, Z) :- padre(X, Y), padre(Y, Z).\nConsulta: ?- abuelo(juan, Z).",
    stem: "¿Qué característica del paradigma lógico se ilustra?",
    opts: [
      "Hechos y reglas declarados de los que un motor infiere la respuesta",
      "El programador escribe paso a paso el algoritmo con bucles y contadores",
      "Los objetos intercambian mensajes asíncronos para calcular la relación"
    ],
    ans: 0,
    exp: "PROLOG/LÓGICO: se declara QUÉ es verdadero (hechos) y reglas de derivación; el motor unifica y retrocede (backtracking) para responder consultas. No se programa el CÓMO iterativo — es declarativo puro."
  },
  {
    id: "a3-16", sub: "3.2",
    base: "button.addEventListener(\"click\", () => { enviarFormulario(); });",
    stem: "El estilo de programación representado es…",
    opts: [
      "Orientado a eventos: un callback responde a un suceso externo",
      "Lógico: el motor unifica el clic con una regla declarada",
      "Estructurado: el flujo es un ciclo determinista de inicio a fin"
    ],
    ans: 0,
    exp: "ORIENTADA A EVENTOS: el programa registra manejadores y espera sucesos (clicks, teclas, red); el flujo depende del orden en que lleguen. Base de GUIs, web y sistemas reactivos."
  },
  {
    id: "a3-17", sub: "3.2",
    base: "Fragmento A: for i=0..n { total = total + precio[i] }\nFragmento B: total = sum(precios)\nFragmento C: abuelo(X,Z) :- padre(X,Y), padre(Y,Z)",
    stem: "Asignación correcta de paradigmas:",
    opts: [
      "A imperativo/estructurado · B funcional · C lógico",
      "A funcional · B orientado a eventos · C imperativo",
      "A lógico · B imperativo · C funcional"
    ],
    ans: 0,
    exp: "A usa bucle y variable MUTABLE acumuladora (imperativo); B declara el resultado con una operación de alto nivel sin estado (funcional); C declara hechos/reglas para inferir (lógico). Reconocer fragmentos por rasgos es reactivo frecuente."
  },

  /* ==================== 3.3 ENTORNOS DE DESARROLLO ==================== */
  {
    id: "a3-18", sub: "3.3",
    stem: "¿Cuál es la ventaja central de usar un IDE integrado (como IntelliJ, Visual Studio o Eclipse) frente a editor + herramientas sueltas?",
    opts: [
      "Reúne edición, compilación, depuración y navegación en un solo entorno",
      "Garantiza que el software compilado quede libre de defectos lógicos",
      "Sustituye la necesidad de escribir pruebas y de usar control de versiones"
    ],
    ans: 0,
    exp: "El IDE INTEGRA editor inteligente (autocompletado/refactor), compilador, DEBUGGER gráfico, navegación y plugins: menos fricción entre tareas. Ninguna herramienta garantiza ausencia de defectos ni sustituye pruebas/Git."
  },
  {
    id: "a3-19", sub: "3.3",
    base: "Ante un bug intermitente, la desarrolladora coloca un punto de ruptura en la línea 87, ejecuta en modo debug e inspecciona el valor de variables locales en ese instante.",
    stem: "La herramienta y técnica utilizadas son…",
    opts: [
      "Depurador con breakpoints e inspección del estado en ejecución",
      "Analizador estático que reporta problemas después de compilar",
      "Perfilador de rendimiento que muestrea el uso de CPU por función"
    ],
    ans: 0,
    exp: "El DEBUGGER ejecuta controladamente: BREAKPOINTS pausan en puntos exactos para examinar variables, pila de llamadas y flujo (análisis DINÁMICO). El análisis estático revisa código SIN ejecutarlo."
  },
  {
    id: "a3-20", sub: "3.3",
    base: "Un desarrollador crea la rama feature/pagos para trabajar tres días sin afectar la línea principal; al terminar, integra sus commits de vuelta.",
    stem: "Las operaciones Git implicadas, en orden, son…",
    opts: [
      "git branch/checkout → commits → git merge (o pull request)",
      "git clone → git tag → git revert de los commits de cada día",
      "git init remoto → fork del repositorio → git stash permanente"
    ],
    ans: 0,
    exp: "Flujo estándar: crear/cambiar a RAMA (aislamiento), hacer COMMITS incrementales, luego MERGE (o PR aprobado) reintegra cambios. Tags marcan versiones; stash guarda temporalmente trabajo no committeado."
  },
  {
    id: "a3-21", sub: "3.3",
    base: "Ana y Beto modificaron las mismas líneas de config.js en ramas distintas; Git detiene el merge marcando <<<<<<< HEAD ======= >>>>>>> feature.",
    stem: "¿Qué ocurrió y cómo se resuelve?",
    opts: [
      "Conflicto de fusión: se edita el archivo, se elige el contenido y se confirma",
      "Corrupción del repositorio: hay que clonarlo de nuevo desde el servidor remoto",
      "Error de sintaxis en config.js: basta compilar para que Git continúe solo"
    ],
    ans: 0,
    exp: "CONFLICTO de merge: cambios simultáneos solapados que Git no puede reconciliar automáticamente. Se editan los marcadores eligiendo la versión final, se hace git add y se completa la fusión."
  },
  {
    id: "a3-22", sub: "3.3",
    base: "SonarQube analiza el repositorio SIN ejecutar el programa y reporta: variables sin usar, métodos de 300 líneas y posibles NullPointerException.",
    stem: "Esta herramienta realiza análisis…",
    opts: [
      "Estático: revisa el código fuente sin ejecutarlo",
      "Dinámico: mide la cobertura alcanzada por las pruebas",
      "De rendimiento: instrumenta el programa mientras corre"
    ],
    ans: 0,
    exp: "ANÁLISIS ESTÁTICO: inspecciona el código sin ejecución (code smells, vulnerabilidades, complejidad). El dinámico observa el programa corriendo (tests, profilers). Ambos se complementan en calidad."
  },
  {
    id: "a3-23", sub: "3.3",
    base: "Antes de cada commit, el linter marca comillas inconsistentes, indentación irregular y variables renombradas mal escritas (usrNm vs userName).",
    stem: "El valor principal del linter en el flujo de trabajo es…",
    opts: [
      "Unificar el estilo y detectar errores comunes antes de la revisión",
      "Reemplazar las pruebas unitarias en cada commit del repositorio",
      "Generar la documentación de la API a partir de los comentarios"
    ],
    ans: 0,
    exp: "Los LINTERS imponen convenciones de estilo y atrapan errores triviales ANTES de revisión/pruebas, ahorrando tiempo de code review y bugs superficiales. No sustituyen pruebas ni generan docs (eso es otro toolset)."
  },
  {
    id: "a3-24", sub: "3.3",
    base: "Con un comando único, Maven descarga dependencias, compila módulos, ejecuta tests y empaqueta el JAR reproducible.",
    stem: "La categoría de herramienta y beneficio ilustrados son…",
    opts: [
      "Automatización de build: un proceso repetible para todo el equipo",
      "Control de versiones distribuido con historial de cambios inmutable",
      "Orquestación de contenedores que escala automáticamente cada módulo"
    ],
    ans: 0,
    exp: "Herramientas de BUILD (Maven, Gradle, npm scripts, Make) AUTOMATIZAN dependencias+compilación+pruebas+empaquetado: builds reproducibles independientes del entorno personal de cada developer."
  },

  /* ==================== 3.4 GESTIÓN DE DATOS ==================== */
  {
    id: "a3-25", sub: "3.4",
    base: "Tablas: CLIENTE(id_cliente, nombre) y PEDIDO(id_pedido, id_cliente, total). Se requiere listar nombre del cliente junto al total de cada pedido realizado.",
    stem: "La consulta SQL correcta es…",
    opts: [
      "SELECT c.nombre, p.total FROM cliente c JOIN pedido p ON c.id_cliente = p.id_cliente;",
      "SELECT nombre, total FROM cliente WHERE id_pedido IS NOT NULL ORDER BY nombre ASC;",
      "SELECT * FROM cliente, pedido GROUP BY nombre ORDER BY nombre;"
    ],
    ans: 0,
    exp: "El JOIN relaciona tablas por la clave común (c.id_cliente = p.id_cliente) combinando columnas de ambas. La consulta con «WHERE id_pedido IS NOT NULL» usa una columna que CLIENTE no tiene, y «FROM cliente, pedido GROUP BY nombre» combina todas las filas sin condición (producto cartesiano) y agrupa sin función de agregación."
  },
  {
    id: "a3-26", sub: "3.4",
    base: "Se necesita las ciudades con MÁS DE 10 pedidos. Un junior escribió: SELECT ciudad FROM pedido WHERE COUNT(*) > 10 GROUP BY ciudad; y obtuvo error.",
    stem: "¿Cuál es el problema?",
    opts: [
      "COUNT(*) es agregación: debe ir en HAVING, no en WHERE",
      "GROUP BY debe escribirse antes de SELECT en la consulta",
      "COUNT(*) no existe en SQL estándar; debe usarse SUM(1)"
    ],
    ans: 0,
    exp: "WHERE filtra FILAS antes de agrupar; HAVING filtra GRUPOS tras la agregación: SELECT ciudad FROM pedido GROUP BY ciudad HAVING COUNT(*) > 10. Es el error clásico WHERE-vs-HAVING."
  },
  {
    id: "a3-27", sub: "3.4",
    base: "Sentencias del script: CREATE TABLE ... ; ALTER TABLE ... ; INSERT INTO ... ; UPDATE ... ; DELETE ...",
    stem: "¿Cuál clasificación es correcta?",
    opts: [
      "CREATE/ALTER son DDL; INSERT/UPDATE/DELETE son DML",
      "Todas son DCL, porque modifican permisos sobre la base de datos",
      "CREATE y ALTER son DML; INSERT, UPDATE y DELETE son DDL"
    ],
    ans: 0,
    exp: "DDL (Data Definition Language) define ESTRUCTURA: CREATE, ALTER, DROP, TRUNCATE. DML (Data Manipulation) opera DATOS: SELECT, INSERT, UPDATE, DELETE. DCL gestiona permisos (GRANT/REVOKE)."
  },
  {
    id: "a3-28", sub: "3.4",
    base: "Tras crear un índice sobre columna email, las búsquedas por email bajaron de 900 ms a 8 ms, pero los INSERT nocturnos masivos tardan más.",
    stem: "¿Por qué ocurre el costo adicional en inserciones?",
    opts: [
      "Cada INSERT/UPDATE también debe actualizar la estructura del índice",
      "El índice bloquea toda la tabla contra escrituras mientras exista",
      "El índice duplica físicamente todas las filas completas de la tabla"
    ],
    ans: 0,
    exp: "ÍNDICES aceleran lecturas (búsqueda ordenada/hash vs escaneo completo) pero cada escritura debe actualizar el índice además de la tabla: trade-off lectura vs escritura/almacenamiento. Se indexan columnas muy consultadas."
  },
  {
    id: "a3-29", sub: "3.4",
    base: "Transferencia bancaria: debito(cuentaA, 500); credito(cuentaB, 500); Si falla la segunda instrucción por caída del servidor, la primera se revierte y ninguna cuenta queda alterada.",
    stem: "La propiedad ACID garantizada es…",
    opts: [
      "Atomicidad: la transacción se ejecuta completa o nada (rollback)",
      "Durabilidad: los datos sobreviven cortes eléctricos",
      "Aislamiento: ninguna transacción ve estados intermedios de otras"
    ],
    ans: 0,
    exp: "ATOMICIDAD = «todo o nada»: ante fallo, ROLLBACK deja la BD como si nada hubiera ocurrido. Durabilidad persiste lo CONFIRMADO; aislamiento evita interferencia entre transacciones concurrentes; consistencia mantiene reglas."
  },
  {
    id: "a3-30", sub: "3.4",
    base: "Al intentar insertar PEDIDO(id_pedido=101, id_cliente=9999) siendo que no existe cliente 9999, la BD rechaza la operación.",
    stem: "El mecanismo que actuó es…",
    opts: [
      "Integridad referencial: la clave foránea id_cliente → CLIENTE",
      "Un trigger de auditoría que el DBA configuró sobre la tabla PEDIDO",
      "La restricción UNIQUE definida sobre la columna id_pedido"
    ],
    ans: 0,
    exp: "FOREIGN KEY impone integridad REFERENCIAL: no pueden existir hijos (pedidos) apuntando a padres inexistentes (clientes). UNIQUE evita duplicados en la propia columna, no relaciones huérfanas."
  },
  {
    id: "a3-31", sub: "3.4",
    base: "Se crea vista_vendedores AS SELECT id, nombre, zona FROM empleado WHERE puesto='vendedor'; y solo se otorga permiso de consulta a esa vista, no a la tabla completa.",
    stem: "¿Qué beneficios aporta la vista en este escenario?",
    opts: [
      "Simplifica el acceso y limita las columnas y filas visibles",
      "Crea una copia física independiente que acelera todos los reportes",
      "Elimina la necesidad de crear índices en la tabla original"
    ],
    ans: 0,
    exp: "Una VIEW es una consulta almacenada: ABSTRAE complejidad para el usuario y actúa como capa de SEGURIDAD exponiendo solo columnas/filas autorizadas. Generalmente NO almacena datos (salvo vistas materializadas)."
  },
  {
    id: "a3-32", sub: "3.4",
    base: "Un portal guarda la sesión de cada usuario activo en Redis con TTL de 30 minutos; las lecturas superan 100k ops/s con latencia < 1 ms.",
    stem: "El modelo NoSQL elegido y su justificación son…",
    opts: [
      "Clave-valor: búsquedas muy rápidas por clave con datos que expiran",
      "Orientada a grafos, porque modela relaciones entre las sesiones",
      "Documental, porque Redis serializa por diseño cada sesión como JSON"
    ],
    ans: 0,
    exp: "Redis = CLAVE-VALOR en memoria: acceso O(1) por llave, perfecto para caché, sesiones y contadores. Grafos modelan relaciones transitables; documentales guardan JSON consultable pero no buscan esa latencia extrema."
  },
  {
    id: "a3-33", sub: "3.4",
    base: "Un servicio recibe payloads como: { \"cliente\": { \"id\": 12, \"tags\": [\"vip\", \"mayoreo\"] }, \"total\": 350.50 }",
    stem: "Este formato de dato se clasifica como…",
    opts: [
      "Semiestructurado: jerárquico y etiquetado, sin esquema rígido",
      "Estructurado: filas y columnas de una tabla con esquema fijo",
      "No estructurado: contenido binario como video o audio"
    ],
    ans: 0,
    exp: "SEMIESTRUCTURADO (JSON, XML, YAML): tiene organización interna etiquetada pero esquema flexible/extensible por documento. Estructurado = esquemas fijos (tablas); no estructurado = blobs sin semántica interna (multimedia)."
  },
  {
    id: "a3-34", sub: "3.4",
    base: "La lógica de cálculo de nómina reside en un procedimiento almacenado dentro de la base; las aplicaciones solo lo invocan pasando parámetros.",
    stem: "Una ventaja genuina de esta decisión es…",
    opts: [
      "Menos tráfico de red y lógica centralizada que reutiliza cualquier aplicación",
      "Elimina la necesidad de probar la lógica, porque el motor la valida solo",
      "Portabilidad total del procedimiento entre Oracle, SQL Server y PostgreSQL"
    ],
    ans: 0,
    exp: "STORED PROCEDURES: ejecutan cerca de los datos → menos round-trips, plan precompilado, seguridad granular y UNA sola fuente de verdad para la lógica compartida. Su sintaxis suele ser propietaria (poca portabilidad entre motores), y que el motor compile el procedimiento no prueba que su lógica sea correcta: sigue necesitando pruebas. Se versionan en Git igual que el resto del código, normalmente con scripts de migración."
  },

  /* ==================== 3.5 PLATAFORMAS DE DESARROLLO ==================== */
  {
    id: "a3-35", sub: "3.5",
    base: "El equipo valida formularios con JavaScript en el navegador. El líder exige repetir TODAS las validaciones en el servidor.",
    stem: "La razón técnica correcta es que…",
    opts: [
      "La validación del cliente puede eludirse; el servidor es la barrera real",
      "JavaScript en el navegador no puede comparar cadenas, solo números",
      "Duplicar las validaciones reduce el tamaño de la base de datos"
    ],
    ans: 0,
    exp: "«Never trust the client»: cualquier validación client-side es manipulable (devtools, curl, proxies). Client-side = UX fluida; SERVER-side = integridad y SEGURIDAD reales. Son complementarias, nunca excluyentes."
  },
  {
    id: "a3-36", sub: "3.5",
    base: "API REST de pedidos: GET /pedidos/5 repetido 10 veces no altera datos; PUT /pedidos/5 repetido deja el mismo resultado; POST /pedidos crea uno nuevo cada vez.",
    stem: "Sobre idempotencia HTTP, la afirmación correcta es…",
    opts: [
      "GET y PUT son idempotentes; POST no, porque crea un recurso nuevo",
      "POST es idempotente si el cuerpo es JSON bien formado y válido",
      "Todos los verbos son idempotentes si el servidor responde 200 OK"
    ],
    ans: 0,
    exp: "IDEMPOTENTE = repetir la llamada no cambia el efecto neto: GET, PUT, DELETE sí; POST NO (crea recurso nuevo por invocación). Por eso reintentos automáticos son seguros con GET/PUT/DELETE y riesgosos con POST."
  },
  {
    id: "a3-37", sub: "3.5",
    base: "Una app de campo para inspectores necesita cámara profesional, GPS en segundo plano continuo, funcionamiento offline total y máximo rendimiento gráfico.",
    stem: "La plataforma más adecuada y su justificación:",
    opts: [
      "Nativa (Kotlin/Swift): acceso pleno al hardware y mejor rendimiento",
      "Web responsiva: los navegadores ya exponen todos esos sensores offline",
      "CLI multiplataforma en Go, compilada por separado para cada equipo"
    ],
    ans: 0,
    exp: "APPS NATIVAS maximizan hardware (cámara, sensores, notificaciones), rendimiento y modo offline profundo al usar SDKs directos del SO. Las híbridas/web sacrifican parte de eso por portabilidad — trade-off central del desarrollo móvil."
  },
  {
    id: "a3-38", sub: "3.5",
    base: "El firmware de una lavadora industrial controla válvulas y motor leyendo sensores; debe reaccionar a la señal de sobrecalentamiento dentro de milisegundos garantizados, con apenas 256 KB de memoria.",
    stem: "El tipo de plataforma descrita y su restricción dominante son…",
    opts: [
      "Embebida: poca memoria y respuesta en tiempo real determinista",
      "Nube serverless: escalado elástico de funciones según la demanda",
      "Aplicación web progresiva con service workers y caché local"
    ],
    ans: 0,
    exp: "EMBEDDED: software grabado en hardware dedicado con memoria/energía limitadas y a menudo deadlines de TIEMPO REAL (respuesta garantizada, no solo rápida). La nube ofrece elasticidad opuesta a esas restricciones."
  },
  {
    id: "a3-39", sub: "3.5",
    base: "El mismo sitio muestra menú horizontal en escritorio (>992px), hamburguesa en tablet (≥768px) y tarjetas apiladas a una columna en teléfono (<576px).",
    stem: "La técnica de diseño responsivo aplicada combina…",
    opts: [
      "Media queries CSS y grid/flexbox fluido según el ancho del viewport",
      "Detección del modelo exacto de dispositivo con JavaScript propietario",
      "Publicar un sitio distinto para cada modelo de teléfono y tableta"
    ],
    ans: 0,
    exp: "RESPONSIVE DESIGN: media queries ajustan estilos por breakpoint de viewport; grids/flexbox fluyen y se reacomodan. Se diseña UNA vez para rangos de tamaños, no por modelos específicos."
  },
  {
    id: "a3-40", sub: "3.5",
    base: "En una planta sin internet estable, el punto de venta debe operar localmente, imprimir tickets en impresora USB y sincronizar cuando haya conexión.",
    stem: "La plataforma más apropiada es una aplicación…",
    opts: [
      "De escritorio, con acceso directo a periféricos y trabajo sin red",
      "Web SPA que confía indefinidamente en el caché del navegador",
      "Serverless, cuya lógica corre en funciones remotas de la nube"
    ],
    ans: 0,
    exp: "DESKTOP: corre en la máquina local → funciona sin red, acceso nativo a impresoras/periféricos y datos locales sincronizables. Web/serverless dependen de conectividad para su núcleo operativo."
  },
  {
    id: "a3-41", sub: "3.5",
    base: "Una PWA permite instalarla desde el navegador al inicio del teléfono, abrirse en ventana propia y seguir mostrando el último contenido sin conexión gracias a sus service workers.",
    stem: "Las tecnologías/estrategias habilitantes de una PWA incluyen…",
    opts: [
      "Manifest, service workers (caché y offline) y HTTPS",
      "Applets de Java firmados digitalmente por el navegador",
      "Compilación cruzada del sitio a binario ARM nativo"
    ],
    ans: 0,
    exp: "PWA = web app con MANIFEST (ícono, nombre, standalone), SERVICE WORKERS (proxy de red: caché offline, push) servida bajo HTTPS. Combina alcance web + experiencia tipo app nativa."
  },
  {
    id: "a3-42", sub: "3.5",
    base: "Un SaaS educativo enfrenta picos: 200 usuarios diarios, pero 15,000 concurrentes cada inicio de semestre durante 48 horas.",
    stem: "El atributo de la nube pública que resuelve directamente este patrón es…",
    opts: [
      "Elasticidad: escalar recursos ante la demanda y liberarlos después",
      "Redundancia geográfica de centros de datos en varias regiones",
      "Aislamiento físico mediante servidores dedicados a cada cliente"
    ],
    ans: 0,
    exp: "ELASTICIDAD/autoscaling: infraestructura crece y decrece con la demanda real → absorbe picos sin sobreprovisionar permanentemente (modelo capex→opex). Redundancia habla de disponibilidad ante desastres, no de picos."
  },

  /* ============ AMPLIACIÓN GUÍA DIC 2026 · 3.1 LENGUAJES DE DESARROLLO ============ */
  {
    id: "a3-43", sub: "3.1",
    base: "En C:\n\nint x = 10;\nint *p = &x;\n*p = 25;\nprintf(\"%d\", x);",
    stem: "¿Qué imprime el programa?",
    opts: [
      "10, porque p recibió una copia del valor de x y no la variable",
      "25, porque p guarda la dirección de x y *p modifica su valor",
      "Una dirección de memoria, porque x quedó apuntando hacia p"
    ],
    ans: 1,
    exp: "&x obtiene la DIRECCIÓN de x y p la almacena. *p desreferencia el puntero: accede a la variable apuntada, así que asignar 25 a *p cambia x. Un puntero no es una copia del valor, y x sigue siendo un int, no un puntero."
  },
  {
    id: "a3-44", sub: "3.1",
    base: "Un servicio escrito en C ejecuta en cada petición: char *buf = malloc(4096); procesa los datos y regresa sin llamar a free(buf). Tras varios días, el proceso ocupa varios GB de memoria.",
    stem: "¿Cuál es la causa del problema?",
    opts: [
      "Un desbordamiento de pila por declarar demasiadas variables locales",
      "Un error de tipos que el compilador debió detectar al compilar",
      "Una fuga de memoria: lo reservado con malloc nunca se libera"
    ],
    ans: 2,
    exp: "En C la memoria dinámica (montículo o heap) se gestiona a mano: cada malloc necesita su free. Si no se libera, cada petición deja 4 KB ocupados y el consumo crece sin límite (fuga de memoria). La pila guarda variables locales y se libera sola al salir de la función; no es un error de tipos."
  },
  {
    id: "a3-45", sub: "3.1",
    base: "En JavaScript:\n\nconsole.log(\"5\" + 3);\nconsole.log(\"5\" - 3);",
    stem: "¿Qué se imprime y qué característica del lenguaje lo explica?",
    opts: [
      "«53» y 2: tipado débil con conversión implícita según el operador",
      "8 y 2: JavaScript convierte siempre las cadenas a números",
      "Error de tipos en ambas líneas, porque JS tiene tipado fuerte"
    ],
    ans: 0,
    exp: "JavaScript es de tipado DÉBIL y dinámico: convierte tipos de forma implícita (coerción). Con +, si un operando es cadena, concatena (\"5\" + 3 = \"53\"); con -, solo tiene sentido numérico y convierte \"5\" a 5 (5 - 3 = 2). No marca error de tipos."
  },
  {
    id: "a3-46", sub: "3.1",
    base: "Un equipo migra su front-end de JavaScript a TypeScript. Declara function total(precio: number, cantidad: number) y, en otro archivo, alguien escribe total(\"100\", 2).",
    stem: "¿Cuándo se detecta el error y por qué?",
    opts: [
      "Al ejecutar en el navegador, porque TypeScript se interpreta directo",
      "Al compilar a JavaScript, por la verificación estática de tipos",
      "Nunca, porque las anotaciones de TypeScript son solo comentarios"
    ],
    ans: 1,
    exp: "TypeScript añade tipado ESTÁTICO a JavaScript: el compilador (tsc) revisa los tipos antes de generar el JavaScript y rechaza pasar un string donde se espera number. El navegador no ejecuta TypeScript, sino el JavaScript resultante; y las anotaciones sí se verifican, no son comentarios."
  },
  {
    id: "a3-47", sub: "3.1",
    base: "En un sitio web clásico, un script PHP consulta la base de datos para armar la página y un script JavaScript valida el formulario mientras el usuario escribe.",
    stem: "¿Dónde se ejecuta cada lenguaje?",
    opts: [
      "Ambos en el navegador, pero PHP solo después de enviar el formulario",
      "PHP en el navegador y JavaScript en el servidor de base de datos",
      "PHP en el servidor al atender la petición; JavaScript en el navegador"
    ],
    ans: 2,
    exp: "PHP es un lenguaje del LADO DEL SERVIDOR: se ejecuta al recibir la petición y envía HTML ya generado. JavaScript en el navegador (lado del cliente) reacciona a lo que hace el usuario sin recargar. JavaScript también puede correr en el servidor con Node.js, pero en este escenario valida en el cliente."
  },
  {
    id: "a3-48", sub: "3.1",
    base: "En Java, la clase Cuenta declara protected double saldo; la clase CuentaAhorro, ubicada en OTRO paquete, extiende a Cuenta.",
    stem: "¿Desde dónde puede accederse directamente a saldo?",
    opts: [
      "Solo desde la propia clase Cuenta, igual que si fuera private",
      "Desde Cuenta, las clases de su paquete y subclases como CuentaAhorro",
      "Desde cualquier clase del proyecto, igual que si fuera public"
    ],
    ans: 1,
    exp: "protected permite el acceso desde la misma clase, desde las clases del mismo paquete y desde las subclases aunque estén en otro paquete. private lo limita a la clase; public lo abre a todas; sin modificador (package-private) solo al paquete."
  },
  {
    id: "a3-49", sub: "3.1",
    base: "class Contador {\n  static int total = 0;\n  Contador() { total++; }\n}\nSe crean tres objetos: new Contador() tres veces.",
    stem: "¿Cuánto vale Contador.total al final y por qué?",
    opts: [
      "3, porque total es de clase y lo comparten todas las instancias",
      "1, porque cada objeto tiene su propia copia del atributo total",
      "0, porque un atributo static no puede modificarse en el constructor"
    ],
    ans: 0,
    exp: "Un atributo static pertenece a la CLASE, no a cada objeto: existe una sola copia compartida. Cada constructor la incrementa, así que tras tres objetos vale 3. Los atributos de instancia (sin static) sí tienen una copia por objeto; static no significa constante (eso sería final)."
  },
  {
    id: "a3-50", sub: "3.1",
    base: "void duplicar(int n) { n = n * 2; }\n...\nint a = 5;\nduplicar(a);\nSystem.out.println(a);",
    stem: "¿Qué imprime este código Java?",
    opts: [
      "10, porque Java pasa todas las variables por referencia",
      "Error de compilación, porque un parámetro no se puede reasignar",
      "5, porque el int se pasa por valor y solo cambia la copia local"
    ],
    ans: 2,
    exp: "Java pasa los argumentos POR VALOR. Con tipos primitivos (int) el método recibe una copia: cambiar n no afecta a a. Con objetos se copia la referencia, por eso un método sí puede modificar el contenido de un arreglo, pero no la variable original. Reasignar un parámetro es válido."
  },
  {
    id: "a3-51", sub: "3.1",
    base: "Un servidor de impresión compartido debe atender los trabajos exactamente en el orden en que llegan.",
    stem: "¿Qué estructura de datos es la adecuada?",
    opts: [
      "Una pila, que atiende primero el último trabajo que llegó",
      "Una cola, que atiende primero el trabajo que llegó antes",
      "Un árbol binario, que ordena los trabajos según su tamaño"
    ],
    ans: 1,
    exp: "La COLA es FIFO (primero en entrar, primero en salir): encolar al final y atender al frente respeta el orden de llegada. La pila es LIFO (útil para deshacer o para llamadas a funciones) y el árbol ordena por una clave, no por llegada."
  },
  {
    id: "a3-52", sub: "3.1",
    base: "Una aplicación inserta y elimina elementos con mucha frecuencia al INICIO de una colección grande y casi nunca accede a un elemento por su posición.",
    stem: "¿Qué estructura conviene y por qué?",
    opts: [
      "Arreglo, porque acceder por índice cuesta O(1)",
      "Tabla hash, porque conserva el orden de inserción",
      "Lista enlazada, porque insertar al inicio es O(1)"
    ],
    ans: 2,
    exp: "En una LISTA ENLAZADA insertar o borrar al inicio solo reasigna referencias: O(1). En un arreglo hay que desplazar todos los elementos: O(n). Su ventaja (acceso por índice O(1)) no sirve aquí porque casi no se usa. Una tabla hash no está pensada para mantener un orden."
  },
  {
    id: "a3-53", sub: "3.1",
    base: "Se almacenan 1,000,000 de claves en un árbol binario de búsqueda BALANCEADO.",
    stem: "¿Cuántas comparaciones se necesitan, aproximadamente, para encontrar una clave en el peor caso?",
    opts: [
      "Unas 20, porque la altura del árbol crece como log₂ n",
      "Unas 1,000, porque se recorre la raíz cuadrada de n",
      "Hasta 1,000,000, porque se compara con cada nodo"
    ],
    ans: 0,
    exp: "En un árbol balanceado cada comparación descarta la mitad de los nodos restantes: la búsqueda es O(log n). log₂(1,000,000) ≈ 20. Recorrer todos los nodos (O(n)) solo ocurre si el árbol degenera en una lista, por ejemplo al insertar claves ya ordenadas sin balancear."
  },
  {
    id: "a3-54", sub: "3.1",
    base: "function cuenta(n) {\n  return cuenta(n - 1) + 1;\n}\ncuenta(5);",
    stem: "¿Qué ocurre al ejecutar la función?",
    opts: [
      "Devuelve 5, porque se detiene sola al llegar a 0",
      "Desborda la pila: falta un caso base que detenga la recursión",
      "Devuelve 0, porque la resta anula la suma en cada llamada"
    ],
    ans: 1,
    exp: "Toda función recursiva necesita un CASO BASE (p. ej., if (n === 0) return 0) que corte las llamadas. Sin él, cuenta se invoca indefinidamente, cada llamada ocupa un marco en la pila de ejecución y el programa termina con desbordamiento de pila (stack overflow)."
  },

  /* ============ AMPLIACIÓN GUÍA DIC 2026 · 3.2 PARADIGMAS DE PROGRAMACIÓN ============ */
  {
    id: "a3-55", sub: "3.2",
    base: "Base de conocimiento en Prolog:\n\nprogenitor(rosa, luis).\nprogenitor(rosa, ana).\nprogenitor(luis, pedro).\nhermano(X, Y) :- progenitor(P, X), progenitor(P, Y), X \\= Y.\n\nConsulta: ?- hermano(ana, Z).",
    stem: "¿Qué responde Prolog?",
    opts: [
      "Z = luis",
      "Z = pedro",
      "Z = rosa"
    ],
    ans: 0,
    exp: "Prolog unifica X = ana y busca un progenitor de ana: P = rosa. Después busca otro hijo de rosa (progenitor(rosa, Y)) distinto de ana: Y = luis, que se liga a Z. pedro es hijo de luis (sobrino de ana) y rosa es la madre."
  },
  {
    id: "a3-56", sub: "3.2",
    base: "ancestro(X, Y) :- progenitor(X, Y).\nancestro(X, Y) :- progenitor(X, Z), ancestro(Z, Y).\n\nHechos: progenitor(rosa, luis). progenitor(luis, pedro).\nConsulta: ?- ancestro(rosa, pedro).",
    stem: "¿Cuál es el resultado y cómo se obtiene?",
    opts: [
      "false, porque no existe el hecho progenitor(rosa, pedro)",
      "true, porque Prolog da por cierto todo lo no declarado",
      "true, al aplicar la regla recursiva con Z = luis"
    ],
    ans: 2,
    exp: "La primera regla falla (no hay progenitor(rosa, pedro)). Por backtracking, Prolog prueba la segunda: progenitor(rosa, Z) da Z = luis, y ancestro(luis, pedro) se cumple por la primera regla. La recursión permite deducir relaciones que no están escritas como hechos."
  },
  {
    id: "a3-57", sub: "3.2",
    base: "Una base de conocimiento en Prolog solo contiene hechos sobre la familia de Rosa. Se consulta ?- progenitor(marta, X). y el intérprete responde false.",
    stem: "¿Cómo debe interpretarse esa respuesta?",
    opts: [
      "Que no puede demostrarse con los hechos dados (mundo cerrado)",
      "Que Marta no tiene hijos en la realidad, pues Prolog lo verificó",
      "Que la consulta tiene un error de sintaxis y no se ejecutó"
    ],
    ans: 0,
    exp: "Prolog trabaja con el SUPUESTO DE MUNDO CERRADO y la negación por falla: lo que no puede deducir de su base de conocimiento lo responde como false. No significa que sea falso en la realidad, sino que no hay hechos ni reglas que lo prueben. Un error de sintaxis produciría un mensaje de error, no false."
  },
  {
    id: "a3-58", sub: "3.2",
    base: "En Haskell:\n\nmap (*2) (filter even [1..6])",
    stem: "¿Cuál es el resultado de evaluar la expresión?",
    opts: [
      "[2,4,6,8,10,12]",
      "[2,6,10]",
      "[4,8,12]"
    ],
    ans: 2,
    exp: "Se evalúa de adentro hacia afuera: filter even [1..6] conserva los pares, [2,4,6]; luego map (*2) duplica cada uno: [4,8,12]. Duplicar todos los números daría [2,4,…,12], y [2,6,10] serían los impares duplicados."
  },
  {
    id: "a3-59", sub: "3.2",
    base: "En Haskell:\n\nfoldr (\\x acc -> x + acc) 0 [3, 5, 7]",
    stem: "¿Qué valor produce y qué hace foldr?",
    opts: [
      "[3, 8, 15], porque devuelve las sumas parciales de la lista",
      "15, porque reduce la lista combinando cada elemento con el acumulador",
      "0, porque el acumulador inicial es inmutable y no puede cambiar"
    ],
    ans: 1,
    exp: "foldr es una función de orden superior que REDUCE (pliega) una lista a un valor: 3 + (5 + (7 + 0)) = 15. Las sumas parciales las da scanl. La inmutabilidad no impide el cálculo: cada paso produce un valor nuevo en lugar de modificar uno existente."
  },
  {
    id: "a3-60", sub: "3.2",
    base: "longitud :: [a] -> Int\nlongitud []     = 0\nlongitud (_:xs) = 1 + longitud xs",
    stem: "¿Qué técnicas del paradigma funcional se aplican?",
    opts: [
      "Un ciclo con una variable contadora que se va modificando",
      "Coincidencia de patrones y recursión sobre la estructura",
      "Herencia y polimorfismo de subtipos aplicados a listas"
    ],
    ans: 1,
    exp: "Cada ecuación se elige por COINCIDENCIA DE PATRONES: [] es la lista vacía (caso base) y (_:xs) separa la cabeza del resto. La función se llama a sí misma con xs (recursión) en lugar de usar un ciclo con una variable mutable. No hay clases ni herencia."
  },
  {
    id: "a3-61", sub: "3.2",
    base: "En Haskell, take 3 [10, 20 ..] devuelve [10,20,30], aunque [10, 20 ..] describe una lista infinita.",
    stem: "¿Qué característica del lenguaje lo hace posible?",
    opts: [
      "La recolección de basura libera la lista antes de que crezca",
      "El tipado estático limita la lista a los elementos pedidos",
      "La evaluación perezosa calcula solo los elementos que se piden"
    ],
    ans: 2,
    exp: "Haskell usa EVALUACIÓN PEREZOSA (lazy): una expresión se calcula solo cuando su valor se necesita. take 3 pide tres elementos y la lista infinita nunca se genera completa. Con evaluación estricta, construir la lista no terminaría nunca."
  },
  {
    id: "a3-62", sub: "3.2",
    base: "suma :: Int -> Int -> Int\nsuma x y = x + y\n\nincrementa = suma 1",
    stem: "¿Qué es incrementa?",
    opts: [
      "Una función que recibe un Int y le suma 1",
      "Un error, porque a suma le falta un argumento",
      "El número 1, porque y vale 0 por omisión"
    ],
    ans: 0,
    exp: "En Haskell las funciones están CURRIFICADAS: suma recibe un argumento y devuelve otra función que espera el segundo. Aplicar solo el 1 (aplicación parcial) produce una función nueva: incrementa 5 da 6. No hay valores por omisión ni error."
  },
  {
    id: "a3-63", sub: "3.2",
    base: "Un equipo quiere cachear resultados de cálculos y ejecutarlos en paralelo sin bloqueos. Para lograrlo, exige que las funciones del módulo de cálculo sean PURAS.",
    stem: "¿Qué propiedad de las funciones puras hace seguras ambas optimizaciones?",
    opts: [
      "Encapsulamiento: el estado queda oculto dentro de objetos con métodos de acceso",
      "Transparencia referencial: misma entrada, mismo resultado, sin efectos secundarios",
      "Enlace dinámico: la implementación se elige en tiempo de ejecución según el tipo"
    ],
    ans: 1,
    exp: "Con TRANSPARENCIA REFERENCIAL una llamada puede sustituirse por su resultado: si la entrada es la misma, el resultado también, y no se modifica estado compartido. Por eso se puede cachear (memoización) y ejecutar en paralelo sin condiciones de carrera. Encapsulamiento y enlace dinámico son conceptos de la POO."
  },
  {
    id: "a3-64", sub: "3.2",
    base: "La clase Calculadora tiene sumar(int, int) y sumar(double, double). La subclase CalculadoraCientifica redefine el método toString() heredado de Object.",
    stem: "¿Qué mecanismos se usan, respectivamente?",
    opts: [
      "Sobrescritura en ambos casos, porque los métodos se llaman igual",
      "Sobrecarga en toString() y sobrescritura en los dos métodos sumar",
      "Sobrecarga en los métodos sumar y sobrescritura en toString()"
    ],
    ans: 2,
    exp: "SOBRECARGA (overloading): varios métodos con el mismo nombre y distintos parámetros en la misma clase; se elige al compilar. SOBRESCRITURA (overriding): una subclase redefine un método heredado con la misma firma; se elige en tiempo de ejecución (polimorfismo)."
  },
  {
    id: "a3-65", sub: "3.2",
    base: "Un analista compara dos soluciones: (1) un ciclo que recorre la lista de empleados y acumula los que ganan más de 20,000; (2) SELECT * FROM empleado WHERE sueldo > 20000;",
    stem: "¿Qué diferencia de paradigma muestran?",
    opts: [
      "(1) es imperativa (cómo obtenerlo) y (2) declarativa (qué se quiere)",
      "(1) es declarativa y (2) imperativa, porque SQL describe los pasos",
      "Ambas son imperativas, porque las dos recorren la tabla fila por fila"
    ],
    ans: 0,
    exp: "La versión IMPERATIVA indica paso a paso cómo recorrer y acumular. SQL es DECLARATIVO: describe el resultado deseado y el gestor de base de datos decide cómo obtenerlo (índices, orden de recorrido). La programación lógica y la funcional también son declarativas."
  },

  /* ============ AMPLIACIÓN GUÍA DIC 2026 · 3.3 ENTORNOS DE DESARROLLO ============ */
  {
    id: "a3-66", sub: "3.3",
    base: "Un tester documenta: «CP-014. Precondición: usuario registrado. Pasos: 1) abrir el inicio de sesión, 2) capturar correo y contraseña válidos, 3) pulsar Entrar. Datos: ana@ejemplo.mx / Clave#2026. ________: se muestra el tablero principal en menos de 3 s.»",
    stem: "¿Qué elemento del caso de prueba falta en el espacio?",
    opts: [
      "Criterio de entrada",
      "Resultado esperado",
      "Severidad del defecto"
    ],
    ans: 1,
    exp: "Un caso de prueba documenta identificador, precondiciones, pasos, datos de entrada y RESULTADO ESPERADO; al ejecutarlo se compara con el resultado obtenido para decidir si pasa o falla. Los criterios de entrada pertenecen al plan de pruebas y la severidad, al reporte de defectos."
  },
  {
    id: "a3-67", sub: "3.3",
    base: "Antes de iniciar las pruebas del sistema, la líder de calidad redacta un documento con el alcance, los elementos que se probarán y los excluidos, el enfoque, los recursos, el calendario, los riesgos y los criterios de inicio y terminación.",
    stem: "Según ISO/IEC/IEEE 29119-3, ¿qué documento de pruebas es?",
    opts: [
      "El reporte de incidentes",
      "La especificación de casos",
      "El plan de pruebas"
    ],
    ans: 2,
    exp: "El PLAN DE PRUEBAS define qué se probará, cómo, con qué recursos, cuándo y con qué criterios se empieza y se termina. La especificación de casos detalla cada prueba (pasos, datos, resultado esperado) y el reporte de incidentes registra los fallos encontrados."
  },
  {
    id: "a3-68", sub: "3.3",
    base: "Durante la ejecución un caso falla. El tester registra: identificador, versión probada, pasos para reproducir, resultado esperado frente al obtenido, severidad, captura de pantalla y estado (abierto).",
    stem: "Este registro corresponde a…",
    opts: [
      "Un reporte de incidente o defecto",
      "Un plan maestro de pruebas",
      "Un acta de aceptación del cliente"
    ],
    ans: 0,
    exp: "El REPORTE DE INCIDENTE (o defecto) permite a desarrollo reproducir y corregir el fallo, y a calidad darle seguimiento por estado y severidad. Los pasos para reproducir y la comparación esperado/obtenido son sus elementos clave."
  },
  {
    id: "a3-69", sub: "3.3",
    base: "Un campo «edad» acepta valores enteros de 18 a 65, inclusive.",
    stem: "Con análisis de valores límite, ¿qué conjunto de datos de prueba es el más adecuado?",
    opts: [
      "20, 30, 40 y 50",
      "0, -1, 100 y 1000",
      "17, 18, 65 y 66"
    ],
    ans: 2,
    exp: "Los errores suelen aparecer en las FRONTERAS (p. ej., usar < en vez de <=). El análisis de valores límite prueba cada límite y el valor justo afuera: 17 (inválido), 18 (válido), 65 (válido) y 66 (inválido). Los valores intermedios o muy alejados no revisan las fronteras."
  },
  {
    id: "a3-70", sub: "3.3",
    base: "Para el mismo campo «edad» (18 a 65), el equipo define tres clases: menores de 18, de 18 a 65 y mayores de 65, y elige un valor representativo de cada una.",
    stem: "¿Qué técnica de prueba de caja negra aplicó?",
    opts: [
      "Partición de equivalencia",
      "Cobertura de decisiones",
      "Prueba de mutación"
    ],
    ans: 0,
    exp: "La PARTICIÓN DE EQUIVALENCIA divide las entradas en clases que el sistema debería tratar igual y prueba un representativo de cada una, reduciendo el número de casos. La cobertura de decisiones es de caja blanca (mira el código) y la prueba de mutación evalúa la calidad de la suite de pruebas."
  },
  {
    id: "a3-71", sub: "3.3",
    base: "@Test\nvoid calculaIva() {\n  assertEquals(116.0, factura.totalConIva(100.0), 0.001);\n}",
    stem: "¿Qué hace esta prueba de JUnit?",
    opts: [
      "Verifica que totalConIva devuelva 116.0 para un subtotal de 100.0",
      "Mide el tiempo de respuesta de totalConIva con muchos usuarios",
      "Revisa que la pantalla muestre el total con el formato correcto"
    ],
    ans: 0,
    exp: "Es una PRUEBA UNITARIA: ejecuta un método aislado y compara (assertEquals) el valor esperado, 116.0, con el obtenido, con una tolerancia de 0.001 por ser double. Si no coinciden, la prueba falla. No mide rendimiento ni revisa la interfaz."
  },
  {
    id: "a3-72", sub: "3.3",
    base: "La clase ServicioPagos llama a una pasarela bancaria externa. En las pruebas unitarias, el equipo sustituye la pasarela por un objeto simulado que siempre responde «aprobado» y registra si fue invocado.",
    stem: "¿Qué se está usando y con qué propósito?",
    opts: [
      "Un perfilador, para medir la memoria que usa el servicio",
      "Un mock, para aislar la unidad de su dependencia externa",
      "Un depurador remoto, para inspeccionar la pasarela real"
    ],
    ans: 1,
    exp: "Un MOCK (o doble de prueba) reemplaza una dependencia real que es lenta, costosa o impredecible. Así la prueba unitaria evalúa solo ServicioPagos, siempre da el mismo resultado y además permite verificar que la pasarela se haya llamado."
  },
  {
    id: "a3-73", sub: "3.3",
    base: "if (monto > 1000) { descuento = 0.1; }\ntotal = monto - monto * descuento;\n\nCon una sola prueba (monto = 1500) se ejecutan todas las líneas.",
    stem: "¿Qué cobertura se logra con esa única prueba?",
    opts: [
      "100 % de sentencias y 100 % de ramas",
      "100 % de sentencias, pero 50 % de ramas",
      "50 % de sentencias y 100 % de ramas"
    ],
    ans: 1,
    exp: "Con 1500 se ejecutan todas las SENTENCIAS (100 %), pero el if solo se evalúa como verdadero: la rama falsa (monto ≤ 1000) nunca se prueba, así que la cobertura de RAMAS es 50 %. Por eso la cobertura de ramas es un criterio más exigente que la de sentencias."
  },
  {
    id: "a3-74", sub: "3.3",
    base: "Tras corregir un error en el cálculo de impuestos, el equipo vuelve a ejecutar automáticamente toda la suite de pruebas existente para confirmar que no se dañó nada que antes funcionaba.",
    stem: "¿Qué tipo de prueba realiza?",
    opts: [
      "Prueba de regresión",
      "Prueba de aceptación",
      "Prueba de humo"
    ],
    ans: 0,
    exp: "La prueba de REGRESIÓN verifica que un cambio no rompió funcionalidad existente; por eso conviene automatizarla. La de aceptación la valida el cliente contra sus criterios, y la de humo es una revisión rápida de que lo esencial arranca."
  },
  {
    id: "a3-75", sub: "3.3",
    base: "Dos proyectos Python en la misma computadora necesitan versiones distintas de la librería requests. Al instalar la versión de uno, el otro deja de funcionar.",
    stem: "¿Cuál es la solución estándar?",
    opts: [
      "Instalar ambas versiones en el Python global y elegir una al ejecutar",
      "Copiar el código de requests dentro de cada proyecto y modificarlo",
      "Un entorno virtual (venv) por proyecto con su lista de dependencias"
    ],
    ans: 2,
    exp: "Un ENTORNO VIRTUAL aísla las librerías de cada proyecto. Con un archivo de dependencias versionado (requirements.txt o pyproject) cualquiera puede recrear el mismo entorno. El Python global admite una sola versión por paquete, y copiar librerías complica las actualizaciones de seguridad."
  },
  {
    id: "a3-76", sub: "3.3",
    base: "Una aplicación funciona en la laptop del desarrollador, pero falla en el servidor de pruebas por diferencias en la versión del sistema operativo y de las librerías instaladas.",
    stem: "¿Qué herramienta resuelve el problema de raíz?",
    opts: [
      "Un depurador con puntos de ruptura en el servidor de pruebas",
      "Un linter que unifique el estilo del código en ambos equipos",
      "Un contenedor (p. ej., Docker) con la app y sus dependencias"
    ],
    ans: 2,
    exp: "Un CONTENEDOR empaqueta la aplicación con su entorno (librerías, configuración, versión de runtime) en una imagen que se ejecuta igual en cualquier máquina con el motor de contenedores. Elimina el «en mi máquina sí funciona». El depurador ayuda a encontrar el fallo, pero no evita las diferencias de entorno."
  },
  {
    id: "a3-77", sub: "3.3",
    base: "Un commit con un error ya se subió a la rama main compartida y varios compañeros ya lo descargaron.",
    stem: "¿Cómo debe deshacerse el cambio sin reescribir la historia compartida?",
    opts: [
      "Con git revert, que crea un commit nuevo que anula el cambio",
      "Con git reset --hard al commit anterior y luego git push --force",
      "Borrando la rama main y creándola de nuevo desde una copia local"
    ],
    ans: 0,
    exp: "git REVERT agrega un commit que invierte los cambios: la historia se conserva y los demás solo hacen pull. reset más push --force reescribe la historia publicada y desincroniza a quien ya descargó el commit; borrar la rama es aún más riesgoso."
  },
  {
    id: "a3-78", sub: "3.3",
    base: "Un equipo quiere detectar, antes de desplegar, posibles inyecciones SQL y contraseñas escritas en el código, revisando el código fuente sin ejecutar la aplicación.",
    stem: "¿Qué tipo de herramienta de validación necesita?",
    opts: [
      "Una prueba de carga con miles de usuarios virtuales",
      "Un análisis estático de seguridad del código (SAST)",
      "Un perfilador de rendimiento en tiempo de ejecución"
    ],
    ans: 1,
    exp: "El ANÁLISIS ESTÁTICO (SAST) revisa el código fuente sin ejecutarlo y detecta patrones inseguros: concatenar entradas en sentencias SQL, credenciales en el código, etc. Las pruebas de carga y los perfiladores son dinámicos (requieren ejecutar) y miden rendimiento, no vulnerabilidades."
  },

  /* ============ AMPLIACIÓN GUÍA DIC 2026 · 3.4 GESTIÓN DE DATOS ============ */
  {
    id: "a3-79", sub: "3.4",
    base: "Una cadena con sucursales en Monterrey, CDMX y Mérida divide la tabla CLIENTE para que cada sitio guarde solo las filas de los clientes de su región. Todos los sitios conservan las mismas columnas.",
    stem: "¿Qué tipo de fragmentación se aplicó?",
    opts: [
      "Vertical",
      "Mixta",
      "Horizontal"
    ],
    ans: 2,
    exp: "La fragmentación HORIZONTAL reparte FILAS según una condición (aquí, la región) y cada fragmento conserva todas las columnas; la tabla se reconstruye con UNION. La vertical reparte COLUMNAS y la mixta combina ambas."
  },
  {
    id: "a3-80", sub: "3.4",
    base: "En un hospital, la tabla PACIENTE se divide en dos sitios: (id, nombre, teléfono) en recepción y (id, diagnóstico, tratamiento) en el área clínica. Ambos fragmentos conservan la columna id.",
    stem: "¿Por qué los dos fragmentos verticales deben conservar id?",
    opts: [
      "Para reconstruir la tabla original con un JOIN por la clave",
      "Para que cada sitio ordene sus registros alfabéticamente",
      "Porque ninguna tabla puede existir sin clave autonumérica"
    ],
    ans: 0,
    exp: "En la fragmentación VERTICAL cada fragmento lleva un subconjunto de columnas MÁS la clave primaria. Así la tabla completa se recupera con un JOIN por id (condición de reconstrucción). Además, el diseño separa los datos clínicos sensibles de los administrativos."
  },
  {
    id: "a3-81", sub: "3.4",
    base: "Al validar un diseño de fragmentación horizontal, el administrador revisa que cada fila quede en algún fragmento, que la unión de los fragmentos reproduzca la tabla y que ninguna fila quede repetida en dos fragmentos.",
    stem: "¿Cómo se llaman esas tres condiciones de corrección?",
    opts: [
      "Atomicidad, consistencia y aislamiento",
      "Disponibilidad, tolerancia y escalabilidad",
      "Completitud, reconstrucción y disyunción"
    ],
    ans: 2,
    exp: "Una fragmentación correcta cumple COMPLETITUD (ningún dato se pierde), RECONSTRUCCIÓN (se puede recuperar la relación original) y DISYUNCIÓN (en la horizontal, ninguna fila está en dos fragmentos). Atomicidad, consistencia y aislamiento son propiedades ACID de las transacciones."
  },
  {
    id: "a3-82", sub: "3.4",
    base: "Un sistema de pagos replica su base de datos en un segundo centro de datos. La regla de negocio dice que no puede perderse ninguna transacción ya confirmada aunque el sitio principal falle de golpe.",
    stem: "¿Qué replicación cumple la regla y qué costo implica?",
    opts: [
      "Asíncrona: confirma de inmediato y copia después, sin costo extra",
      "Síncrona: cada escritura espera a la réplica, con más latencia",
      "Ninguna: basta con un respaldo completo al terminar cada día"
    ],
    ans: 1,
    exp: "En la replicación SÍNCRONA una transacción se confirma solo cuando la réplica también la tiene: si el principal cae, no se pierde nada, a cambio de mayor latencia en cada escritura. La asíncrona es más rápida, pero puede perder las últimas transacciones no copiadas; un respaldo diario perdería todo el día."
  },
  {
    id: "a3-83", sub: "3.4",
    base: "Una app de inventario permite escribir en tres sitios a la vez (replicación multimaestro). Dos sucursales modifican la existencia del mismo producto casi al mismo tiempo.",
    stem: "¿Qué problema propio de este esquema debe resolverse?",
    opts: [
      "Los conflictos de actualización, con una política de resolución",
      "Que las sucursales secundarias no puedan leer ningún dato",
      "Que la clave primaria se pierda al copiar filas entre sitios"
    ],
    ans: 0,
    exp: "En MULTIMAESTRO cualquier sitio acepta escrituras, así que dos cambios simultáneos al mismo dato pueden chocar. Se necesita detectarlos y resolverlos (última escritura gana, prioridad por sitio, fusión o revisión manual). En maestro-esclavo el problema no existe porque solo escribe el maestro."
  },
  {
    id: "a3-84", sub: "3.4",
    base: "Durante una falla de red, los nodos de una base de datos distribuida quedan incomunicados entre sí. El sistema decide seguir respondiendo en todos los nodos, aunque algunos entreguen datos desactualizados.",
    stem: "Según el teorema CAP, ¿qué propiedad sacrificó durante la partición?",
    opts: [
      "La disponibilidad",
      "La consistencia",
      "La tolerancia a particiones"
    ],
    ans: 1,
    exp: "El teorema CAP indica que, ante una PARTICIÓN de red, un sistema distribuido debe elegir entre CONSISTENCIA (todos ven el mismo dato) y DISPONIBILIDAD (todos responden). Este sistema siguió respondiendo (eligió disponibilidad) y sacrificó la consistencia. La tolerancia a particiones no es opcional en un sistema distribuido."
  },
  {
    id: "a3-85", sub: "3.4",
    base: "Una plataforma de IoT recibe millones de lecturas de sensores por hora. Las consultas típicas agregan pocas columnas (temperatura y fecha) sobre volúmenes enormes de filas.",
    stem: "¿Qué modelo NoSQL se ajusta mejor?",
    opts: [
      "Columnar, por su escritura masiva y lectura por columnas",
      "De grafos, porque relaciona cada sensor con sus vecinos",
      "Clave-valor, porque cada lectura tiene un identificador"
    ],
    ans: 0,
    exp: "Las bases COLUMNARES o de familias de columnas (p. ej., Cassandra) están optimizadas para escrituras masivas distribuidas y para leer solo las columnas necesarias, ideal para series de tiempo. Grafos sirve para recorrer relaciones; clave-valor, para buscar por clave, no para agregar millones de registros."
  },
  {
    id: "a3-86", sub: "3.4",
    base: "Una red social necesita responder en tiempo real consultas como «amigos de mis amigos que compraron el mismo libro que yo», recorriendo relaciones de varios niveles.",
    stem: "¿Qué tipo de base de datos es la más adecuada?",
    opts: [
      "Orientada a grafos, como Neo4j",
      "Documental, como MongoDB",
      "Clave-valor, como Redis"
    ],
    ans: 0,
    exp: "Una base ORIENTADA A GRAFOS guarda nodos y aristas explícitas y recorre relaciones de varios saltos sin JOINs costosos; su lenguaje de consulta (p. ej., Cypher) expresa patrones de caminos. En documental o clave-valor habría que reconstruir las relaciones en la aplicación."
  },
  {
    id: "a3-87", sub: "3.4",
    base: "En MongoDB, la colección pedidos tiene documentos como:\n{ cliente: \"Ana\", total: 750, estado: \"pagado\" }",
    stem: "¿Qué consulta obtiene los pedidos pagados con total mayor que 500?",
    opts: [
      "SELECT * FROM pedidos WHERE estado = 'pagado' AND total > 500",
      "db.pedidos.find({ estado: \"pagado\" }).total > 500",
      "db.pedidos.find({ estado: \"pagado\", total: { $gt: 500 } })"
    ],
    ans: 2,
    exp: "En MongoDB se consulta con find y un documento filtro: los campos se combinan como condiciones Y, y los operadores de comparación usan el prefijo $ ($gt = mayor que, $lt = menor que). SELECT es SQL relacional, y comparar el resultado de find con > no filtra documentos."
  },
  {
    id: "a3-88", sub: "3.4",
    base: "Un catálogo en una base NoSQL distribuida acepta que, tras actualizar un precio, algunos usuarios vean el precio anterior durante unos segundos, a cambio de alta disponibilidad y escalabilidad.",
    stem: "¿Qué modelo de consistencia describe esta decisión?",
    opts: [
      "ACID con aislamiento serializable",
      "BASE con consistencia eventual",
      "Bloqueo estricto en dos fases"
    ],
    ans: 1,
    exp: "BASE (Basically Available, Soft state, Eventually consistent) prioriza la disponibilidad: las réplicas convergen al mismo valor con el tiempo (consistencia EVENTUAL). ACID con aislamiento serializable y el bloqueo en dos fases garantizan consistencia inmediata, a costa de disponibilidad y latencia."
  },

  /* ============ AMPLIACIÓN GUÍA DIC 2026 · 3.5 PLATAFORMAS DE DESARROLLO ============ */
  {
    id: "a3-89", sub: "3.5",
    base: "Una startup con dos desarrolladores web debe lanzar en tres meses una app para Android e iOS con formularios, listas y uso básico de la cámara. El rendimiento gráfico no es crítico.",
    stem: "¿Qué enfoque conviene más?",
    opts: [
      "Dos apps nativas separadas, una en Kotlin y otra en Swift",
      "Un framework multiplataforma como Flutter o React Native",
      "Un firmware embebido distinto para cada modelo de teléfono"
    ],
    ans: 1,
    exp: "Un framework MULTIPLATAFORMA genera apps para Android e iOS desde un solo código, con acceso a la cámara mediante complementos. Con un equipo pequeño y poco tiempo, reduce costo y plazo. Las apps nativas convienen cuando se requiere máximo rendimiento o APIs muy específicas, a cambio de mantener dos bases de código."
  },
  {
    id: "a3-90", sub: "3.5",
    base: "En una app Android, el usuario llena un formulario largo, recibe una llamada y, al volver, los datos se perdieron porque el sistema destruyó la actividad para liberar memoria.",
    stem: "¿Qué debe hacer el desarrollador?",
    opts: [
      "Impedir que el sistema operativo pause la app mientras haya datos capturados",
      "Guardar el estado en los métodos del ciclo de vida y restaurarlo al volver",
      "Pedir de nuevo todos los datos al usuario cada vez que la actividad se reanude"
    ],
    ans: 1,
    exp: "El sistema operativo móvil controla el CICLO DE VIDA: puede pausar o destruir una actividad en cualquier momento. La app debe guardar el estado (p. ej., en onPause/onSaveInstanceState o en un ViewModel) y restaurarlo. Una app no puede impedir que el sistema la pause."
  },
  {
    id: "a3-91", sub: "3.5",
    base: "Una app móvil necesita la ubicación del usuario solo cuando este pulsa «Buscar sucursal cercana».",
    stem: "¿Cuál es la práctica correcta de permisos en Android e iOS?",
    opts: [
      "Solicitar el permiso en tiempo de ejecución, justo cuando se necesita",
      "Pedir todos los permisos al instalar la app, aunque no se usen todavía",
      "Leer la ubicación sin pedir permiso, porque es un dato no confidencial"
    ],
    ans: 0,
    exp: "Las plataformas móviles actuales usan PERMISOS EN TIEMPO DE EJECUCIÓN para datos sensibles como la ubicación: se piden en el momento en que se usan, explicando para qué, y el usuario puede negarlos. La app debe funcionar aunque los niegue. La ubicación sí es un dato personal protegido."
  },
  {
    id: "a3-92", sub: "3.5",
    base: "Una app para levantar encuestas se usa en comunidades sin cobertura celular; las respuestas deben llegar al servidor en cuanto haya señal.",
    stem: "¿Qué estrategia de diseño se requiere?",
    opts: [
      "Bloquear la captura hasta que el teléfono detecte una red disponible",
      "Guardar localmente (p. ej., SQLite) y sincronizar al recuperar la red",
      "Enviar cada respuesta por SMS en lugar de usar el servidor central"
    ],
    ans: 1,
    exp: "El enfoque OFFLINE-FIRST guarda los datos en el dispositivo (SQLite u otro almacenamiento local) y los sincroniza en segundo plano cuando hay conexión, con reintentos y manejo de conflictos. Bloquear la captura vuelve inútil la app en campo."
  },
  {
    id: "a3-93", sub: "3.5",
    base: "Una app móvil revisa cada minuto, con un proceso en segundo plano, si hay mensajes nuevos en el servidor. Los usuarios reportan que agota la batería.",
    stem: "¿Qué alternativa es la más adecuada?",
    opts: [
      "Reducir el intervalo de consulta a cada 30 segundos",
      "Mantener la pantalla encendida para evitar la suspensión",
      "Recibir notificaciones push en lugar de consultar"
    ],
    ans: 2,
    exp: "Consultar periódicamente (polling) despierta la radio y el procesador aunque no haya novedades. Con NOTIFICACIONES PUSH el servidor avisa solo cuando hay un mensaje y el sistema operativo agrupa las entregas, lo que ahorra batería. Consultar más seguido o impedir la suspensión empeora el consumo."
  },
  {
    id: "a3-94", sub: "3.5",
    base: "El controlador de bolsas de aire de un automóvil debe activarlas en menos de 30 ms tras detectar un impacto; responder tarde equivale a no responder.",
    stem: "¿Cómo se clasifica este sistema embebido?",
    opts: [
      "De tiempo real blando: un retraso solo degrada la calidad",
      "De tiempo real duro: incumplir el plazo es una falla total",
      "De procesamiento por lotes: atiende eventos acumulados"
    ],
    ans: 1,
    exp: "En TIEMPO REAL DURO cumplir el plazo es parte de que el resultado sea correcto: un retraso es una falla, a veces con riesgo para la vida. En tiempo real BLANDO (p. ej., reproducir video) un retraso ocasional solo degrada la calidad. El procesamiento por lotes no tiene plazos estrictos."
  },
  {
    id: "a3-95", sub: "3.5",
    base: "Un microcontrolador debe reaccionar al botón de paro de emergencia mientras ejecuta otras tareas, sin revisar el botón en cada vuelta del ciclo principal.",
    stem: "¿Qué mecanismo es el adecuado?",
    opts: [
      "Sondear (polling) el estado del botón una vez por segundo",
      "Crear un hilo de Java que espere a que se pulse el botón",
      "Una interrupción de hardware asociada al pin del botón"
    ],
    ans: 2,
    exp: "Una INTERRUPCIÓN detiene la tarea en curso y ejecuta de inmediato su rutina de atención (ISR) cuando el pin cambia; la respuesta es rápida y no gasta ciclos revisando. El sondeo cada segundo puede tardar demasiado, y en un microcontrolador típico no hay una JVM disponible."
  },
  {
    id: "a3-96", sub: "3.5",
    base: "En un dispositivo médico con un sistema operativo de tiempo real (RTOS) conviven tres tareas: control de la bomba de insulina, actualización de la pantalla y registro de eventos en memoria.",
    stem: "¿Cómo deben asignarse las prioridades en el planificador?",
    opts: [
      "Igual prioridad para todas, con turnos iguales de CPU",
      "La prioridad más alta a la pantalla, que el usuario observa",
      "La prioridad más alta al control de la bomba, la tarea crítica"
    ],
    ans: 2,
    exp: "Un RTOS usa planificación EXPULSIVA POR PRIORIDADES: la tarea crítica para la seguridad (dosificación) debe poder interrumpir a las demás y cumplir su plazo. La pantalla y el registro toleran retrasos. Con turnos iguales, la tarea crítica podría esperar a las secundarias."
  },
  {
    id: "a3-97", sub: "3.5",
    base: "El firmware de una estación meteorológica remota a veces se queda colgado y nadie puede ir a reiniciarla físicamente.",
    stem: "¿Qué mecanismo la reinicia de forma automática si el software deja de responder?",
    opts: [
      "Un temporizador watchdog que el programa debe reiniciar periódicamente",
      "Un recolector de basura que libere la memoria ocupada cada hora",
      "Un cargador de arranque que descargue firmware nuevo por la red"
    ],
    ans: 0,
    exp: "El WATCHDOG es un temporizador de hardware que el programa sano «alimenta» (reinicia) periódicamente. Si el firmware se cuelga y deja de hacerlo, el temporizador se agota y reinicia el microcontrolador. Es un mecanismo básico de confiabilidad en sistemas embebidos desatendidos."
  },
  {
    id: "a3-98", sub: "3.5",
    base: "Un equipo programa en una PC x86 el firmware de un microcontrolador ARM con 32 KB de RAM y sin sistema operativo.",
    stem: "¿Qué combinación de lenguaje y herramienta es la habitual?",
    opts: [
      "Python con su intérprete completo, ejecutado desde la PC",
      "C con un compilador cruzado que genera código para ARM",
      "Java con una JVM estándar instalada en el microcontrolador"
    ],
    ans: 1,
    exp: "En embebidos con pocos recursos se usa C (o C++) por su control directo del hardware y su bajo consumo de memoria. Como se compila en una arquitectura (x86) para otra (ARM), se usa un COMPILADOR CRUZADO. Un intérprete de Python completo o una JVM estándar no caben en 32 KB."
  },
  {
    id: "a3-99", sub: "3.5",
    base: "Un portal de noticias necesita que los buscadores indexen bien cada artículo y que la primera carga sea rápida, incluso en teléfonos lentos.",
    stem: "¿Qué enfoque de renderizado conviene?",
    opts: [
      "Una SPA que arme todo el contenido en el navegador",
      "Renderizado en el servidor (SSR) o páginas pregeneradas",
      "Una aplicación de escritorio distribuida con instalador"
    ],
    ans: 1,
    exp: "Con SSR o generación estática, el servidor entrega HTML ya armado: el contenido se ve antes y los buscadores lo indexan sin ejecutar JavaScript. Una SPA pura descarga primero el JavaScript y construye la página en el cliente, lo que retrasa la primera carga y puede afectar la indexación."
  },
  {
    id: "a3-100", sub: "3.5",
    base: "Una API REST recibe una petición con un token VÁLIDO de un usuario con rol «consulta» que intenta borrar un registro, acción reservada a administradores.",
    stem: "¿Qué código de estado HTTP debe responder?",
    opts: [
      "401 Unauthorized",
      "404 Not Found",
      "403 Forbidden"
    ],
    ans: 2,
    exp: "403 Forbidden: el servidor sabe quién es el usuario (autenticado), pero no tiene PERMISO para esa acción (autorización). 401 indica que falta la autenticación o que no es válida, y 404 que el recurso no existe."
  },

  /* ==================== 3.4 GESTIÓN DE DATOS (nuevas, 29 nov) ==================== */
  {
    id: "a3-101", sub: "3.4",
    base: "La transacción T1 cambia un precio de 100 a 80 pero aún no hace COMMIT. En ese momento T2 lee el precio y obtiene 80. Después T1 hace ROLLBACK y el precio vuelve a 100.",
    stem: "¿Qué anomalía ocurrió y qué nivel de aislamiento mínimo la evita?",
    opts: [
      "Lectura fantasma, que se evita con el nivel READ COMMITTED",
      "Lectura sucia, que se evita con el nivel READ COMMITTED",
      "Lectura no repetible, que se evita con READ UNCOMMITTED"
    ],
    ans: 1,
    exp: "LECTURA SUCIA: una transacción lee datos que otra todavía no confirma y que luego se deshacen. READ COMMITTED solo deja leer datos confirmados, así que la evita. La lectura no repetible ocurre cuando el mismo dato cambia entre dos lecturas, y la fantasma cuando aparecen filas nuevas en una misma consulta. READ UNCOMMITTED es el nivel más bajo y sí permite la lectura sucia."
  },
  {
    id: "a3-102", sub: "3.4",
    base: "Un cliente hace un depósito, el sistema responde «operación confirmada» y un segundo después se va la luz en el centro de datos. Al reiniciar, el depósito sigue registrado gracias al registro de transacciones (log).",
    stem: "¿Qué propiedad ACID se cumplió?",
    opts: [
      "Durabilidad",
      "Aislamiento",
      "Consistencia"
    ],
    ans: 0,
    exp: "DURABILIDAD: una vez confirmada (COMMIT), la transacción permanece aunque falle el sistema; el manejador la recupera desde el log. El aislamiento evita que transacciones simultáneas se estorben, y la consistencia, que la base quede en un estado que viole sus reglas."
  },
  {
    id: "a3-103", sub: "3.4",
    base: "Tablas: CLIENTE(id, nombre) y PEDIDO(id, id_cliente, total). Se necesita la lista de clientes que NUNCA han hecho un pedido.",
    stem: "¿Qué consulta da el resultado correcto?",
    opts: [
      "SELECT c.nombre FROM cliente c INNER JOIN pedido p ON c.id = p.id_cliente WHERE p.id IS NULL",
      "SELECT c.nombre FROM cliente c LEFT JOIN pedido p ON c.id = p.id_cliente WHERE p.id IS NULL",
      "SELECT c.nombre FROM cliente c LEFT JOIN pedido p ON c.id = p.id_cliente WHERE p.id > 0"
    ],
    ans: 1,
    exp: "El LEFT JOIN conserva TODOS los clientes; a los que no tienen pedido les pone NULL en las columnas de PEDIDO, y el filtro IS NULL deja solo a esos. Con INNER JOIN solo salen los clientes que sí tienen pedido, así que el filtro no devuelve nada. Filtrar p.id > 0 deja justo a los que sí compraron."
  },
  {
    id: "a3-104", sub: "3.4",
    base: "El administrador ejecuta: GRANT SELECT, INSERT ON ventas TO analista; y más tarde: REVOKE INSERT ON ventas FROM analista;",
    stem: "Estas sentencias pertenecen al sublenguaje…",
    opts: [
      "DDL, porque modifican la estructura de la tabla ventas",
      "DML, porque cambian los datos que contiene la tabla ventas",
      "DCL, porque otorgan y quitan permisos sobre los objetos"
    ],
    ans: 2,
    exp: "DCL (Data Control Language): GRANT y REVOKE controlan los PERMISOS de los usuarios. DDL define estructura (CREATE, ALTER, DROP), DML manipula datos (SELECT, INSERT, UPDATE, DELETE) y TCL controla transacciones (COMMIT, ROLLBACK, SAVEPOINT)."
  },
  {
    id: "a3-105", sub: "3.4",
    base: "Recursos humanos pide que, cada vez que alguien cambie el salario de un empleado, se guarde automáticamente en la tabla BITACORA el salario anterior, el nuevo, el usuario y la fecha, sin depender de la aplicación.",
    stem: "¿Qué objeto de la base de datos resuelve esto?",
    opts: [
      "Un disparador (trigger) AFTER UPDATE sobre la tabla de empleados",
      "Una vista que muestre los salarios junto con la fecha de consulta",
      "Un índice sobre la columna salario para acelerar la auditoría"
    ],
    ans: 0,
    exp: "Un DISPARADOR (trigger) se ejecuta AUTOMÁTICAMENTE ante un evento (INSERT, UPDATE o DELETE) sobre una tabla. Con AFTER UPDATE puede leer el valor anterior y el nuevo y escribir la bitácora, aunque el cambio venga de cualquier aplicación. Una vista solo muestra datos y un índice solo acelera búsquedas."
  },
  {
    id: "a3-106", sub: "3.4",
    base: "Se crea un índice compuesto sobre EMPLEADO(apellido, nombre). Hay tres consultas frecuentes: (1) WHERE apellido = 'Ruiz'; (2) WHERE apellido = 'Ruiz' AND nombre = 'Ana'; (3) WHERE nombre = 'Ana'.",
    stem: "¿Cuáles pueden aprovechar el índice de forma directa?",
    opts: [
      "Las tres, porque el índice contiene ambas columnas",
      "Solo la 2, porque el índice exige usar las dos columnas",
      "La 1 y la 2, porque empiezan por la primera columna"
    ],
    ans: 2,
    exp: "Un índice compuesto (árbol B) se ordena primero por la PRIMERA columna y, dentro de ella, por la segunda, como un directorio por apellido y luego nombre. Sirve para buscar por apellido, o por apellido y nombre (regla del prefijo izquierdo). Buscar solo por nombre es como buscar a todas las «Ana» en un directorio ordenado por apellido: hay que recorrerlo completo."
  },
  {
    id: "a3-107", sub: "3.4",
    base: "En una base distribuida, la tabla EMPLEADO primero se divide por columnas (datos personales y datos de nómina) y después el fragmento de nómina se divide por filas según la región.",
    stem: "¿Qué tipo de fragmentación se aplicó?",
    opts: [
      "Horizontal derivada",
      "Mixta o híbrida",
      "Vertical pura"
    ],
    ans: 1,
    exp: "FRAGMENTACIÓN MIXTA (híbrida): combina la vertical (por columnas) y la horizontal (por filas) sobre la misma tabla. La horizontal derivada fragmenta una tabla según la fragmentación de otra relacionada con ella, y la vertical pura solo separa columnas."
  },
  {
    id: "a3-108", sub: "3.4",
    base: "En un sistema bancario distribuido, la cajera consulta SELECT * FROM cuenta WHERE id = 503 sin saber que esa cuenta está guardada en el servidor de Guadalajara y no en el de la Ciudad de México.",
    stem: "¿Qué propiedad de las bases de datos distribuidas se observa?",
    opts: [
      "Transparencia de localización",
      "Autonomía local de cada sitio",
      "Replicación síncrona de datos"
    ],
    ans: 0,
    exp: "TRANSPARENCIA DE LOCALIZACIÓN: el usuario consulta los datos sin saber en qué sitio están guardados; el sistema distribuido resuelve dónde buscarlos. La autonomía local es la capacidad de cada sitio de operar por su cuenta, y la replicación síncrona trata de mantener copias idénticas, que aquí no se menciona."
  },
  {
    id: "a3-109", sub: "3.4",
    base: "Una empresa hace un respaldo completo cada domingo y, de lunes a sábado, un respaldo que copia todo lo que cambió desde el último respaldo COMPLETO. El jueves falla el disco.",
    stem: "¿Qué tipo de respaldo diario usa y qué necesita para restaurar?",
    opts: [
      "Incremental: el completo del domingo y los de lunes a miércoles",
      "Espejo: solo la copia más reciente, que siempre está al día",
      "Diferencial: el completo del domingo y el respaldo del miércoles"
    ],
    ans: 2,
    exp: "El respaldo DIFERENCIAL copia todo lo que cambió desde el último COMPLETO, así que para restaurar basta el completo y el último diferencial. El INCREMENTAL copia solo lo que cambió desde el último respaldo de cualquier tipo: es más rápido de hacer, pero para restaurar se necesitan el completo y TODOS los incrementales en orden."
  },
  {
    id: "a3-110", sub: "3.4",
    base: "Una tienda guarda sus pedidos en MongoDB y ya no caben en un solo servidor. El equipo reparte los documentos entre varios servidores según el id del cliente, de modo que cada servidor guarda una parte de los pedidos.",
    stem: "Esta técnica se llama…",
    opts: [
      "Replicación maestro-esclavo, porque cada servidor tiene una copia",
      "Sharding, que es una fragmentación horizontal por clave",
      "Normalización, porque divide los pedidos en varias tablas"
    ],
    ans: 1,
    exp: "SHARDING: se reparten los datos entre varios servidores (shards) según una clave (shard key), como el id del cliente. Es una FRAGMENTACIÓN HORIZONTAL: cada servidor tiene distintos documentos, no copias. La replicación guarda los MISMOS datos en varios nodos para disponibilidad, y la normalización trata de eliminar redundancia en el diseño."
  },

  /* ==================== 3.1 LENGUAJES DE DESARROLLO (nuevas, 29 nov) ==================== */
  {
    id: "a3-111", sub: "3.1",
    base: "Un equipo desarrolla el firmware de un sensor con 32 KB de memoria. Necesita controlar exactamente cuándo se reserva y libera memoria y no puede tolerar pausas inesperadas.",
    stem: "¿Qué lenguaje conviene y por qué?",
    opts: [
      "C, porque compila a código nativo y la memoria se maneja a mano",
      "Java, porque su recolector de basura libera la memoria solo",
      "Python, porque su intérprete ocupa poca memoria en el sensor"
    ],
    ans: 0,
    exp: "En sistemas EMBEBIDOS con pocos recursos se usa C (o C++): compila a código máquina eficiente y da control directo de la memoria (malloc/free o memoria estática). El RECOLECTOR DE BASURA de Java puede pausar el programa en momentos impredecibles y requiere una máquina virtual, y el intérprete de Python consume más memoria y CPU que un binario nativo."
  },
  {
    id: "a3-112", sub: "3.1",
    base: "En Java, un programa crea muchos objetos temporales dentro de un ciclo y nunca llama a una función para liberarlos. Aun así, la memoria no crece sin control.",
    stem: "¿Qué mecanismo lo explica?",
    opts: [
      "El compilador elimina los objetos temporales antes de ejecutar",
      "El recolector de basura libera los objetos que ya no se usan",
      "La JVM guarda los objetos en disco cuando se acaba la memoria"
    ],
    ans: 1,
    exp: "El RECOLECTOR DE BASURA (garbage collector) de la JVM detecta los objetos que ya no tienen referencias y libera su memoria automáticamente. Por eso en Java y C# no se libera memoria a mano, a diferencia de C (free) o C++ (delete). El compilador no elimina objetos, y la JVM no los manda al disco."
  },
  {
    id: "a3-113", sub: "3.1",
    base: "try {\n  archivo = abrir(\"datos.txt\");\n  procesar(archivo);\n} catch (IOException e) {\n  registrarError(e);\n} finally {\n  cerrar(archivo);\n}",
    stem: "¿Cuándo se ejecuta el bloque finally?",
    opts: [
      "Solo si procesar() lanza una excepción que el catch atrapa",
      "Solo si el bloque try termina sin lanzar ninguna excepción",
      "Siempre, haya o no excepción, para liberar el recurso"
    ],
    ans: 2,
    exp: "El bloque FINALLY se ejecuta SIEMPRE al salir del try, tanto si hubo excepción como si no. Por eso es el lugar para liberar recursos (cerrar archivos, conexiones). El catch solo se ejecuta cuando ocurre una excepción del tipo indicado."
  },
  {
    id: "a3-114", sub: "3.1",
    base: "Un programa busca un número de cuenta en un arreglo de 1 000 000 de elementos que está ORDENADO. Puede revisar los elementos uno por uno o usar búsqueda binaria.",
    stem: "¿Cuántas comparaciones necesita, como máximo, la búsqueda binaria?",
    opts: [
      "Unas 20, porque divide el arreglo a la mitad en cada paso",
      "Unas 1 000, porque revisa la raíz cuadrada del tamaño total",
      "Unas 500 000, porque en promedio revisa la mitad del arreglo"
    ],
    ans: 0,
    exp: "La BÚSQUEDA BINARIA compara con el elemento central y descarta la mitad en cada paso: O(log n). Como 2^20 ≈ 1 000 000, bastan unas 20 comparaciones. Requiere que el arreglo esté ORDENADO. La búsqueda lineal es O(n): hasta un millón de comparaciones en el peor caso y medio millón en promedio."
  },
  {
    id: "a3-115", sub: "3.1",
    base: "En un sistema de cobros hecho en Java, la suma 0.1 + 0.2 guardada en una variable double da 0.30000000000000004, y algunos estados de cuenta no cuadran por centavos.",
    stem: "¿Cuál es la causa y la solución adecuada?",
    opts: [
      "El double es muy pequeño; conviene cambiarlo por un tipo long",
      "El double usa binario y redondea; conviene usar BigDecimal",
      "La JVM tiene un error de cálculo; conviene redondear al final"
    ],
    ans: 1,
    exp: "Los tipos de PUNTO FLOTANTE (float, double) guardan los números en binario y no pueden representar exactamente valores como 0.1, así que acumulan errores de redondeo. Para dinero se usa un tipo DECIMAL exacto: BigDecimal en Java, decimal en C# o NUMERIC en SQL. No es un error de la JVM, y redondear al final no corrige los errores ya acumulados."
  },
  {
    id: "a3-116", sub: "3.1",
    base: "En Python:\n\nx = -1\nif x > 0:\n    print(\"positivo\")\nprint(\"fin\")",
    stem: "¿Qué imprime y por qué?",
    opts: [
      "«positivo» y «fin», porque las dos líneas están en el programa",
      "Nada, porque falta cerrar el bloque del if con una llave",
      "Solo «fin», porque la sangría marca qué líneas están en el if"
    ],
    ans: 2,
    exp: "En Python la SANGRÍA (indentación) define los bloques; no se usan llaves. print(\"positivo\") está dentro del if y no se ejecuta porque x no es mayor que 0. print(\"fin\") está al nivel del if, fuera del bloque, y se ejecuta siempre."
  },
  {
    id: "a3-117", sub: "3.1",
    base: "En Java:\n\nif (cliente != null && cliente.getSaldo() > 0) {\n   cobrar(cliente);\n}\n\nEn una ejecución, cliente vale null.",
    stem: "¿Qué ocurre al evaluar la condición?",
    opts: [
      "Lanza NullPointerException al llamar a getSaldo()",
      "Da false sin llamar a getSaldo(), por cortocircuito",
      "No compila, porque no se puede comparar un objeto con null"
    ],
    ans: 1,
    exp: "El operador && hace EVALUACIÓN EN CORTOCIRCUITO: si la primera parte es falsa, ya no evalúa la segunda porque el resultado será falso de todos modos. Como cliente es null, nunca se llama a getSaldo() y no hay excepción. Con el operador & (sin cortocircuito) sí se evaluarían ambas partes y fallaría."
  },
  {
    id: "a3-118", sub: "3.1",
    base: "En Java:\n\nint a = 7 / 2;\ndouble b = 7 / 2.0;\nSystem.out.println(a + \" \" + b);",
    stem: "¿Qué imprime el programa?",
    opts: [
      "3 3.5",
      "3.5 3.5",
      "4 3.5"
    ],
    ans: 0,
    exp: "7 / 2 es una DIVISIÓN ENTERA porque ambos operandos son int: el resultado se trunca a 3 (no se redondea a 4). En 7 / 2.0 un operando es double, así que la división es real y da 3.5. Es un error común creer que dividir siempre da decimales."
  },
  {
    id: "a3-119", sub: "3.1",
    base: "En Java:\n\nint[] calificaciones = new int[5];\ncalificaciones[5] = 10;",
    stem: "¿Qué ocurre y en qué momento?",
    opts: [
      "Error de compilación, porque el índice 5 no existe en el arreglo",
      "Se guarda el 10 en la última posición, porque el arreglo tiene 5",
      "Excepción en ejecución, porque los índices válidos van de 0 a 4"
    ],
    ans: 2,
    exp: "Un arreglo de 5 elementos tiene índices de 0 a 4. Java verifica los límites en EJECUCIÓN y lanza ArrayIndexOutOfBoundsException al usar el índice 5. El compilador no detecta este error, y la última posición válida es la 4, no la 5. En C no hay verificación: se escribiría fuera del arreglo y se corrompería la memoria."
  },
  {
    id: "a3-120", sub: "3.1",
    base: "Un reporte en Java arma un texto de 50 000 líneas con resultado = resultado + linea; dentro de un ciclo, y tarda varios minutos.",
    stem: "¿Por qué es lento y qué conviene usar?",
    opts: [
      "Porque el ciclo es infinito; conviene agregar una condición de salida",
      "Porque String es inmutable y crea un objeto nuevo; conviene StringBuilder",
      "Porque el texto es muy largo; conviene guardarlo en un arreglo de char"
    ],
    ans: 1,
    exp: "En Java los String son INMUTABLES: cada concatenación crea un objeto nuevo y copia todo el texto anterior, así que el ciclo hace un trabajo que crece de forma cuadrática. StringBuilder modifica un solo búfer interno y agrega cada línea sin copiar lo anterior. El ciclo sí termina; solo es ineficiente."
  },

  /* ==================== 3.1 LENGUAJES DE DESARROLLO (nuevas, 4 dic) ==================== */
  {
    id: "a3-121", sub: "3.1",
    base: "Un equipo escribe una herramienta en Go y la compila en Windows. Genera un archivo .exe que corre sin instalar nada más. Ahora necesita que también corra en servidores Linux.",
    stem: "¿Qué debe hacer y por qué?",
    opts: [
      "Copiar el mismo .exe, porque Go usa una m\u00e1quina virtual",
      "Compilarlo otra vez para Linux, porque el ejecutable es c\u00f3digo nativo",
      "Instalar un int\u00e9rprete de Go en Linux para leer el c\u00f3digo fuente"
    ],
    ans: 1,
    exp: "Go es un lenguaje COMPILADO a código máquina NATIVO: el ejecutable depende del sistema operativo y del procesador, así que hay que compilarlo para cada plataforma (Go lo facilita con la compilación cruzada). No usa una máquina virtual como Java ni se interpreta línea por línea."
  },
  {
    id: "a3-122", sub: "3.1",
    base: "En Java:\n\nint edad = \"veinte\";",
    stem: "¿Cuándo se detecta el error y por qué?",
    opts: [
      "Al ejecutar, cuando el programa llega a esa l\u00ednea",
      "Nunca, porque Java convierte el texto a n\u00famero solo",
      "Al compilar, porque Java tiene tipado est\u00e1tico"
    ],
    ans: 2,
    exp: "Java tiene TIPADO ESTÁTICO: los tipos se revisan al COMPILAR, y asignar un String a un int es un error de compilación; el programa ni siquiera se genera. En Python, que es dinámico, este tipo de error aparece al ejecutar. Java tampoco convierte texto a número automáticamente."
  },
  {
    id: "a3-123", sub: "3.1",
    base: "En JavaScript:\n\nconsole.log(\"0\" == 0);\nconsole.log(\"0\" === 0);",
    stem: "¿Qué imprime?",
    opts: [
      "true y false",
      "true y true",
      "false y false"
    ],
    ans: 0,
    exp: "El operador == compara CON CONVERSIÓN de tipos (coerción): convierte \"0\" en el número 0, así que da true. El operador === compara SIN conversión: un texto nunca es igual a un número, así que da false. Por eso en JavaScript se recomienda usar ===. Es una consecuencia de su tipado débil."
  },
  {
    id: "a3-124", sub: "3.1",
    base: "En Java:\n\nvoid marcar(int[] datos) { datos[0] = 99; }\n...\nint[] lista = {1, 2, 3};\nmarcar(lista);\nSystem.out.println(lista[0]);",
    stem: "¿Qué imprime?",
    opts: [
      "1, porque Java pasa una copia completa del arreglo",
      "99, porque la funci\u00f3n recibe la referencia al mismo arreglo",
      "Error de compilaci\u00f3n, porque no se puede cambiar un par\u00e1metro"
    ],
    ans: 1,
    exp: "Java pasa todo por valor, pero con un arreglo u objeto lo que se copia es la REFERENCIA: datos y lista apuntan al MISMO arreglo en memoria. Al cambiar datos[0], cambia lista[0]. Imprime 99. Con un int (tipo primitivo) sí se copiaría el valor y el original no cambiaría."
  },
  {
    id: "a3-125", sub: "3.1",
    base: "En Java:\n\nvoid reemplazar(int[] datos) { datos = new int[]{7, 7, 7}; }\n...\nint[] lista = {1, 2, 3};\nreemplazar(lista);\nSystem.out.println(lista[0]);",
    stem: "¿Qué imprime?",
    opts: [
      "7, porque el arreglo se pas\u00f3 por referencia",
      "Error en ejecuci\u00f3n, porque se perdi\u00f3 la referencia",
      "1, porque solo la copia local apunta al arreglo nuevo"
    ],
    ans: 2,
    exp: "La función recibe una COPIA de la referencia. Al hacer datos = new int[]{...}, solo esa copia local apunta a un arreglo nuevo; lista sigue apuntando al original {1, 2, 3}. Imprime 1. Es la trampa clásica: se puede cambiar el CONTENIDO del objeto (datos[0] = 7 sí lo cambiaría), pero no hacer que la variable original apunte a otro."
  },
  {
    id: "a3-126", sub: "3.1",
    base: "En C:\n\nint a = 5;\nint *p = &a;\nint b = *p;\nb = 10;\nprintf(\"%d\", a);",
    stem: "¿Qué imprime?",
    opts: [
      "5, porque b recibi\u00f3 una copia del valor y no la direcci\u00f3n",
      "10, porque b y a comparten la misma memoria a trav\u00e9s de p",
      "Una direcci\u00f3n de memoria, porque p apunta hacia a"
    ],
    ans: 0,
    exp: "p guarda la dirección de a, y *p es el VALOR que hay ahí (5). La línea int b = *p COPIA ese 5 en una variable nueva b. Cambiar b no afecta a a, así que imprime 5. Si se hubiera escrito *p = 10, entonces sí cambiaría a."
  },
  {
    id: "a3-127", sub: "3.1",
    base: "En Java:\n\nvoid procesar() {\n  int total = 0;\n  Cliente c = new Cliente();\n}",
    stem: "¿Dónde se guardan, normalmente, total y el objeto Cliente?",
    opts: [
      "Los dos en el mont\u00edculo (heap), porque est\u00e1n en un m\u00e9todo",
      "total en la pila y el objeto Cliente en el mont\u00edculo (heap)",
      "Los dos en la pila, y se liberan solos al salir del m\u00e9todo"
    ],
    ans: 1,
    exp: "Las variables LOCALES de tipos primitivos (total) y las referencias viven en la PILA y desaparecen al salir del método. Los OBJETOS creados con new viven en el MONTÍCULO (heap); el recolector de basura los libera cuando ya nadie los referencia. La variable c (la referencia) está en la pila, pero el objeto al que apunta está en el heap."
  },
  {
    id: "a3-128", sub: "3.1",
    base: "Para detectar duplicados, un programa compara cada elemento de una lista de n elementos con todos los demás usando dos ciclos anidados.",
    stem: "¿Cuál es su complejidad en el peor caso?",
    opts: [
      "O(n log n)",
      "O(n)",
      "O(n\u00b2)"
    ],
    ans: 2,
    exp: "Dos ciclos ANIDADOS que recorren n elementos cada uno hacen del orden de n × n comparaciones: O(n²). Con una tabla hash se podrían detectar duplicados en O(n) promedio, y ordenando primero la lista, en O(n log n)."
  },
  {
    id: "a3-129", sub: "3.1",
    base: "En Java:\n\nint total = 100;\nint personas = 0;\nint promedio = total / personas;",
    stem: "¿Qué ocurre?",
    opts: [
      "Lanza ArithmeticException al ejecutar esa l\u00ednea",
      "El compilador rechaza el programa por dividir entre cero",
      "promedio toma el valor Infinity y el programa contin\u00faa"
    ],
    ans: 0,
    exp: "La división ENTERA entre cero lanza ArithmeticException en TIEMPO DE EJECUCIÓN; el compilador no la detecta porque el valor de personas se conoce hasta que el programa corre. Solo con tipos de punto flotante (double) el resultado sería Infinity, sin excepción."
  },
  {
    id: "a3-130", sub: "3.1",
    base: "Una empresa desarrollará una app NATIVA para iPhone y quiere usar el lenguaje que Apple promueve oficialmente para sus plataformas.",
    stem: "¿Qué lenguaje debe usar?",
    opts: [
      "Kotlin",
      "Swift",
      "C#"
    ],
    ans: 1,
    exp: "SWIFT es el lenguaje moderno de Apple para iOS, iPadOS y macOS (antes se usaba Objective-C). KOTLIN es el lenguaje que Google recomienda para Android, y C# es el lenguaje principal del ecosistema .NET de Microsoft."
  },

  /* ==================== 3.4 GESTIÓN DE DATOS (nuevas, 4 dic) ==================== */
  {
    id: "a3-131", sub: "3.4",
    base: "La transacción T1 lee el saldo de una cuenta: 100. Mientras tanto, T2 cambia ese saldo a 80 y hace COMMIT. T1, todavía abierta, vuelve a leer el mismo saldo y ahora obtiene 80.",
    stem: "¿Qué anomalía ocurrió y qué nivel de aislamiento mínimo la evita?",
    opts: [
      "Lectura sucia, que se evita con READ COMMITTED",
      "Lectura fantasma, que se evita con READ COMMITTED",
      "Lectura no repetible, que se evita con REPEATABLE READ"
    ],
    ans: 2,
    exp: "LECTURA NO REPETIBLE: dentro de la misma transacción, leer DOS VECES el mismo dato da valores distintos porque otra transacción lo modificó y confirmó en medio. La evita REPEATABLE READ. No es lectura sucia, porque T2 sí había confirmado; ni fantasma, que trata de filas NUEVAS que aparecen en una consulta."
  },
  {
    id: "a3-132", sub: "3.4",
    base: "T1 ejecuta SELECT COUNT(*) FROM pedidos WHERE fecha = hoy y obtiene 10. T2 inserta un pedido nuevo de hoy y confirma. T1 repite la misma consulta y obtiene 11.",
    stem: "¿Qué anomalía es?",
    opts: [
      "Lectura fantasma: aparecieron filas nuevas en la consulta",
      "Lectura sucia: T1 ley\u00f3 datos que no estaban confirmados",
      "Lectura no repetible: cambi\u00f3 el valor de una fila ya le\u00edda"
    ],
    ans: 0,
    exp: "LECTURA FANTASMA: al repetir una consulta con la misma condición aparecen (o desaparecen) FILAS por inserciones o borrados de otra transacción. La evita el nivel SERIALIZABLE. La no repetible es cuando cambia el valor de una fila que ya se leyó, y la sucia, cuando se leen datos no confirmados."
  },
  {
    id: "a3-133", sub: "3.4",
    base: "La tabla CUENTA tiene la regla CHECK (saldo >= 0). Una transacción intenta dejar un saldo en -200 y el manejador la rechaza completa.",
    stem: "¿Qué propiedad ACID se está protegiendo principalmente?",
    opts: [
      "Durabilidad",
      "Consistencia",
      "Aislamiento"
    ],
    ans: 1,
    exp: "CONSISTENCIA: una transacción lleva la base de un estado válido a otro estado válido, respetando todas sus reglas (restricciones CHECK, llaves foráneas, etc.). Si viola una regla, se rechaza. La durabilidad protege lo ya confirmado ante fallas, y el aislamiento evita que transacciones simultáneas se estorben."
  },
  {
    id: "a3-134", sub: "3.4",
    base: "Un administrador necesita eliminar por completo la tabla TEMPORAL_2023: sus datos y también su estructura, para que ya no exista en la base.",
    stem: "¿Qué sentencia usa y a qué sublenguaje pertenece?",
    opts: [
      "DELETE FROM TEMPORAL_2023, del DML",
      "TRUNCATE TABLE TEMPORAL_2023, del DCL",
      "DROP TABLE TEMPORAL_2023, del DDL"
    ],
    ans: 2,
    exp: "DROP TABLE elimina la tabla COMPLETA (estructura y datos) y es DDL, porque cambia la estructura de la base. DELETE (DML) borra filas pero la tabla sigue existiendo, y TRUNCATE vacía todas las filas manteniendo la estructura (se considera DDL, no DCL; el DCL es GRANT y REVOKE)."
  },
  {
    id: "a3-135", sub: "3.4",
    base: "Una empresa hace un respaldo completo cada domingo y, de lunes a sábado, un respaldo que copia solo lo que cambió desde el respaldo del DÍA ANTERIOR. El jueves en la mañana falla el disco.",
    stem: "¿Qué necesita para restaurar hasta el miércoles?",
    opts: [
      "El completo del domingo y solo el respaldo del mi\u00e9rcoles",
      "El completo del domingo y los de lunes, martes y mi\u00e9rcoles",
      "Solo el respaldo del mi\u00e9rcoles, que ya incluye todo"
    ],
    ans: 1,
    exp: "Copiar solo lo que cambió desde el respaldo ANTERIOR (de cualquier tipo) es un respaldo INCREMENTAL. Cada uno tiene solo los cambios de su día, así que para restaurar se necesitan el completo y TODOS los incrementales en orden. Si fuera DIFERENCIAL (cambios desde el último completo), bastarían el completo y el último diferencial."
  },
  {
    id: "a3-136", sub: "3.4",
    base: "Una red social replica sus publicaciones en otro centro de datos. Prefiere que cada publicación se confirme al instante al usuario, aunque si el sitio principal cae se puedan perder los últimos segundos de publicaciones.",
    stem: "¿Qué tipo de replicación eligió?",
    opts: [
      "As\u00edncrona: confirma de inmediato y copia despu\u00e9s",
      "S\u00edncrona: espera a la r\u00e9plica antes de confirmar",
      "Ninguna: un respaldo nocturno cumple el mismo objetivo"
    ],
    ans: 0,
    exp: "La replicación ASÍNCRONA confirma la escritura sin esperar a la réplica: es más rápida, pero si el principal falla se pueden perder los últimos cambios aún no copiados. La SÍNCRONA espera a la réplica (no se pierde nada, pero hay más latencia). Un respaldo nocturno perdería todo el día."
  },
  {
    id: "a3-137", sub: "3.4",
    base: "Durante una falla de red entre dos centros de datos, un sistema bancario distribuido prefiere RECHAZAR las operaciones en el sitio aislado antes que mostrar saldos que podrían estar desactualizados.",
    stem: "Según el teorema CAP, ¿qué eligió y qué sacrificó?",
    opts: [
      "Eligi\u00f3 disponibilidad y sacrific\u00f3 la consistencia",
      "Eligi\u00f3 consistencia y sacrific\u00f3 la disponibilidad",
      "Eligi\u00f3 tolerancia a particiones y sacrific\u00f3 la durabilidad"
    ],
    ans: 1,
    exp: "Ante una partición (P), el sistema debe escoger entre CONSISTENCIA (todos ven el mismo dato) y DISPONIBILIDAD (siempre responde). Al rechazar operaciones para no dar datos viejos, ELIGIÓ CONSISTENCIA y SACRIFICÓ DISPONIBILIDAD (un sistema CP). Si siguiera respondiendo con datos posiblemente viejos, habría elegido disponibilidad. La durabilidad no es parte de CAP."
  },
  {
    id: "a3-138", sub: "3.4",
    base: "En una base distribuida de una empresa, la tabla EMPLEADO se divide: las columnas (id, nombre, puesto) quedan en el sitio de recursos humanos y las columnas (id, salario, cuenta_bancaria) en el sitio de nómina.",
    stem: "¿Qué tipo de fragmentación es?",
    opts: [
      "Horizontal, porque cada sitio tiene distintos empleados",
      "Mixta, porque se combinan filas y columnas a la vez",
      "Vertical, porque cada sitio guarda distintas columnas"
    ],
    ans: 2,
    exp: "FRAGMENTACIÓN VERTICAL: se reparten las COLUMNAS, repitiendo la llave (id) en cada fragmento para poder reconstruir la tabla con un JOIN. La HORIZONTAL reparte FILAS (por ejemplo, empleados de cada región), y la mixta aplica las dos. Aquí todos los empleados están en ambos sitios, con distintas columnas."
  },
  {
    id: "a3-139", sub: "3.4",
    base: "Una tienda quiere recomendar: «clientes que compraron este producto también compraron…», recorriendo relaciones cliente-producto de varios saltos en tiempo real.",
    stem: "¿Qué base de datos NoSQL se ajusta mejor?",
    opts: [
      "Orientada a grafos, porque recorre relaciones de varios niveles",
      "Clave-valor, porque cada producto tiene un identificador \u00fanico",
      "Columnar, porque guarda millones de ventas por columnas"
    ],
    ans: 0,
    exp: "Las bases ORIENTADAS A GRAFOS (como Neo4j) guardan nodos (clientes, productos) y relaciones explícitas (compró), y recorren caminos de varios saltos sin JOIN costosos: ideales para recomendaciones y redes. La clave-valor solo busca por llave y la columnar sirve para agregar grandes volúmenes de datos."
  }
];
