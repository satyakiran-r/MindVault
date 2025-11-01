import React, { useState } from 'react'
import { Note } from '@mindvault/common/src/types'

export default function App(){
  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  function add(){
    setNotes(prev => [...prev, { id: String(Date.now()), title, content }])
    setTitle(''); setContent('')
  }

  return (
    <div style={{padding:20}}>
      <h1>MindVault (Vite)</h1>
      <div>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <br />
        <textarea placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
        <br />
        <button onClick={add}>Add</button>
      </div>
      <hr />
      <ul>
        {notes.map(n=> <li key={n.id}><strong>{n.title}</strong><p>{n.content}</p></li>)}
      </ul>
    </div>
  )
}
