/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // // // "use client";

// // // // // import { useState } from "react";
// // // // // import { motion, AnimatePresence } from "framer-motion";
// // // // // import { signIn } from "next-auth/react";
// // // // // import { useRouter } from "next/navigation";
// // // // // import { User, Mail, ArrowRight, Loader2 } from "lucide-react";
// // // // // import { PasswordInput } from "./password-input";
// // // // // import { PasswordStrength } from "./password-strength";
// // // // // import { SocialLogin } from "./social-login";

// // // // // interface FormErrors {
// // // // //   name?: string;
// // // // //   email?: string;
// // // // //   password?: string;
// // // // //   confirmPassword?: string;
// // // // //   general?: string;
// // // // // }

// // // // // export function RegisterForm() {
// // // // //   const router = useRouter();
// // // // //   const [name, setName] = useState("");
// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");
// // // // //   const [confirmPassword, setConfirmPassword] = useState("");
// // // // //   const [errors, setErrors] = useState<FormErrors>({});
// // // // //   const [isLoading, setIsLoading] = useState(false);

// // // // //   const validate = (): boolean => {
// // // // //     const newErrors: FormErrors = {};
    
// // // // //     if (!name.trim()) {
// // // // //       newErrors.name = "Full name is required";
// // // // //     } else if (name.trim().length < 2) {
// // // // //       newErrors.name = "Name must be at least 2 characters";
// // // // //     }
    
// // // // //     if (!email) {
// // // // //       newErrors.email = "Email is required";
// // // // //     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
// // // // //       newErrors.email = "Please enter a valid email address";
// // // // //     }
    
// // // // //     if (!password) {
// // // // //       newErrors.password = "Password is required";
// // // // //     } else if (password.length < 8) {
// // // // //       newErrors.password = "Password must be at least 8 characters";
// // // // //     }
    
// // // // //     if (password !== confirmPassword) {
// // // // //       newErrors.confirmPassword = "Passwords do not match";
// // // // //     }

// // // // //     setErrors(newErrors);
// // // // //     return Object.keys(newErrors).length === 0;
// // // // //   };

// // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // //     e.preventDefault();
    
// // // // //     if (!validate()) return;
    
// // // // //     setIsLoading(true);
// // // // //     setErrors({});

// // // // //     try {
// // // // //       const response = await fetch("/api/auth/register", {
// // // // //         method: "POST",
// // // // //         headers: { "Content-Type": "application/json" },
// // // // //         body: JSON.stringify({ name, email, password }),
// // // // //       });

// // // // //       const data = await response.json();

// // // // //       if (!response.ok) {
// // // // //         setErrors({ general: data.message || "Something went wrong" });
// // // // //         setIsLoading(false);
// // // // //         return;
// // // // //       }

// // // // //       // Auto sign in after registration
// // // // //       const result = await signIn("credentials", {
// // // // //         email,
// // // // //         password,
// // // // //         redirect: false,
// // // // //       });

// // // // //       if (result?.error) {
// // // // //         setErrors({ general: "Account created but sign in failed" });
// // // // //         setIsLoading(false);
// // // // //         return;
// // // // //       }

// // // // //       router.push("/");
// // // // //       router.refresh();
// // // // //     } catch {
// // // // //       setErrors({ general: "Something went wrong. Please try again." });
// // // // //       setIsLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const inputField = (
// // // // //     label: string,
// // // // //     value: string,
// // // // //     onChange: (val: string) => void,
// // // // //     placeholder: string,
// // // // //     error?: string,
// // // // //     type: string = "text",
// // // // //     icon?: React.ReactNode
// // // // //   ) => (
// // // // //     <div className="space-y-1.5">
// // // // //       <label className="block text-sm font-medium text-white/70">{label}</label>
// // // // //       <motion.div
// // // // //         animate={{
// // // // //           boxShadow: error 
// // // // //             ? "0 0 0 2px rgba(239, 68, 68, 0.15)" 
// // // // //             : "0 0 0 0px rgba(16, 163, 127, 0)",
// // // // //         }}
// // // // //         className={`relative flex items-center rounded-xl border bg-[#0D0D0D] transition-colors duration-200 focus-within:border-[#10A37F]/50 ${error ? "border-red-500/50" : "border-[#2A2A2A]"}`}
// // // // //       >
// // // // //         {icon && <span className="ml-4 text-white/30">{icon}</span>}
// // // // //         <input
// // // // //           type={type}
// // // // //           value={value}
// // // // //           onChange={(e) => {
// // // // //             onChange(e.target.value);
// // // // //             if (error) setErrors((prev) => ({ ...prev, [label.toLowerCase().replace(" ", "")]: undefined }));
// // // // //           }}
// // // // //           placeholder={placeholder}
// // // // //           className="flex-1 bg-transparent px-3 py-3.5 text-sm text-white placeholder:text-white/30 outline-none selection:bg-[#10A37F]/30"
// // // // //         />
// // // // //       </motion.div>
// // // // //       <AnimatePresence>
// // // // //         {error && (
// // // // //           <motion.p
// // // // //             initial={{ opacity: 0, y: -5 }}
// // // // //             animate={{ opacity: 1, y: 0 }}
// // // // //             exit={{ opacity: 0, y: -5 }}
// // // // //             className="text-xs text-red-400 pl-1"
// // // // //           >
// // // // //             {error}
// // // // //           </motion.p>
// // // // //         )}
// // // // //       </AnimatePresence>
// // // // //     </div>
// // // // //   );

