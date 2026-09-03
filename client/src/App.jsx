import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:3001/api";

export default function App() {
  const [events, setEvents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [eventName, setEventName] = useState("");
  const [eventType, setEventType] = useState("Workshop");
  const [resourcePerson, setResourcePerson] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [venue, setVenue] = useState("");
  const [maxParticipants, setMaxParticipants] = useState("");
  const [status, setStatus] = useState("Open");

  const fetchEvents = async (query = "") => {
    const url = query ? `${API}?name=${encodeURIComponent(query)}` : API;
    const res = await axios.get(url);
    setEvents(res.data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const resetForm = () => {
    setEditId(null);
    setEventName("");
    setEventType("Workshop");
    setResourcePerson("");
    setEventDate("");
    setVenue("");
    setMaxParticipants("");
    setStatus("Open");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      eventName,
      eventType,
      resourcePerson,
      eventDate,
      venue,
      maxParticipants: Number(maxParticipants),
      status,
    };

    if (editId) {
      await axios.put(`${API}/${editId}`, payload);
    } else {
      await axios.post(API, payload);
    }
    resetForm();
    fetchEvents(searchQuery);
  };

  const handleEdit = async (id) => {
    const res = await axios.get(`${API}/${id}`);
    const data = res.data;
    setEditId(data._id);
    setEventName(data.eventName);
    setEventType(data.eventType);
    setResourcePerson(data.resourcePerson);
    setEventDate(data.eventDate);
    setVenue(data.venue);
    setMaxParticipants(data.maxParticipants);
    setStatus(data.status);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchEvents(searchQuery);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchEvents(searchQuery);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    fetchEvents("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-emerald-200 via-blue-100 to-emerald-200 py-10 px-4">
      <div className="max-w-xl mx-auto bg-radial from-white via-slate-50 to-teal-50 p-6 rounded-lg shadow-xl border-2 border-white/80">
        <h2 className="text-2xl font-bold mb-4 text-center text-teal-900">
          Event Management System
        </h2>

        <form onSubmit={handleSearchSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Search by Event Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border p-2 rounded bg-white flex-1 text-sm"
          />
          <button
            type="submit"
            className="bg-teal-700 text-white px-3 py-1 rounded text-sm hover:bg-teal-800"
          >
            Search
          </button>
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="bg-gray-400 text-white px-3 py-1 rounded text-sm"
            >
              Clear
            </button>
          )}
        </form>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6">
          <input
            type="text"
            placeholder="Event Name"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            className="border p-2 rounded bg-white"
            required
          />

          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="border p-2 rounded bg-white"
            required
          >
            <option value="Workshop">Workshop</option>
            <option value="Hackathon">Hackathon</option>
            <option value="Seminar">Seminar</option>
            <option value="Competition">Competition</option>
            <option value="Masterclass">Masterclass</option>
          </select>

          <input
            type="text"
            placeholder="Resource Person"
            value={resourcePerson}
            onChange={(e) => setResourcePerson(e.target.value)}
            className="border p-2 rounded bg-white"
            required
          />

          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="border p-2 rounded bg-white"
            required
          />

          <input
            type="text"
            placeholder="Venue"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="border p-2 rounded bg-white"
            required
          />

          <input
            type="number"
            placeholder="Max Participation"
            value={maxParticipants}
            onChange={(e) => setMaxParticipants(e.target.value)}
            className="border p-2 rounded bg-white"
            min="0"
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-2 rounded bg-white"
            required
          >
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
          </select>

          <div className="flex gap-2 mt-2">
            <button className="bg-teal-600 text-white px-4 py-2 rounded font-medium hover:bg-teal-700">
              {editId ? "Update Event" : "Add Event"}
            </button>
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <h3 className="font-bold text-lg mb-2 text-teal-900">Event List</h3>
        <div className="flex flex-col gap-3">
          {events.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-2">
              No events found.
            </p>
          ) : (
            events.map((e) => (
              <div
                key={e._id}
                className="border border-teal-200 p-3 rounded flex justify-between items-center bg-white/80 shadow-sm"
              >
                <div>
                  <p className="font-semibold text-teal-900">
                    {e.eventName}{" "}
                    <span className="text-xs bg-teal-100 text-teal-800 px-2 py-0.5 rounded ml-1">
                      {e.eventType}
                    </span>
                  </p>
                  <p className="text-xs text-gray-600">
                    Speaker: {e.resourcePerson}
                  </p>
                  <p className="text-xs text-gray-600">
                    Date: {e.eventDate} | Venue: {e.venue}
                  </p>
                  <p className="text-xs text-gray-600">
                    Max Participants: {e.maxParticipants} | Status:{" "}
                    <span
                      className={
                        e.status === "Open"
                          ? "text-green-600 font-bold"
                          : "text-red-600 font-bold"
                      }
                    >
                      {e.status}
                    </span>
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => handleEdit(e._id)}
                    className="bg-amber-500 text-white px-2 py-1 rounded text-xs hover:bg-amber-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(e._id)}
                    className="bg-rose-500 text-white px-2 py-1 rounded text-xs hover:bg-rose-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
