"use client";

import Faster from "@/components/Faster";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Faqs from "@/components/Faqs";
import Pic from "@/components/Pic";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Listing from "@/components/Listing";
import Amazon from "@/components/Amazon";
import Descripio from "@/components/Descripio";
import data from "@/components/Card";
import Card from "@/components/Card";
import Group from "@/components/Group";
import Start from "@/components/Start";
import Table from "@/components/Table";
function Home() {
  return (
    <div>
       <Navbar />
      <Start />
        <Table/>
      <Group />
      <Card />
      <Descripio />
      <Amazon />
      <Listing />
      <Contact />
      <Clients />
      <Faster />
      <Pic />
      <Faqs />
      <Footer /> 
    

      {/* 
      <Faqs />
      <Pic />
      <Faster />
      <Footer /> 
       <Clients /> 
       <Contact/>
      <Listing/> */}
      {/* <Amazon /> */}
      {/* <Descripio/> */}
      {/* <Card /> */}
      {/* <Group /> */}
    </div>
  );
}
export default Home;
