
import { useState } from "react";
import AddSchool from "../components/addSchool";
import ShowSchool from "../components/showSchools";

export default function Home() {
  const [activeTab, setActiveTab] = useState("info");

  return (
    <div style={pageStyle}>
     
      <nav style={navStyle}>
        <h1>School Management Portal</h1>
        <div>
          <button style={buttonStyle} onClick={() => setActiveTab("info")}>Home</button>
          <button style={buttonStyle} onClick={() => setActiveTab("add")}>Add School</button>
          <button style={buttonStyle} onClick={() => setActiveTab("show")}>Show Schools</button>
        </div>
      </nav>

     
      <main style={mainStyle}>
        {activeTab === "info" && (
          <>
            <h1>Welcome to the School Management Portal</h1>
            <p>
              This portal helps manage schools efficiently. You can add new school details,
              view registered schools, and organize records in one place.
            </p>
            <blockquote style={quoteStyle}>
              🌱 "Education is the most powerful weapon which you can use to change the world." – Nelson Mandela
            </blockquote>
          </>
        )}
        {activeTab === "add" && <AddSchool />}
        {activeTab === "show" && <ShowSchool />}
      </main>

      
      <footer style={footerStyle}>
        <p>© {new Date().getFullYear()} School Management Portal | Built by Payal_Sune and dedicat to learning</p>
      </footer>
    </div>
  );
}


const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  backgroundImage: "url('/SchoolImages/bg.jpg')", 
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
};


const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 50px",
  backgroundColor: "rgba(25, 118, 210, 0.9)", 
  color: "white",
};


const buttonStyle = {
  margin: "0 10px",
  padding: "6px 12px",
  backgroundColor: "white",
  color: "#1976d2",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};


const mainStyle = {
  flex: 1,
  padding: "50px",
  textAlign: "center",
  backgroundColor: "rgba(0,0,0,0.4)", 
  borderRadius: "12px",
  margin: "20px",
};


const quoteStyle = {
  marginTop: "20px",
  fontSize: "1.2rem",
  fontStyle: "italic",
  color: "#ffeb3b",
};


const footerStyle = {
  textAlign: "center",
  padding: "15px",
  backgroundColor: "rgba(16, 73, 130, 0.9)",
  color: "white",
};
