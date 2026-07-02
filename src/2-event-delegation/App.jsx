import React, { useState, useEffect, useRef } from 'react';
import '../custom-input.js';

export default function App() {
  const [formData, setFormData] = useState({});
  const containerRef = useRef(null); // Ref for the parent container

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Single listener catches events bubbling up from all child web components
    const handleDelegatedEvent = (event) => {
      const { name, value } = event.detail;
      if (name) {
        setFormData(prev => ({ ...prev, [name]: value }));
      }
    };

    container.addEventListener('input-changed', handleDelegatedEvent);

    return () => {
      container.removeEventListener('input-changed', handleDelegatedEvent);
    };
  }, []); // Runs once on mount

  return (
    <div>
      <h2>2. Event Delegation</h2>
      {/* Attach ref to the wrapper, NOT the individual components */}
      <div ref={containerRef}>
        <custom-input name="firstName"></custom-input>
        <custom-input name="lastName"></custom-input>
      </div>
      
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
}