// // // // //   return (
// // // // //     <form onSubmit={handleSubmit} className="space-y-5">
// // // // //       {/* General error */}
// // // // //       <AnimatePresence>
// // // // //         {errors.general && (
// // // // //           <motion.div
// // // // //             initial={{ opacity: 0, y: -10, height: 0 }}
// // // // //             animate={{ opacity: 1, y: 0, height: "auto" }}
// // // // //             exit={{ opacity: 0, y: -10, height: 0 }}
// // // // //             className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
// // // // //           >
// // // // //             {errors.general}
// // // // //           </motion.div>
// // // // //         )}
// // // // //       </AnimatePresence>

// // // // //       {/* Full Name */}
// // // // //       {inputField(
// // // // //         "Full Name",
// // // // //         name,
// // // // //         setName,
// // // // //         "John Doe",
// // // // //         errors.name,
// // // // //         "text",
// // // // //         <User size={16} />
// // // // //       )}

// // // // //       {/* Email */}
// // // // //       {inputField(
// // // // //         "Email",
// // // // //         email,
// // // // //         setEmail,
// // // // //         "name@company.com",
// // // // //         errors.email,
// // // // //         "email",
// // // // //         <Mail size={16} />
// // // // //       )}

// // // // //       {/* Password */}
// // // // //       <div className="space-y-1.5">
// // // // //         <label className="block text-sm font-medium text-white/70">Password</label>
// // // // //         <PasswordInput
// // // // //           value={password}
// // // // //           onChange={(e) => {
// // // // //             setPassword(e.target.value);
// // // // //             if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
// // // // //           }}
// // // // //           placeholder="Create a strong password"
// // // // //           error={errors.password}
// // // // //         />
// // // // //         <PasswordStrength password={password} />
// // // // //       </div>

// // // // //       {/* Confirm Password */}
// // // // //       <div className="space-y-1.5">
// // // // //         <label className="block text-sm font-medium text-white/70">Confirm Password</label>
// // // // //         <PasswordInput
// // // // //           value={confirmPassword}
// // // // //           onChange={(e) => {
// // // // //             setConfirmPassword(e.target.value);
// // // // //             if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
// // // // //           }}
// // // // //           placeholder="Confirm your password"
// // // // //           error={errors.confirmPassword}
// // // // //         />
// // // // //       </div>

// // // // //       {/* Submit button */}
// // // // //       <motion.button
// // // // //         type="submit"
// // // // //         disabled={isLoading}
// // // // //         whileHover={{ scale: 1.01 }}
// // // // //         whileTap={{ scale: 0.99 }}
// // // // //         className="relative w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#10A37F] text-white font-semibold text-sm transition-all duration-200 hover:bg-[#0D8F6E] hover:shadow-lg hover:shadow-[#10A37F]/20 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
// // // // //       >
// // // // //         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
// // // // //         {isLoading ? (
// // // // //           <Loader2 size={18} className="animate-spin" />
// // // // //         ) : (
// // // // //           <>
// // // // //             Create Account
// // // // //             <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
// // // // //           </>
// // // // //         )}
// // // // //       </motion.button>

// // // // //       <SocialLogin mode="register" />
// // // // //     </form>
// // // // //   );
// // // // // }

// // // // "use client";

// // // // import { useState } from "react";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import { signIn } from "next-auth/react";
// // // // import { useRouter } from "next/navigation";
// // // // import { User, Mail, ArrowRight, Loader2 } from "lucide-react";
// // // // import { PasswordInput } from "./password-input";
// // // // import { PasswordStrength } from "./password-strength";
// // // // import { SocialLogin } from "./social-login";
// // // // import api from "@/app/lib/axios";

// // // // interface FormErrors {
// // // //   name?: string;
// // // //   email?: string;
// // // //   password?: string;
// // // //   confirmPassword?: string;
// // // //   general?: string;
// // // // }

// // // // export function RegisterForm() {
// // // //   const router = useRouter();
// // // //   const [name, setName] = useState("");
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [confirmPassword, setConfirmPassword] = useState("");
// // // //   const [errors, setErrors] = useState<FormErrors>({});
// // // //   const [isLoading, setIsLoading] = useState(false);

// // // //   const validate = (): boolean => {
// // // //     const newErrors: FormErrors = {};
    
