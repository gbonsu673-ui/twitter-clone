"use client";
import { useState } from "react";

export default function TestPage() {
  const [info, setInfo] = useState<string>("");

  async function handleOnClick() {
    const response = await fetch("/api/hello");

    const result = await response.json();
    setInfo(result.data);
    console.log(result.data);
  }
  return (
    <div>
      <h1>{`${info}`}</h1>
      <button onClick={handleOnClick}>Request File Content</button>
    </div>
  );
}
