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
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Film } from "lucide-react";

// const SignupPage = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const [role, setRole] = useState("filmmaker");

//   const [errors, setErrors] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.id]: e.target.value,
//     });
//   };

//   const validate = () => {
//     let newErrors = { name: "", email: "", password: "" };
//     let isValid = true;

//     const nameRegex = /^[A-Za-z\s]+$/;
//     if (!formData.name.trim()) {
//       newErrors.name = "Full name is required";
//       isValid = false;
//     } else if (!nameRegex.test(formData.name.trim())) {
//       newErrors.name = "Full name must contain only letters";
//       isValid = false;
//     }

//     const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
//     if (!formData.email.trim()) {
//       newErrors.email = "Email is required";
//       isValid = false;
//     } else if (!emailRegex.test(formData.email.trim())) {
//       newErrors.email = "Please enter a valid email address";
//       isValid = false;
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required";
//       isValid = false;
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleSignup = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (validate()) {
//       localStorage.setItem("user", JSON.stringify({ ...formData, role }));

//       navigate("/login");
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
//           <CardTitle>Create Your Account</CardTitle>
//           <CardDescription>Start submitting to festivals today</CardDescription>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleSignup} className="space-y-4">
//             <div className="space-y-2">
//               <Label>Full Name</Label>
//               <Input
//                 id="name"
//                 value={formData.name}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   if (/^[A-Za-z\s]*$/.test(value)) {
//                     handleChange(e);
//                   }
//                 }}
//               />
//               {errors.name && (
//                 <p className="text-sm text-red-500">{errors.name}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label>Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 value={formData.email}
//                 onChange={handleChange}
//               />
//               {errors.email && (
//                 <p className="text-sm text-red-500">{errors.email}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label>Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 value={formData.password}
//                 onChange={handleChange}
//               />
//               {errors.password && (
//                 <p className="text-sm text-red-500">{errors.password}</p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <Label>I am a</Label>
//               <Select value={role} onValueChange={setRole}>
//                 <SelectTrigger>
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="filmmaker">Filmmaker</SelectItem>
//                   <SelectItem value="screenwriter">Screenwriter</SelectItem>
//                   <SelectItem value="organizer">Festival Organizer</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <Button type="submit" className="w-full">
//               Create Account
//             </Button>
//           </form>

//           <p className="text-center text-sm text-muted-foreground mt-4">
//             Already have an account?{" "}
//             <Link to="/login" className="text-accent hover:underline">
//               Log In
//             </Link>
//           </p>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default SignupPage;
