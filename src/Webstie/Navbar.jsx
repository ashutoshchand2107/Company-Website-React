import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';

function MyNavbar() {
  return (
    <Navbar expand="lg" bg="blue" fixed="top">
      <Container>
        <Navbar.Brand href="#" className='mx-auto' style={{color:'blue'}}>MyCompany</Navbar.Brand>
        <Nav className="ms-auto" style={{marginRight:100,color:'black'}}>
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#services">Services</Nav.Link>
          <Nav.Link href="#about">About</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