// // // //     if (!name.trim()) {
// // // //       newErrors.name = "Full name is required";
// // // //     } else if (name.trim().length < 2) {
// // // //       newErrors.name = "Name must be at least 2 characters";
// // // //     }
    
// // // //     if (!email) {
// // // //       newErrors.email = "Email is required";
// // // //     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
// // // //       newErrors.email = "Please enter a valid email address";
// // // //     }
    
// // // //     if (!password) {
// // // //       newErrors.password = "Password is required";
// // // //     } else if (password.length < 8) {
// // // //       newErrors.password = "Password must be at least 8 characters";
// // // //     }
    
// // // //     if (password !== confirmPassword) {
// // // //       newErrors.confirmPassword = "Passwords do not match";
// // // //     }

// // // //     setErrors(newErrors);
// // // //     return Object.keys(newErrors).length === 0;
// // // //   };

// // // // const handleSubmit = async (e: React.FormEvent) => {
// // // //   e.preventDefault();

// // // //   if (!validate()) return;

// // // //   setIsLoading(true);
// // // //   setErrors({});

// // // //   try {
// // // //     const { data } = await api.post("/api/register", {
// // // //       name,
// // // //       email,
// // // //       password,
// // // //     });

// // // //     // Auto login after register
// // // //     const result = await signIn("credentials", {
// // // //       email,
// // // //       password,
// // // //       redirect: false,
// // // //     });

// // // //     if (result?.error) {
// // // //       setErrors({
// // // //         general: "Account created but sign in failed",
// // // //       });
// // // //       setIsLoading(false);
// // // //       return;
// // // //     }

// // // //     router.push("/");
// // // //     router.refresh();
// // // //   } catch (error: any) {
// // // //     setErrors({
// // // //       general:
// // // //         error.response?.data?.message ||
// // // //         "Something went wrong. Please try again.",
// // // //     });

// // // //     setIsLoading(false);
// // // //   }
// // // // };
// // // //   const inputField = (
// // // //     label: string,
// // // //     value: string,
// // // //     onChange: (val: string) => void,
// // // //     placeholder: string,
// // // //     error?: string,
// // // //     type: string = "text",
// // // //     icon?: React.ReactNode
// // // //   ) => (
// // // //     <div className="space-y-1.5">
// // // //       <label className="block text-sm font-medium text-white/70">{label}</label>
// // // //       <motion.div
// // // //         animate={{
// // // //           boxShadow: error 
// // // //             ? "0 0 0 2px rgba(239, 68, 68, 0.15)" 
// // // //             : "0 0 0 0px rgba(16, 163, 127, 0)",
// // // //         }}
// // // //         className={`relative flex items-center rounded-xl border bg-[#0D0D0D] transition-colors duration-200 focus-within:border-[#10A37F]/50 ${error ? "border-red-500/50" : "border-[#2A2A2A]"}`}
// // // //       >
// // // //         {icon && <span className="ml-4 text-white/30 shrink-0">{icon}</span>}
// // // //         <input
// // // //           type={type}
// // // //           value={value}
// // // //           onChange={(e) => {
// // // //             onChange(e.target.value);
// // // //             if (error) setErrors((prev) => ({ ...prev, [label.toLowerCase().replace(" ", "")]: undefined }));
// // // //           }}
// // // //           placeholder={placeholder}
// // // //           className="flex-1 bg-transparent pl-3 pr-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none selection:bg-[#10A37F]/30"
// // // //         />
// // // //       </motion.div>
// // // //       <AnimatePresence>
// // // //         {error && (
// // // //           <motion.p
// // // //             initial={{ opacity: 0, y: -5 }}
// // // //             animate={{ opacity: 1, y: 0 }}
// // // //             exit={{ opacity: 0, y: -5 }}
// // // //             className="text-xs text-red-400 pl-1"
// // // //           >
// // // //             {error}
// // // //           </motion.p>
// // // //         )}
// // // //       </AnimatePresence>
// // // //     </div>
// // // //   );

// // // //   return (
// // // //     <form onSubmit={handleSubmit} className="space-y-5">
// // // //       {/* General error */}
// // // //       <AnimatePresence>
// // // //         {errors.general && (
// // // //           <motion.div
// // // //             initial={{ opacity: 0, y: -10, height: 0 }}
// // // //             animate={{ opacity: 1, y: 0, height: "auto" }}
// // // //             exit={{ opacity: 0, y: -10, height: 0 }}
// // // //             className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
// // // //           >
// // // //             {errors.general}
// // // //           </motion.div>
// // // //         )}
// // // //       </AnimatePresence>

// // // //       {/* Full Name */}
// // // //       {inputField(
// // // //         "Full Name",
// // // //         name,
// // // //         setName,
// // // //         "John Doe",
// // // //         errors.name,
// // // //         "text",
// // // //         <User size={16} />
// // // //       )}

