import { Route, Routes } from "react-router-dom"
import { Error, Home, LandingPage, Layout, SignIn, SignUp } from "./pages"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/sign-up" element={<SignUp />}/>
        <Route path="/sign-in" element={<SignIn />}/>
        <Route path="*" element={<Error />}/>
        <Route path="/" element={<LandingPage />} />
        <Route path="/" element={<Layout />}>
          <Route path="/home" element={<Home />}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App
