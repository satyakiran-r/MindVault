import type { NextApiRequest, NextApiResponse } from 'next'

// Server-side GitHub OAuth token exchange
type TokenResponse = {
  access_token?: string
  token_type?: string
  scope?: string
  error?: string
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // This endpoint exchanges a GitHub OAuth code for an access token.
  // Usage: POST { code } or GET ?code=...
  const code = (req.method === 'POST') ? (req.body && JSON.parse(req.body)?.code) : req.query.code

  if (!code) return res.status(400).json({ error: 'Missing code' })

  const client_id = process.env.GITHUB_CLIENT_ID
  const client_secret = process.env.GITHUB_CLIENT_SECRET
  if (!client_id || !client_secret) {
    return res.status(500).json({ error: 'Server not configured: GITHUB_CLIENT_ID/SECRET missing' })
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id, client_secret, code })
    })
    const tokenJson = await tokenRes.json()
    // tokenJson may contain access_token, scope, token_type
    const data: TokenResponse = await tokenRes.json()
    if (data.error) return res.status(400).json(data)

    // Optionally fetch user info to verify token
    if (data.access_token) {
      const userRes = await fetch('https://api.github.com/user', {
        headers: { Authorization: `token ${data.access_token}` }
      })
      const user = await userRes.json()
      return res.json({ token: data, user })
    }

    return res.json(data)
  } catch (err: any) {
    console.error('OAuth exchange error', err)
    return res.status(500).json({ error: String(err) })
  }
}
