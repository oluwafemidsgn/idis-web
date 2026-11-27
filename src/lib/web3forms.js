/**
 * Web3Forms (web3forms.com) emails each submission to the inbox linked to the
 * access key. The key is public by design — it only lets people send to that
 * inbox — and the free plan requires requests to come from the browser.
 */
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'fe6005ea-343b-4649-8511-b90252a0f7be'

/** Sends `data` (FormData) plus `extra` fields; throws with Web3Forms' message on failure. */
export async function sendToWeb3Forms(data, extra = {}) {
  data.append('access_key', WEB3FORMS_KEY)
  for (const [k, v] of Object.entries(extra)) data.append(k, v)
  const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || json.success === false) throw new Error(json.message || 'The message could not be sent.')
  return json
}
