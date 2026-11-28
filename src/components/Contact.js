function Contact() {
    return (
        <div className="contact">
            <h2>Contact Us</h2>
            <div className="contact-box">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message"></textarea>
                <button>Send Message</button>

            </div>

        </div>
    );
    
}

export default Contact;