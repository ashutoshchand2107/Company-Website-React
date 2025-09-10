import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
function Contactus(){
    return(
        <div>
            <h1 className='mt-5' >Contact Us</h1>
            <Container>
                <Row>
                    <Col xm={2} ></Col>
                    <Col xm={8} md={6} >
                    
                    <Form className='mt-3' >
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="text" placeholder="Your Name" size='lg' />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="email" placeholder="Your Email" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control as={'textarea'} placeholder="Your Message" />
      </Form.Group>

<Button variant="primary" size='lg'  > Send Message </Button>

    </Form>

                    </Col>
                    <Col xm={2} ></Col>
                </Row>
            </Container>

        </div>
    )
}

export default Contactus;