// // // //       {/* Email */}
// // // //       {inputField(
// // // //         "Email",
// // // //         email,
// // // //         setEmail,
// // // //         "name@company.com",
// // // //         errors.email,
// // // //         "email",
// // // //         <Mail size={16} />
// // // //       )}

// // // //       {/* Password */}
// // // //       <div className="space-y-1.5">
// // // //         <label className="block text-sm font-medium text-white/70">Password</label>
// // // //         <PasswordInput
// // // //           value={password}
// // // //           onChange={(e) => {
// // // //             setPassword(e.target.value);
// // // //             if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
// // // //           }}
// // // //           placeholder="Create a strong password"
// // // //           error={errors.password}
// // // //         />
// // // //         <PasswordStrength password={password} />
// // // //       </div>

// // // //       {/* Confirm Password */}
// // // //       <div className="space-y-1.5">
// // // //         <label className="block text-sm font-medium text-white/70">Confirm Password</label>
// // // //         <PasswordInput
// // // //           value={confirmPassword}
// // // //           onChange={(e) => {
// // // //             setConfirmPassword(e.target.value);
// // // //             if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
// // // //           }}
// // // //           placeholder="Confirm your password"
// // // //           error={errors.confirmPassword}
// // // //         />
// // // //       </div>

// // // //       {/* Submit button */}
// // // //       <motion.button
// // // //         type="submit"
// // // //         disabled={isLoading}
// // // //         whileHover={{ scale: 1.01 }}
// // // //         whileTap={{ scale: 0.99 }}
// // // //         className="relative w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#10A37F] text-white font-semibold text-sm transition-all duration-200 hover:bg-[#0D8F6E] hover:shadow-lg hover:shadow-[#10A37F]/20 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
// // // //       >
// // // //         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
// // // //         {isLoading ? (
// // // //           <Loader2 size={18} className="animate-spin" />
// // // //         ) : (
// // // //           <>
// // // //             Create Account
// // // //             <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
// // // //           </>
// // // //         )}
// // // //       </motion.button>

// // // //       <SocialLogin mode="register" />
// // // //     </form>
// // // //   );
// // // // }

// // // "use client";

// // // import { useState } from "react";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import { signIn } from "next-auth/react";
// // // import { useRouter } from "next/navigation";
// // // import { User, Mail, ArrowRight, Loader2 } from "lucide-react";
// // // import { PasswordInput } from "./password-input";
// // // import { PasswordStrength } from "./password-strength";
// // // import { SocialLogin } from "./social-login";
// // // import api from "@/app/lib/axios";

// // // interface FormErrors {
// // //   name?: string;
// // //   email?: string;
// // //   password?: string;
// // //   confirmPassword?: string;
// // //   general?: string;
// // // }

// // // export function RegisterForm() {
// // //   const router = useRouter();
// // //   const [name, setName] = useState("");
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [confirmPassword, setConfirmPassword] = useState("");
// // //   const [errors, setErrors] = useState<FormErrors>({});
// // //   const [isLoading, setIsLoading] = useState(false);

// // //   const validate = (): boolean => {
// // //     const newErrors: FormErrors = {};

// // //     if (!name.trim()) {
// // //       newErrors.name = "Full name is required";
// // //     } else if (name.trim().length < 2) {
// // //       newErrors.name = "Name must be at least 2 characters";
// // //     }

// // //     if (!email) {
// // //       newErrors.email = "Email is required";
// // //     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
// // //       newErrors.email = "Please enter a valid email address";
// // //     }

// // //     if (!password) {
// // //       newErrors.password = "Password is required";
// // //     } else if (password.length < 8) {
// // //       newErrors.password = "Password must be at least 8 characters";
// // //     }

// // //     if (password !== confirmPassword) {
// // //       newErrors.confirmPassword = "Passwords do not match";
// // //     }

// // //     setErrors(newErrors);
// // //     return Object.keys(newErrors).length === 0;
// // //   };

// // //   const handleSubmit = async (e: React.FormEvent) => {
// // //     e.preventDefault();

// // //     if (!validate()) return;

// // //     setIsLoading(true);
// // //     setErrors({});

// // //     try {
// // //       const { data } = await api.post("/api/register", {
// // //         name,
// // //         email,
// // //         password,
// // //       });

// // //       // Auto login after register
// // //       const result = await signIn("credentials", {
// // //         email,
// // //         password,
// // //         redirect: false,
// // //       });

// // //       if (result?.error) {
// // //         setErrors({
// // //           general: "Account created but sign in failed",
// // //         });
// // //         setIsLoading(false);
// // //         return;
// // //       }

// // //       router.push("/");
// // //       router.refresh();
// // //     } catch (error: any) {
// // //       setErrors({
// // //         general:
// // //           error.response?.data?.message ||
// // //           "Something went wrong. Please try again.",
// // //       });

// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   const inputField = (
// // //     label: string,
// // //     value: string,
// // //     onChange: (val: string) => void,
// // //     placeholder: string,
// // //     error?: string,
// // //     type: string = "text",
// // //     icon?: React.ReactNode,
// // //     autoComplete?: string,
// // //     errorKey?: keyof FormErrors
// // //   ) => (
// // //     <div className="space-y-1.5">
// // //       <label className="block text-sm font-medium text-white/70">{label}</label>
// // //       <motion.div
// // //         animate={{
// // //           boxShadow: error
// // //             ? "0 0 0 2px rgba(239, 68, 68, 0.15)"
// // //             : "0 0 0 0px rgba(16, 163, 127, 0)",
// // //         }}
// // //         className={`relative flex items-center rounded-xl border bg-[#0D0D0D] transition-colors duration-200 focus-within:border-[#10A37F]/50 ${
// // //           error ? "border-red-500/50" : "border-[#2A2A2A]"
// // //         }`}
// // //       >
// // //         {icon && (
// // //           <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 shrink-0 pointer-events-none flex items-center">
// // //             {icon}
// // //           </span>
// // //         )}
// // //         <input
// // //           type={type}
// // //           value={value}
// // //           onChange={(e) => {
// // //             onChange(e.target.value);
// // //             if (error && errorKey) setErrors((prev) => ({ ...prev, [errorKey]: undefined }));
// // //           }}
// // //           placeholder={placeholder}
// // //           autoComplete={autoComplete}
// // //           className="w-full bg-transparent pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none selection:bg-[#10A37F]/30 [&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0D0D0D_inset] [&:-webkit-autofill]:[caret-color:white]"
// // //         />
// // //       </motion.div>
// // //       <AnimatePresence>
// // //         {error && (
// // //           <motion.p
// // //             initial={{ opacity: 0, y: -5 }}
// // //             animate={{ opacity: 1, y: 0 }}
// // //             exit={{ opacity: 0, y: -5 }}
// // //             className="text-xs text-red-400 pl-1"
// // //           >
// // //             {error}
// // //           </motion.p>
// // //         )}
// // //       </AnimatePresence>
// // //     </div>
// // //   );

// // //   return (
// // //     <form onSubmit={handleSubmit} className="space-y-5">
// // //       {/* General error */}
// // //       <AnimatePresence>
// // //         {errors.general && (
// // //           <motion.div
// // //             initial={{ opacity: 0, y: -10, height: 0 }}
// // //             animate={{ opacity: 1, y: 0, height: "auto" }}
// // //             exit={{ opacity: 0, y: -10, height: 0 }}
// // //             className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
// // //           >
// // //             {errors.general}
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>

// // //       {/* Full Name */}
// // //       {inputField(
// // //         "Full Name",
// // //         name,
// // //         setName,
// // //         "John Doe",
// // //         errors.name,
// // //         "text",
// // //         <User size={16} />,
// // //         "name",
// // //         "name"
// // //       )}

// // //       {/* Email */}
// // //       {inputField(
// // //         "Email",
// // //         email,
// // //         setEmail,
// // //         "name@company.com",
// // //         errors.email,
// // //         "email",
// // //         <Mail size={16} />,
// // //         "email",
// // //         "email"
// // //       )}

// // //       {/* Password */}
// // //       <div className="space-y-1.5">
// // //         <label className="block text-sm font-medium text-white/70">Password</label>
// // //         <PasswordInput
// // //           value={password}
// // //           onChange={(e) => {
// // //             setPassword(e.target.value);
// // //             if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
// // //           }}
// // //           placeholder="Create a strong password"
// // //           error={errors.password}
// // //         />
// // //         <PasswordStrength password={password} />
// // //       </div>

// // //       {/* Confirm Password */}
// // //       <div className="space-y-1.5">
// // //         <label className="block text-sm font-medium text-white/70">Confirm Password</label>
// // //         <PasswordInput
// // //           value={confirmPassword}
// // //           onChange={(e) => {
// // //             setConfirmPassword(e.target.value);
// // //             if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
// // //           }}
// // //           placeholder="Confirm your password"
// // //           error={errors.confirmPassword}
// // //         />
// // //       </div>

// // //       {/* Submit button */}
// // //       <motion.button
// // //         type="submit"
// // //         disabled={isLoading}
// // //         whileHover={{ scale: 1.01 }}
// // //         whileTap={{ scale: 0.99 }}
// // //         className="relative w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#10A37F] text-white font-semibold text-sm transition-all duration-200 hover:bg-[#0D8F6E] hover:shadow-lg hover:shadow-[#10A37F]/20 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
// // //       >
// // //         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
// // //         {isLoading ? (
// // //           <Loader2 size={18} className="animate-spin" />
// // //         ) : (
// // //           <>
// // //             Create Account
// // //             <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
// // //           </>
// // //         )}
// // //       </motion.button>

