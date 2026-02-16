// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Film } from "lucide-react";

// const LoginPage = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();

//     const storedUser = localStorage.getItem("user");

//     if (!storedUser) {
//       setError("No account found. Please sign up first.");
//       return;
//     }

//     const user = JSON.parse(storedUser);

//     if (user.email.trim() === email.trim() && user.password === password) {
//       setError("");

//       // Save login session
//       localStorage.setItem("isLoggedIn", "true");

//       navigate("/dashboard");
//     } else {
//       setError("Invalid email or password.");
//     }
//   };

//   return (
//     <div className="min-h-[80vh] flex items-center justify-center p-4">
//       <Card className="w-full max-w-md">
//         <CardHeader className="text-center space-y-2">
//           <div className="flex justify-center">
//             <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
//               <Film className="h-6 w-6 text-accent" />
//             </div>
//           </div>
//           <CardTitle className="text-2xl font-display">Welcome Back</CardTitle>
//           <CardDescription>Log in to manage your submissions</CardDescription>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleLogin} className="space-y-4">
//             <div className="space-y-2">
//               <Label>Email</Label>
//               <Input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>

//             <div className="space-y-2">
//               <Label>Password</Label>
//               <Input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>

//             {error && (
//               <p className="text-red-500 text-sm text-center">{error}</p>
//             )}

//             <Button
//               type="submit"
//               className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
//             >
//               Log In
//             </Button>
//           </form>

//           <p className="text-center text-sm text-muted-foreground mt-4">
//             Don't have an account?{" "}
//             <Link
//               to="/signup"
//               className="text-accent font-medium hover:underline"
//             >
//               Sign Up
//             </Link>
//           </p>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default LoginPage;
