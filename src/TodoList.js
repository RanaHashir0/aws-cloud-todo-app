import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';

// ── GraphQL Operations ──────────────────────────────────────────
const GET_TODOS = gql`
  query GetTodos {
    getTodos { id name description completed }
  }
`;

const ADD_TODO = gql`
  mutation AddTodo($name: String!, $description: String) {
    addTodo(name: $name, description: $description) {
      id name description completed
    }
  }
`;

const TOGGLE_TODO = gql`
  mutation ToggleTodo($id: ID!) {
    toggleTodo(id: $id) { id name description completed }
  }
`;

const DELETE_TODO = gql`
  mutation DeleteTodo($id: ID!) {
    deleteTodo(id: $id) { id }
  }
`;

// ── Component ───────────────────────────────────────────────────
export default function TodoList() {
  const { loading, error, data } = useQuery(GET_TODOS);
  const [addTodo] = useMutation(ADD_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });
  const [toggleTodo] = useMutation(TOGGLE_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });
  const [deleteTodo] = useMutation(DELETE_TODO, {
    refetchQueries: [{ query: GET_TODOS }],
  });

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [filter, setFilter] = useState('all'); // all | active | done

  // ── Loading state ────────────────────────────────────────────
  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        <p>Loading your tasks…</p>
      </div>
    );
  }

  // ── Error state ──────────────────────────────────────────────
  if (error) {
    return (
      <div className="error-state">
        <span className="error-icon">⚠️</span>
        <h3>Something went wrong</h3>
        <p>{error.message}</p>
      </div>
    );
  }

  const todos = data?.getTodos || [];
  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.length - completedCount;

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  // ── Handlers ─────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await addTodo({ variables: { name: name.trim(), description: description.trim() || null } });
    setName('');
    setDescription('');
  };

  const handleToggle = async (id) => {
    await toggleTodo({ variables: { id } });
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    await deleteTodo({ variables: { id } });
  };

  // ── Render ───────────────────────────────────────────────────
  return (
    <>
      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-chip">
          <div className="stat-number accent">{todos.length}</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-chip">
          <div className="stat-number muted">{activeCount}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-chip">
          <div className="stat-number success">{completedCount}</div>
          <div className="stat-label">Done</div>
        </div>
      </div>

      {/* Add Form */}
      <form className="add-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            id="todo-name-input"
            className="input-field"
            type="text"
            placeholder="What needs to be done?"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button id="add-todo-btn" className="btn-add" type="submit" disabled={!name.trim()}>
            Add Task
          </button>
        </div>
        <div className="form-row">
          <input
            id="todo-desc-input"
            className="input-field"
            type="text"
            placeholder="Add a description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </form>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {['all', 'active', 'done'].map((f) => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : f === 'active' ? 'Active' : 'Completed'}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">
              {filter === 'done' ? '🎯' : filter === 'active' ? '🎉' : '📝'}
            </span>
            <h3>
              {filter === 'done'
                ? 'No completed tasks yet'
                : filter === 'active'
                ? 'All caught up!'
                : 'No tasks yet'}
            </h3>
            <p>
              {filter === 'all'
                ? 'Add your first task above to get started'
                : filter === 'active'
                ? 'All your tasks are completed'
                : 'Complete some tasks to see them here'}
            </p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
            >
              <div
                id={`checkbox-${todo.id}`}
                className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
                onClick={() => handleToggle(todo.id)}
                role="checkbox"
                aria-checked={todo.completed}
                tabIndex={0}
              />
              <div className="todo-content" onClick={() => handleToggle(todo.id)}>
                <div className="todo-name">{todo.name}</div>
                {todo.description && (
                  <div className="todo-description">{todo.description}</div>
                )}
              </div>
              <button
                id={`delete-${todo.id}`}
                className="btn-delete"
                onClick={(e) => handleDelete(e, todo.id)}
                title="Delete task"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}