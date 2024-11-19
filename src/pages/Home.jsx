import React, { useState } from "react";
import Header from "../components/Header";
import Countdown from "../components/countdown";
import PopupForme from "../components/PopupForme";
import CheckTicketInfonContenair from "../components/CheckTicketInfonContenair";
import HomeContenair from "../components/HomeContenair";

const Home = () => {
  const [popupPhase1, setPopupPhase1] = useState(false);
  const [popupPhase2,setPopupPhase2]=useState(false)
  const buttonTitle= 'Download you ticket'
  const HeaderTitle="You just Got your ticket"
  const ParagraphDescrption="Another phrase that give explanation and clarify the context for those who came in without knowing what this plateform is for"

  const handlePopupPhase1 = () => setPopupPhase1((prev) => !prev);
  const handlePopupPhase2 = () => setPopupPhase2((prev) => !prev);

  return (
    <div className=" h-full  grid  items-start gap-12  ">
      {/* Header */}
      <Header />
      {/* Main Content */}
      <HomeContenair popupPhase1State={popupPhase1} handlePopupPhase1={handlePopupPhase1}  />

      {/* Popup Form  phase1*/}
      {popupPhase1 && <PopupForme popupPhase1State={popupPhase1} handlePopupPhase1={handlePopupPhase1}  />}
        {/* Popup  phase2*/}

      {/* {popupPhase1 &&    <CheckTicketInfonContenair buttonTitle={buttonTitle} HeaderTitle={HeaderTitle} ParagraphDescrption={ParagraphDescrption}  />} */}
    </div>
  );
};

export default Home;
