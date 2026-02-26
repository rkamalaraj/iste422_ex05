import React from "react";
import "./Employment.css";
import axios from "axios";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";

export default class Employment extends React.Component {
    /**
   * Constructor to initialize the component properties and state.
   * 
   * @param {Object} props - Component properties.
   */
    constructor(props) {
        super(props);
        this.state = {
            title: this.props.title,
            employment: [], // Initialize as an empty array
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
            .get("https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/employment/employmentTable")
            .then((response) => {
                this.setState({
                    employment: response.data.employmentTable.professionalEmploymentInformation, // Extract faculty array from response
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
        return (
            <TableContainer component={Paper} className="container">
                <h2 className="title">{this.state.title}</h2>
                <Table className="table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Employer</TableCell>
                            <TableCell>Degree</TableCell>
                            <TableCell>City</TableCell>
                            <TableCell>Title</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {this.state.employment.map((job, index) => (
                            <TableRow key={index}>
                                <TableCell>{job.employer}</TableCell>
                                <TableCell>{job.degree}</TableCell>
                                <TableCell>{job.city}</TableCell>
                                <TableCell>{job.title}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        );
    }

    
}