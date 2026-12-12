import Coments from './Coment.jsx'


export default function ComentsList({ coments }) {
  return (
    <div>
      {coments.map((user) => (
        <Coments key={user.id} 
        {...user} />
      ))}
    </div>
  )
}
