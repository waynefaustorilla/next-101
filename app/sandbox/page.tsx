"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Page: React.FunctionComponent = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin((prev) => !prev);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={isLogin ? "login-card" : "signup-card"}
          className="bg-card p-10 rounded-2xl shadow-lg w-full max-w-md border border-border"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
        >
          {isLogin ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-3xl font-bold text-center mb-8 text-primary">University Login</h1>
              <form className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-base font-medium text-foreground mb-2">Email Address</label>
                  <input type="email" id="email" className="block w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-input text-foreground" placeholder="you@university.edu" />
                </div>
                <div>
                  <label htmlFor="password" className="block text-base font-medium text-foreground mb-2">Password</label>
                  <input type="password" id="password" className="block w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-input text-foreground" placeholder="••••••••" />
                </div>
                <motion.button type="submit" className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg shadow-md hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-lg font-semibold transition-all" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Login</motion.button>
              </form>
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Don’t have an account?{" "}
                  <button onClick={toggleForm} className="text-primary hover:underline font-medium">Sign Up</button>
                </p>
                <br />
                <a href="/forgot-password" className="text-sm text-primary hover:underline">Forgot your password?</a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="signup"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-3xl font-bold text-center mb-8 text-primary">Create an Account</h1>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-base font-medium text-foreground mb-2">Full Name</label>
                  <input type="text" id="name" className="block w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-input text-foreground" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-base font-medium text-foreground mb-2">Email Address</label>
                  <input type="email" id="email" className="block w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-input text-foreground" placeholder="you@university.edu" />
                </div>
                <div>
                  <label htmlFor="password" className="block text-base font-medium text-foreground mb-2">Password</label>
                  <input type="password" id="password" className="block w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-input text-foreground" placeholder="••••••••" />
                </div>
                <motion.button type="submit" className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg shadow-md hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-lg font-semibold transition-all" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Sign Up</motion.button>
              </form>
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button onClick={toggleForm} className="text-primary hover:underline font-medium">Login</button>
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Page;