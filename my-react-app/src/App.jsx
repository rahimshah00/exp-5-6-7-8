import React from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClickButton from "./components/ClickButton";
import GreetUser from "./components/GreetUser"; 
import Counter from "./hooks/Counter";
import LoginControl from "./hooks/LoginControl";
import Timer from "./hooks/timer";
function App() {
  const appTitle = "My First React Application";
  const year = new Date().getFullYear();

  return (
    <div id="container">
      <Header title={appTitle} />

      <main>
        <p>Welcome to my first React application!</p>
        <ClickButton />
        <GreetUser />  
        <Counter />
        <LoginControl />
        
        {/* Timer Section */}
        <div>
          <h2>My Timer App</h2>
          <Timer />
        </div>
      </main>

      {/* Footer handles copyright */}
      <Footer copyright={`© ${year} My First React App`} />
    </div>
  );
}

export default App;
