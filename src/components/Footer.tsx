export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-32">
      <div className="container py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-semibold tracking-tight">
            E·Shop<span className="text-accent">.</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Objets quotidiens conçus avec intention. Livraison neutre en carbone, retours gratuits sous 30 jours.
          </p>
        </div>
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-4">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li>All products</li>
            <li>New arrivals</li>
            <li>Gift cards</li>
          </ul>
        </div>
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-4">Care</h4>
          <ul className="space-y-2 text-sm">
            <li>Shipping</li>
            <li>Returns</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="container py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} E-Shop Pro. Crafted with care.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  );
}
