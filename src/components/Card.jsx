import { useNavigate } from "react-router-dom";

function Card({id ,imageUrl, title}) {
  const navigate = useNavigate();
  return (
    <>
      <div className='w-100 border-none rounded-lg p-3 shadow-md bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500'>
      <div className="overflow-hidden rounded-md">
        <img
          src={imageUrl}
          alt={title}
          className='w-full h-48 object-cover rounded-md'
        />
      </div>

      <div className="mt-3">
        <h3 className='font-bold text-xl text-gray-900 dark:text-white'>{title}</h3>

         <div className="flex justify-between items-center mt-2">
          <button onClick={() => navigate(`/course/${id}`)} className="bg-blue-400 hover:bg-black text-white font-bold py-1 px-2 rounded text-sm transition-colors duration-300">
              مشاهده دوره
          </button>
        </div>
      </div>
    </div>

    </>
  )
}

export default Card;