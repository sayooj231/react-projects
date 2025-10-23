import React from "react";
import { Container, Row, Col, Card, Navbar, Nav } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Tech() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <div
        style={{
         backgroundImage:"url('https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg')",
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>Tech News</h1>
      </div>

      {/* Latest News Cards */}
      <Container className="my-5" id="latest">
        <h2 className="mb-4 text-center">Latest Updates</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="shadow-sm hover-card">
              <Card.Img variant="top" src="https://source.unsplash.com/400x250/?ai,technology" />
              <Card.Body>
                <Card.Title>AI Revolution</Card.Title>
                <Card.Text>
                  Artificial Intelligence is transforming industries with automation and smart solutions.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="shadow-sm hover-card">
              <Card.Img variant="top" src="https://source.unsplash.com/400x250/?robotics" />
              <Card.Body>
                <Card.Title>Robotics Update</Card.Title>
                <Card.Text>
                  Robotics continues to evolve, impacting healthcare, manufacturing, and space exploration.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="shadow-sm hover-card">
              <Card.Img variant="top" src="https://source.unsplash.com/400x250/?cybersecurity" />
              <Card.Body>
                <Card.Title>Cybersecurity Alert</Card.Title>
                <Card.Text>
                  Stay informed about the latest cybersecurity threats and how to protect your data.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Trending Section */}
      <Container className="my-5" id="trending">
        <h2 className="mb-4 text-center">Trending</h2>
        <Row>
          <Col md={6} className="mb-4">
            <Card className="shadow-sm hover-card">
              <Card.Img variant="top" src="https://source.unsplash.com/600x300/?coding" />
              <Card.Body>
                <Card.Title>Coding Tips</Card.Title>
                <Card.Text>
                  Explore the latest coding trends, tips, and tutorials from industry experts.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} className="mb-4">
            <Card className="shadow-sm hover-card">
              <Card.Img variant="top" src="https://source.unsplash.com/600x300/?gadgets" />
              <Card.Body>
                <Card.Title>Gadget Reviews</Card.Title>
                <Card.Text>
                  Reviews and insights about the newest tech gadgets in the market.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#212529",
          color: "#fff",
          padding: "30px 0",
          textAlign: "center",
        }}
      >
        <Container>
          <p className="mb-1">&copy; 2025 NewsZone. All Rights Reserved.</p>
          <p style={{ fontSize: "0.9rem" }}>
            Follow us on{" "}
            <a href="#" style={{ color: "#0d6efd", textDecoration: "none" }}>Instagram</a> |{" "}
            <a href="#" style={{ color: "#0d6efd", textDecoration: "none" }}>Twitter</a> |{" "}
            <a href="#" style={{ color: "#0d6efd", textDecoration: "none" }}>LinkedIn</a>
          </p>
        </Container>
      </footer>
    </>
  );
}

export default Tech;
