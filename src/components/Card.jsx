function Card(props){
  return(
    <>
      <div className="w-50 h-45 bg-[#111] rounded-lg">
        <img className="h-30 w-full object-cover rounded-t-lg" src={props.data.download_url} alt="" />
        <h2 className="text-xl mt-3 ml-3 overflow-hidden text-nowrap text-ellipsis w-[90%]">{props.data.author}</h2>
      </div>
    </>
  )
}

export default Card