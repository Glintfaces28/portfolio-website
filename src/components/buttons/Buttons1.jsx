export function Buttons(props) {
  return (
    <>
      {props.text && (
        <button
          type="button"
          className={`btn ${props.class}`}
          onClick={props.event}
        >
          {props.icon} {props.text}
        </button>
      )}
    </>
  );
}
