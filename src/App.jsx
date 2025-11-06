// we can do same fucntionality without useCallback hook , but it is useful for memoization/optimization (keep it in your memory, cache)

import React, { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(9);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  // useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+[]{}`~;:,.<>?|-=";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]); 
  //instead of password i use setPassword, b/c password is variable it changes, so on each change the function will rerun and it will go to infinite loop

  // FUNCTION FOR SELECTING THE PASSWORD TO CLIPBOARD
  const copyPasswordToClipboard = useCallback(() => {
    //for highlighting the selected value
    passwordRef.current?.select();
    //for selection the range of value
    passwordRef.current.setSelectionRange(0, 999);
    // for copying the value to clipboard
    window.navigator.clipboard.writeText(password);
  }, [password]);

  // useEffect uses when we make any changes in dependencies, the useEffect will rerun the function
  // this will run when our page is relaod
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);
  // setPassword(pass);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-blue-500 px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Password Generator
        </h1>

        <div className="flex items-center">
          <input
            type="text"
            value={password}
            className="flex-1 border border-gray-300 p-3 rounded-md outline-none"
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Copy
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-gray-700 font-medium">
              Length: {length}
            </label>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="w-2/3 cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-gray-700 font-medium">
              Include Characters
            </label>
            <input
              id="character"
              type="checkbox"
              defaultChecked={charAllowed}
              className="w-5 h-5"
              onChange={() => {
                setcharAllowed((prev) => !prev);
              }}
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-gray-700 font-medium">Include Numbers</label>
            <input
              id="number"
              type="checkbox"
              defaultChecked={numberAllowed}
              className="w-5 h-5"
              onChange={() => {
                setnumberAllowed((prev) => !prev);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
