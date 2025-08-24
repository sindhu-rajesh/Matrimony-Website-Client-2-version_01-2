import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router";
import { useState } from "react";
import { FaUser } from "react-icons/fa";
import LoadingSpinner from "../components/LoadingSpinner";
import React from "react";

const PremiumMemberBiodata = () => {
  // Filter state for gender; empty means show all
  const [genderFilter, setGenderFilter] = useState("");

  const { data: premiumBiodatas = [], isLoading } = useQuery({
    queryKey: ["premium-biodatas"],
    queryFn: async () => {
      const res = await axios.get(
        `https://find-my-mate-server.vercel.app/premium-biodatas`
      );
      return res.data.filter((biodata) => biodata.premiumStatus === "approved");
    },
  });

  // Debug: log all fetched gender values in console
  console.log("Fetched genders:", premiumBiodatas.map(b => JSON.stringify(b.gender)));

  // Normalize filter and do forgiving match: include partial matches like "m" inside "male"
  const filterVal = genderFilter.trim().toLowerCase();

  const filteredBiodatas = genderFilter
    ? premiumBiodatas.filter(biodata => {
        if (!biodata.gender) return false;
        const g = biodata.gender.trim().toLowerCase();
        return g.includes(filterVal);
      })
    : premiumBiodatas;

  // Show max 6 profiles after filtering
  const shownBiodatas = filteredBiodatas.slice(0, 6);

  if (isLoading) return <LoadingSpinner />;

  return (
    <section className="py-10">
      <div className="w-11/12 mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-rose-700 mb-6">
          Premium Members Profile
        </h2>

        {/* Gender Filter Dropdown */}
        <div className="flex justify-start m-8">
          <select
            onChange={(e) => setGenderFilter(e.target.value)}
            value={genderFilter}
            className="border px-3 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            <option value="">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {shownBiodatas.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-8">
              No profiles found.
            </div>
          )}
          {shownBiodatas.map((biodata) => (
            <div
              key={biodata._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300"
            >
              <img
                src={
                  biodata.image ||
                  "https://via.placeholder.com/300x200?text=No+Image"
                }
                alt="Profile"
                className="w-full h-48 object-cover"
              />
              <div className="p-4 space-y-2">
                <p className="text-gray-700 font-medium flex items-center gap-2">
                  <FaUser className="text-rose-700" /> ID:{" "}
                  <span className="font-semibold">{biodata.biodataId}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Type:{" "}
                  <span className="font-semibold">{biodata.biodataType}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Division:{" "}
                  <span className="font-semibold">
                    {biodata.permanentDivision}
                  </span>
                </p>
                <p className="text-sm text-gray-600">
                  Age: <span className="font-semibold">{biodata.age}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Occupation:{" "}
                  <span className="font-semibold">{biodata.occupation}</span>
                </p>
                <Link
                  to={`/biodata-details/${biodata._id}`}
                  className="inline-block w-full text-center mt-3 bg-rose-700 hover:bg-rose-500 text-white font-semibold py-1.5 rounded transition"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PremiumMemberBiodata;

