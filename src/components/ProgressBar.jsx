export default function ProgressBar({ label, value, max = 100, detail }) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div className="progress-wrap">
      <div className="progress-wrap__head">
        <span>{label}</span>
        <span className="tabular-nums" style={{ color: 'var(--green-primary)' }}>
          {detail || `${percent}%`}
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
