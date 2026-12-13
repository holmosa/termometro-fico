/* =====================================================================
   TERMÓMETRO SISTÉMICO DEL EQUIPO · Textos editables
   Puedes cambiar cualquier texto de este archivo sin tocar el resto.
   Importante: NO cambies el orden ni la cantidad de afirmaciones
   (16, cuatro por principio) ni la letra "p" de cada una.
   ===================================================================== */

window.CONTENIDO = {

  escala: {
    pregunta: "¿Qué tan bien trabajamos juntos en este equipo?",
    cero: "Nada bien, deberíamos hacer todo de otra forma",
    diez: "Muy bien, no imagino cómo podría ser mejor"
  },

  /* p = principio: P Pertenencia · O Orden · I Intercambio · R Propósito
     Se muestran mezcladas y sin el nombre del principio. */
  afirmaciones: [
    { p: "P", t: "Hay personas que quedan fuera de las conversaciones o decisiones importantes." },
    { p: "P", t: "Hay alguien que se fue, o un hecho del pasado (despidos, una reestructuración, un fracaso), del que se habla poco o con incomodidad." },
    { p: "P", t: "Quien llega nuevo tarda en encontrar su lugar, o se lo compara con quien estaba antes." },
    { p: "P", t: "No está del todo claro quién es parte de este equipo y quién no." },
    { p: "O", t: "A veces no está claro quién decide qué, y las decisiones se toman en conversaciones de pasillo." },
    { p: "O", t: "Hay personas que actúan por encima de su rol, decidiendo lo que le toca a otro, o por debajo, sin ejercer lo que les toca." },
    { p: "O", t: "La experiencia de quienes llegaron antes no se reconoce, o quienes llegaron antes no dejan espacio a lo nuevo." },
    { p: "O", t: "Quien lidera no termina de ocupar su lugar, o alguien del equipo lo ocupa por él." },
    { p: "I", t: "Hay personas que sostienen más de lo que reciben, y eso casi no se nombra." },
    { p: "I", t: "Cuando alguien hace un esfuerzo extra, el reconocimiento no llega." },
    { p: "I", t: "Hay deudas pendientes entre personas o áreas (favores, culpas, reproches) que siguen pesando." },
    { p: "I", t: "Este equipo da a la organización mucho más de lo que recibe de ella." },
    { p: "R", t: "Si cada uno explicara para qué existe este equipo, diríamos cosas distintas." },
    { p: "R", t: "Las urgencias del día a día nos alejan de aquello para lo que estamos." },
    { p: "R", t: "Hay personas que no saben bien qué aporta su trabajo al conjunto." },
    { p: "R", t: "Lo que este equipo persigue no termina de conectarse con lo que la organización necesita de él." }
  ],

  /* Orden en que se presentan (mezcladas). Índices de la lista de arriba. */
  ordenPresentacion: [0, 5, 9, 13, 3, 6, 10, 14, 2, 7, 11, 15, 1, 4, 8, 12],

  escalaAfirmaciones: { cero: "No se parece a mi equipo", diez: "Se parece mucho" },

  recurso: {
    pregunta: "¿Qué es hoy una fortaleza de este equipo?",
    ayuda: "Elige la frase que más se parece a tu equipo hoy.",
    opciones: {
      P: "Aquí cada persona tiene su lugar y nadie queda afuera.",
      O: "Está claro quién decide qué, y se respeta a quienes llegaron antes.",
      I: "Lo que cada uno aporta se ve y se reconoce.",
      R: "Sabemos para qué existe este equipo."
    }
  },

  paso: {
    pregunta: "¿Qué significaría para ti un punto más en la escala?",
    ayuda: "Descríbelo de forma concreta: ¿qué veríamos o haríamos distinto? (opcional)"
  },

  principios: {
    P: {
      nombre: "Pertenencia",
      corto: "¿Quién tiene un lugar?",
      porque: "Todo sistema necesita que cada miembro tenga un lugar reconocido, incluidos quienes ya no están y los hechos difíciles del pasado. Cuando alguien o algo queda excluido, el sistema podría intentar «recordarlo»: repeticiones, personas que no terminan de integrarse o un malestar que nadie sabe explicar.",
      cuidado: "Quien llega es recibido y quien se va es despedido. Se puede nombrar lo que pasó, también lo difícil. Nadie queda afuera de lo que le corresponde saber.",
      mirar: "¿Quién o qué no tiene hoy un lugar reconocido en este equipo? ¿De qué o de quién se habla poco?",
      entender: "¿Qué se evita al no nombrarlo? ¿Qué protege que siga afuera?",
      elegir: "¿Qué gesto pequeño le daría un lugar? ¿En qué lo notaríamos?",
      miParte: "¿A quién o a qué dejo yo afuera, aunque sea sin querer?"
    },
    O: {
      nombre: "Orden",
      corto: "¿Quién ocupa qué lugar?",
      porque: "Cuando cada uno ocupa su lugar y se reconoce quién llegó antes y quién decide qué, la energía se va a la tarea. Cuando eso no está claro, podrían aparecer decisiones que se discuten una y otra vez, o personas cargando con lo que no les toca.",
      cuidado: "Sabemos quién decide qué. Quien llega honra lo que encontró, y quien estaba le hace lugar a lo nuevo.",
      mirar: "¿Quién decide qué hoy, en los hechos y no en el organigrama?",
      entender: "¿Qué protege que esto siga así? ¿Qué se evita?",
      elegir: "¿Qué cambio pequeño ayudaría a que cada uno esté más en su lugar? ¿En qué lo notaríamos?",
      miParte: "¿En qué momentos ocupo un lugar que no me toca, o dejo vacío el mío?"
    },
    I: {
      nombre: "Intercambio",
      corto: "¿Hay equilibrio entre dar y tomar?",
      porque: "Los vínculos de trabajo se sostienen en un equilibrio entre dar y tomar. Cuando alguien da mucho más de lo que recibe, o se toma sin reconocer, podrían aparecer desgaste, resentimiento silencioso o personas que se retiran.",
      cuidado: "Lo que cada uno aporta se ve y se agradece. Se puede pedir y se puede decir que no. Las deudas se nombran y se saldan.",
      mirar: "¿Dónde se da de más y dónde se toma de más? ¿Qué aportes no se ven?",
      entender: "¿Qué se sostiene mientras alguien da de más? ¿Qué evitamos al no nombrarlo?",
      elegir: "¿Qué reconocimiento o qué pedido hace falta? ¿Cuándo y cómo lo haríamos?",
      miParte: "¿Dónde doy esperando algo a cambio, o tomo sin agradecer?"
    },
    R: {
      nombre: "Propósito",
      corto: "¿Para qué estamos?",
      porque: "Un equipo existe para algo que lo trasciende. Cuando ese para qué es claro y compartido, ordena prioridades y da sentido al esfuerzo. Cuando cada uno tiene una versión distinta, la energía podría dispersarse en urgencias o en discusiones que en el fondo son sobre el sentido.",
      cuidado: "Podemos decir en pocas palabras para qué existimos, y cada uno ve cómo su trabajo contribuye.",
      mirar: "¿Para qué existe este equipo, según cada uno? ¿Dónde coincidimos y dónde no?",
      entender: "¿Qué nos aleja de ese para qué? ¿Qué se gana quedándose en la urgencia?",
      elegir: "¿Qué decisión de esta semana tomaríamos distinto si lo tuviéramos presente?",
      miParte: "¿Cómo conecta mi trabajo con el para qué del equipo? ¿Lo sé decir?"
    }
  },

  reconocer: "¿Qué ya pasó, o qué ya se decidió, que todavía no terminamos de aceptar?",

  puente: "¿Cómo puede ayudarnos con esta tensión lo que hoy es nuestra fortaleza?",

  integrar: [
    "¿Qué paso pequeño elegimos como equipo?",
    "¿En qué señal notaremos que empezamos?",
    "¿Cuándo volvemos a medir?"
  ],

  aviso: "Lo que muestra el termómetro son hipótesis para conversar, no un diagnóstico. La diferencia entre miradas también es información.",

  creditos: "Principios sistémicos aplicados a equipos según Jan Jacob Stam · Escala de posicionamiento del Toolbox Equipo (E. Ferrari, SySt®) · Acompañamiento con el Método CRECI (F.I.C.O.)"
};
