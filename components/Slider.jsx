'use client';

/* A range control with plus and minus buttons, so nobody has to drag. */
export default function Slider({ id, label, unit, value, min, max, step = 1, onChange }) {
  const set = (v) => onChange(Math.min(max, Math.max(min, v)));
  const shown = value.toLocaleString('en-US');
  return (
    <div className="sld">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>
        {shown} <small>{unit}</small>
      </output>
      <div>
        <button type="button" aria-label={`Less: ${label}`} onClick={() => set(value - step)} disabled={value <= min}>
          −
        </button>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          style={{ '--v': `${((value - min) / (max - min)) * 100}%` }}
          aria-valuetext={`${shown} ${unit}`}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <button type="button" aria-label={`More: ${label}`} onClick={() => set(value + step)} disabled={value >= max}>
          +
        </button>
      </div>
    </div>
  );
}
