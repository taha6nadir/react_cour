import { useEffect } from "react";
import { useState } from "react";
export default function TestUeEffect() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("useEffect called", count);
    }, [count]);
  return (
    <div>
      <h1>Test useEffect</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}