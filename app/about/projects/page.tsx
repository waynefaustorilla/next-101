import React from "react";
import { API } from "@/http/api";
import { type Repo } from "@/types/repo";

const Page: React.FunctionComponent = async () => {
  const { data: repos } = await API.get<Repo[]>("/repos");

  return (
    <React.Fragment>
      <h1 className="text-2xl font-bold">Projects</h1>

      <ul>
        {
          !repos ?
            <span>No Data Found</span>
            :
            repos?.map(({ id, title, description, stargazers_count }) => (
              <li key={id}>
                <div>{title}</div>
                <div>{description}</div>
                <div>{stargazers_count}</div>
              </li>
            ))
        }
      </ul>
    </React.Fragment>
  );
};

export default Page;