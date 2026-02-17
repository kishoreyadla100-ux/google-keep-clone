import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../style.css"; 

function App() {
  return (
    <div>
      <Header />
      <div className="note">
        <h1>Status Check</h1>
        <p>If you see this yellow header and this note, the app is finally working!</p>
      </div>
      <Footer />
    </div>
  );
}

export default App;