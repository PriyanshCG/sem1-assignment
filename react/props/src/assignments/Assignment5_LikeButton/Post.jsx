import LikeButton from "./LikeButton"

function Post() {
  return (
    <div className="card post-card">
      <div className="post-header">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMAHer7Cfvy4OXdXN9FDcURBmYx6daTHjsbw&s"
          alt="Doraemon"
        />
        <div>
          <h3>Doraemon</h3>
          <span>2 hours ago</span>
        </div>
      </div>

      <p className="post-text">
        Helping Nobita finish his React assignments 🚀  
        Props, state, and effects made easy!
      </p>

      <LikeButton initialLikes={24} />
    </div>
  )
}

export default Post
