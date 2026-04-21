/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Home from "@/pages/Home";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import FreeTools from "@/pages/FreeTools";
import JsonFormatter from "@/pages/tools/JsonFormatter";
import PasswordGenerator from "@/pages/tools/PasswordGenerator";
import RegexTester from "@/pages/tools/RegexTester";
import ShadowGenerator from "@/pages/tools/ShadowGenerator";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background font-sans antialiased">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/free-tools" element={<FreeTools />} />
            <Route path="/free-tools/json-formatter" element={<JsonFormatter />} />
            <Route path="/free-tools/password-generator" element={<PasswordGenerator />} />
            <Route path="/free-tools/regex-tester" element={<RegexTester />} />
            <Route path="/free-tools/shadow-generator" element={<ShadowGenerator />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

