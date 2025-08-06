"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

function Navbar() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/categories`).then(a=>a.json()).then(b=>setData(b))
    },[])
  return (
    < > 
    <nav className="navbar navbar-expand-lg bg-danger navbar-dark">
  <div className="container">
    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="/">मुख्य  पेज</Link>
        </li>
        {data.map((a)=>(
 <li className="nav-item" key={a.id}>
          <Link className="nav-link" href={`/category/${a.id}`}>{a.name}</Link>
        </li>
        ))}
       
        
      </ul>
       
    </div>
  </div>
</nav>

    </ >
  )
}

export default Navbar