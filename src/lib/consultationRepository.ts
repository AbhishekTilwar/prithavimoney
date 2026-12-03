export interface ConsultationSubmission {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

function firestoreValue(value: string) {
  return { stringValue: value }
}

/**
 * Persists a consultation through Firestore's REST API when the deployment
 * provides its Firebase project settings. The response is checked by the
 * caller, so a failed request never appears as a successful enquiry.
 */
export async function submitConsultation(data: ConsultationSubmission): Promise<void> {
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY

  if (!projectId) {
    throw new Error('Consultation submission is not configured.')
  }

  const query = apiKey ? `?key=${encodeURIComponent(apiKey)}` : ''
  const response = await fetch(
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/consultations${query}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          name: firestoreValue(data.name),
          phone: firestoreValue(data.phone),
          email: firestoreValue(data.email),
          service: firestoreValue(data.service),
          message: firestoreValue(data.message),
          submittedAt: { timestampValue: new Date().toISOString() },
        },
      }),
    },
  )

  if (!response.ok) throw new Error('Consultation could not be submitted.')
}
