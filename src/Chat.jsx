import './chat.css'
import { BsStars } from "react-icons/bs";

import { FiSend } from "react-icons/fi";

export default function Chat() {
    return (

        <>
            <div className='contaniner3'>

                <div className='cbox'>
                    <div className='cfirst'>

                        <button><BsStars /></button>
                        <div>
                            <h4>   Dex AI   </h4>
                            <p>Finance Assistant</p>
                        </div>


                    </div>
                        <div className='csencond'>

                                 <button><BsStars /></button>
                                  <h4>How can I help?</h4>
                                  <p>Ask about your spending</p>
                                  <div className='btn'>

                                    <button>Last month's spending</button>
                                    <button>Top categories</button>
                                    <button>This week's expenses</button>
                                    <button>Compare to last month</button>
                                  </div>




                        </div>

                        <div className="cthird">
      <input type="text" placeholder="Ask something..." />
      <button className="send-btn">
        <FiSend />
      </button>
    </div>











                </div>


            </div>











        </>


    )
}