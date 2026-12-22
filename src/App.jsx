import { useState, useRef, useEffect } from "react";
import items from "./data";

export default function App() {
  const [view, setView] = useState(null);
  const dialog = useRef(null);
  const close = () => setView(null);
  useEffect(() => {
    if (view) dialog.current.showModal();
    else dialog.current.close();
  }, [view]);
  const [qty, setQty] = useState(items.map(() => 0));
  function add(i, delta = 1) {
    setQty((prev) =>
      prev.map((q, j) => (j === i ? Math.max(0, q + delta) : q)),
    );
    setView("bag");
  }
  const total = items.reduce((sum, item, i) => sum + item.price * qty[i], 0);
  return (
    <>
      <header className="flex items-center justify-between gap-5">
        <a className="logo" href="#">
          <b>◢</b> forma
        </a>
        <nav className="flex items-center justify-between gap-5 max-[851px]:hidden">
          <a href="#shop">Shop all</a>
          <a href="#design">Design</a>
          <button onClick={() => setView("info")}>H1 specs</button>
        </nav>
        <button className="btn" id="bag" onClick={() => setView("bag")}>
          Bag ({qty.reduce((a, b) => a + b, 0)})
        </button>
      </header>
      <main>
        <div>
          <small>● &nbsp; H1 &nbsp; / &nbsp; Wireless headphones</small>
          <h1>
            Sound in
            <br />
            focus.
          </h1>
          <p>
            Adaptive noise cancellation. 40 hours of play.
            <br />
            Meet the Forma H1 in silver.
          </p>
          <button className="btn" onClick={() => add(0)}>
            Add to bag &nbsp; $299 ＋
          </button>
        </div>
        <img src="./photo0.webp" alt="Silver Forma H1" />
      </main>
      <section id="shop">
        <h2>Shop audio</h2>
        <div className="grid grid-cols-1 min-[531px]:grid-cols-2 min-[851px]:grid-cols-3 gap-9 min-[531px]:gap-[22px] mt-[38px]">
          {items.map((item, i) => (
            <article key={item.name} className="group">
              <img
                className="w-full aspect-square object-cover mb-4 transition-transform duration-300 group-hover:-translate-y-1"
                src={item.image}
                alt={item.name}
              />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <button
                onClick={() => {
                  add(i);
                }}
              >
                Add to bag · ${item.price} +
              </button>
            </article>
          ))}
        </div>
      </section>
      <aside id="design">
        <img src="./photo1.webp" alt="H1 worn in profile" />
        <div>
          <h2>Made for long sessions.</h2>
          <p>
            Soft memory foam cushions and a flexible headband keep the H1
            comfortable from the first track to the last.
          </p>
          <button onClick={() => setView("info")}>Explore H1 specs ↗</button>
        </div>
      </aside>
      <footer className="flex items-center justify-between gap-5">
        <a href="#">Forma ↑</a>Portfolio demo · Fictional brand
      </footer>
      <dialog ref={dialog} onCancel={close} aria-label="Details">
        <button className="close" aria-label="Close" onClick={close}>
          ×
        </button>
        <small>Forma / Demo</small>
        {view === "info" && (
          <>
            <h3>Designed for listening</h3>
            <p>
              Forma builds a small family of wireless audio products. The H1
              pairs 40 mm drivers with active noise cancellation, soft memory
              foam and up to 40 hours of playback.
            </p>
          </>
        )}
        {view === "bag" && (
          <>
            <h3>Your bag</h3>
            {total ? (
              <>
                {items.map(
                  (item, i) =>
                    qty[i] > 0 && (
                      <div
                        className="row flex items-center justify-between"
                        key={item.name}
                      >
                        <b>{item.name}</b>
                        <button
                          aria-label="Remove one"
                          onClick={() => add(i, -1)}
                        >
                          −
                        </button>
                        {qty[i]}
                        <button aria-label="Add one" onClick={() => add(i)}>
                          +
                        </button>
                        ${qty[i] * item.price}
                      </div>
                    ),
                )}
                <hr />
                <p>Subtotal · ${total}</p>
                <button
                  className="btn"
                  onClick={() => {
                    setQty(items.map(() => 0));
                    setView("checkout");
                  }}
                >
                  Demo checkout →
                </button>
              </>
            ) : (
              "Your bag is empty."
            )}
            <a className="btn" href="#shop" onClick={close}>
              Continue shopping
            </a>
          </>
        )}
        {view === "checkout" && (
          <>
            <h3>Checkout preview</h3>No payment taken or order placed.
            <button className="btn" onClick={close}>
              Done
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
