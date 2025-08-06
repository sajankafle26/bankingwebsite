"use client";
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

function page() {
    let {cid}=useParams()
    let [data, setData]=useState([])
            useEffect(()=>{
                fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(a=>a.json()).then(b=>setData(b))
            },[cid])
  return (
     <>
        <div className="container py-5">
            <div className="row">
                {data.map(a=>(
 <div className="col-lg-3" key={a.id}>
                <img className='w-100' src={a.featured_image_src} alt="" />
                <p>{a.title.rendered}</p>
                </div>
                ))}
               
            </div>
        </div>
     </>
  )
}

export default page