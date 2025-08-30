
import Header from "./components/header"
import Menu from "./components/sideMenu"
import Footer from "./components/footer/footer";
import SessionPage from "./components/pages/SessionsPage";
import DashboardPage from "./components/pages/DashboardPage";
import { Routes, Route } from "react-router-dom";
import styled from "styled-components";
const Wrapper1 = styled.div`
  display: flex;
  flex-direction:column;
`;
const Wrapper2 = styled.div`
  display: flex;
  
`;
function App() {
  return (
    <>
      <Wrapper1>
        <Header />
        <Wrapper2>
        <Menu/>
        <Routes>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/sessions" element={<SessionPage />} />
        </Routes>
        </Wrapper2>
      </Wrapper1>
      <Routes>
        <Route path="/sessions" element={<Footer />} />
      </Routes>
    </>
  );
}

export default App;
