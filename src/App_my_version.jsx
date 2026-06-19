// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from 'react';

export default function App() {
  const [currency1, setCurrency1] = useState('CAD');
  const [currency2, setCurrency2] = useState('USD');
  const [amount, setAmount] = useState('');
  const [converted, setConverted] = useState('');

  useEffect(
    function () {
      if (!amount) return;
      async function convertCurrency() {
        if (currency1 === currency2) {
          setConverted('');
          return;
        }
        const res = await fetch(
          `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${currency1}&to=${currency2}`,
        );
        const data = await res.json();
        console.log(data.rates[currency2]);
        setConverted(data.rates[currency2]);
      }
      convertCurrency();
    },
    [amount, currency1, currency2],
  );
  return (
    <div>
      <input
        type='text'
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={currency1} onChange={(e) => setCurrency1(e.target.value)}>
        <option value='CAD'>CAD</option>
        <option value='USD'>USD</option>
        <option value='JPY'>JPY</option>
        <option value='EUR'>EUR</option>
      </select>
      <select value={currency2} onChange={(e) => setCurrency2(e.target.value)}>
        <option value='USD'>USD</option>
        <option value='JPY'>JPY</option>
        <option value='EUR'>EUR</option>
        <option value='CAD'>CAD</option>
      </select>
      <p>{converted ? converted : amount}</p>
    </div>
  );
}
