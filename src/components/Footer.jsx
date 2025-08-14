import React from 'react'

const Footer = () => {
  return (
    <div className='text-start'>
        <section className="row bg-secondary text-dark p-3">
            <div className="col-md-4">
                <h4 className='text-light text-center'>About us</h4>
                <p>We are a company who believes that customer satisfaction is the major priority in business.</p>
                <p>Through us we want to make the lives everyone bearable by beautiful scented smells that will brighten you day even when you dont feel like it. Make sure to save a friend, a collegue or even a family member from the embarassement of a bad smell in public.  </p>
                <p>Fume your way to a bright future cause your confidence matters!</p>
        </div>
        <div className="col-md-4">
            <h4 className='text-light text-center'>Contact Us</h4>
            <input type="email" className="form-control" value={"Enter your email"}/> <br /><br />
            <textarea name="" id="" placeholder="Leave a comment" cols="10" rows="5" class="form-control"></textarea> <br /> <br />
            <input type="submit" className="btn btn-outline-info text-light" value='Send Message' />
        </div>
        <div className="col-md-4">
            <h4 className='text-light text-center' >Stay Connected</h4>
            <a href="https://facebook.com">
            <img src="fb.png" alt="fb" /></a>
            <a href="https://instagram.com">
            <img src="in.png" alt="in" /></a>
            <a href="https://twitter.com">
            <img src="x.png" alt="x" /></a>
            <p>Follow us on our social media pages to keep up to track with the latest drops in town, the major discounts on our products and for any inquiries, or problem you might face concerning our company feel free to reach us in any of our pages.</p>
        </div>
        </section>
        <footer className='bg-dark text-light text-center'>
            <b>Developed by Key. &copy; 2025. All rights reserved</b>

        </footer>
    </div>
  )
}

export default Footer