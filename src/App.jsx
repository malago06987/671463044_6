import { useState } from 'react'

import './App.css';
function App() {
const[myObj,setObj]=useState({firstname:"",lastname:"",country:""});
const[data,setData]=useState([])
function objHendle(event){
setObj({...myObj,[event.target.name]:event.target.value,});
}
constaddData=(event)=>{
  event.preventDefault();
 setData([...data,{...myObj}])
}
 return (
  <div className="container">
  <h3>Form Input Data</h3>
    <form action="/action_page.php">
      <label htmlFor="fname">First Name</label>
      <input type="text" id="fname" name="firstname" placeholder="Your name.." onChange={objHendle} />
      <label htmlFor="lname">Last Name</label>
      <input type="text" id="lname" name="lastname" placeholder="Your last name.." onChange={objHendle} />
      <label htmlFor="country">Country</label>
      <select id="country" name="country" onChange={objHendle}>
        <option value="australia">Australia</option>
        <option value="canada">Canada</option>
        <option value="usa">USA</option>
      </select>
      <input type="submit" defaultValue="Submit" onClick={addData}/>
    </form>
    First Name:{myObj.firstname}<br/>
    Last Name:{myObj.lastname}<br/>
    Country:{myObj.country}<br/>
    <ul>ตัวแปร Array จาก useState : 
{data.map((item, i) => (<li>{item.firstname}{"   "} {item.lastname}{"  "}{item.country}</li>))}
    </ul>
  </div>
  );
}
export default App;

