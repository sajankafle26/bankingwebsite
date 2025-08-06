"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

function News(props) {
      let [data, setData]=useState([])
            useEffect(()=>{
                fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${props.id}`).then(a=>a.json()).then(b=>setData(b))
            },[])
  return (
     <>
     <section>
        <div className="container">
            <h2>{props.title}</h2>
              <Swiper
        slidesPerView={4}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {data.map(a=>(

       
        <SwiperSlide key={a.id}>
             <img className='w-100 thumb' src={a.featured_image_src} alt="" />
             <p className='fw-bold py-2'>{a.title.rendered}</p>
        </SwiperSlide>
         ))}
        
      </Swiper>
        </div>
     </section>
     </>
  )
}

export default News