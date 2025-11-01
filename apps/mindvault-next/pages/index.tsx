import React, { useState } from 'react'
import type { NextPage } from 'next'
import type { Note } from '@mindvault/common/src/types'

const Home: NextPage = () => {
  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  async function summarize(note: Note){
    const res = await fetch('/api/ai-summarize', { method: 'POST', body: JSON.stringify(note) })
    const json = await res.json()
    alert(json.summary)
  }

  function add(){
    setNotes(prev=>[...prev, { id: String(Date.now()), title, content }])
    setTitle(''); setContent('')
  }

  return (
    <div style={{padding:20}}>
      <h1>MindVault (Next)</h1>
      <div>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <br />
        <textarea placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
        <br />
        <button onClick={add}>Add</button>
      </div>
      <hr />
      {notes.map(n => (
        <div key={n.id} style={{border:'1px solid #ddd', padding:10, marginBottom:8}}>
          <h3>{n.title}</h3>
          <p>{n.content}</p>
          <button onClick={()=>summarize(n)}>Summarize</button>
        </div>
      ))}
    </div>
  )
}

export default Home
