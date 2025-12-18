/** @format */

import { useEffect, useState } from "react";
import {
  fetchArticlesForDate,
  getLastYearDateISO,
} from "../services/github.js";

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function stringToAccessibleColor(
  str,
  saturation = 70,
  minLightness = 65,
  maxLightness = 85
) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  const hue = hash % 360;

  const lightness =
    minLightness + (Math.abs(hash) % (maxLightness - minLightness));

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

export default function Home() {
  const [headlines, setHeadlines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date] = useState(getLastYearDateISO());

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchArticlesForDate(date);
      setHeadlines(shuffleArray(data));
      setLoading(false);
    }
    load();
  }, [date]);

  return (
    <div className='min-h-screen bg-base-200 p-4'>
      <div className='max-w-4xl mx-auto'>
        <div className='navbar bg-base-100 rounded-box mb-4 shadow'>
          <div className='flex-1'>
            <span className='text-xl font-bold'>🗞️ SL News Capsule</span>
          </div>
          <div className='opacity-70 text-sm'>{date}</div>
        </div>

        <div className='card bg-base-100 shadow'>
          <div className='card-body'>
            <h2 className='card-title text-2xl mb-8'>
              Headlines from this day last year
            </h2>

            {loading && <span className='loading loading-spinner'></span>}

            {!loading && headlines.length === 0 && (
              <div className='alert alert-info'>No headlines found.</div>
            )}

            <ul className='space-y-4'>
              {headlines.map((item, idx) => (
                <li
                  key={`${item.source}-${idx}`}
                  className='border-b pb-2 relative group'>
                  <div
                    className='text-xl uppercase opacity-60'
                    style={{ color: stringToAccessibleColor(item.source) }}>
                    <a
                      href={item.url}
                      target='_blank'
                      rel='noreferrer'
                      className='link link-hover'
                      style={{ color: stringToAccessibleColor(item.source) }}>
                      {item.title} -{" "}
                      <span
                        className='badge text-sm  badge-outline badge-ghost opacity-80'
                        style={{
                          backgroundColor: stringToAccessibleColor(item.source),
                          color: "#000000",
                        }}>
                        {" "}
                        {item.source}
                      </span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
