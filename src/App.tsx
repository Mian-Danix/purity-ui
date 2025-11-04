import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./viwes/Dashboard";
import Table from "./viwes/Table";
import Billing from "./viwes/Billing";
import Setting from "./viwes/Setting";
import Profile from "./viwes/Profile";
import SignIn from "./viwes/SignIn";
import SignUp from "./viwes/SignUp";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="tables" element={<Table />} />
          <Route path="billing" element={<Billing />} />
          <Route path="setting" element={<Setting />} />
          <Route path="profile" element={<Profile />} />
          <Route path="signin" element={<SignIn />} />
          <Route path="signup" element={<SignUp />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
