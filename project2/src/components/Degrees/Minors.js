import React from "react";
import "./Degrees.css";
import axios from "axios";
import { Accordion, AccordionSummary, AccordionDetails, Typography,  Card, CardContent, Container} from "@mui/material";

export default class Minors extends React.Component {
  /**
   * Constructor to initialize the component properties and state.
   * 
   * @param {Object} props - Component properties.
   */
    constructor(props) {
        super(props);
        this.state = {
            title: this.props.title,
            minors: [], // Initialize as an empty array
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
            .get("https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/minors")
            .then((response) => {
                this.setState({
                    minors: response.data.UgMinors, // Assuming the minors are under 'UgMinors' key
                });
            })
            .catch((error) => {
                console.error("Error fetching minors data:", error);
            });
    }

    /**
   * Renders the component UI.
   * 
   * @returns {JSX.Element} The JSX structure for the About component.
   */
    render() {
        const { minors } = this.state;
    
        return (
          <Container className="container">
            <Typography variant="h4" className="degree-category-title">
                Minors
              </Typography>
            {minors.map((minor) => {
              // Check if the minor has a title before rendering it
              if (!minor.title) return null; // Skip if no title exists for the minor
    
              return (
                <Card key={minor.name} className="degree-card">
                  <Accordion>
                    <AccordionSummary className="accordion-summary">
                      <Typography variant="h6">{minor.title}</Typography>
                      <Typography className="accordion-summary-icon">▼</Typography>
                    </AccordionSummary>
    
                    <AccordionDetails className="accordion-details">
                      <CardContent>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                          {minor.description}
                        </Typography>
    
                        {/* Expandable Courses Section */}
                        {minor.courses && minor.courses.length > 0 && (
                          <Accordion >
                            <AccordionSummary
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: 1,
                                fontWeight: "bold",
                              }}
                            >
                              <Typography variant="subtitle1">Courses</Typography>
                              <Typography sx={{ fontSize: 16, ml: 1 }}>▼</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                              <ul className="course-list">
                                {minor.courses.map((course, i) => (
                                  <li key={i} className="course-item">
                                    <Typography variant="body2" className="course-text">
                                      {course}
                                    </Typography>
                                  </li>
                                ))}
                              </ul>
                            </AccordionDetails>
                          </Accordion>
                        )}
    
                        
                      </CardContent>
                    </AccordionDetails>
                  </Accordion>
                </Card>
              );
            })}
          </Container>
        );
    }

}
