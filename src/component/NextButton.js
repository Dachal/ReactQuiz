export default function NextButton({ dispatch, answer, questions, index }) {
  return (
    <>
      {answer !== null ? (
        questions.length - 1 === index ? (
          <button
            className="btn btn-ui"
            onClick={() => {
              if (questions.length - 1 === index) {
                dispatch({ type: "testEnd" });
              }
            }}
          >
            Finish
          </button>
        ) : (
          <button
            className="btn btn-ui"
            onClick={() => dispatch({ type: "nextQuestion" })}
          >
            Next
          </button>
        )
      ) : null}
    </>
  );
}
