import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const Auth = () => {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const fn = mode === "signin" ? signIn : signUp;
    const { error } = await fn(email, password);
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    if (mode === "signup") {
      toast.success("Account created. You can now sign in.");
      setMode("signin");
    } else {
      toast.success("Welcome back");
      navigate("/admin");
    }
  };

  return (
    <Layout>
      <section className="container py-24 max-w-md mx-auto">
        <h1 className="font-display text-4xl font-medium tracking-tight mb-2 text-center">
          {mode === "signin" ? "Sign in" : "Create account"}
        </h1>
        <p className="text-muted-foreground text-center mb-10">
          Admin access for managing products & orders.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 bg-card border border-border rounded-2xl p-8 shadow-soft">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 h-12 rounded-xl" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 h-12 rounded-xl" />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? "Loading…" : mode === "signin" ? "Sign in" : "Create account"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          {mode === "signin" ? "No account yet?" : "Already have one?"}{" "}
          <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="text-foreground underline underline-offset-4">
            {mode === "signin" ? "Create one" : "Sign in"}
          </button>
        </p>

        <div className="mt-8 text-xs text-muted-foreground bg-secondary/50 border border-border rounded-xl p-4">
          <p className="font-medium mb-1">Become an admin</p>
          <p>After signing up, ask another admin to grant you the role, or insert a row into <code className="font-mono">user_roles</code> via the database tab.</p>
        </div>
      </section>
    </Layout>
  );
};

export default Auth;
