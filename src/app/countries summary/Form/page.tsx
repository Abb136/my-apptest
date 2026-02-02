"use client";
import { redirect } from "next/navigation";
import React from "react";

export const Form = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("q")?.toString();
    if (query) {
      redirect(`?q=${encodeURIComponent(query.toLowerCase())}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="py-5">
      <input
        type="text"
        id="q"
        name="q"
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
         focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700
         dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500
         dark:focus:border-blue-500"
        placeholder="Type Country Name"
        required
      />
    </form>
  );
};