/** @format */
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Components/Home";
import CalendarPage from "./Components/CalendarPage";

function App() {
  return (
    <>
      <div className='navbar bg-base-100'>
        <Link to='/' className='btn btn-ghost normal-case text-xl'>
          SL News Capsule
        </Link>
        <Link to='/calendar' className='btn btn-ghost'>
          📅 Calendar
        </Link>
      </div>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/calendar' element={<CalendarPage />} />
      </Routes>
    </>
  );
}

export default App;
