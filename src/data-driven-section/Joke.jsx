const Joke = (props) => {
  return (
    <div>

      {/* <ol>
        <li {...props.number}>
          {props.heading}
          <br/>
          <strong>Setup:</strong> {props.setup}
          <br/>
          <strong>Punchline:</strong> {props.punchline}
        </li>
      </ol> */}

    {/* Direct parent mapping */}
    <ol>
      {props.passedData && props.passedData.map((items) => (
        <li key={items.id} className="jokes-li">
            <strong>{items.title}</strong>
          <br/>
          <strong>Setup:</strong> {items.setup}
          <br/>
          <strong>Punchline:</strong> {items.punchline}
          <br/>
        </li>
      ))}
    </ol>
    </div>
  )
}

export default Joke