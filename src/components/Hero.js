import {Link} from "react-router-dom";

function Hero() {
    return (
       <section className="hero">

        <div className="hero=text">

            <h1>
                Grow your business smarter
                </h1>
            <p>
                Modern platform to manage customers,
                    analytics and grow your company faster.
            </p>
            <Link to="/onboarding">
            <button>
                Start Onbording
            </button>
</Link>
        </div>
        <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600" alt="Business" />
       
        </div>

       </section> 
    );
}

export default Hero;