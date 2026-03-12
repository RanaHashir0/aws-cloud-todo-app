import { ApolloProvider } from '@apollo/client/react';
import client from './apolloClient';
import TodoList from './TodoList';
import './index.css';

function App() {
  return (
    <ApolloProvider client={client}>
      <div className="app-container">
        <header className="app-header">
          <h1>Todo App</h1>
          <p>Stay organized, get things done</p>
        </header>
        <TodoList />
      </div>
    </ApolloProvider>
  );
}

export default App;