// // //       <SocialLogin mode="register" />
// // //     </form>
// // //   );
// // // }

// // "use client";

// // import { useState } from "react";
// // import { signIn } from "next-auth/react";
// // import { useRouter } from "next/navigation";
// // import { User, Mail, ArrowRight, Loader2 } from "lucide-react";
// // import { PasswordInput } from "./password-input";
// // import { PasswordStrength } from "./password-strength";
// // import { SocialLogin } from "./social-login";
// // import api from "@/app/lib/axios";

// // interface FormErrors {
// //   name?: string;
// //   email?: string;
// //   password?: string;
// //   confirmPassword?: string;
// //   general?: string;
// // }

// // const labelClass = "block text-[13px] font-medium text-white/70";
// // const inputClass =
// //   "w-full rounded-xl border bg-[#0D0D0D] py-2.5 pl-10 pr-3 text-base text-white outline-none placeholder:text-white/30 focus:border-[#10A37F]/50 sm:text-sm [&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0D0D0D_inset]";

// // export function RegisterForm() {
// //   const router = useRouter();
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [confirmPassword, setConfirmPassword] = useState("");
// //   const [errors, setErrors] = useState<FormErrors>({});
// //   const [isLoading, setIsLoading] = useState(false);

// //   const clearError = (key: keyof FormErrors) =>
// //     setErrors((prev) => ({ ...prev, [key]: undefined }));

// //   const validate = () => {
// //     const next: FormErrors = {};

// //     if (!name.trim()) next.name = "Full name is required";
// //     else if (name.trim().length < 2) next.name = "Name must be at least 2 characters";

// //     if (!email) next.email = "Email is required";
// //     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
// //       next.email = "Please enter a valid email address";

// //     if (!password) next.password = "Password is required";
// //     else if (password.length < 8) next.password = "Password must be at least 8 characters";

// //     if (password !== confirmPassword) next.confirmPassword = "Passwords do not match";

// //     setErrors(next);
// //     return Object.keys(next).length === 0;
// //   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!validate()) return;

// //     setIsLoading(true);

// //     try {
// //       await api.post("/api/register", { name, email, password });

// //       const result = await signIn("credentials", { email, password, redirect: false });

// //       if (result?.error) {
// //         setErrors({ general: "Account created but sign in failed" });
// //         setIsLoading(false);
// //         return;
// //       }

// //       router.push("/");
// //       router.refresh();
// //     } catch (error: any) {
// //       setErrors({
// //         general:
// //           error.response?.data?.message || "Something went wrong. Please try again.",
// //       });
// //       setIsLoading(false);
// //     }
// //   };

// //   const textField = (
// //     key: "name" | "email",
// //     label: string,
// //     value: string,
// //     onChange: (value: string) => void,
// //     placeholder: string,
// //     Icon: typeof User,
// //   ) => (
// //     <div className="space-y-1">
// //       <label htmlFor={key} className={labelClass}>{label}</label>
// //       <div className="relative">
// //         <Icon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
// //         <input
// //           id={key}
// //           type={key === "email" ? "email" : "text"}
// //           autoComplete={key}
// //           value={value}
// //           placeholder={placeholder}
// //           onChange={(e) => {
// //             onChange(e.target.value);
// //             clearError(key);
// //           }}
// //           className={`${inputClass} ${errors[key] ? "border-red-500/50" : "border-[#2A2A2A]"}`}
// //         />
// //       </div>
// //       {errors[key] && <p className="text-xs text-red-400">{errors[key]}</p>}
// //     </div>
// //   );

// //   return (
// //     <form onSubmit={handleSubmit} noValidate className="space-y-3">
// //       {errors.general && (
// //         <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-2.5 text-center text-sm text-red-400">
// //           {errors.general}
// //         </div>
// //       )}

// //       {textField("name", "Full Name", name, setName, "John Doe", User)}
// //       {textField("email", "Email", email, setEmail, "name@company.com", Mail)}

// //       <div className="space-y-1">
// //         <label className={labelClass}>Password</label>
// //         <PasswordInput
// //           value={password}
// //           onChange={(e) => {
// //             setPassword(e.target.value);
// //             clearError("password");
// //           }}
// //           placeholder="Create a strong password"
// //           error={errors.password}
// //         />
// //         {/* type karvanu sharu kare tyare j checklist dekhay */}
// //         {password && <PasswordStrength password={password} />}
// //       </div>

// //       <div className="space-y-1">
// //         <label className={labelClass}>Confirm Password</label>
// //         <PasswordInput
// //           value={confirmPassword}
// //           onChange={(e) => {
// //             setConfirmPassword(e.target.value);
// //             clearError("confirmPassword");
// //           }}
// //           placeholder="Confirm your password"
// //           error={errors.confirmPassword}
// //         />
// //       </div>

