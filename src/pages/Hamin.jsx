import { useEffect } from "react";
import { haminRecipes, haminVideoId } from "../hamin.js";
import haminLogo from "../assets/hamin-logo.png";
import "./Hamin.css";

function RecipeCard({ recipe, title, showEmoji, children }) {
  return (
    <article className="hamin-box" style={{ "--box-bg": recipe.background }}>
      {showEmoji && <span className="hamin-emoji" aria-hidden="true">{recipe.emoji}</span>}
      <h3>
        <span className="hamin-box-label">{title}</span>
        {recipe.name}
      </h3>
      {children}
    </article>
  );
}

function Hamin() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Hamin | Hasasagim";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="hamin-page">
      <section className="hamin-card" aria-label="Hamin">
        <img className="hamin-logo" src={haminLogo} alt="אין מופע בלי חמין" />

        <div className="hamin-grid">
          {haminRecipes.map((recipe) => (
            <RecipeCard recipe={recipe} title="מצרכים" showEmoji key={recipe.key}>
              <ul>
                {recipe.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </RecipeCard>
          ))}
        </div>

        <h2 className="hamin-heading">יאללה, מכינים חמין!</h2>

        <div className="hamin-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${haminVideoId}`}
            title="Hamin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <div className="hamin-grid">
          {haminRecipes.map((recipe) => (
            <RecipeCard recipe={recipe} title="אופן ההכנה" key={recipe.key}>
              <ol>
                {recipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </RecipeCard>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Hamin;
