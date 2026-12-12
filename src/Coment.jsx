
export default function Coments({ body, postId, likes, user }) {
  return (
    <div style={{
      width: '300px',
      border: '1px solid black',
      margin: '10px',
      padding: '10px',
      borderRadius: '10px',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',}}>"
        <h3>Post ID: {postId}</h3>
        <p>User:{user.fullName}</p>   
        <p>Username: {user.username}</p>
        <p>{body}</p>
        <p style={{ color: 'red' }}>Likes: {likes}</p>
    </div>
  )
}