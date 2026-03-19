import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

function HooksExample() {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const renderCount = useRef(0);

  // useEffect example
  useEffect(() => {
    document.title = `Count: ${count}`;
    addLog(`useEffect: Title updated to "Count: ${count}"`);

    return () => {
      addLog(`useEffect cleanup: Resetting title`);
    };
  }, [count]);

  // useEffect with search query
  useEffect(() => {
    if (query) {
      addLog(`useEffect: Search query changed to "${query}"`);
    }
  }, [query]);

  // Track render count with useRef
  useEffect(() => {
    renderCount.current++;
  });

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  // useMemo example
  const expensiveCalculation = useMemo(() => {
    addLog(`useMemo: Computing expensive value`);
    let result = 0;
    for (let i = 0; i < count * 1000000; i++) {
      result += i;
    }
    return result;
  }, [count]);

  // useCallback example
  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1);
    addLog(`useCallback: Increment called`);
  }, []);

  const focusInput = () => {
    inputRef.current?.focus();
    addLog(`useRef: Input focused`);
  };

  return (
    <div>
      <h1>React Hooks Examples</h1>

      <div className="example-section">
        <h2>useState</h2>
        <p>Count: {count}</p>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={() => setCount(prev => prev - 1)}>Decrement</button>
      </div>

      <div className="example-section">
        <h2>useEffect</h2>
        <p>Check the browser tab title - it updates with the count</p>
        <input 
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search query"
        />
      </div>

      <div className="example-section">
        <h2>useRef</h2>
        <p>Render count (doesn't trigger re-render): {renderCount.current}</p>
        <input ref={inputRef} placeholder="Click button to focus" />
        <button onClick={focusInput}>Focus Input</button>
      </div>

      <div className="example-section">
        <h2>useMemo</h2>
        <p>Expensive calculation result: {expensiveCalculation.toExponential(2)}</p>
        <p><em>This value is memoized and only recalculates when count changes</em></p>
      </div>

      <div className="example-section">
        <h2>useCallback</h2>
        <p>The increment button uses a memoized callback</p>
      </div>

      <div className="example-section">
        <h2>Hooks Execution Log</h2>
        <div className="log-container">
          {logs.map((log, index) => (
            <div key={index} className="log-entry">{log}</div>
          ))}
        </div>
        <button onClick={() => setLogs([])}>Clear Logs</button>
      </div>
    </div>
  );
}

export default HooksExample;