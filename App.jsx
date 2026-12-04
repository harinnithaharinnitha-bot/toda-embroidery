import React, { useEffect, useMemo, useState } from "react";
import { products } from "./data/products.js";
import homeHeroCollage from "./assets/images/home-hero-collage-transparent.png";
import aboutOurStoryGroup from "./assets/images/about-story-group-new.jpeg";
import artisanRonakili from "./assets/images/artisan-ronakili.jpeg";
import artisanSudhaSin from "./assets/images/artisan-sudha-sin.jpeg";
import artisanBoomadevi from "./assets/images/artisan-boomadevi.jpeg";
import artisanVijendra from "./assets/images/artisan-vijendra.jpeg";
import aboutArtisansBanner from "./assets/images/about-artisans-banner.jpeg";
import nilgirisOrigin from "./assets/images/nilgiris-origin.jpeg";
import livingTradition from "./assets/images/living-tradition.jpeg";
import craftPrecision from "./assets/images/craft-precision.jpeg";
import craftHeroArtisan from "./assets/images/craft-hero-artisan.jpeg";
import giRecognition from "./assets/images/gi-recognition.jpeg";
import shopCollection from "./assets/images/shop-collection.jpeg";
import processYarnPreparation from "./assets/images/process-yarn-preparation.jpeg";
import processGuidelinesMarking from "./assets/images/process-guidelines-marking.jpeg";
import processFinishing from "./assets/images/process-finishing.jpeg";

const fmt = (n) => {
  if (n == null) return "Price on request";
  const hasPaise = Math.round(n * 100) % 100 !== 0;
  return `₹${n.toLocaleString("en-IN", {
    minimumFractionDigits: hasPaise ? 2 : 0,
    maximumFractionDigits: 2
  })}`;
};

