import React from 'react'
import { useRecoilState, useRecoilValue } from 'recoil'
import { todosAtom, todoFilterAtom } from '../atoms/todoAtoms'
import { filteredTodosSelector, todosCountSelector } from '../selectors/todoSelectors'
import TodoItem from './TodoItem'

export default function TodoList() {
  const todos = useRecoilValue(filteredTodosSelector)
  const counts = useRecoilValue(todosCountSelector)
  const [filter, setFilter] = useRecoilState(todoFilterAtom)
  const [, setTodos] = useRecoilState(todosAtom)

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setFilter('all')} style={filter === 'all' ? activeBtnStyle : btnStyle}>Todas</button>
          <button onClick={() => setFilter('pending')} style={filter === 'pending' ? activeBtnStyle : btnStyle}>Pendentes</button>
          <button onClick={() => setFilter('completed')} style={filter === 'completed' ? activeBtnStyle : btnStyle}>Concluídas</button>
        </div>
        <div style={{ marginLeft: 'auto', color: '#555', fontSize: 13 }}>
          {counts.total} total · {counts.pending} pendentes · {counts.completed} concluídas
        </div>
      </div>

      <div>
        {todos.length === 0 ? (
          <p style={{ color: '#666' }}>Nenhuma tarefa encontrada.</p>
        ) : (
          <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {todos.map(todo => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
        <button onClick={clearCompleted} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>Remover concluídas</button>
        <button onClick={() => setTodos([])} style={{ background: 'transparent', border: 'none', color: '#999', cursor: 'pointer' }}>Remover todas</button>
      </div>
    </div>
  )
}

const btnStyle = {
  padding: '8px 10px',
  borderRadius: 8,
  border: '1px solid #e5e7eb',
  background: '#fff',
  cursor: 'pointer'
}
const activeBtnStyle = {
  ...btnStyle,
  background: '#2563eb',
  color: '#fff',
  border: '1px solid #2563eb'
}
