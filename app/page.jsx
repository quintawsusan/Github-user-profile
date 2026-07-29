"use client";

import { useEffect, useState } from "react";

const GITHUB_TOKEN = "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";

function GitHubProfileCard({ username }) {
  const [data, setData] = useState();
  const [loading, setLoading] = useState();
  const [error, setError] = useState();

  async function fetchData() {
    try {
      const response = await fetch(`https://api.github.com/users/${username}`, {
        headers: {
          Authorization: `Bearer ${GITHUB_TOKEN}`,
        },
      });

      if (!response.ok) {
        throw Error("Something went wrong");
      }

      const data = await response.json();
      setData(data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <p>Loading ...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }
  return (
    <div className='flex flex-row rounded-2xl shadow-2xl bg-white text-black w-full max-w-xl gap-1'>
      <div className='w-32 h-32'>
        <img src={data?.avatar_url} className='aspect-square rounded-full' />
      </div>

      <div className='flex flex-col gap-1.5 p-2'>
        <h1 className='text-xl'>{data?.name}</h1>
        <h4 className='text-gray-900'>{data?.location}</h4>
        <p>{data?.bio}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className='h-screen w-screen flex flex-col justify-center items-center'>
      <GitHubProfileCard username='mainawycliffe' />
    </div>
  );
}
