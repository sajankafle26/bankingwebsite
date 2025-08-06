import React from 'react'
import Image from "next/image";
import { FaFacebook } from "react-icons/fa6";
function Header() {
    return (
        <>
            <section className='bg-dark text-white py-2'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            नेपाली समय १२ : ४१ : ३० मध्यान्ह   वि सं २०८२ श्रावण २१ बुधवार
                        </div>
                        <div className="col-lg-6 text-end">
                            <FaFacebook />
                        </div>
                    </div>
                </div>
            </section>
            <header className='py-3'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4">
                            <Image
                                
                                src="/logo.jpg"
                                alt="Next.js logo"
                                width={280}
                                height={58}
                                priority
                            />
                        </div>
                        <div className="col-lg-7 offset-lg-1">
                            <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2019/03/prabhumoney.gif" alt="" />
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
