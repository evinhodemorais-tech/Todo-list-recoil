import React, { useState } from 'react'
import { useSetRecoilState } from 'recoil'
import { todosAtom, todoFilterAtom } from '../atoms/todoAtoms'

export default function TodoForm() {
  const [text, setText] = useState('')
  const setTodos = useSetRecoilState(todosAtom)
  const setFilter = useSetRecoilState(todoFilterAtom)

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    const newTodo = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      text: trimmed,
      completed: false
    }

    setTodos(prev => [newTodo, ...prev])
    setText('')
    setFilter('all') 
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Digite uma nova tarefa..."
        style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ddd' }}
      />
      <button type="submit" style={{ padding: '10px 14px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff' }}>
        Adicionar
      </button>
    </form>
  )
}
