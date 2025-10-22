import { selector } from 'recoil'
import { todosAtom, todoFilterAtom } from '../atoms/todoAtoms'

export const filteredTodosSelector = selector({
  key: 'filteredTodosSelector',
  get: ({ get }) => {
    const todos = get(todosAtom)
    const filter = get(todoFilterAtom)

    switch (filter) {
      case 'completed':
        return todos.filter(t => t.completed)
      case 'pending':
        return todos.filter(t => !t.completed)
      case 'all':
      default:
        return todos
    }
  }
})

export const todosCountSelector = selector({
  key: 'todosCountSelector',
  get: ({ get }) => {
    const todos = get(todosAtom)
    return {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length
    }
  }
})
