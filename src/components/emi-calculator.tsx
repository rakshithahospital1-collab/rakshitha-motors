import { useMemo, useState } from "react";

import { financeInfo } from "@/data/site";

const rupee = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
}) {
  const id = `emi-${label.replace(/\W+/g, "-").toLowerCase()}`;
  const percent = ((value - min) / (max - min)) * 100;
  return (
    <div className="emi-field">
      <div className="emi-field__top">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{format(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--fill": `${percent}%` } as React.CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export function EmiCalculator({ defaultPrice = 120000, title = "Estimate your EMI" }: { defaultPrice?: number; title?: string }) {
  const [price, setPrice] = useState(defaultPrice);
  const [down, setDown] = useState(Math.round(defaultPrice * 0.2 / 1000) * 1000);
  const [rate, setRate] = useState(10);
  const [months, setMonths] = useState(24);

  const safeDown = Math.min(down, price);
  const { emi, total, interest, loan } = useMemo(() => {
    const principal = Math.max(price - safeDown, 0);
    const r = rate / 12 / 100;
    const monthly = principal === 0 ? 0 : r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
    return { emi: monthly, total: monthly * months, interest: monthly * months - principal, loan: principal };
  }, [price, safeDown, rate, months]);

  const loanShare = loan + interest > 0 ? (loan / (loan + interest)) * 100 : 100;

  return (
    <div className="emi-calculator">
      <div className="emi-calculator__inputs">
        <h3>{title}</h3>
        <Slider label="On-road price" value={price} min={50000} max={400000} step={1000} onChange={setPrice} format={rupee.format} />
        <Slider label="Down payment" value={safeDown} min={0} max={price} step={1000} onChange={setDown} format={rupee.format} />
        <Slider label="Interest rate (p.a.)" value={rate} min={6} max={24} step={0.25} onChange={setRate} format={(v) => `${v}%`} />
        <Slider label="Tenure" value={months} min={6} max={60} step={6} onChange={setMonths} format={(v) => `${v} months`} />
      </div>
      <div className="emi-calculator__result">
        <p className="emi-calculator__label">Your estimated EMI</p>
        <p className="emi-calculator__emi">
          {rupee.format(Math.round(emi))}
          <span>/month</span>
        </p>
        <div className="emi-calculator__bar" aria-hidden="true">
          <span style={{ width: `${loanShare}%` }} />
        </div>
        <dl>
          <div><dt>Loan amount</dt><dd>{rupee.format(Math.round(loan))}</dd></div>
          <div><dt>Total interest</dt><dd>{rupee.format(Math.round(interest))}</dd></div>
          <div><dt>Total payable</dt><dd>{rupee.format(Math.round(total))}</dd></div>
        </dl>
        <p className="emi-calculator__note">{financeInfo.note}</p>
      </div>
    </div>
  );
}
