import React, { use } from 'react'
import PlayerCard from '../PlayerCard/PlayerCard';



const AvailablePlayer = ({ playerPromise , setAvailableBalance , availableBalance , setPurchasedPlayers , purchasedPlayers  }) => {
    const playerData = use(playerPromise);
    
  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-3 ">

        {
            playerData.map(player => <PlayerCard purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} key={player.player_name} player={player}></PlayerCard>)
        }

    </div>
  )
}



export default AvailablePlayer
