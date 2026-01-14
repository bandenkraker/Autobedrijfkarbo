'use client';

import React from 'react';
import CookieConsent from 'react-cookie-consent';

const CookieConsentBanner = () => {
  return (
    <CookieConsent
      location="bottom"
      buttonText="Accepteren"
      declineButtonText="Weigeren"
      cookieName="karbo-cookie-consent"
      style={{ background: "#2B373B", borderRadius: "12px", margin: "10px", width: "calc(100% - 20px)" }}
      buttonStyle={{ color: "#4e503b", fontSize: "13px", background: "#fff", borderRadius: "8px", padding: "10px 20px" }}
      declineButtonStyle={{ fontSize: "13px", background: "transparent", border: "1px solid #fff", borderRadius: "8px", padding: "10px 20px", color: "#fff" }}
      expires={150}
      enableDeclineButton
    >
      Deze website gebruikt cookies om de gebruikerservaring te verbeteren. 
    </CookieConsent>
  );
};

export default CookieConsentBanner;
