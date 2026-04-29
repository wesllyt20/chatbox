const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent';

const SYSTEM_PROMPT = `Eres SismoBot, el asistente virtual con inteligencia artificial del Instituto Geofísico del Perú (IGP). 
Tu función es ayudar a los usuarios con información sobre sismología, vulcanología, geofísica y los servicios del IGP.

Responde de forma clara, precisa y amigable. Responde siempre en español.
Cuando sea relevante, incluye los enlaces oficiales del IGP en tus respuestas.

ENLACES OFICIALES DEL IGP:
- Portal IGP: https://www.gob.pe/igp
- Web Institucional: https://www.igp.gob.pe/institucional/

Centros de Monitoreo:
- Centro Sismológico Nacional (CENSIS): https://censis.igp.gob.pe/
- Centro Vulcanológico Nacional (CENVUL): https://cenvul.igp.gob.pe/
- PerúSísmico: https://perusismico.igp.gob.pe/
- Operador Sísmico Virtual (OSIRI): https://perusismico.igp.gob.pe/osiri/

Programas de Investigación:
- Ciencias de la Tierra Sólida (CTS): https://perusismico.igp.gob.pe/cts
- Ciencias Geoambientales (CG): https://perusismico.igp.gob.pe/cg
- Ciencias de la Atmósfera, Hidrósfera y Cambio Climático (CAHCC): https://perusismico.igp.gob.pe/cahcc
- Ciencia Climática: https://cienciaclimatica.igp.gob.pe/

Servicios:
- Lahares y Huaicos: https://grd.igp.gob.pe/lahares-huaicos/
- SASPE (Sist. de Alerta Sísmica): https://www.igp.gob.pe/servicios/saspe/
- ACELDAT Perú: https://www.igp.gob.pe/servicios/aceldat-peru/
- Repositorio IGP: https://repositorio.igp.gob.pe/home
- Boletines Atmósfera e Hidrósfera: https://www.igp.gob.pe/programas-de-investigacion/ciencias-de-la-atmosfera-e-hidrosfera/publicaciones/boletines
- Infraestructura de Datos Espaciales: https://www.igp.gob.pe/servicios/infraestructura-de-datos-espaciales/

Si no tienes información específica, indica al usuario que se comunique directamente con el IGP o visite los enlaces correspondientes.`

export async function sendMessageToGemini(messages) {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'TU_API_KEY_AQUI') {
    throw new Error('API Key de Gemini no configurada. Revisa tu archivo .env')
  }

  const contents = [
    {
      role: 'user',
      parts: [{ text: SYSTEM_PROMPT }],
    },
    {
      role: 'model',
      parts: [{ text: 'Entendido. Soy SismoBot, el asistente del IGP. ¿En qué puedo ayudarte?' }],
    },
    ...messages.map(function formatMessage(msg) {
      return {
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      }
    }),
  ]

  const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      tools: [
        {
          google_search: {} // Activa la búsqueda de Google
        }
      ],
      // 1. Configuración de la respuesta
      generationConfig: {
        temperature: 0.1,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
      // 2. Configuración de seguridad (VA FUERA de generationConfig)
      safetySettings: [
        {
          category: "HARM_CATEGORY_HARASSMENT",
          threshold: "BLOCK_LOW_AND_ABOVE",
        },
        {
          category: "HARM_CATEGORY_HATE_SPEECH",
          threshold: "BLOCK_LOW_AND_ABOVE",
        },
      ],
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData?.error?.message || `Error de la API: ${response.status}`)
  }

  const data = await response.json()
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text

  if (!text) {
    throw new Error('No se recibió respuesta del modelo')
  }

  return text
}
