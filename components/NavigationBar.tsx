import React from 'react'

const NavigationBar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li>
          <a href="/" className="hover:text-gray-300">
            Interviewer Assitant  
          </a>
        </li>
        <li>
          <a href="/interviews" className="hover:text-gray-300">
            Interviews
          </a>
        </li>
        <li>
          <a href="/questions" className="hover:text-gray-300">
            Questions
          </a>
        </li>
        <li>
          <a href="/records" className="hover:text-gray-300">
            Records
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default NavigationBar;