import React, { useState } from 'react';
import { WebInputWrapper } from './WebInputWrapper';

export default function App() {
  const [formData, setFormData] = useState({});

  // Standard React state updater
  const handleUpdate = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h2>3. React Wrapper Component</h2>
      {/* Clean, declarative usage. No refs visible here. */}
      <WebInputWrapper name="firstName" onChange={handleUpdate} />
      <WebInputWrapper name="lastName" onChange={handleUpdate} />
      
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
}