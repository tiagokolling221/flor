import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState(1)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [isNoButtonMoving, setIsNoButtonMoving] = useState(false)
  const noButtonRef = useRef(null)
  const containerRef = useRef(null)

  // Função para mover o botão "Não" para uma posição aleatória
  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return

    const container = containerRef.current.getBoundingClientRect()
    const button = noButtonRef.current.getBoundingClientRect()
    
    const maxX = container.width - button.width - 20
    const maxY = container.height - button.height - 20
    
    const newX = Math.random() * maxX
    const newY = Math.random() * maxY
    
    setNoButtonPosition({ x: newX, y: newY })
    setIsNoButtonMoving(true)
    
    setTimeout(() => setIsNoButtonMoving(false), 300)
  }

  // Detectar quando o mouse se aproxima do botão "Não"
  const handleNoButtonMouseEnter = () => {
    moveNoButton()
  }

  // Tentar clicar no botão "Não" (mas ele vai fugir)
  const handleNoButtonClick = (e) => {
    e.preventDefault()
    moveNoButton()
  }

  // Primeira tela
  if (currentScreen === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-6">📩</div>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            "Se você recebeu esta mensagem, é porque eu gosto muito de você."
          </p>
          <Button 
            onClick={() => setCurrentScreen(2)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            👉 Próximo
          </Button>
        </div>
      </div>
    )
  }

  // Segunda tela
  if (currentScreen === 2) {
    return (
      <div 
        ref={containerRef}
        className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center p-4 relative overflow-hidden"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center relative z-10">
          <div className="text-6xl mb-6">💭</div>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            "Você me daria uma pequena chance de demonstrar meu carinho e afeto por você?"
          </p>
          
          <div className="space-y-4">
            <Button 
              onClick={() => setCurrentScreen(3)}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 w-full"
            >
              Sim 💖
            </Button>
            
            <div className="relative h-16">
              <Button
                ref={noButtonRef}
                onMouseEnter={handleNoButtonMouseEnter}
                onClick={handleNoButtonClick}
                className={`bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full text-lg font-semibold absolute transition-all duration-300 ${
                  isNoButtonMoving ? 'transform scale-110' : ''
                }`}
                style={{
                  left: `${noButtonPosition.x}px`,
                  top: `${noButtonPosition.y}px`,
                  transition: isNoButtonMoving ? 'all 0.3s ease-out' : 'none'
                }}
              >
                Não ❌
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Terceira tela
  if (currentScreen === 3) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 to-yellow-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-6">🌹</div>
          <h2 className="text-2xl font-bold text-green-600 mb-4">BOA ESCOLHA! 🎉</h2>
          <p className="text-lg text-gray-700 mb-6">
            Você ganhou um Vale-Flor.
          </p>
          <div className="bg-pink-50 border-2 border-pink-200 rounded-2xl p-4 mb-6">
            <p className="text-pink-700 font-semibold">💌 Por favor, entre em contato com o remetente para receber.</p>
          </div>
          <Button 
            onClick={() => setCurrentScreen(1)}
            className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            ↻ Recomeçar
          </Button>
        </div>
      </div>
    )
  }

  return null
}

export default App