function textileArt(name, variant = "light") {
  if (typeof name === "string" && /\.(jpe?g|png)$/i.test(name)) return name;
  const dark = variant === "dark";
  const bg = dark ? "#651F2B" : variant === "earth" ? "#A64B36" : "#D9C9B5";
  const fg = dark ? "#F5F0E8" : "#292724";
  const accent = "#651F2B";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100" viewBox="0 0 900 1100"><rect width="900" height="1100" fill="${bg}"/><path d="M80 80H820V1020H80Z" fill="none" stroke="${fg}" stroke-width="18"/><g fill="none" stroke="${fg}" stroke-width="12" transform="translate(450 550)"><path d="M-260 0L-130-130L0 0L130-130L260 0L130 130L0 0L-130 130Z"/><path d="M-180 0L-90-90L0 0L90-90L180 0L90 90L0 0L-90 90Z"/><rect x="-70" y="-70" width="140" height="140" transform="rotate(45)"/></g><g fill="${accent}" opacity=".9"><circle cx="190" cy="190" r="24"/><circle cx="710" cy="190" r="24"/><circle cx="190" cy="910" r="24"/><circle cx="710" cy="910" r="24"/></g><text x="450" y="1048" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="${fg}" letter-spacing="8">TODA EMBROIDERY · ${name.toUpperCase()}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>,
    bag: <><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
    close: <><path d="M4 4l16 16M20 4L4 20"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    minus: <path d="M5 12h14"/>,
    plus: <><path d="M5 12h14M12 5v14"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function useHashRoute() {
  const [route, setRoute] = useState(location.hash.slice(1) || "/");
  useEffect(() => {
    const onHash = () => setRoute(location.hash.slice(1) || "/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

function Header({ cartCount, wishlistCount, openCart, openWishlist, searchOpen, setSearchOpen }) {
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const route = useHashRoute();
  const links = [["/", "Home"], ["/craft", "The Craft"], ["/shop", "Shop"], ["/about", "About Us"]];
  const submit = (e) => {
    e.preventDefault();
    location.hash = `/shop?q=${encodeURIComponent(query)}`;
    setSearchOpen(false);
  };
  return (
    <header className="header">
      <a className="brand" href="#/" aria-label="Toda Embroidery home"><span>TODA</span><small>EMBROIDERY · NILGIRIS</small></a>
      <button className="icon-button menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><Icon name={menu ? "close" : "menu"} /></button>
      <nav className={menu ? "nav open" : "nav"}>
        {links.map(([path, label]) => <a key={path} href={`#${path}`} className={route === path ? "active" : ""} onClick={() => setMenu(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Icon name="search" /></button>
        <button className="icon-button count-button" onClick={openWishlist} aria-label="Wishlist"><Icon name="heart" />{wishlistCount > 0 && <b>{wishlistCount}</b>}</button>
        <button className="icon-button count-button" onClick={openCart} aria-label="Shopping bag"><Icon name="bag" />{cartCount > 0 && <b>{cartCount}</b>}</button>
      </div>
      {searchOpen && <form className="search-bar" onSubmit={submit}><Icon name="search" /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the collection" /><button type="button" onClick={() => setSearchOpen(false)}><Icon name="close" /></button></form>}
    </header>
  );
}

function Reveal({ children, className = "" }) {
  const [ref, setRef] = useState(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setShown(true); observer.disconnect(); } }, { threshold: 0.12 });
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);
  return <div ref={setRef} className={`reveal ${shown ? "visible" : ""} ${className}`}>{children}</div>;
}

function Footer() {
  return <footer><div className="footer-main"><div><a className="brand footer-brand" href="#/"><span>TODA</span><small>EMBROIDERY · NILGIRIS</small></a><p>Traditional craft, contemporary expression.</p></div><div><h4>Explore</h4><a href="#/craft">The Craft</a><a href="#/shop">Shop</a><a href="#/about">Our Story</a></div><div><h4>Visit</h4><p>Ooty, The Nilgiris<br/>Tamil Nadu, India</p><p>hello@todaembroidery.in</p></div><div><h4>Follow</h4><a href="#/about">Instagram</a><a href="#/about">Facebook</a></div></div><div className="footer-bottom"><span>© 2026 Toda Embroidery</span><span>Crafted with care in the Nilgiris</span></div></footer>;
}

function Home({ addToCart, toggleWishlist, wishlist }) {
  return <>
    <section className="hero home-hero">
      <Reveal className="home-hero-copy"><p className="eyebrow">FROM THE NILGIRI HILLS</p><h1>The Art<br/>of Toda</h1><p className="hero-copy">A timeless craft woven into the heritage of the Nilgiris.</p><div className="hero-buttons"><a className="button" href="#/shop">Explore the Collection</a><a className="text-button dark" href="#/craft">Discover our craft <Icon name="arrow" /></a></div></Reveal>
      <img className="home-hero-image" src={homeHeroCollage} alt="Toda embroidery, community, Nilgiri hills and Toda heritage collage" />
    </section>
    <section className="intro split"><Reveal className="intro-image image-frame" ><img src={livingTradition} alt="Toda artisan stitching a red geometric embroidery pattern" /></Reveal><Reveal className="copy-block"><p className="eyebrow">A LIVING TRADITION</p><h2>Every stitch holds a story.</h2><p>Toda embroidery is a distinctive needlework tradition of the Toda community of the Nilgiri Hills in Tamil Nadu. Known for its bold geometric compositions and remarkable counted-thread technique, the craft gives a shared visual language to clothing and ceremonial textiles.</p><p>Each piece is developed patiently by hand, with patterns built through careful counting, sequence and repetition.</p><a className="text-button dark" href="#/craft">Explore the process <Icon name="arrow" /></a></Reveal></section>
    <section className="origin"><Reveal className="origin-copy"><p className="eyebrow">ORIGIN · THE NILGIRIS</p><h2>Where hills and heritage meet</h2><p>In the highlands of Ooty and the surrounding Nilgiri Hills, Toda embroidery remains closely connected to the community and landscape that shaped it.</p></Reveal><Reveal className="origin-art image-frame"><img src={nilgirisOrigin} alt="Nilgiri Mountain Railway winding through the green hills of Ooty" /></Reveal></section>
    <section className="gi-section"><Reveal><p className="eyebrow">GI RECOGNITION</p><h2>Protected origin.<br/>Preserved identity.</h2></Reveal><div className="recognition-content"><Reveal className="recognition-copy"><h3>Recognition</h3><p>Toda embroidery has received GI protection, acknowledging the craft's cultural identity and geographical association.</p></Reveal><Reveal className="recognition-image image-frame"><img src={giRecognition} alt="Geographical Indication certificate for Toda Embroidery" /></Reveal></div></section>
    <section className="featured"><div className="section-heading"><Reveal><p className="eyebrow">THE COLLECTION</p><h2>Objects for considered living</h2></Reveal><a className="text-button dark" href="#/shop">Shop all <Icon name="arrow" /></a></div><div className="product-grid">{products.filter(p => [15, 16, 17].includes(p.id)).map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />)}</div></section>
    <section className="philosophy"><Reveal><p className="eyebrow light">OUR PHILOSOPHY</p><blockquote>“To preserve a craft is to honour the hands, knowledge and community that keep it alive.”</blockquote><a className="text-button" href="#/about">Discover our story <Icon name="arrow" /></a></Reveal></section>
  </>;
}

function ProductCard({ product, addToCart, toggleWishlist, wishlist }) {
  const wished = wishlist.includes(product.id);
  return <article className="product-card"><div className="product-image"><a href={`#/shop/${product.id}`}><img src={textileArt(product.image, product.id % 3 === 0 ? "earth" : "light")} alt={`${product.name}, hand-embroidered textile piece`} /></a><button type="button" className={wished ? "wish active" : "wish"} onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}><Icon name="heart" /></button></div><div className="product-meta"><p className="category">{product.category}</p><h3><a href={`#/shop/${product.id}`}>{product.name}</a></h3><p className="short">{product.short}</p><div className="price-row"><strong>{fmt(product.price)}</strong>{product.price == null ? <a className="link-button" href="#/about">Enquire</a> : <button onClick={() => addToCart(product.id)}>Add to bag</button>}</div></div></article>;
}

function Craft() {
  const steps = [
    ["Yarn Preparation", "Prepare the yarn and threads needed to build the embroidered pattern."],
    ["Guidelines Marking", "Mark the design guidelines on the fabric to guide the counted embroidery."],
    ["Hand Embroidery", "Build the geometric design by hand, shaping each line through measured stitches."],
    ["Finishing", "Complete and check the piece so the embroidery sits cleanly in its final composition."]
  ];
  return <>
    <section className="page-hero craft-hero"><Reveal className="craft-hero-copy"><p className="eyebrow">THE TECHNIQUE</p><h1>The art of<br/>every stitch</h1></Reveal><div className="craft-hero-image"><img src={craftHeroArtisan} alt="Toda artisan hand-embroidering a traditional textile" /></div></section>
    <section className="craft-intro split"><Reveal className="copy-block"><p className="eyebrow">A PRECISE TRADITION</p><h2>Built through counting</h2><p>Toda embroidery is distinguished by embroidery worked into an even woven ground. The maker counts threads rather than drawing a guide onto the fabric, allowing the pattern to emerge through disciplined repetition.</p></Reveal><Reveal className="intro-image image-frame"><img src={craftPrecision} alt="Hands stitching a Toda geometric embroidery motif" /></Reveal></section>
    <section className="craft-documentary" aria-label="Toda embroidery documentary">
      <div className="documentary-frame">
        <video controls playsInline preload="metadata" poster="/videos/toda-embroidery-poster.jpg" aria-label="Toda embroidery documentary">
          <source src="/videos/toda-embroidery-documentary.mp4" type="video/mp4" />
          Your browser does not support embedded video.
        </video>
      </div>
    </section>
    <section className="timeline-section"><div className="section-heading"><Reveal><p className="eyebrow">THE PROCESS</p><h2>From cloth to composition</h2></Reveal></div><div className="process-timeline">{steps.map(([title, desc], i) => <article className="process-step" key={title}><span className="process-marker" aria-hidden="true" /><img src={[processYarnPreparation, processGuidelinesMarking, craftPrecision, processFinishing][i]} alt={`${title} in the Toda embroidery process`} /><p className="process-number">STEP {String(i + 1).padStart(2, "0")}</p><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
  </>;
}

function Shop({ route, addToCart, toggleWishlist, wishlist }) {
  const params = new URLSearchParams(route.includes("?") ? route.split("?")[1] : "");
  const initialQuery = params.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(6000);
  const categories = ["All", ...products.map(p => p.name)];
  const filtered = useMemo(() => {
    let list = products.filter(p => (category === "All" || p.name === category) && (p.price == null || p.price <= maxPrice) && (`${p.name} ${p.short} ${p.category}`.toLowerCase().includes(query.toLowerCase())));
    if (sort === "low") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b) => b.price-a.price);
    if (sort === "newest") list = [...list].reverse();
    return list;
  }, [query, category, sort, maxPrice]);
  return <>
    <section className="shop-hero"><Reveal className="shop-hero-copy"><p className="eyebrow">COLLECTION</p><h1>Objects of heritage</h1></Reveal><div className="shop-hero-image"><img src={shopCollection} alt="Toda embroidered table linen and handcrafted home accessories displayed together" /></div></section>
    <section className="shop-layout"><aside className="filters"><div className="filter-heading"><h3>Filter</h3><button onClick={() => { setCategory("All"); setMaxPrice(6000); setQuery(""); }}>Clear</button></div><label className="search-field"><Icon name="search" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" /></label><fieldset><legend>Category</legend>{categories.map(c => <label key={c}><input type="radio" name="category" checked={category === c} onChange={() => setCategory(c)} /><span>{c}</span></label>)}</fieldset><fieldset><legend>Price</legend><input className="range" type="range" min="2000" max="6000" step="100" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}/><p>Up to {fmt(maxPrice)}</p></fieldset></aside><div className="shop-results"><div className="sort-row"><p>{filtered.length} pieces</p><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="newest">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div><div className="product-grid shop-grid">{filtered.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />)}</div>{filtered.length === 0 && <div className="empty-state"><h3>No pieces found</h3><p>Try changing the category or price range.</p></div>}</div></section>
  </>;
}

function ProductDetail({ id, addToCart, toggleWishlist, wishlist }) {
  const product = products.find(p => p.id === Number(id));
  const [qty, setQty] = useState(1);
  const [image, setImage] = useState(0);
  useEffect(() => setImage(0), [id]);
  if (!product) return <div className="empty-state page-pad"><h1>Product not found</h1><a className="button" href="#/shop">Back to shop</a></div>;
  const wished = wishlist.includes(product.id);
  const images = [product.image, ...(product.gallery || [])].map((src, index) => textileArt(src, index === 1 ? "dark" : index === 2 ? "earth" : "light"));
  return <section className="detail"><div className="detail-gallery"><img className="main-detail-image" src={images[image]} alt={`${product.name} view ${image + 1}`} /><div className="thumbs">{images.map((src,i) => <button type="button" key={i} className={image === i ? "active" : ""} onClick={() => setImage(i)} aria-label={`Show ${product.name} image ${i + 1}`}><img src={src} alt="" /></button>)}</div></div><div className="detail-info"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><strong className="detail-price">{fmt(product.price)}</strong><p className="detail-description">{product.description}</p><dl><div><dt>Material</dt><dd>{product.material}</dd></div><div><dt>Dimensions</dt><dd>{product.dimensions}</dd></div></dl>{product.price == null ? <div className="detail-actions"><a className="button" href="#/about">Enquire about this piece</a><button className={wished ? "detail-wish active" : "detail-wish"} onClick={() => toggleWishlist(product.id)} aria-label="Wishlist"><Icon name="heart" /></button></div> : <><div className="detail-actions"><div className="qty"><button onClick={() => setQty(Math.max(1, qty-1))}><Icon name="minus" /></button><span>{qty}</span><button onClick={() => setQty(qty+1)}><Icon name="plus" /></button></div><button className="button" onClick={() => addToCart(product.id, qty)}>Add to bag</button><button className={wished ? "detail-wish active" : "detail-wish"} onClick={() => toggleWishlist(product.id)} aria-label="Wishlist"><Icon name="heart" /></button></div><button className="buy-button" onClick={() => { addToCart(product.id, qty); location.hash = "/checkout"; }}>Buy now</button></>}</div></section>;
}

function CartDrawer({ open, close, cart, setCart }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 250;
  const update = (id, qty) => setCart(qty < 1 ? cart.filter(i => i.id !== id) : cart.map(i => i.id === id ? {...i, qty} : i));
  return <><div className={open ? "drawer-overlay open" : "drawer-overlay"} onClick={close}/><aside className={open ? "cart-drawer open" : "cart-drawer"} aria-hidden={!open}><div className="drawer-head"><h2>Your bag</h2><button className="icon-button" onClick={close}><Icon name="close" /></button></div>{cart.length === 0 ? <div className="drawer-empty"><h3>Your bag is empty</h3><p>Discover pieces made with patience.</p><a className="button" href="#/shop" onClick={close}>Explore collection</a></div> : <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><img src={textileArt(item.image)} alt={item.name}/><div><h3>{item.name}</h3><p>{fmt(item.price)}</p><div className="cart-controls"><button onClick={() => update(item.id, item.qty-1)}><Icon name="minus" size={16}/></button><span>{item.qty}</span><button onClick={() => update(item.id, item.qty+1)}><Icon name="plus" size={16}/></button></div></div><button className="remove" onClick={() => update(item.id, 0)}>Remove</button></div>)}</div><div className="drawer-totals"><p><span>Subtotal</span><strong>{fmt(subtotal)}</strong></p><p><span>Shipping</span><strong>{shipping ? fmt(shipping) : "Free"}</strong></p><p className="total"><span>Total</span><strong>{fmt(subtotal+shipping)}</strong></p><a className="button checkout-button" href="#/checkout" onClick={close}>Checkout</a></div></>}</aside></>;
}

function WishlistDrawer({ open, close, wishlist, toggleWishlist, addToCart }) {
  const items = products.filter(p => wishlist.includes(p.id));
  return <><div className={open ? "drawer-overlay open" : "drawer-overlay"} onClick={close}/><aside className={open ? "cart-drawer open" : "cart-drawer"} aria-hidden={!open}><div className="drawer-head"><h2>Wishlist</h2><button className="icon-button" onClick={close}><Icon name="close" /></button></div>{items.length === 0 ? <div className="drawer-empty"><h3>No saved pieces</h3><p>Tap the heart to keep favourites here.</p></div> : <div className="cart-items">{items.map(item => <div className="cart-item" key={item.id}><img src={textileArt(item.image)} alt={item.name}/><div><h3>{item.name}</h3><p>{fmt(item.price)}</p>{item.price == null ? <a className="link-button" href="#/about" onClick={close}>Enquire</a> : <button className="link-button" onClick={() => { addToCart(item.id); close(); }}>Add to bag</button>}</div><button className="remove" onClick={() => toggleWishlist(item.id)}>Remove</button></div>)}</div>}</aside></>;
}

function Checkout({ cart, setCart }) {
  const [status, setStatus] = useState("form");
  const [orderId, setOrderId] = useState("");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 250;
  const total = subtotal + shipping;
  const submit = async (e) => {
    e.preventDefault();
    if (!cart.length) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/payments/order", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ amount: total, items: cart, customer: data }) });
      const order = await res.json();
      if (!res.ok || order.demo) {
        setOrderId(order.orderId || `TODA-${Date.now().toString().slice(-8)}`);
        setStatus("success");
        setCart([]);
        return;
      }
      const options = { key: order.key, amount: order.amount, currency: order.currency, name: "Toda Embroidery", description: "Heritage craft order", order_id: order.id, prefill: { name: data.fullName, email: data.email, contact: data.mobile }, handler: async (response) => {
        const verify = await fetch("/api/payments/verify", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({...response, orderId: order.orderId}) });
        if (verify.ok) { setOrderId(order.orderId); setStatus("success"); setCart([]); } else setStatus("failure");
      }, modal: { ondismiss: () => setStatus("failure") }, theme: { color:"#651F2B" } };
      new window.Razorpay(options).open();
    } catch {
      setStatus("failure");
    }
  };
  useEffect(() => {
    if (status !== "form") return;
    if (document.querySelector('script[src*="checkout.razorpay"]')) return;
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, [status]);
  if (status === "success") return <section className="confirmation"><Reveal><p className="eyebrow">ORDER CONFIRMED</p><h1>Thank you.</h1><p>Your order <strong>{orderId}</strong> has been received.</p><a className="button" href="#/shop">Continue shopping</a></Reveal></section>;
  if (status === "failure") return <section className="confirmation"><Reveal><p className="eyebrow">PAYMENT NOT COMPLETED</p><h1>Your payment was unsuccessful.</h1><p>No payment was confirmed. Please try again.</p><button className="button" onClick={() => setStatus("form")}>Try again</button></Reveal></section>;
  return <section className="checkout"><Reveal><p className="eyebrow">SECURE CHECKOUT</p><h1>Complete your order</h1></Reveal>{cart.length === 0 ? <div className="empty-state"><h3>Your bag is empty</h3><a className="button" href="#/shop">Return to shop</a></div> : <form className="checkout-layout" onSubmit={submit}><div className="checkout-form"><fieldset><legend>Customer details</legend><label>Full name<input name="fullName" required /></label><label>Email address<input name="email" type="email" required /></label><label>Mobile number<input name="mobile" type="tel" pattern="[0-9]{10}" required /></label></fieldset><fieldset><legend>Delivery address</legend><label>House / Flat number<input name="house" required /></label><label>Street<input name="street" required /></label><div className="field-row"><label>City<input name="city" required /></label><label>State<input name="state" required /></label></div><label>PIN code<input name="pin" pattern="[0-9]{6}" required /></label></fieldset></div><aside className="order-summary"><h2>Order summary</h2>{cart.map(item => <div className="summary-item" key={item.id}><img src={textileArt(item.image)} alt="" /><div><h3>{item.name}</h3><p>Qty {item.qty}</p></div><strong>{fmt(item.price*item.qty)}</strong></div>)}<div className="summary-totals"><p><span>Subtotal</span><strong>{fmt(subtotal)}</strong></p><p><span>Shipping</span><strong>{shipping ? fmt(shipping) : "Free"}</strong></p><p className="total"><span>Total</span><strong>{fmt(total)}</strong></p></div><button className="button checkout-button" type="submit">Pay securely</button><p className="secure-note">Payments are securely processed by Razorpay.</p></aside></form>}</section>;
}

function About() {
  return <>
    <section className="about-hero"><Reveal><p className="eyebrow">ABOUT US</p><h1>Keeping heritage<br/>in everyday view</h1></Reveal></section>
    <section className="story split"><Reveal className="copy-block"><p className="eyebrow">OUR STORY</p><h2>A bridge between traditions and today</h2><p>This initiative is imagined as a thoughtful bridge between the heritage of Toda embroidery and contemporary homes. Its purpose is to present the craft with context, care and respect.</p><p>Artisan stories and organisational details are grounded in direct documentation and should be maintained with community permission.</p></Reveal><Reveal className="intro-image image-frame"><img src={aboutOurStoryGroup} alt="Group portrait of people gathered outside a yellow building" /></Reveal></section>
    <section className="values"><Reveal><p className="eyebrow">VISION & MISSION</p><h2>Preserve the craft.<br/>Support the community.</h2></Reveal><div className="gi-grid values-grid"><Reveal><span>01</span><h3>Our vision</h3><p>A future where Toda embroidery is understood, valued and preserved with dignity by its community.</p></Reveal><Reveal><span>02</span><h3>Our mission</h3><p>To present authentic craft thoughtfully and create meaningful pathways for wider appreciation and artisan support.</p></Reveal><Reveal><span>03</span><h3>Our responsibility</h3><p>To represent cultural meaning carefully, use accurate sourcing and avoid replacing community knowledge with assumptions.</p></Reveal></div></section>
    <section className="about-team-banner"><img src={aboutArtisansBanner} alt="Toda artisans together in the Nilgiri hills" /></section>
    <section className="team"><div className="section-heading"><Reveal><p className="eyebrow">THE PEOPLE</p><h2>Artisans & team</h2></Reveal></div><div className="team-grid">{[
      { name: "Ronakili", age: 53, image: artisanRonakili },
      { name: "Sudha Sin", age: 46, image: artisanSudhaSin },
      { name: "Boomadevi", age: 59, image: artisanBoomadevi },
      { name: "Vijendra", age: 51, image: artisanVijendra }
    ].map(({ name, age, image }) => <Reveal className="team-card" key={name}><img src={image} alt={`Portrait of ${name}, Toda embroidery artisan`} /><h3>{name}</h3><p className="team-role">Toda Embroidery Artisan</p><p>Age: {age} years<br />Experience: 25–50 years</p></Reveal>)}</div></section>
  </>;
}

export default function App() {
  const route = useHashRoute();
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("toda-cart") || "[]"));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("toda-wishlist") || "[]"));
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => localStorage.setItem("toda-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("toda-wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [route]);

  const addToCart = (id, qty = 1) => {
    const product = products.find(p => p.id === id);
    setCart(items => {
      const found = items.find(i => i.id === id);
      return found ? items.map(i => i.id === id ? {...i, qty:i.qty+qty} : i) : [...items, {...product, qty}];
    });
    setCartOpen(true);
  };
  const toggleWishlist = (id) => setWishlist(items => items.includes(id) ? items.filter(i => i !== id) : [...items, id]);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  let page;
  if (route === "/" || route === "") page = <Home addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist}/>;
  else if (route === "/craft") page = <Craft />;
  else if (route.startsWith("/shop/")) page = <ProductDetail id={route.split("/")[2]} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist}/>;
  else if (route.startsWith("/shop")) page = <Shop route={route} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist}/>;
  else if (route === "/about") page = <About />;
  else if (route === "/checkout") page = <Checkout cart={cart} setCart={setCart}/>;
  else page = <div className="empty-state page-pad"><h1>Page not found</h1><a className="button" href="#/">Return home</a></div>;

  return <><Header cartCount={cartCount} wishlistCount={wishlist.length} openCart={() => setCartOpen(true)} openWishlist={() => setWishlistOpen(true)} searchOpen={searchOpen} setSearchOpen={setSearchOpen}/><main>{page}</main><Footer/><CartDrawer open={cartOpen} close={() => setCartOpen(false)} cart={cart} setCart={setCart}/><WishlistDrawer open={wishlistOpen} close={() => setWishlistOpen(false)} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart}/></>;
}
