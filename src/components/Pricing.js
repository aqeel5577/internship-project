function Pricing() {
    return (
        <section className="section">
            <h2>Pricing Plans</h2>
            <div className="cards">
                <div className="card">
                    <h3>Basic</h3>
                    <h1> $9</h1>
                    <p> For beginners.</p>
                </div>
                <div className="card">
                    <h3>Pro</h3>
                    <h1> $29</h1>
                    <p> For growing businesses.</p>
                </div>

                <div className="card">
                    <h3>Enterprise</h3>
                    <h1> $99</h1>
                    <p> For large organizations.</p>
                </div>

            </div>

        </section>
    );
}

export default Pricing;