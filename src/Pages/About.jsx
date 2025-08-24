import countryFacts from "../api/countryData.json"


export const About = () => {
    return (
        <section className="section-about container">
            <h2 className="container-title">
                Here are the Interesting Facts
                <br />
                we’re proud of
            </h2>

            <div className="gradient-cards">
                {
                    countryFacts.map((country) => {
                        const {id , countryName , capital , population ,interestingFact} = country
                        return (
                            <div className="card" key={id}>
                                <div className="container-card bg-yellow-box">
                                    <p className="card-title">{countryName}</p>
                                    <p>
                                        <span className="card-description">{capital}</span>
                                        Delhi
                                    </p>
                                    <p>
                                        <span className="card-description">{population}</span>
                                        1452464
                                    </p>
                                    <p>
                                        <span className="card-description">{interestingFact}</span>
                                       
                                    </p>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </section>
    )
}