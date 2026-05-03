import { useState } from "react"
import { useEffect } from "react"
import Card from "./Card"

function Gallery(props){

  const [data, setData] = useState([])

  const callData = async () => {
    setData([])
    const res = await fetch(`https://picsum.photos/v2/list?page=${props.page}&limit=10`)
    setData(await res.json())
  }

  useEffect( () => {
    callData()
  },[props.page])

  return(
    <>
    {
      data == false?
      <div className="flex justify-center text-3xl m-5">Loading</div>:
      <div className="grid grid-cols-5 m-5 justify-items-center gap-y-5">
        {data.map((e)=><Card id={e.id} data={e}/>)}
      </div>
    }
    </>
  )
}

export default Gallery