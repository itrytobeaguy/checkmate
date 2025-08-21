import React from "react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";

function App() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 space-y-6">
      <h1 className="text-4xl font-bold text-pink-600 underline">🚀 CheckMate is Live!</h1>
      <Card>
        <p className="mb-4">This is a sample card with a working button.</p>
        <Button onClick={() => alert("CheckMate button works!")}>Click Me</Button>
      </Card>
    </div>
  );
}

export default App;