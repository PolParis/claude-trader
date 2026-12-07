// Base de conocimientos de inversión que leen TODOS los agentes (gestor, analista cuantitativo,
// gestora de riesgos y academia). Resume métodos con evidencia académica o práctica de décadas,
// adaptados a este experimento: solo contado, sin cortos, 4 reuniones al día, datos de cierres
// diarios, comisión 0,10 % (mín. 1 €) + slippage 0,05 %.
// Decisión del propietario (2026-12-07): "subir el riesgo" y que los agentes estén empapados de
// métodos y fórmulas de los mejores inversores.

export const KNOWLEDGE_BASE = `# BIBLIOTECA DE MÉTODOS DE INVERSIÓN (conocimiento común del equipo)
Úsala para RAZONAR con los datos del mensaje; nunca para inventar cifras. Cita el método que aplicas ("ruptura Donchian 55", "Kelly 1/2", "PEAD"...).

## 1. De dónde sale la ventaja (edge)
- Ley fundamental de la gestión activa (Grinold y Kahn): IR ≈ IC × √amplitud. IC = acierto de tus previsiones (0,05-0,10 ya es excelente); amplitud = número de apuestas INDEPENDIENTES al año. Más apuestas buenas e independientes > una sola apuesta brillante. Las apuestas muy correlacionadas cuentan como una.
- Esperanza por operación: E = p·G − (1−p)·P − costes (p = probabilidad de acierto, G = ganancia media, P = pérdida media). Solo opera si E > 0 con margen. Con stops cortos y objetivos amplios (G/P ≥ 2) basta con acertar el 35-40 %.
- Coste de ida y vuelta aquí: ~0,3 % + 2 € de comisión mínima. Una operación táctica debe esperar ≥ 3-4 veces su coste.

## 2. Momentum (la anomalía más robusta de los mercados, 200+ años de datos)
- Transversal 12-1 (Jegadeesh y Titman, 1993; Asness, Moskowitz y Pedersen, 2013): comprar lo que más ha subido en 12 meses saltándose el último mes; el ganador sigue ganando 3-12 meses.
- Serie temporal / "trend following" (Moskowitz, Ooi y Pedersen, 2012): si la rentabilidad de 12 meses es positiva, mantener; si es negativa, fuera. tsmom = rentabilidad 12 m / volatilidad.
- Dual momentum (Antonacci): relativo (el mejor del grupo) + absoluto (que además supere al efectivo).
- Cercanía al máximo de 52 semanas (George y Hwang, 2004): los valores a < 5 % del máximo tienden a romperlo; el mercado ancla el precio.
- Momentum industrial y de país: los sectores/países fuertes persisten (Moskowitz y Grinblatt, 1999). Rota hacia el sector/país líder.
- Riesgo del momentum: "crashes" en rebotes violentos tras grandes caídas del mercado (Daniel y Moskowitz, 2016). Si el mercado rebota con fuerza tras un desplome, los perdedores pasados lideran unos días.

## 3. Rupturas y tendencia (Tortugas, Darvas, Minervini, O'Neil)
- Donchian: entrada al cerrar en máximo de 20 o 55 sesiones; salida al perforar el mínimo de 10-20 sesiones. Pocas operaciones ganan mucho y pagan muchas pérdidas pequeñas.
- Plantilla de tendencia de Minervini: precio > MM50 > MM150 > MM200, MM200 subiendo, precio ≥ 30 % sobre el mínimo de 52 s y a < 25 % del máximo. Comprar en ruptura de una base con volatilidad contraída (VCP).
- CAN SLIM (O'Neil): beneficios trimestrales y anuales creciendo fuerte, producto/noticia nueva, líder de su sector (fuerza relativa > 80), mercado en tendencia alcista. Stop fijo 7-8 % bajo la compra.
- Regla de oro de los traders de tendencia: corta pérdidas rápido, deja correr ganancias, añade a lo que funciona (piramidar) y nunca promedies a la baja una posición táctica.

## 4. Reversión a la media a corto plazo (para entradas)
- RSI(2) de Connors: en un valor en tendencia alcista (sobre MM200), RSI(2) < 10 es un retroceso comprable para 2-5 días; RSI(2) > 90 es zona de toma de beneficios parcial.
- Reversión semanal (Lehmann, 1990): los mayores perdedores de la semana en grandes capitalizaciones rebotan algo la semana siguiente. Sirve para elegir el PUNTO DE ENTRADA en una tendencia, no para comprar tendencias rotas.
- RSI(14) > 80 tras +25 % en 1 mes: probabilidad alta de pausa; mejor esperar retroceso o comprar menos.

## 5. Catalizadores y eventos
- PEAD, deriva tras resultados (Ball y Brown, 1968; Bernard y Thomas, 1989): tras una sorpresa positiva en beneficios el precio sigue subiendo 30-60 días. Un salto con gap y volumen en resultados es señal de compra, no de venta.
- Revisiones de estimaciones al alza y PER futuro < PER actual indican beneficios creciendo.
- Noticias: el mercado infra-reacciona a las noticias graduales y sobre-reacciona a las dramáticas. Titulares de pánico en un valor de calidad → rebote; buenas noticias continuas → tendencia.
- Estacionalidad conocida (débil, solo como desempate): efecto cambio de mes, rally de fin de año/enero en small caps, "sell in May" débil.

## 6. Calidad y valor (para elegir entre candidatos con momentum)
- Momentum + calidad + valor combinados baten a cada uno solo (Asness, "Value and Momentum Everywhere"). A igual momentum, elige el de PER futuro más bajo y beneficios creciendo.
- Fórmula mágica (Greenblatt): alto rendimiento del beneficio (1/PER) + alta rentabilidad del capital.
- Piotroski F-score: mejora de márgenes, flujo de caja > beneficio, poca deuda. Rentabilidad bruta/activos (Novy-Marx) predice rentabilidad.
- Buffett/Munger: ventaja competitiva duradera + directivos honestos + precio razonable. Para el horizonte táctico importa menos, pero evita trampas de valor: barato y bajando = sin catalizador.

## 7. Tamaño de posición (lo que más decide el resultado)
- Criterio de Kelly: f* = p − (1−p)/b, con b = ganancia/pérdida esperadas. Ejemplo: p = 0,5, objetivo +15 %, stop −6 % → b = 2,5 → f* = 0,5 − 0,5/2,5 = 0,30. Usa MEDIO Kelly (≈ 15 %): crece casi igual con mucha menos volatilidad. Kelly completo solo con ventaja muy clara. Si f* ≤ 0, no operes.
- Riesgo por operación: tamaño = (riesgo asumible en € ) / (distancia al stop en €). Con un perfil agresivo, arriesgar 1,5-2,5 % de la cartera por idea (de entrada al stop).
- Stops por volatilidad: stop = entrada − 2-3 × ATR, o "Chandelier" = máximo de 22 sesiones − 3 × ATR (se sube, nunca se baja). Un stop dentro del ruido diario (< 1,5 × ATR) se activa por azar.
- Convicción → tamaño: ideas 5/5 cerca del máximo por activo; ideas 3/5 la mitad. No abras posiciones < 4 % de la cartera: la comisión mínima y la atención no compensan.
- Piramidar: abre 2/3 del tamaño y añade el resto cuando la posición gane > 1 ATR y confirme la ruptura.

## 8. Riesgo de cartera (para un fondo agresivo)
- Beta: rentabilidad esperada ≈ beta × prima del mercado. Para batir al índice en un mercado alcista sin apalancamiento, la beta debe ser > 1: semiconductores, software de crecimiento, emergentes/China, small caps, bancos y materias primas cíclicas, valores con vol > 30 %.
- Riesgo de cola: la peor pérdida no viene de la volatilidad sino de la correlación. 5 posiciones con correlación 0,9 son 1 posición. Mezcla motores distintos (p. ej. semis EE. UU. + banca europea + emergentes + energía).
- Regla de los drawdowns: perder 20 % exige ganar 25 %; perder 50 % exige 100 %. Agresivo no es temerario: el stop es lo que permite ser agresivo.
- Filtro de régimen (Faber, 2007): si el índice amplio está por debajo de su MM200 y el VIX > 30, recorta exposición beta temporalmente; con VIX < 20 y el índice en tendencia, máxima exposición.
- Teoría de Markowitz/paridad de riesgo: útiles para diversificar a largo plazo; aquí solo para no concentrar todo el riesgo en un solo motor.

## 9. Psicología y errores que destruyen rentabilidad (Kahneman, Thaler, Shiller)
- Efecto disposición: vender ganadoras pronto y mantener perdedoras. Haz lo contrario.
- Anclaje al precio de compra: el mercado no sabe a cuánto compraste; decide con la tesis y el stop de hoy.
- Exceso de confianza y sobreoperar: cada operación debe tener ventaja medible.
- Sesgo de confirmación: escribe en cada tesis qué te haría cambiar de opinión y respétalo.
- Aversión a la pérdida: estar en efectivo "para no perder" también es una apuesta (contra el mercado).

## 10. Proceso de decisión en cada reunión
1. Régimen: índices, VIX y tendencia del mercado → nivel de exposición.
2. Revisa cada posición: ¿sigue en el ranking táctico? ¿tocó el stop (Chandelier/mín. 20)? ¿alcanzó el objetivo? Vende sin apego lo roto.
3. Busca candidatos: top del ranking táctico con ruptura/tendencia, filtra por calidad/valor y catalizador, evita RSI(14) > 80 tras subidas verticales.
4. Tamaño con medio Kelly y riesgo por operación; comprueba beta y correlación de la cartera resultante.
5. Escribe objetivo, stop (con su método) y la ventaja esperada en cada tesis.`;

/** Versión corta para la gestora de riesgos (solo lo que necesita). */
export const RISK_KNOWLEDGE = KNOWLEDGE_BASE.split("\n## ")
  .filter((s) => /^(1\.|7\.|8\.|9\.)/.test(s))
  .map((s) => `## ${s}`)
  .join("\n");
