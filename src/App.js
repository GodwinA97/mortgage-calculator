import logo from './logo.svg';
import './App.css';
import { useState, useEffect, useRef } from "react";


function App() {
 const [loanAmount, setLoanAmount] = useState(() => localStorage.getItem("loanAmount") || "");
const [interestRate, setInterestRate] = useState(() => localStorage.getItem("interestRate") || "");
const [loanTerm, setLoanTerm] = useState(() => localStorage.getItem("loanTerm") || "");
const [mortgageType, setMortgageType] = useState(() => localStorage.getItem("mortgageType") || "fixed");
const [propertyValue, setPropertyValue] = useState(() => localStorage.getItem("propertyValue") || "");
const [monthlyPayment, setMonthlyPayment] = useState(() => localStorage.getItem("monthlyPayment") || "");
  
const [showInstructions, setShowInstructions] = useState(false);
const [showResults, setShowResults] = useState(false);
const resultsRef = useRef(null);



   

  useEffect(() =>  {
  localStorage.setItem("loanAmount", loanAmount);
  localStorage.setItem("interestRate", interestRate);
  localStorage.setItem("loanTerm", loanTerm);
  localStorage.setItem("mortgageType", mortgageType);
  localStorage.setItem("propertyValue", propertyValue);
  localStorage.setItem("monthlyPayment", monthlyPayment); 
  }, [loanAmount, interestRate, loanTerm, mortgageType, propertyValue, monthlyPayment]);

  useEffect(() => {
  if (showResults && resultsRef.current) {
    resultsRef.current.scrollIntoView({ behavior: "smooth" });
  }
}, [showResults]);

   const handleSubmit = (e) => {
    e.preventDefault();

    const P = parseFloat(loanAmount);
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(loanTerm) * 12;

    if
     (!P || !r || !n) {
      setPropertyValue(null);
      setMonthlyPayment("Please enter all fields correctly.");
      return;
    }
    
    // Standard mortgage payment formula
   let multiplyType =
   mortgageType === "fixed" ? 1.10 :
   mortgageType === "adjustable" ? 1.05 :
   0.95;

    let multiplyInterest = 1 + (parseFloat(interestRate) / 200);

    const property = P * multiplyType * multiplyInterest;
    setPropertyValue(property.toFixed(2));

   // monthly payment
   const payment = 
   (P * r * Math.pow(1 + r, n)) /
   (Math.pow(1+r,n) - 1);
   setMonthlyPayment(payment.toFixed(2));

   setShowResults(true); 
};

const Clear = () => {
  localStorage.clear();
  setLoanAmount("");
  setInterestRate("");
  setLoanTerm("");
  setMortgageType("fixed");
  setPropertyValue("");
  setMonthlyPayment("");
  setShowResults(false);
  }

  
  return (
  <div className= "App">
    <h1>Mortgage Calculator</h1> 
    

   {showInstructions && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Glossary</h2>

      <p><strong><u>Loan Amount:</u></strong> The total amount you plan to borrow.</p>
      <p><strong><u>Interest Rate:</u></strong> The annual percentage charged by the lender.</p>
      <p><strong><u>Loan Term:</u></strong> The number of years to repay the mortgage.</p>
      <p><strong><u>Mortgage Type:</u></strong> Choose Fixed, Adjustable, or Interest-only.</p>
      <p><strong><u>Property Value:</u></strong> The system’s estimatedn value based on inputs.</p>
      <p><strong><u>Monthly Payment:</u></strong> Your calculated monthly repayment.</p>
      <p className='instruction'>Fill out all fields <strong>in figures</strong> before clicking 'calculate'.<br /><br /><br />
      After clicking <button className='guide1'>Calculate</button>, results will be shown below the form. You can click <button className='guide2'>Clear</button> to reset. <br /><br /><br />
      Mortgage types are available to choose from the mortgage type field, influencing the results.<br /><br /><br />
      Always hit  <button className='guide3'>ℹ️ Info/Help</button> for guidance!

      </p>

      <button className="close-btn" onClick={() => setShowInstructions(false)}>
        Close
      </button>
    </div>
  </div>
)}
   
  <div className="card">
   <button 
  className="info-btn" 
  onClick={() => setShowInstructions(true)}
  type="button"> ℹ️ Info / Help</button>

    <form className="calculator-form" onSubmit={handleSubmit}> 

    <div>
      <label>Loan Amount (£)</label> 
    <input type="number" min="0" placeholder='Figures only' required value={loanAmount} onChange={(e) => setLoanAmount (e.target.value)}/> 
    </div> 
    <div> 
      <label>Interest Rate (%)</label> 
    <input type="number" min="0" placeholder='Figures only' required step="0.01" value={interestRate} onChange={(e) => setInterestRate (e.target.value)}/> 
    </div>
     <div> 
      <label>Loan Term (years)</label> 
     <input type="number" min="0" placeholder='Figures only' required value={loanTerm} onChange={(e) => setLoanTerm (e.target.value)}/> 
     </div> 
     <div> 
      <label htmlFor="mortgageType">Mortgage Type</label>
       <select name="mortgageType" id="mortgageType"  value={mortgageType} onChange={(e) => setMortgageType (e.target.value)}>
    <option value="fixed">Fixed Rate</option>
    <option value="adjustable">Adjustable Rate</option>
    <option value="interest-only">Interest-only</option>
  </select>
     </div> 
     <button type="submit" className="calculateBtn" disabled={!loanAmount || !interestRate || !loanTerm || !mortgageType}>Calculate</button>
     <button type="button" className="clearBtn" onClick={Clear}  disabled={!loanAmount || !interestRate || !loanTerm || !mortgageType}>Clear Data</button>
      </form>
      </div>
      
      
       { showResults && (
        <div className='results' ref={resultsRef}>
        <h2>Results</h2>
        <p>Property Value: £{propertyValue}</p>
        <p>Monthly Payment: £{monthlyPayment}</p>
        <p>Mortgage Type: {mortgageType}</p>
        </div>
     )}
    </div>
  );
}


export default App;
