import React ,{useState} from 'react'

export default function TextForm(props) {
  const [text, setText] = useState('');


  const handleUpClick = ()=>{
    //console.log("Uppercase was clicked" +text);
    let newText  = text.toUpperCase();
    setText(newText); // corrext way to change the state
    props.showAlert("Converted to uppercase!", "success");
  }

  const handleLoClick = ()=>{
    //console.log("Uppercase was clicked" +text);
    let newText  = text.toLowerCase();
    setText(newText); // corrext way to change the state
    props.showAlert("Converted to lowercase!", "success");
  }
  const handleOnChange = (event)=>{
    setText(event.target.value); // yaha yeh onChange jo hai wo listen kr rha hai . jab bhi kuch change hoga to yeh function call hoga .
  }

  const handleCopy=()=>{
    var text = document.getElementById("mybox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Copied to clipboard!", "success");
  }

  const handleExtraSpaces=()=>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "))
    props.showAlert("Extra spaces removed!", "success");
  }
  const handleClear =() =>{
     let newText  = '';
    setText(newText);
      props.showAlert("Text cleared!", "success");
  }

  return (
    <>
        <div className='container' style={{color: props.mode === 'dark'?'white':'#042743'}}>
            <h1>{props.heading}</h1>
            <div className="mb-3">
            <textarea className="form-control" value={text} onChange ={handleOnChange} style={{backgroundColor: props.mode === 'dark'?'grey':'white', color: props.mode === 'dark'?'white':'#042743'}} id="mybox" rows="8" ></textarea>
            </div>
            <button className="btn btn-primary mx-2" onClick ={handleUpClick}>Convert to Uppercase</button>
             <button className="btn btn-primary mx-2" onClick ={handleLoClick}>Convert to Lowercase</button>
             <button className="btn btn-primary mx-2" onClick ={handleCopy}>Copy Text</button>
             <button className="btn btn-primary mx-2" onClick ={handleExtraSpaces}>Remove Extra Space</button>
             <button className="btn btn-primary mx-2" onClick ={handleClear}>Clear Text</button>
        </div>
        <div className="container my-3" style={{color: props.mode === 'dark'?'white':'#042743'}}>
          <h2>Your text summary</h2>
          <p>{text.split(" ").length} words and {text.length} characters</p>
          <p>{0.008 * text.split(" ").length} Minutes read</p>
          <h2>Preview</h2>
          <p>{text.length>0? text:"Enter something in the textbox above to preview it here"}</p>
        </div>
      </>
  )
}

