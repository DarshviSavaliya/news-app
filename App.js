
import './App.css';

import NavBar from './components/NavBar';
import News from './components/News';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";


const App = ()=> {
   const pageSize = 15;
  const apikey = process.env.REACT_APP_NEWS_API

    return (
      <div>
        <Router>
        <NavBar/>
        <Routes>
          <Route exact path="/" element={<News apikey={apikey} key="general" pageSize={pageSize} country="us" category="general"/>}/>
          <Route exact path="/business" element={<News apikey={apikey}  key="Business" pageSize={pageSize} country="us" category="Business"/>}/>
          <Route exact path="/entertainment" element={<News apikey={apikey} key="Entertainment" pageSize={pageSize} country="us" category="Entertainment"/>}/>
          <Route exact path="/general" element={<News apikey={apikey}  key="General" pageSize={pageSize} country="us" category="General"/>}/>
          <Route exact path="/health" element={<News apikey={apikey} key="Health" pageSize={pageSize} country="us" category="Health"/>}/>
          <Route exact path="/science" element={<News apikey={apikey}  key="Science" pageSize={pageSize} country="us" category="Science"/>}/>
          <Route exact path="/sports" element={<News apikey={apikey}  key="Sports" pageSize={pageSize} country="us" category="Sports"/>}/>
          <Route exact path="/technology" element={<News apikey={apikey} key="Technology" pageSize={pageSize} country="us" category="Technology"/>}/>
        </Routes>
        </Router>
      </div>
    )
}

export default App
