"use client";

import React, { useState } from "react";
import { client } from "@/lib/supabase/server";

export default function ProjectEditor({ onProjectAdded }: { onProjectAdded?: (project: any) => void }) {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit: React.FormEventHandler = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    const { data, error } = await client.from("projects").insert({ project_name: projectName, description }).select().single();

    if (error) {
      setMessage("Error: " + error.message);
    } else {
      setMessage("Project submitted!");
      setProjectName("");
      setDescription("");

      if (onProjectAdded && data) {
        onProjectAdded(data);
      }
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl shadow-md p-6 mb-8 max-w-xl mx-auto flex flex-col gap-4">
      <h2 className="text-2xl font-bold mb-2 text-primary">Add a New Project</h2>
      <input type="text" placeholder="Project Name" value={projectName} onChange={e => setProjectName(e.target.value)} className="bg-input border border-border rounded-lg px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-primary" required />
      <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="bg-input border border-border rounded-lg px-4 py-2 text-lg min-h-[100px] focus:outline-none focus:ring-2 focus:ring-primary" required />
      <button type="submit" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold shadow hover:bg-accent hover:text-accent-foreground transition-all" disabled={loading}>{loading ? "Submitting..." : "Submit"}</button>
      {message && <div className="text-muted-foreground mt-2">{message}</div>}
    </form>
  );
}