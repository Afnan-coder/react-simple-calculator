import { useState } from 'react'
import './App.css'

function App() {

  const [firstNum, setfirstNum] = useState('')
  const [secondNum, setsecondNum] = useState('')
  const [operator, setoperator] = useState('')
  const [result, setresult] = useState(0)
  const [rotating, setRotating] = useState(false);


  const handleresult = (e) => {

    if (operator === '+' || operator === '-' || operator === '/' || operator === '*' || firstNum !== '' || secondNum !== '') {

      switch (operator) {

        case '+':
          let result = parseInt(firstNum) + parseInt(secondNum)
          setresult(parseInt(result))
          break;

        case '-':
          let sub = parseInt(firstNum) - parseInt(secondNum)
          setresult(sub)
          break;


        case '*':
          let mul = parseInt(firstNum) * parseInt(secondNum)
          setresult(mul)
          break;


        case '/':
          let div = parseInt(firstNum) / parseInt(secondNum)
          setresult(div.toFixed(1))
          break;

        default:
          alert("Enter valid operator or numbers!")
          break;
      }
    } else {
      alert("Enter valid data")
    }


    e.preventDefault();
  }


  const handleRefresh = () => {
    setRotating(true); // start rotation
    setTimeout(() => {
      setRotating(false); // stop rotation after animation
      window.location.reload(); // refresh page
    }, 500); // 1 second rotation
  };


  return (
    <>
      <div className="container">
        <div className="form">

          <div className='btn-div'>
            <button
              className={`refreshBtn ${rotating ? "rotating" : ""}`}
              onClick={handleRefresh}
            >
              <svg xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24" height="24"
                fill="none" stroke="#141B34"
                strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.0092 2V5.13219C20.0092 5.42605 19.6418 5.55908 19.4537 5.33333C17.6226 3.2875 14.9617 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12" />
              </svg>
            </button>

          </div>

          <h1>Simple Calculator</h1>
          <form onSubmit={handleresult}>
            <div>
              <label>Enter first number: </label>
              <input type="number" value={firstNum} onChange={e => setfirstNum(e.target.value)} />
            </div>

            <div>
              <label>Enter Operator: </label>
              <input type="text" value={operator} onChange={e => setoperator(e.target.value)} />
            </div>

            <div>
              <label>Enter second number: </label>
              <input type="number" value={secondNum} onChange={e => setsecondNum(e.target.value)} />
            </div>
            <input type="submit" value="submit" />
            <p>Result : {result}</p>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
