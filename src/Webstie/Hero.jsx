import './hero.css'
import Button from 'react-bootstrap/Button';

function Hero(){
    return(

        <div className="hero">
        <div className='para'>
            <h1>Grow Your Business with Us</h1>
        <p>we provide modern digital solutions to help your brand succeed online</p>
        <Button variant="light" size='lg' className='mx-auto' >Get Started</Button>
        </div>
        </div>
    )
}

export default Hero;