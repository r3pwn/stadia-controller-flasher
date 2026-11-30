import ProgressCircle from './core/ProgressCircle';

export interface LoadingContentProps {
  /** Major line, labelled to the progress circle in the original */
  major: string;
  minor?: string;
}

function LoadingContent({ major, minor }: LoadingContentProps) {
  return (
    <div className="LoadingContent">
      <ProgressCircle id="progress-circle" />
      <div className="LoadingText">
        <label className="Major" htmlFor="progress-circle">
          {major}
        </label>
        {minor && <span className="Minor">{minor}</span>}
      </div>
    </div>
  );
}

export default LoadingContent;
