"use client"
import { useState, useEffect } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("use effect hook")
  }, [count]); 

  return (

<div>
    <p>this is a test component</p>
    
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>

  </div>
  );
}
