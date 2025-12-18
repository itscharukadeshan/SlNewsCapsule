/** @format */

import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { fetchArticlesForDate } from "../services/github.js";

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [headlines, setHeadlines] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = async (date) => {
    setLoading(true);
    const dateStr = date.toISOString().split("T")[0]; // YYYY-MM-DD
    const data = await fetchArticlesForDate(dateStr);
    setHeadlines(data);
    setLoading(false);
  };

  return (
    <div className='min-h-screen bg-base-200 p-4'>
      <div className='max-w-4xl mx-auto'>
        <div className='card bg-base-100 shadow p-4 mb-4'>
          <h2 className='card-title mb-2'>Select a Date</h2>
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            dateFormat='yyyy-MM-dd'
            className='input input-bordered w-full max-w-xs'
          />
          <button
            className='btn btn-primary mt-2'
            onClick={() => handleFetch(selectedDate)}>
            Fetch Headlines
          </button>
        </div>

        {loading && <span className='loading loading-spinner'></span>}

        {headlines.length > 0 && (
          <ul className='space-y-3'>
            {headlines.map((item, idx) => (
              <li key={`${item.source}-${idx}`} className='border-b pb-2'>
                <div className='text-xl uppercase opacity-60'>
                  {item.title} - {item.source}
                </div>
                <a
                  href={item.url}
                  target='_blank'
                  rel='noreferrer'
                  className='link link-primary'>
                  {item.headline}
                </a>
              </li>
            ))}
          </ul>
        )}

        {!loading && headlines.length === 0 && (
          <div className='alert alert-info'>
            No headlines found for this date.
          </div>
        )}
      </div>
    </div>
  );
}
