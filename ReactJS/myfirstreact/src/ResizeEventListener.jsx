import React,{useState,useEffect} from 'react'

function ResizeEventListener() {
  const [screenSize,setScreenSize] = useState({
    width:window.innerWidth,
    height:window.innerHeight,
  });

  const updateScreenSize = () =>{
    setScreenSize({
      width : window.innerWidth,
      height : window.innerHeight,
    });
  }

  useEffect(() => {
    window.addEventListener('resize',updateScreenSize);
    return ()=>{
      window.removeEventListener('resize',updateScreenSize);
    }
  },[]);



  return (
    <div>ResizeEventListener
      <h1>Scree Size Example</h1>
      <p>Resize the window to see the screen size</p>
      <p style={{color : "red"}}>Width : {screenSize.width}px</p>
      <p style={{color : "red"}}>Height : {screenSize.height}px</p>

    </div>
  )
}

export default ResizeEventListener