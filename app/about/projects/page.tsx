import React, { useState } from "react";
import { client } from "@/lib/supabase/server";

import * as Card from "@/components/ui/card";
import * as Button from "@/components/ui/button";

export default async function Page() {
  const { data } = await client.from("projects").select();

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8 text-primary">Projects</h1>

      <ProjectEditor onProjectAdded={handleProjectAdded} />

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8">
        <Card.Card>
          <Card.CardHeader className="flex flex-row items-start justify-between gap-2">
            <div>
              <Card.CardTitle></Card.CardTitle>
              <Card.CardDescription></Card.CardDescription>
            </div>

            <Button.Button variant="destructive" size="sm" className="ml-2" onClick={() => { }} aria-label="Delete project">Delete</Button.Button>
          </Card.CardHeader>

          <Card.CardContent>
            <div className="text-sm text-muted-foreground">Created: NOW</div>
          </Card.CardContent>
        </Card.Card>
      </div>
    </div>
  );
}