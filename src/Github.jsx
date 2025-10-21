import React,{useEffect,useState} from 'react'
import {useLoaderdata} from 'react-router-dom'

function GitHub() {

    const data=useLoaderdata()


    // const [data,setdata]=useState([])
    // useEffect(()=>{
    //     fetch("----------------")
    //     .then(Response=>Response.json())
    //     .then(data=>{
    //         console.log(data);
    //         setdata(data)

    //     })
    // },[])

  return (
    <div>
        <h2>Github Followers {data.followers}</h2>
        <img src={data.avatar-url} alt="Git picture" width={300} />
    </div>
  )
}

export default GitHub


export const GithubInfoLoader=async()=>{
    const response= await fetch('https://api.github.com/users/hiteshchoudhary')
    return response.json()
}