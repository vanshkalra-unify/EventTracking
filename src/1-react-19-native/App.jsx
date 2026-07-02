import React, { useState } from 'react';
import '../custom-input.js';

export default function App() {
  const [formData, setFormData] = useState({});

  // Native event handler - receives the CustomEvent directly
  const handleInputChange = (event) => {
    const { name, value } = event.detail;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h2>1. React 19 Native</h2>
      {/* React 19 allows listening to custom events directly via props */}
      <custom-input name="firstName" oninput-changed={handleInputChange}></custom-input>
      <custom-input name="lastName" oninput-changed={handleInputChange}></custom-input>
      
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
}