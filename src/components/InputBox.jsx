import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
}) {
  const amountInputId = useId();

  return (
    <div className="w-full">
      <label
        htmlFor={amountInputId}
        className="mb-2 block text-sm text-black font-medium "
      >
        {label}
      </label>

      <div className="flex w-full overflow-hidden rounded-xl border border-gray-300 bg-gray-50 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
        {/* Amount Input */}
        <input
          id={amountInputId}
          type="number"
          value={amount}
          placeholder="Amount"
          disabled={amountDisable}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          className="w-full bg-transparent px-4 py-3 text-lg font-medium text-gray-800 outline-none disabled:cursor-not-allowed disabled:bg-gray-200"
        />

        {/* Currency Select */}
        <select
          value={selectCurrency}
          disabled={currencyDisable}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          className="cursor-pointer border-l border-gray-300 bg-white px-3 py-3 font-semibold uppercase text-gray-700 outline-none hover:bg-gray-100 disabled:cursor-not-allowed disabled:bg-gray-200"
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;