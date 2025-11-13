import { useState } from 'react'
import './index.css'

function App() {
  const [isAllCheck, setIsAllCheck] = useState(false)
  const [isPageCheck, setIsPageCheck] = useState([false, false, false, false])

  const handleCheckBox = (i) => {
    const updatedCheckBoxes = isPageCheck.map((val, index) => i === index ? !val : val)
    setIsPageCheck(updatedCheckBoxes)
    setIsAllCheck(updatedCheckBoxes.every(Boolean))
  }

  const handleAllCheck = (e) => {
    setIsAllCheck(e.target.checked)
    setIsPageCheck(isPageCheck.map(val => isAllCheck ? false : true))
  }

  const handleClearList = () => {
    if (!isPageCheck?.find(val => val == true)) {
      alert('Kindly perform an action first.')
    } else {
      setIsAllCheck(false)
      setIsPageCheck(isPageCheck.map(val => false))
    }
  }

  return (
    <>
      <div className="popUpCardContainer capitalize font-medium text-[1.4rem] flex justify-center items-center h-screen text-[#1F2128]">
        <div className="popUpCard w-1/4 px-10 py-7 border-[#eee] border-solid border rounded-[0.6rem] shadow-[0_8px_15px_rgba(20,20,20,0.12),0_0_4px_rgba(20,20,20,0.10)] flex flex-col gap-5">
          <label htmlFor='all' className="selectAll cardOpt">
            <p>all pages</p>
            <input
              type="checkbox"
              id="all"
              className='w-[1.6rem] h-[1.6rem]'
              checked={isAllCheck}
              onChange={(e) => handleAllCheck(e)}
            />
          </label>
          <div className='gap-3 flex flex-col py-3 border-y border-[#CDCDCD] border-solid'>
            {isPageCheck.map((inp, i) => {
              return (
                <label htmlFor={`page${i}`} className='cardOpt' key={i}>
                  <p>page {i + 1}</p>
                  <input
                    type="checkbox"
                    id={`page${i}`}
                    className='w-[1.6rem] h-[1.6rem]'
                    checked={inp}
                    onChange={() => handleCheckBox(i)}
                  />
                </label>
              )
            })}
          </div>
          <button
            type='button'
            className='bg-[#FFCE22] block w-full py-2.5 rounded-lg capitalize cursor-pointer mt-1.5 hover:bg-[#FFD84D] active:bg-[#FFCE22] transition-colors duration-400'
            onClick={handleClearList}>
            done
          </button>
        </div>
      </div>
    </>
  )
}

export default App
