import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import logo from "@/assets/dexent-logo.png";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  const { login, register, user } = useAuth();

  // Redirect if already logged in
  if (user) {
    navigate(user.role === "admin" ? "/admin" : "/");
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignup) {
        if (!firstName || !email || !password) {
          toast.error("Please fill in all required fields");
          setLoading(false);
          return;
        }
        const name = lastName ? `${firstName} ${lastName}` : firstName;
        await register({ name, email, password, phone: phone || undefined });
        toast.success("Account created successfully!");
      } else {
        if (!email || !password) {
          toast.error("Please enter email and password");
          setLoading(false);
          return;
        }
        await login({ email, password });
        toast.success("Welcome back!");
      }
      navigate("/");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-12 flex justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <img src={logo} alt="Dexent Store" className="h-12 mx-auto mb-4" />
            <h1 className="text-2xl font-heading font-bold">{isSignup ? "Create Account" : "Welcome Back"}</h1>
            <p className="text-muted-foreground mt-1">{isSignup ? "Join Dexent Store today" : "Log in to your account"}</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border p-6 space-y-4">
            {isSignup && (
              <div className="grid grid-cols-2 gap-4">
                <div><Label>First Name</Label><Input placeholder="Muhammad" className="mt-1" value={firstName} onChange={e => setFirstName(e.target.value)} required /></div>
                <div><Label>Last Name</Label><Input placeholder="Ahmed" className="mt-1" value={lastName} onChange={e => setLastName(e.target.value)} /></div>
              </div>
            )}
            <div><Label>Email</Label><Input type="email" placeholder="email@example.com" className="mt-1" value={email} onChange={e => setEmail(e.target.value)} required /></div>
            {isSignup && <div><Label>Phone</Label><Input placeholder="+92 300 1234567" className="mt-1" value={phone} onChange={e => setPhone(e.target.value)} /></div>}
            <div className="relative">
              <Label>Password</Label>
              <div className="relative mt-1">
                <Input type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {!isSignup && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" className="rounded" /><span className="text-muted-foreground">Remember me</span></label>
                <a href="#" className="text-primary hover:underline">Forgot password?</a>
              </div>
            )}
            <Button type="submit" className="w-full bg-gradient-brand text-primary-foreground border-0 h-11" disabled={loading}>
              {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Please wait...</> : (isSignup ? "Create Account" : "Log In")}
            </Button>
            <div className="relative my-4"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div><div className="relative flex justify-center text-xs"><span className="bg-card px-2 text-muted-foreground">or continue with</span></div></div>
            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" className="h-11">Google</Button>
              <Button type="button" variant="outline" className="h-11">Apple</Button>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <button type="button" onClick={() => setIsSignup(!isSignup)} className="text-primary hover:underline font-medium">{isSignup ? "Log In" : "Sign Up"}</button>
            </p>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
