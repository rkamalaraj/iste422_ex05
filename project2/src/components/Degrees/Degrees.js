import React from "react";
import './Degrees.css';
import axios from "axios";
import { Accordion, AccordionSummary, AccordionDetails, Typography, Card, CardContent, Container} from "@mui/material";

export default class Degrees extends React.Component {
  /**
   * Constructor to initialize the component properties and state.
   * 
   * @param {Object} props - Component properties.
   */
    constructor(props) {
        super(props);
        this.state = {
            title: this.props.title,
            degrees: [], // Initialize as an empty array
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
            .get("https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/degrees")
            .then((response) => {
              this.setState({ degrees: response.data, });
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
      const { degrees } = this.state;
  
      return (
        <Container className="container">
          {Object.entries(degrees).map(([category, degreeList]) => (
            <div key={category}>
              <Typography variant="h4" className="degree-category-title">
                {category} Degrees
              </Typography>
  
              {degreeList.map((degree, index) => {
                // Check if the degree has a title before rendering it
                if (!degree.title) return null; // Skip if no title exists for advanced certificates
  
                return (
                  <Card key={index} className="degree-card">
                    <Accordion>
                      <AccordionSummary className="accordion-summary">
                        <Typography variant="h6">{degree.title}</Typography>
                        <Typography className="accordion-summary-icon">▼</Typography>
                      </AccordionSummary>
  
                      <AccordionDetails className="accordion-details">
                        <CardContent>
                          <Typography variant="body1" >
                            {degree.description}
                          </Typography>
  
                          {/* Expandable Concentrations Section */}
                          {degree.concentrations && degree.concentrations.length > 0 && (
                            <Accordion sx={{ mt: 1, backgroundColor: "#fafafa" }}>
                              <AccordionSummary
                                sx={{
                                  display: "block",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  padding: 1,
                                  fontWeight: "bold",
                                }}
                              >
                                <Typography variant="subtitle1">Concentrations</Typography>
                                <Typography sx={{ fontSize: 16, ml: 1 }}>▼</Typography>
                              </AccordionSummary>
                              <AccordionDetails>
                                <ul className="concentration-list">
                                  {degree.concentrations.map((concentration, i) => (
                                    <li key={i} className="concentration-item">
                                      <Typography variant="body2" className="concentration-text">
                                        {concentration}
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
            </div>
          ))}
        </Container>
      );
    }
}