import { Suspense, useState } from 'react'
import './App.css'
import AvailablePlayer from './Components/AvailablePlayers/AvailablePlayer'
import SelectedPlayers from './Components/SelectedPlayers/SelectedPlayers'
import navimg from "./assets/logo.png"
import dollarImg from "./assets/coin_PNG36907.png"
import { ToastContainer } from 'react-toastify';


const fetchPlayers = async () => {
  const res = await fetch("/players.json")
  return res.json()
}
const playerPromise = fetchPlayers()
function App() {
  const [count, setCount] = useState(true)
  const [availableBalance, setAvailableBalance] = useState(6000000)
  const [purchasedPlayers, setPurchasedPlayers] = useState([])
  const removePlayer = (p) => {
    const filteredData = purchasedPlayers.filter(player => player.player_name !== p.player_name)
    setPurchasedPlayers(filteredData)
    setAvailableBalance(pre => pre + p.price)
  }

  
  return (
    <>
     <div className="navbar max-w-[1200px] mx-auto ">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">
      <img className='w-[60px] h-[60px]' src={navimg} alt="" />
    </a>
  </div>
  <div className="flex items-center">
    <span className='mr-2'>
      {availableBalance}
    </span>
      <span className='mr-2'>
        Coin
      </span>
      <img className='w-[25px] h-[25px]' src={dollarImg} alt="" />
  </div>
     </div>

     <div className='max-w-[1200px] mx-auto flex justify-between items-center '>
      <h2 className='text-2xl font-bold'>
        {
          count === true ? "Available Players" : `Selected Players (${purchasedPlayers.length}/5)`
        }
      </h2>
      <div className='font-bold'>
        <button onClick={() => setCount(true)} className={`py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 ${count === true ? "bg-green-400":""}`}>
          Available
        </button>
        <button onClick={() => setCount(false)} className={`py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${count === false ? "bg-green-400":""}`}>
          Selected <span>({purchasedPlayers.length})</span>
        </button>
        </div>
     </div>

     {
      count === true ? <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <AvailablePlayer purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playerPromise={playerPromise}></AvailablePlayer>
     </Suspense> : <SelectedPlayers removePlayer={removePlayer} purchasedPlayers={purchasedPlayers}></SelectedPlayers> }

      <ToastContainer></ToastContainer>
    </>
     
  )
}

export default App
