import { useState } from 'react'

// Game board configuration (10x10 board, numbered 1-100)
const BOARD_SIZE = 10

// Snakes: head -> tail
const SNAKES = {
  16: 6,
  47: 26,
  49: 11,
  56: 53,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  98: 78
}

// Ladders: bottom -> top
const LADDERS = {
  1: 38,
  4: 14,
  9: 21,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  80: 100
}

function App() {
  const [player1Position, setPlayer1Position] = useState(0)
  const [player2Position, setPlayer2Position] = useState(0)
  const [currentPlayer, setCurrentPlayer] = useState(1)
  const [diceValue, setDiceValue] = useState(null)
  const [gameOver, setGameOver] = useState(false)
  const [winner, setWinner] = useState(null)
  const [gameStarted, setGameStarted] = useState(false)
  const [isRolling, setIsRolling] = useState(false)

  // Roll dice function
  const rollDice = () => {
    if (gameOver || isRolling) return
    
    setIsRolling(true)
    
    // Simulate dice rolling animation
    setTimeout(() => {
      const dice = Math.floor(Math.random() * 6) + 1
      setDiceValue(dice)
      
      // Move current player
      if (currentPlayer === 1) {
        movePlayer(player1Position, dice, setPlayer1Position, 1)
      } else {
        movePlayer(player2Position, dice, setPlayer2Position, 2)
      }
      
      setIsRolling(false)
    }, 500)
  }

  // Move player function
  const movePlayer = (currentPos, diceRoll, setPosition, playerNum) => {
    let newPosition = currentPos + diceRoll
    
    // Can't go beyond 100
    if (newPosition > 100) {
      newPosition = currentPos
    }
    
    // Check for snakes
    if (SNAKES[newPosition]) {
      newPosition = SNAKES[newPosition]
    }
    
    // Check for ladders
    if (LADDERS[newPosition]) {
      newPosition = LADDERS[newPosition]
    }
    
    setPosition(newPosition)
    
    // Check for winner
    if (newPosition === 100) {
      setGameOver(true)
      setWinner(playerNum)
      return
    }
    
    // Switch player
    setCurrentPlayer(currentPlayer === 1 ? 2 : 1)
  }

  // Start game
  const startGame = () => {
    setGameStarted(true)
    setPlayer1Position(0)
    setPlayer2Position(0)
    setCurrentPlayer(1)
    setDiceValue(null)
    setGameOver(false)
    setWinner(null)
  }

  // Restart game
  const restartGame = () => {
    setGameStarted(false)
    setPlayer1Position(0)
    setPlayer2Position(0)
    setCurrentPlayer(1)
    setDiceValue(null)
    setGameOver(false)
    setWinner(null)
    setIsRolling(false)
  }

  // Generate board cells
  const generateBoard = () => {
    const cells = []
    
    for (let row = 0; row < BOARD_SIZE; row++) {
      const rowCells = []
      
      for (let col = 0; col < BOARD_SIZE; col++) {
        // Calculate cell number (snake pattern)
        let cellNumber
        if (row % 2 === 0) {
          // Even rows: left to right
          cellNumber = (BOARD_SIZE - row) * BOARD_SIZE - (BOARD_SIZE - 1 - col)
        } else {
          // Odd rows: right to left
          cellNumber = (BOARD_SIZE - row) * BOARD_SIZE - col
        }
        
        // Check if players are on this cell
        const hasPlayer1 = player1Position === cellNumber
        const hasPlayer2 = player2Position === cellNumber
        
        // Check for snakes and ladders
        const hasSnake = SNAKES[cellNumber]
        const hasLadder = LADDERS[cellNumber]
        
        let cellClass = "w-8 h-8 sm:w-10 sm:h-10 border border-gray-400 flex items-center justify-center text-xs font-bold relative"
        
        if (hasSnake) {
          cellClass += " bg-red-200"
        } else if (hasLadder) {
          cellClass += " bg-green-200"
        } else {
          cellClass += " bg-white"
        }
        
        rowCells.push(
          <div key={cellNumber} className={cellClass}>
            <span className="text-gray-600">{cellNumber}</span>
            
            {/* Player markers */}
            {hasPlayer1 && (
              <div className="absolute -top-1 -left-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white text-white text-xs flex items-center justify-center">
                1
              </div>
            )}
            {hasPlayer2 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white text-white text-xs flex items-center justify-center">
                2
              </div>
            )}
            
            {/* Snake and ladder indicators */}
            {hasSnake && (
              <div className="absolute bottom-0 right-0 text-red-600 text-xs">🐍</div>
            )}
            {hasLadder && (
              <div className="absolute bottom-0 right-0 text-green-600 text-xs">🪜</div>
            )}
          </div>
        )
      }
      
      cells.push(
        <div key={row} className="flex">
          {rowCells}
        </div>
      )
    }
    
    return cells
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Snake & Ladder</h1>
          
          {!gameStarted && !gameOver && (
            <div className="mb-4">
              <button
                onClick={startGame}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Start Game
              </button>
              <p className="text-gray-600 mt-2">Two players take turns rolling the dice</p>
            </div>
          )}

          {gameOver && (
            <div className="mb-4">
              <p className="text-2xl font-bold text-green-600 mb-2">
                🎉 Player {winner} Wins! 🎉
              </p>
              <button
                onClick={restartGame}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        {gameStarted && !gameOver && (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Game Board */}
            <div className="flex-1">
              <div className="bg-white p-4 rounded-lg shadow-lg">
                <div className="flex flex-col gap-1">
                  {generateBoard()}
                </div>
              </div>
            </div>

            {/* Game Controls */}
            <div className="lg:w-80">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-bold mb-4 text-center">Game Status</h2>
                
                {/* Current Player */}
                <div className="mb-4 text-center">
                  <p className="text-lg font-semibold">
                    Current Player: 
                    <span className={`ml-2 px-3 py-1 rounded-full text-white ${
                      currentPlayer === 1 ? 'bg-blue-500' : 'bg-red-500'
                    }`}>
                      Player {currentPlayer}
                    </span>
                  </p>
                </div>

                {/* Player Positions */}
                <div className="mb-4 space-y-2">
                  <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                    <span className="font-semibold text-blue-700">Player 1:</span>
                    <span className="font-bold">Position {player1Position}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                    <span className="font-semibold text-red-700">Player 2:</span>
                    <span className="font-bold">Position {player2Position}</span>
                  </div>
                </div>

                {/* Dice */}
                <div className="text-center mb-4">
                  <div className="mb-3">
                    <div className={`w-16 h-16 mx-auto border-2 border-gray-400 rounded-lg flex items-center justify-center text-2xl font-bold bg-white ${
                      isRolling ? 'animate-spin' : ''
                    }`}>
                      {isRolling ? '🎲' : (diceValue || '🎲')}
                    </div>
                  </div>
                  
                  <button
                    onClick={rollDice}
                    disabled={isRolling}
                    className={`px-6 py-2 rounded-lg font-bold transition-colors ${
                      isRolling 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-yellow-500 hover:bg-yellow-600 text-white'
                    }`}
                  >
                    {isRolling ? 'Rolling...' : 'Roll Dice'}
                  </button>
                </div>

                {/* Legend */}
                <div className="text-sm space-y-1">
                  <p className="font-semibold mb-2">Legend:</p>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-200 border"></div>
                    <span>🐍 Snake (slide down)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-200 border"></div>
                    <span>🪜 Ladder (climb up)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            🎯 Reach position 100 to win • 🐍 Snakes take you down • 🪜 Ladders take you up
          </p>
        </div>
      </div>
    </div>
  )
}

export default App