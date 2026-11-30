/**
 * Indeterminate spinner: a rotating conic-gradient ring.
 * The animation lives in the global stylesheet (spinner-rotation / spinner-sequence).
 */
function ProgressCircle({ id, 'aria-label': ariaLabel }: { id?: string; 'aria-label'?: string }) {
  return (
    <div className="ProgressCircle">
      <div className="ProgressCircleInnerContainer">
        <progress id={id} aria-label={ariaLabel} />
      </div>
    </div>
  );
}

export default ProgressCircle;
