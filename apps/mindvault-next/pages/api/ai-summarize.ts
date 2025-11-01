import type { NextApiRequest, NextApiResponse } from 'next'
import { summarizeNote } from '@mindvault/common/src/ai-stub'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const note = JSON.parse(req.body)
  const summary = await summarizeNote(note)
  res.json({ summary })
}
