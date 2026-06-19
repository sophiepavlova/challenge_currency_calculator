// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useState, useEffect } from 'react';

export default function App() {
  // 👉🏻Three controlled elements (for form)
  const [amount, setAmount] = useState(1);
  const [fromCur, setFromCur] = useState('EUR');
  const [toCur, setToCur] = useState('USD');

  const [converted, setConverted] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    function () {
      async function convert() {
        try {
          setIsLoading(true);
          const res = await fetch(
            `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${fromCur}&to=${toCur}`,
          );
          const data = await res.json();
          // console.log(data.rates);
          setConverted(data.rates[toCur]);
        } finally {
          setIsLoading(false);
        }
      }
      if (fromCur === toCur) return setConverted(amount);
      convert();
    },
    [amount, fromCur, toCur],
  );

  return (
    <div>
      <input
        type='text'
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        disabled={isLoading}
      />
      <select
        value={fromCur}
        onChange={(e) => setFromCur(e.target.value)}
        disabled={isLoading}
      >
        <option value='EUR'>EUR</option>
        <option value='USD'>USD</option>
        <option value='CAD'>CAD</option>
        <option value='INR'>INR</option>
      </select>
      <select
        value={toCur}
        onChange={(e) => setToCur(e.target.value)}
        disabled={isLoading}
      >
        <option value='INR'>INR</option>
        <option value='USD'>USD</option>
        <option value='EUR'>EUR</option>
        <option value='CAD'>CAD</option>
      </select>
      <p>
        {isLoading
          ? 'Wait for convertion to appear'
          : `${amount} ${fromCur} is ${converted} ${toCur}`}
        {/* {amount} {fromCur} is {converted} {toCur} */}
      </p>
    </div>
  );
}
