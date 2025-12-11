import {useState,useEffect} from "react";
import Card from "./Card";

export default function Countries() {  
    
      const [country, setCountry] = useState([]); 

      useEffect(() =>  {
      
      const fetchCountries = async () => { 
    try{
        const callAPI = await fetch("https://xcountries-backend.labs.crio.do/all");
        const jsonRes = await callAPI.json();     // useEffect (() => {}, []);
        setCountry(jsonRes);
      }
      catch(error)
      {
         console.error("Error fetching data:",error);
      }
    };  
      fetchCountries();  //callingfunction
  }, []); 

      return (
      <div style={{display: "flex", gap: "12px",flexWrap: "wrap"
       }}>

        {country.map((item) => (
            <Card flag={item.flag} name ={item.name} key={item.abbr}/>
            
        ))} 
        </div> 
  );
        
 }

