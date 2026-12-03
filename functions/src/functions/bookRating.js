const { app } = require('@azure/functions')

// URL de l'API json-server (App Service) qui contient les commentaires.
// En local : http://localhost:3000 ; sur Azure : https://<app-service>/api
const API_BASE_URL = process.env.API_BASE_URL

/**
 * GET /api/rating/{id}
 * Calcule la note moyenne d'un ouvrage à partir de ses commentaires.
 * Réponse : { ouvrageId, moyenne, nbAvis }  (moyenne = null s'il n'y a aucun avis)
 */
app.http('bookRating', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'rating/{id}',
  handler: async (request, context) => {
    const id = Number(request.params.id)
    if (!Number.isInteger(id) || id <= 0) {
      return { status: 400, jsonBody: { erreur: "L'id de l'ouvrage doit être un entier positif." } }
    }

    if (!API_BASE_URL) {
      context.error('Variable API_BASE_URL manquante')
      return { status: 500, jsonBody: { erreur: 'Configuration serveur incomplète.' } }
    }

    let commentaires
    try {
      const res = await fetch(`${API_BASE_URL}/commentaires?ouvrageId=${id}`)
      if (!res.ok) throw new Error(`API a répondu ${res.status}`)
      commentaires = await res.json()
    } catch (err) {
      context.error(`Impossible de récupérer les commentaires : ${err.message}`)
      return { status: 502, jsonBody: { erreur: 'API des commentaires indisponible.' } }
    }

    const notes = commentaires.map((c) => Number(c.rating)).filter((n) => Number.isFinite(n))
    const moyenne =
      notes.length > 0
        ? Math.round((notes.reduce((somme, n) => somme + n, 0) / notes.length) * 10) / 10
        : null

    context.log(`Ouvrage ${id} : ${notes.length} avis, moyenne ${moyenne}`)
    return { jsonBody: { ouvrageId: id, moyenne, nbAvis: notes.length } }
  },
})
