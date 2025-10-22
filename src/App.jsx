import React from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

export default function App() {
  return (
    <div className="app-wrap" style={{
      fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#fff',
      padding: '24px'
    }}>
      <div style={{ width: 480, background: '#fff', borderRadius: 12, padding: 20, boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}>
        <h1 style={{ margin: 0, marginBottom: 12, fontSize: 22 }}>To‑do List (Recoil)</h1>
        <p style={{ marginTop: 0, marginBottom: 16, color: '#555' }}>Adicionar, marcar, remover e filtrar tarefas com Recoil.</p>
        <TodoForm />
        <TodoList />
      </div>
    </div>
  )
}
