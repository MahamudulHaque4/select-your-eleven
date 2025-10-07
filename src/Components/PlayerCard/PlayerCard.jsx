import React, {useState} from 'react'
import userImage from "../../assets/Group.png"
import flagImg from "../../assets/flag.png"
import { toast } from 'react-toastify'

const PlayerCard = ({player , setAvailableBalance , availableBalance , setPurchasedPlayers , purchasedPlayers }) => {
    const [isSelected, setIsSelected] = useState(false)
  return (
    <div className="card bg-base-100 w-96 shadow-sm p-4">
  <figure>
    <img
      src={player.player_image}
      alt={player.player_name} />
  </figure>
  <div className="mt-4">
    <div className='flex gap-2'>
        <img src={userImage} alt="" /><h2 className="card-title">{player.player_name}</h2>
    </div>
    <div className="flex justify-between mt-2 border-b-2 pb-2 border-gray-300">
        <div className='flex gap-2 items-center'>
            <img className='w-[25px] h-[25px]' src={flagImg} alt="" />
            <span>
                {player.player_country}
            </span>
        </div>
        <button className="btn">
            {player.playing_role}
        </button>
    </div>
    <div className="flex justify-between font-bold mt-2">
        <span>
            Rating
        </span>
        <span>
            {player.player_rating}<span>⭐</span>
        </span>
    </div>
    <div className="flex justify-between mt-1">
        <span className='font-bold'>
            {player.player_batting_style}
        </span>
        <span>
            {player.bowling_style}
        </span>
    </div>
    <div className="card-actions mt-4 flex justify-between items-center">
        <p className='font-bold'>
            Price : ${player.price.toLocaleString()}
        </p>
      <button disabled={isSelected} className="btn" onClick={() => {
        if(availableBalance<player.price){
            toast("You don't have enough balance")
            return;
        }
        if(purchasedPlayers.length>=5){
            toast("You can select up to 5 players only")
            return;
        }
        setIsSelected(true)
        setAvailableBalance(pre => pre - player.price)
        setPurchasedPlayers([...purchasedPlayers, player])
        toast("Player purchased successfully")
      }}>{isSelected ===true ? "Selected" : "Choose Player"}</button>
    </div>
  </div>
      </div>
  )
}

export default PlayerCard
