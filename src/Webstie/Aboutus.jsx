import Accordion from 'react-bootstrap/Accordion';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


function Aboutus(){
    return(
        <div>
            <Container>
                        <Row>
            <Col xm={2}></Col>
            <Col xm={8} >
            
            <Accordion defaultActiveKey="0" style={{width:1000}} className='mt-5'  >
      <Accordion.Item eventKey="0">
        <Accordion.Header>About Us</Accordion.Header>
        <Accordion.Body>
        we are a tem of passionate developers, designers and market hepling businesses transform digitally with innovative solution with year of experience, we have delivered projects across industries like e-commerce, education, healthcare, and startup
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>

            </Col>
            <Col xm={2} ></Col>
        </Row>

            </Container>

        </div>
    )
}
export default Aboutus;