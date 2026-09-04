import React from 'react'
import html2pdf from 'html2pdf.js'
import {QRCodeSVG} from 'qrcode.react'

function Home() {
  return (
    <>
    <div className="content p-1 w-1/2" id='content'>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem aspernatur neque quibusdam consequuntur quam, odit, laborum asperiores vero ab tenetur voluptas exercitationem nesciunt, dignissimos corrupti! Est corrupti suscipit illum dolorem.
    </div>
    <button onClick={()=> download()} className='bg-blue-500 text-white font-bold p-2 rounded cursor-pointer'>Download</button>
    <h1>Share Content</h1>
    
    
 
    </>
  )
  //download button.....................................................
  function download(){
    const content = document.getElementById('content');
    html2pdf().from(content).save("content.pdf");
  }

}

export default Home;
