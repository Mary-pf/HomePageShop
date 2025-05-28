import React from "react";
import SignUp from "./pages/sign-Up/SignUp";
import Index from ".";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import CognitiveMap from "./dashboard/pages/CognitiveMap";
import Key from "./dashboard/layout/key/Key";
import VIP from "./dashboard/layout/vip/Vip";
import Mycourses from "./dashboard/pages/MyCourses";
import MyRoadmaps from "./dashboard/pages/MyRoadmaps";
import UserSettings from "./dashboard/layout/UserSettings";
import WalletRecharge from "./dashboard/layout/wallet/WalletRecharge";
import SmartChat from "./dashboard/pages/SmartChat";
import Dashboard from "./dashboard/components/Dashboard";
import WhatsAppButton from "./dashboard/layout/Support";
import Shop from "./dashboard/components/Shop";
import './assets/css/style.css'

const App = () => {
  return (
    <>
      <WhatsAppButton />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/home" element={<Dashboard />} />
        {/* <Route path="/shop" element={<Courses />} /> */}
        <Route path="/roadmaps" element={<CognitiveMap />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/key" element={<Key />} />
        <Route path="/vip" element={<VIP />} />
        <Route path="/wallet" element={<WalletRecharge />} />
        <Route path="/user" element={<UserSettings />} />
        <Route path="/ai" element={<SmartChat />} />
        <Route path="/records" element={<Mycourses />} />
        <Route path="/customer" element={<MyRoadmaps />} />
      </Routes>
    </>
  );
};

export default App;
