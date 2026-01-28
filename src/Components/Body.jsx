import React, { useEffect } from 'react'
import ResturentCard from './ResturentCard'
import './Body.css'
import { useState } from 'react'
import Shimmer from './Shimmer'

const Body = () => {
    const [Resturent,setResturent]=useState([])
    const [inputData,setinputData]=useState("")
    const [newData,SetnewData]=useState([])
    const [loading,setLoading]=useState(true)
    
    useEffect(()=>{
        const fetchdata=async()=>{
            try {
                const Data= await fetch("https://namastedev.com/api/v1/listRestaurants")
                const res=await Data.json()
                setResturent(res.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
                SetnewData(res.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchdata()
    },[])
  return loading ? <Shimmer /> : (
    <div className='Body-data'>
        <div className='filter-card'>
            <input type="text" placeholder="Search" value={inputData} onChange={(e)=>setinputData(e.target.value)}/>
            <button onClick={()=>{const filterData=Resturent.filter((s)=>s.info.name.toLowerCase().includes(inputData.toLowerCase()));SetnewData(filterData);console.log(filterData)}} className='b1'>Search</button>
            <button onClick={()=> {const Data=Resturent.filter((i)=>i.info.avgRating>4.5);SetnewData(Data);console.log(Data)}}>Top Rated</button>
            <button onClick={()=>SetnewData(Resturent)}>All</button>
        </div>
    <div className='cardsData'>
        <h2 style={{width: '100%', textAlign: 'center', color: '#3d4152', marginBottom: '20px'}}>
            Restaurants ({newData.length})
        </h2>
        {
            newData.map((res)=><ResturentCard key={res.info.id} resData={res.info}/>)
        }</div>
    </div>
  )
}

export default Body