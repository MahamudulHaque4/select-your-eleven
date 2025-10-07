import React from 'react'

const SelectedCard = ({player , removePlayer}) => {
    console.log(player);
    const handleRemove=()=>{
        removePlayer(player)
    }
  return (
    <div className='border-2 mt-5 border-grey-200 flex justify-between items-center rounded-xl p-2'>
        <div className='flex items-center '>
            <img src={player.player_image} className='w-[80px] h-[70px] rounded-xl' alt="" />
            <div className='ml-2'>
                <h2>
                    {player.player_name}
                </h2>
                <p>
                    {player.player_batting_style} 
                </p>
                <p>
                    {player.playing_role}
                </p>
            </div>
        </div>
        <div onClick={handleRemove}>
            <img src="https://i.ibb.co.com/Y7P00JQP/Frame.png" alt="" />
        </div>
      </div>
  )
}

export default SelectedCard
