const { useState } = React;

// Helper function to determine if there's a winning line
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // horizontal
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // vertical
    [0, 4, 8], [2, 4, 6]             // diagonal
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  // A draw occurs if there is no winner and all squares are filled
  const isDraw = !winner && squares.every((square) => square !== null);

  const handleClick = (i) => {
    // Stop the game if there is already a winner or the square is filled
    if (squares[i] || winner) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  let status;
  if (winner) {
    status = `Winner: ${winner} 🎉`;
  } else if (isDraw) {
    status = "Result: Draw! 🤝";
  } else {
    status = `Next Player: ${xIsNext ? "X" : "O"}`;
  }

  // --- Retro Arcade Styling ---
  const containerStyle = {
    fontFamily: "'Courier New', Courier, monospace",
    backgroundColor: "#1a1a1a",
    color: "#e0e0e0",
    padding: "25px",
    borderRadius: "10px",
    width: "320px",
    textAlign: "center",
    boxShadow: "inset 0 0 15px rgba(0,0,0,0.8), 0 5px 15px rgba(0,0,0,0.5)"
  };

  const boardStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "8px",
    marginBottom: "20px",
    backgroundColor: "#333",
    padding: "8px",
    borderRadius: "6px"
  };

  const getSquareStyle = (value) => ({
    height: "90px",
    backgroundColor: "#2a2a2a",
    // Teal and orange grading depending on the player
    color: value === "X" ? "#ff7b00" : "#00a8cc", 
    fontSize: "3rem",
    fontWeight: "bold",
    border: "2px solid #444",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textShadow: value ? "0px 0px 8px currentColor" : "none",
    boxShadow: "inset 2px 2px 5px rgba(0,0,0,0.3)"
  });

  const resetStyle = {
    backgroundColor: "#ff7b00",
    color: "#1a1a1a",
    border: "none",
    padding: "10px 20px",
    fontSize: "1.2rem",
    fontWeight: "bold",
    cursor: "pointer",
    textTransform: "uppercase",
    borderRadius: "4px",
    boxShadow: "3px 3px 0px #cc6200",
    marginTop: "10px"
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ margin: "0 0 20px 0", letterSpacing: "2px" }}>TIC-TAC-TOE</h2>
      
      <div style={{ marginBottom: "20px", fontSize: "1.2rem", fontWeight: "bold" }}>
        {status}
      </div>

      <div style={boardStyle}>
        {squares.map((square, i) => (
          <button
            key={i}
            className="square"
            style={getSquareStyle(square)}
            onClick={() => handleClick(i)}
          >
            {square}
          </button>
        ))}
      </div>

      <button id="reset" style={resetStyle} onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}