// //       <button
// //         type="submit"
// //         disabled={isLoading}
// //         className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10A37F] py-2.5 text-sm font-semibold text-white hover:bg-[#0D8F6E] disabled:opacity-70"
// //       >
// //         {isLoading ? (
// //           <Loader2 size={18} className="animate-spin" />
// //         ) : (
// //           <>
// //             Create Account
// //             <ArrowRight size={16} />
// //           </>
// //         )}
// //       </button>

// //       <SocialLogin mode="register" />
// //     </form>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { User, Mail, ArrowRight, Loader2 } from "lucide-react";
// import { PasswordInput } from "./password-input";
// import { PasswordStrength } from "./password-strength";
// import { SocialLogin } from "./social-login";
// import api from "@/app/lib/axios";

// interface FormErrors {
//   name?: string;
//   email?: string;
//   password?: string;
//   confirmPassword?: string;
//   general?: string;
// }

// const labelClass = "block text-[13px] font-medium text-white/70";

// const inputClass =
//   "w-full rounded-xl border bg-[#0D0D0D] py-2.5 pl-10 pr-3 text-base text-white outline-none placeholder:text-white/30 focus:border-[#10A37F]/50 sm:text-sm [&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0D0D0D_inset]";

// export function RegisterForm() {
//   const router = useRouter();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [errors, setErrors] = useState<FormErrors>({});
//   const [isLoading, setIsLoading] = useState(false);

//   const clearError = (key: keyof FormErrors) => {
//     setErrors((prev) => ({ ...prev, [key]: undefined }));
//   };

//   const validate = () => {
//     const next: FormErrors = {};

//     if (!name.trim()) {
//       next.name = "Full name is required";
//     } else if (name.trim().length < 2) {
//       next.name = "Name must be at least 2 characters";
//     }

//     if (!email.trim()) {
//       next.email = "Email is required";
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       next.email = "Please enter a valid email address";
//     }

//     if (!password) {
//       next.password = "Password is required";
//     } else if (password.length < 8) {
//       next.password = "Password must be at least 8 characters";
//     }

//     if (!confirmPassword) {
//       next.confirmPassword = "Please confirm your password";
//     } else if (password !== confirmPassword) {
//       next.confirmPassword = "Passwords do not match";
//     }

//     setErrors(next);

//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!validate()) return;

//     setIsLoading(true);
//     setErrors({});

//     try {
//     const response = await api.post("/api/register", {
//   name: name.trim(),
//   email: email.trim().toLowerCase(),
//   password,
// });

//       if (response.data.success) {
//         router.push(
//           `/verify-email?email=${encodeURIComponent(
//             email.trim().toLowerCase()
//           )}`
//         );
//       }
//     } catch (error: any) {
//       setErrors({
//         general:
//           error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//       });

//       setIsLoading(false);
//     }
//   };

//   const textField = (
//     key: "name" | "email",
//     label: string,
//     value: string,
//     onChange: (value: string) => void,
//     placeholder: string,
//     Icon: typeof User
//   ) => (
//     <div className="space-y-1">
//       <label htmlFor={key} className={labelClass}>
//         {label}
//       </label>

//       <div className="relative">
//         <Icon
//           size={16}
//           className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30"
//         />

//         <input
//           id={key}
//           type={key === "email" ? "email" : "text"}
//           autoComplete={key === "email" ? "email" : "name"}
//           value={value}
//           placeholder={placeholder}
//           onChange={(e) => {
//             onChange(e.target.value);
//             clearError(key);
//           }}
//           className={`${inputClass} ${
//             errors[key] ? "border-red-500/50" : "border-[#2A2A2A]"
//           }`}
//         />
//       </div>

//       {errors[key] && (
//         <p className="text-xs text-red-400">{errors[key]}</p>
//       )}
//     </div>
//   );

//   return (
//     <form onSubmit={handleSubmit} noValidate className="space-y-3">
//       {errors.general && (
//         <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-2.5 text-center text-sm text-red-400">
//           {errors.general}
//         </div>
//       )}

//       {textField(
//         "name",
//         "Full Name",
//         name,
//         setName,
//         "John Doe",
//         User
//       )}

//       {textField(
//         "email",
//         "Email",
//         email,
//         setEmail,
//         "name@company.com",
//         Mail
//       )}

//       <div className="space-y-1">
//         <label className={labelClass}>Password</label>

//         <PasswordInput
//           value={password}
//           onChange={(e) => {
//             setPassword(e.target.value);
//             clearError("password");
//           }}
//           placeholder="Create a strong password"
//           error={errors.password}
//         />

//         {password && (
//           <PasswordStrength password={password} />
//         )}
//       </div>

//       <div className="space-y-1">
//         <label className={labelClass}>Confirm Password</label>

//         <PasswordInput
//           value={confirmPassword}
//           onChange={(e) => {
//             setConfirmPassword(e.target.value);
//             clearError("confirmPassword");
//           }}
//           placeholder="Confirm your password"
//           error={errors.confirmPassword}
//         />
//       </div>

