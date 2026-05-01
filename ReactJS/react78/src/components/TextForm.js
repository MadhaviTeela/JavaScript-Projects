import React, { useState } from 'react'


export default function TextForm(props) {
  const [text, setText] = useState("");
  const [isItalic,setIsItalic] = useState(false);
  const [isBold,setIsBold] = useState(false);

  const [isStrike,setIsStrike] = useState(false);

  const handleUpClick = () => {
    console.log("UpperCase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
    // setText();
  }
  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
  }
  const handleOnChange = (e) => {
    console.log('On change');
    setText(e.target.value);
  }
  const handleReverseText = () => {
    let newText = text.split('').reverse().join(''); // Split the string into an array, reverse it, and join it back
    setText(newText);
  };

  const handleAlternateText = () => {
    let newText = text.split('').map((char,index)=>index % 2 === 0 ? char.toLowerCase() : char.toUpperCase()).join(''); // Split the string into an array, reverse it, and join it back
    setText(newText);
  };
  const handleItalicText = () => {
    setIsItalic(!isItalic);
  }
  const handleBoldText = () => {
    setIsBold(!isBold);
  }
  const handleBinaryCode = () => {
    let inputText = text;
    let binaryString = '';
    for(let i = 0 ; i < inputText.length ; i++){
         let binaryChar = inputText[i].charCodeAt(0).toString(2);
         binaryString += binaryChar.padStart(8,'0');
    }
    setText(binaryString);
  }
  const handleStrikeThrough = () => {
    setIsStrike(!isStrike);
  }
  const handleClear = () => {
    let newText = '';
    setText(newText);
  }
  return (
    <div>
      <div className="container">
        <h1>{props.heading}</h1>
        {/* <p>{text}</p> */}
        <div className="mb-3">
          {/* <label for="exampleFormControlTextarea1" class="form-label"></label> */}
          <textarea className="form-control" id="myBox" rows="3" value={text} onChange={handleOnChange} style={{fontStyle : isItalic?'italic': 'normal' , textDecoration : isStrike ? 'line-through' : 'none',fontWeight : isBold ? 'bold' :'normal'}}></textarea>
        </div>
        <button className='btn btn-primary mx-2 my-2' onClick={handleUpClick}>Covert to UpperCase</button>
        <button className='btn btn-primary mx-2 my-2' onClick={handleLowClick}>Covert to LowerCase</button>
        <button className='btn btn-primary mx-2 my-2' onClick={handleReverseText}>Reverse text</button>
        <button className='btn btn-primary mx-2 my-2' onClick={handleAlternateText}>Alterante text</button>
        <button className='btn btn-primary mx-2 my-2' onClick={handleItalicText}>Italic text</button>
        <button className='btn btn-primary mx-2 my-2' onClick={handleBoldText}>Bold text</button>

        <button className='btn btn-primary mx-2 my-2' onClick={handleBinaryCode}>Binary Code</button>
        <button className='btn btn-primary mx-2 my-2' onClick={handleStrikeThrough}>StrikeThrough</button>

        <button className='btn btn-primary mx-2 my-2' onClick={handleClear}>Clear</button>


      </div>
      <div className="container">
        <h2>Your text summary</h2>
        <p>{text.split(" ").length} words and {text.length} characters!</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h3>Preview</h3>
        <p style={{fontStyle : isItalic?'italic': 'normal' , textDecoration : isStrike ? 'line-through' : 'none',fontWeight : isBold ? 'bold' :'normal'}}>{text}</p>
      </div>

    </div>
  )
}
