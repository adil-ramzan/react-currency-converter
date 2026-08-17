import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("pkr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
  className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-8"
  style={{
    backgroundImage:
      "url('https://images.pexels.com/photos/12955791/pexels-photo-12955791.jpeg')",
  }}
>
      {/* Main Card */}
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-slate-950/75 shadow-2xl backdrop-blur-xl">

        {/* Header */}
        <div className="border-b border-white/10 px-8 py-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="mb-1 text-sm font-medium uppercase tracking-[0.25em] text-blue-400">
                Exchange
              </p>

              <h1 className="text-3xl font-bold text-white md:text-4xl">
                Currency Converter
              </h1>
            </div>

          </div>
        </div>

        {/* Converter */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
          className="p-8"
        >
          <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">

            {/* FROM */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-blue-400/50">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                You send
              </p>

              <InputBox
                label=""
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
                dark
              />
            </div>

            {/* SWAP */}
            <button
              type="button"
              onClick={swap}
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500 text-xl text-white shadow-lg shadow-blue-500/20 transition hover:scale-110 hover:bg-blue-400 active:scale-95"
              title="Swap currencies"
            >
              ⇄
            </button>

            {/* TO */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-emerald-400/50">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                You receive
              </p>

              <InputBox
                label=""
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
                dark
              />
            </div>
          </div>

          {/* Rate Information */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />

            <p className="text-sm text-gray-400">
              1 {from.toUpperCase()} ={" "}
              <span className="font-semibold text-white">
                {currencyInfo[to] || 0} {to.toUpperCase()}
              </span>
            </p>

            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Convert Button */}
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500 active:scale-[0.99]"
          >
            Convert {from.toUpperCase()} → {to.toUpperCase()}
          </button>

          {/* Result */}
          {convertedAmount > 0 && (
            <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5 text-center">
              <p className="text-sm text-gray-400">Converted amount</p>

              <p className="mt-1 text-3xl font-bold text-white">
                {convertedAmount.toFixed(2)}{" "}
                <span className="text-emerald-400">
                  {to.toUpperCase()}
                </span>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;