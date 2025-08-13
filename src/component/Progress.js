export default function Progress({
  index,
  questions,
  points,
  maxPoints,
  answer,
}) {
  return (
    <div>
      <header className="progress">
        <progress
          max={questions.length}
          value={index + Number(answer !== null)}
        ></progress>
        <p>
          Question <strong>{index + 1}</strong> / {questions.length}
        </p>
        <p>
          {points} / {maxPoints}
        </p>
      </header>
    </div>
  );
}
