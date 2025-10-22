import React from 'react'
import { useSetRecoilState } from 'recoil'
import { todosAtom } from '../atoms/todoAtoms'

export default function TodoItem({ todo }) {
  const setTodos = useSetRecoilState(todosAtom)

  function toggle() {
    setTodos(prev => prev.map(t => t.id === todo.id ? { ...t, completed: !t.completed } : t))
  }

  function remove() {
    setTodos(prev => prev.filter(t => t.id !== todo.id))
  }

  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 10, borderRadius: 8, border: '1px solid #f0f0f0' }}>
      <button onClick={toggle} aria-label={todo.completed ? 'Marcar como pendente' : 'Marcar como concluído'} style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid #ddd', background: todo.completed ? '#34d399' : '#fff', cursor: 'pointer' }}>
        {todo.completed ? '✓' : ''}
      </button>

      <div style={{ flex: 1 }}>
        <div style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#6b7280' : '#111' }}>{todo.text}</div>
      </div>

      <button onClick={remove} aria-label="Remover tarefa" style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#ef4444' }}>Remover</button>
    </li>
  )
}
