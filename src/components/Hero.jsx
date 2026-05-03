import { useState } from "react"
import Gallery from "./Gallery"

function Hero(){
  const [page, setPage] = useState(1)
  return(
    <>
      <div className="bg-[#333] text-white min-h-screen h-full w-full p-10">
        <Gallery page={page}/>
        <div className="flex justify-center gap-5">
          <button onClick={()=>{if(page > 1){setPage(page-1)}}}>
            Prev
          </button>
          {page}
          <button onClick={()=>setPage(page+1)}>
            Next
          </button>
        </div>
      </div>
    </>
  )
}

export default Hero