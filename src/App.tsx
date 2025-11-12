import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React AI Components Library</h1>
        <p>A showcase of AI-powered React components</p>
      </header>

      <main className="app-main">
        <section className="showcase-section">
          <h2>Welcome to Your Component Library</h2>
          <p>
            This is the showcase site for your React AI components library.
            Start building your components in the <code>src/components</code> directory.
          </p>
          <div className="info-card">
            <h3>Getting Started</h3>
            <ul>
              <li>Run <code>npm run dev</code> to start the development server</li>
              <li>Run <code>npm run build:lib</code> to build the library</li>
              <li>Add your components to <code>src/components</code></li>
              <li>Export them from <code>src/index.ts</code></li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
