import React, { Component } from "react";
import "./Faculty.css";
import axios from "axios";


export default class Faculty extends Component {
    /**
   * Constructor to initialize the component properties and state.
   * 
   * @param {Object} props - Component properties.
   */
    constructor(props) {
        super(props);
        this.state = {
            title: this.props.title,
            faculty: [], // Initialize as an empty array
        };
    }

    /**
   * Lifecycle method invoked immediately after the component is mounted.
   * Uses Axios to fetch data from an external API and update the component state.
   * 
   * Behavior:
   * - On success: Updates state with the retrieved data and sets `loaded` to `true`.
   * - On failure: Logs the error, updates state to indicate an error, and provides a user-friendly error message.
   * 
   * @returns {void}
   */
    componentDidMount() {
        axios
            .get("https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/people/faculty")
            .then((response) => {
                this.setState({
                    faculty: response.data.faculty, // Extract faculty array from response
                });
            })
            .catch((error) => {
                console.error("Error fetching faculty data:", error);
            });
    }

    /**
   * Renders the component UI.
   * 
   * @returns {JSX.Element} The JSX structure for the About component.
   */
    render() {
        const { title, faculty } = this.state;

        return (
            <div className="faculty">
                <h1 className="faculty-title">{title}</h1>
                <div className="faculty-list">
                    {faculty.length > 0 ? (
                        faculty.map((person, index) => (
                            <div key={index} className="faculty-card">
                                <img src={person.imagePath} alt={person.name} className="faculty-image" />
                                <h3>{person.name}</h3>
                                <p><strong>Position:</strong> {person.title}</p>
                                <p><strong>Email:</strong> {person.email}</p>
                                <p><strong>Office:</strong> {person.office || "N/A"}</p>
                            </div>
                        ))
                    ) : (
                        <p>Loading faculty data...</p>
                    )}
                </div>
            </div>
        );
    }

    
}
