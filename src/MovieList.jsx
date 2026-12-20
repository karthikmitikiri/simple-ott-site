
import movies from "./Data";
import './index.css'


function MovieList() {

    return (
        <div className="movie-page">

            {/* Navbar */}
            <nav className="navbar movie-navbar">
                <div className="container-fluid px-4">
                    <a className="navbar-brand movie-logo" href="#">
                        <span>FILM</span>FLIX
                    </a>

                    <span className="navbar-text">
                        YOUR CINEMA, YOUR WORLD
                    </span>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-content">
                    <p className="hero-tag">WELCOME TO THE WORLD OF CINEMA</p>
                    <h1>Bollywood <span>Unfiltered.</span></h1>
                    <p>
                        Discover iconic stories, legendary performances
                        and unforgettable Indian cinema.
                    </p>
                    <a href="#movies" className="explore-btn">
                        Explore Movies ↓
                    </a>
                </div>
            </div>

            {/* Movie Collection */}
            <section className="container-fluid movie-section" id="movies">

                <div className="section-heading">
                    <div>
                        <p className="section-tag">THE COLLECTION</p>
                        <h2>Popular Bollywood Movies</h2>
                    </div>

                    <span className="movie-count">
                        {movies.length} MOVIES
                    </span>
                </div>

                <div className="movie-grid">

                    {movies.map((movie) => (

                        <div className="movie-card" key={movie.id}>

                            <div className="poster-container">

                                <img
                                    src={movie.image}
                                    alt={movie.name}
                                    className="movie-poster"
                                />

                                <div className="poster-overlay">
                                    <span>⭐ {movie.rating}/10</span>
                                </div>

                            </div>

                            <div className="movie-details">
                                <h5>{movie.name}</h5>

                                <div className="rating">
                                    <span>★</span>
                                    {movie.rating} / 10
                                </div>
                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* Footer */}
            <footer className="movie-footer">
                <h4><span>FILM</span>FLIX</h4>
                <p>Celebrating the magic of Indian Cinema.</p>
                <small>© 2026 FILMFLIX. All Rights Reserved.</small>
            </footer>

        </div>
    );
}

export default MovieList;