//       <button
//         type="submit"
//         disabled={isLoading}
//         className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10A37F] py-2.5 text-sm font-semibold text-white hover:bg-[#0D8F6E] disabled:cursor-not-allowed disabled:opacity-70"
//       >
//         {isLoading ? (
//           <>
//             <Loader2 size={18} className="animate-spin" />
//             Sending OTP...
//           </>
//         ) : (
//           <>
//             Create Account
//             <ArrowRight size={16} />
//           </>
//         )}
//       </button>

//       <SocialLogin mode="register" />
//     </form>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { PasswordInput } from "./password-input";
import { PasswordStrength } from "./password-strength";
import { SocialLogin } from "./social-login";
import api from "@/app/lib/axios";

const steps = ["Details", "Verify email", "Password"];
const input =
  "w-full rounded-xl border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-3 text-base text-white outline-none placeholder:text-white/30 focus:border-[#10A37F] sm:text-sm [&:-webkit-autofill]:[-webkit-text-fill-color:white] [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0D0D0D_inset]";
const label = "mb-1.5 block text-[13px] font-medium text-white/70";

export function RegisterForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (!wait) return;
    const id = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  const run = async (action: () => Promise<void>) => {
    setError("");
    setLoading(true);
    try {
      await action();
    } catch (e: any) {
      console.log("REGISTER FORM ERROR:", {
  url: e.config?.baseURL ? e.config.baseURL + e.config.url : e.config?.url,
  status: e.response?.status,
  message: e.response?.data?.message ?? e.message,
});
      setError(e.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const sendCode = async () => {
    await api.post("/api/register", { name: name.trim(), email: email.trim() });
    setOtp("");
    setWait(60);
    setStep(1);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 2 && password.length < 8) return setError("Password must be at least 8 characters");
    if (step === 2 && password !== confirm) return setError("Passwords do not match");

    run(async () => {
      if (step === 0) return sendCode();
      if (step === 1) {
        const res = await api.post("/api/auth/verify-otp", { email: email.trim(), otp });
        setToken(res.data.token);
        setStep(2);
        return;
      }
      await api.post("/api/auth/set-password", { token, password });
      router.push("/login");
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <ol className="grid grid-cols-3 gap-2" aria-label="Sign up progress">
        {steps.map((title, i) => (
          <li
            key={title}
            aria-current={i === step ? "step" : undefined}
            className={`border-t-2 pt-2 text-xs ${
              i <= step ? "border-[#10A37F] text-white" : "border-[#2A2A2A] text-white/40"
            }`}
          >
            {title}
          </li>
        ))}
      </ol>

      {error && (
        <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {step === 0 && (
        <>
          <div>
            <label htmlFor="name" className={label}>Full name</label>
            <input id="name" className={input} value={name} required minLength={2}
              autoComplete="name" onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="email" className={label}>Email</label>
            <input id="email" type="email" className={input} value={email} required
              autoComplete="email" onChange={(e) => setEmail(e.target.value)} />
          </div>
        </>
      )}

      {step === 1 && (
        <div>
          <label htmlFor="otp" className={label}>Enter the code sent to {email}</label>
          <input id="otp" className={`${input} text-center text-2xl tracking-[0.5em]`}
            value={otp} inputMode="numeric" autoComplete="one-time-code" maxLength={6}
            pattern="\d{6}" required autoFocus
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} />
          <div className="mt-3 flex justify-between text-sm">
            <button type="button" className="text-white/50 hover:text-white"
              onClick={() => { setError(""); setStep(0); }}>
              Change email
            </button>
            <button type="button" disabled={wait > 0 || loading} onClick={() => run(sendCode)}
              className="text-[#10A37F] disabled:text-white/30">
              {wait ? `Resend in ${wait}s` : "Resend code"}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <>
          <p className="text-sm text-[#10A37F]">Email verified. Now set your password.</p>
          <div>
            <label className={label}>Password</label>
            <PasswordInput value={password} placeholder="At least 8 characters"
              onChange={(e) => setPassword(e.target.value)} />
            {password && <PasswordStrength password={password} />}
          </div>
          <div>
            <label className={label}>Confirm password</label>
            <PasswordInput value={confirm} placeholder="Type it again"
              onChange={(e) => setConfirm(e.target.value)} />
          </div>
        </>
      )}

      <button type="submit" disabled={loading}
        className="flex w-full items-center justify-center rounded-xl bg-[#10A37F] py-3 text-sm font-semibold text-white hover:bg-[#0D8F6E] disabled:opacity-60">
        {loading ? <Loader2 size={18} className="animate-spin" /> : ["Send code", "Verify email", "Create account"][step]}
      </button>

      {step === 0 && <SocialLogin mode="register" />}
    </form>
  );
}