import { useEffect, useRef } from "react";
import { haminRecipes, haminVideoId } from "../hamin.js";
import haminLogo from "../assets/hamin-logo.png";
import "./Hamin.css";

function RichText({ text }) {
  return text.split(/(\([^)]*\))/).map((part, index) =>
    part.startsWith("(") ? (
      <span className="hamin-note" key={index}>{part}</span>
    ) : (
      part
    )
  );
}

function Item({ item }) {
  if (typeof item === "string") return <li><RichText text={item} /></li>;
  return (
    <li>
      <strong>{item.label}:</strong> <RichText text={item.text} />
    </li>
  );
}

function Ingredients({ recipe }) {
  return (
    <>
      <ul>
        {recipe.ingredients.map((item, index) => (
          <Item item={item} key={index} />
        ))}
      </ul>
      {recipe.ingredientsNote && <p className="hamin-note hamin-footnote">{recipe.ingredientsNote}</p>}
    </>
  );
}

function Steps({ recipe }) {
  return (
    <>
      {recipe.intro && <p className="hamin-intro">{recipe.intro}</p>}
      {recipe.steps.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <section className="hamin-section" key={section.title}>
            <h4>{section.title}</h4>
            <List className={section.ordered ? undefined : "hamin-plain"}>
              {section.items.map((item, index) => (
                <Item item={item} key={index} />
              ))}
            </List>
          </section>
        );
      })}
      {recipe.outro && <p className="hamin-outro">{recipe.outro}</p>}
    </>
  );
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function RecipeBox({ recipe, title, showEmoji, children }) {
  const dialogRef = useRef(null);
  const heading = (
    <h3>
      <span className="hamin-box-label">{title}</span>
      {recipe.name}
    </h3>
  );

  return (
    <article className="hamin-box" style={{ "--box-bg": recipe.background }}>
      {showEmoji && <span className="hamin-emoji" aria-hidden="true">{recipe.emoji}</span>}
      {heading}
      <button
        type="button"
        className="hamin-icon-button hamin-expand"
        aria-label={`מסך מלא - ${title} ${recipe.name}`}
        onClick={() => dialogRef.current.showModal()}
      >
        <ExpandIcon />
      </button>
      <div className="hamin-box-body hamin-content">{children}</div>

      <dialog
        ref={dialogRef}
        className="hamin-dialog"
        style={{ "--box-bg": recipe.background }}
        onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      >
        <div className="hamin-dialog-inner">
          {showEmoji && <span className="hamin-emoji" aria-hidden="true">{recipe.emoji}</span>}
          {heading}
          <button
            type="button"
            className="hamin-icon-button hamin-expand"
            aria-label="סגירה"
            onClick={() => dialogRef.current.close()}
          >
            <CloseIcon />
          </button>
          <div className="hamin-dialog-body hamin-content">{children}</div>
        </div>
      </dialog>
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
            <RecipeBox recipe={recipe} title="מצרכים" showEmoji key={recipe.key}>
              <Ingredients recipe={recipe} />
            </RecipeBox>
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
            <RecipeBox recipe={recipe} title="אופן ההכנה" key={recipe.key}>
              <Steps recipe={recipe} />
            </RecipeBox>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Hamin;
