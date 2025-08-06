import React from 'react'

function Footer() {
  return (
    <footer className='bg-dark text-white py-2'>
        <div className="container">
            <div className="row">
              
  <div className="col-lg-4">
    <br />
    <img alt="bankingkhabar" src="https://bankingkhabar.com/wp-content/uploads/2022/08/logo1-1.jpg" width={170} style={{display: 'block', marginBottom: 20, width: '60%'}} />
    <br />
    <ul style={{color: '#fff'}}>
      <li><i className="fa fa-list-alt" aria-hidden="true" /><span> सूचना विभाग दर्ता नं : </span>  २९१/०७३-७४66 </li>
      <br />
      <li><i className="fa fa-phone" aria-hidden="true" /><span> फोन नं :</span> 9851215417, 9851215418</li>
      <li><i className="fa fa-envelope-o" aria-hidden="true" /><span> समाचार :</span> <a href="mailto:mail@sitename.com">bankingkhabar72@gmail.com </a></li>
      <li><i className="fa fa-envelope-o" aria-hidden="true" /><span> विज्ञापन :</span> <a href="index-2.html"> bankingkhabaradv@gmail.com </a></li>
    </ul>
  </div>
  <div className="col-lg-4 offset-lg-4 text-end">
    <div className="footer1" style={{marginTop: 20}}>
      <h3 className="title-left title-style03 underline03">Chief Editor</h3>
      <ul>
        <li style={{color: '#fff'}}>Madhav Nirdosh</li>
      </ul>
      <h3 className="title-left title-style03 underline03">Coordinator</h3>
      <ul>
        <li style={{color: '#fff'}}>Sandip B. K </li>
      </ul>
    </div>
  </div>
</div>

            
        </div>
    </footer>
  )
}

export default Footer