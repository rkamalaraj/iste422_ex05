import React from "react";
import './App.css';
import About from './components/About/About';
import Degrees from "./components/Degrees/Degrees";
import Minors from "./components/Degrees/Minors";
import Faculty from "./components/Faculty/Faculty";
import Coop from "./components/Employment/Coop";
import Employment from "./components/Employment/Employment";



export default class App extends React.Component {
    
    /**
   * Renders the component UI.
   * 
   * @returns {JSX.Element} The JSX structure for the About component.
   */
    render() {
        return (
            <div className='App'>
                <section id='About' ><About title='iSchool @ RIT'/></section>
                <section id='Degrees' className="section-container">
                    <Degrees/>
                    <Minors/>
                </section>
                <section id='Employment' className="section-container">
                    <Coop title="Co-Op Table"/>
                    <Employment title="Employment Table" />
                </section>
                <section id='Faculty' className="faculty-container"><Faculty title='Meet Our Faculty!' /></section>
            </div>
        );
    }
}