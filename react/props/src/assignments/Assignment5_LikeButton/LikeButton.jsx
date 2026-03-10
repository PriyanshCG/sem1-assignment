import { useState } from "react"

function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes)
  const [clicked, setClicked] = useState(false)

  function handleLike() {
    if (!clicked) {
      setLikes(likes + 1)
      setClicked(true)
    }
  }

  return (
    <button onClick={handleLike} disabled={clicked}>
      {clicked ? `Liked (${likes})` : `Like (${likes})`}
    </button>
  )
}

export default LikeButton
