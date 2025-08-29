import { BrowserRouter as Router,Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './features/components/Navbar'
import LoginPage from './features/AuthSlice/LoginPage'
import SignUpPage from './features/AuthSlice/SignUpPage'
import { useAppSelector } from './app/hook'
import { getCurrentUser } from './features/AuthSlice/authSlise'
import UserList from './features/UserSlice/UsersList'
import SingleChat from './features/ChatSlice.ts/SingleChat'

const ProtectedRoute = ({children}: {children: React.ReactNode}) => {
  const currentUserSelector = useAppSelector(getCurrentUser)

  if (currentUserSelector) {
    return children
  } else {
    return <Navigate to={'/'} replace></Navigate>
  }
}


function App() {
  return <Router>
      <div className='App'>
        <Navbar/>
        <Routes>
          <Route path='/' element = {<LoginPage/>}></Route>
          <Route path='/signup' element = {<SignUpPage/>}></Route>
          <Route path='/*' element={
            <ProtectedRoute>
              <Routes>
                <Route path='/users' element = {<UserList/>}></Route>
                <Route path='/chat/:userId' element={<SingleChat/>}></Route>
              </Routes>
            </ProtectedRoute>
          }></Route>
        </Routes>
      </div>
  </Router>
}

export default App
