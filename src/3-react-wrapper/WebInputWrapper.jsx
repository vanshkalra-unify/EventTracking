import React, { useRef, useEffect } from 'react';
import '../custom-input.js';

export function WebInputWrapper({ name, onChange }) {
  const inputRef = useRef(null); // Ref for this specific instance

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;

    // Bridge the DOM event to the React prop
    const handler = (event) => {
      if (onChange) onChange(event.detail.name, event.detail.value);
    };

    el.addEventListener('input-changed', handler);
    return () => el.removeEventListener('input-changed', handler);
  }, [onChange]); // Re-bind if onChange function changes

  return <custom-input ref={inputRef} name={name}></custom-input>;
}