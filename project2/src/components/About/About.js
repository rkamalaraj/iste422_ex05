import React from "react";
import "./About.css";
import loading from "./gears.gif";
import rit from "./rit-header.jpeg";
import axios from "axios";
import { Modal, Box, Button, Typography } from "@mui/material";

/**
 * About Component
 * 
 * This class-based React component dynamically loads JSON data and displays an "About" section.
 * It includes a button that triggers an MUI modal to show a quote.
 */
export default class About extends React.Component {
  /**
   * Constructor to initialize the component properties and state.
   * 
   * @param {Object} props - Component properties.
   */
  constructor(props) {
    super(props);
    this.state = {
      title: this.props.title,
      about: {},
      loaded: false,
      showQuote: false,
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
    axios.get("https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/about/")
        .then((response) => {
            this.setState({
                about: response.data,
                loaded: true,
            });
        })
        .catch((error) => {
            console.log(error);
            this.setState({
                loaded: true,
                error: "Failed to load data. Please try again later.",
            });
        });
  }

  /**
   * Opens the MUI modal to display the quote.
   */
  handleOpen = () => {
    this.setState({ showQuote: true });
  };

  /**
   * Closes the MUI modal.
   */
  handleClose = () => {
    this.setState({ showQuote: false });
  };

  /**
   * Renders the component UI.
   * 
   * @returns {JSX.Element} The JSX structure for the About component.
   */
  render() {
    const { title, about, loaded, showQuote } = this.state;

    let content;
    if (!loaded) {
        content = (
            <div> 
                <img src={loading} alt="loading" />
            </div>
            );
    } else {
        content = (
            <div className="header">
                <div className="header-img">
                <img src={rit} alt="rit main campus" />
                </div>

                <div className="header-whitebox">
                <h1>{title}</h1>
                <h1 className="about-subtitle">{about.title}</h1>
                <p>{about.description}</p>
                <Button className="button" variant="contained" onClick={this.handleOpen}>
                    Show Quote
                </Button>
                <Modal open={showQuote} onClose={this.handleClose}>
                    <Box sx={{
                        position: "absolute", top: "50%", left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: 600,
                        bgcolor: "background.paper", boxShadow: 24, p: 4
                        }}>
                        <Typography variant="body1" sx={{fontFamily: 'Segoe UI'}}> "{about.quote}"</Typography>
                        <Typography sx={{mt: 2, fontFamily: 'Segoe UI'}} align="right"> -- {about.quoteAuthor}</Typography>
                        <Button className="button" variant="contained" onClick={this.handleClose} sx={{mt: 2}}> Close</Button>
                    </Box>
                </Modal>
                </div>
            </div>
            );
    }

    return (
        <div className="about">
            {content}
        </div>
        );
  }
}