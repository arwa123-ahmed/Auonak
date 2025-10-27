import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PharmacyDeliveryCards() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "online",
    time: "",
    price: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const sample = [
      {
        id: "1",
        title: "Pharmacy Medicine Delivery",
        points: 50,
        distance: "25 km",
        urgency: "Easy",
        description: "A person needs medicine from a nearby pharmacy!",
        volunteers: "1/1",
        eta: "30 min",
        helper: { name: "Ahmed Sami", rating: 4.8, avatar: null },
      },
    ];
    setTimeout(() => {
      setCards(sample);
      setLoading(false);
    }, 300);
  }

  const handleAdd = () => {
    if (!formData.title || !formData.description)
      return alert("Please fill all fields");

    const newCard = {
      id: Date.now().toString(),
      title: formData.title,
      points: 40,
      distance: "10 km",
      urgency: "Easy",
      description: formData.description,
      volunteers: "0/1",
      eta: `${formData.time || "N/A"}`,
      helper: { name: "New Service", rating: 5.0, avatar: null },
    };

    setCards((prev) => [...prev, newCard]);
    setFormData({
      title: "",
      description: "",
      type: "online",
      time: "",
      price: "",
    });
    setShowAlert(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col items-center justify-start p-6 relative">
      <div className="max-w-6xl w-full">
        <header className="flex items-end justify-between mb-6">
          <h2 className="text-3xl font-semibold text-gray-800">
            Available Orders
          </h2>
        </header>

        <div className="pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="py-10 text-gray-400">Loading...</div>
            ) : (
              cards.map((card) => <CardComponent key={card.id} card={card} />)
            )}
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
    <motion.button
  whileHover={{ scale: 1.08 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => setShowAlert(true)}
  className="fixed bottom-6 right-6 flex items-center justify-center w-16 h-10 
             bg-green-500 text-white text-3xl font-light rounded-full 
             shadow-lg hover:bg-green-600 hover:shadow-xl transition-all duration-300"
>
  +
</motion.button>


      {/* Add Service Popup */}
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50"
          >
            <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-semibold mb-4">Add New Service</h2>
              <div className="space-y-3">
                <input
                  className="w-full border p-2 rounded"
                  placeholder="Title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
                <textarea
                  className="w-full border p-2 rounded"
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
                <div className="flex gap-4 items-center">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="type"
                      checked={formData.type === "online"}
                      onChange={() =>
                        setFormData({ ...formData, type: "online" })
                      }
                    />
                    Online
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="type"
                      checked={formData.type === "offline"}
                      onChange={() =>
                        setFormData({ ...formData, type: "offline" })
                      }
                    />
                    Offline
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    className="border p-2 rounded"
                    placeholder="Time"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({ ...formData, time: e.target.value })
                    }
                  />
                  <input
                    className="border p-2 rounded"
                    placeholder="Price"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />
                </div>
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => setShowAlert(false)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAdd}
                    className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CardComponent({ card }) {
  return (
    <div className="w-full bg-gradient-to-b from-white via-gray-50 to-white rounded-2xl shadow-md p-5 border border-gray-100 flex flex-col">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-2xl flex font-bold text-gray-500">{card.title}</div>
          <hr />
          <div className="mt-1 flex items-center gap-3">
            {/* <div className="text-2xl font-bold text-green-600">{card.points}</div> */}
            {/* <div className="text-xs text-gray-400">points</div> */}
            {/* <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
              {card.distance}
            </span> */}
          </div>
        </div>
        {/* <div className="text-right">
          <span
            className={`inline-block text-xs px-2 py-1 rounded ${badgeColor(
              card.urgency
            )}`}
          >
            {card.urgency}
          </span>
        </div> */}
      </div>

      <p className="mt-4 text-sm text-gray-600">{card.description}</p>

      <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
        <div className="bg-gray-50 p-3 rounded-lg text-center">
          <div className="text-lg font-semibold text-gray-800">
            {card.volunteers}
          </div>
          <div className="text-xs text-gray-400">Volunteers</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg text-center">
          <div className="text-lg font-semibold text-gray-800">{card.eta}</div>
          <div className="text-xs text-gray-400">ETA</div>
        </div>
      </div>

      <div className="mt-auto pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar name={card.helper.name} avatar={card.helper.avatar} />
          <div>
            <div className="text-sm font-medium text-gray-800">
              {card.helper.name}
            </div>
            <div className="text-xs text-gray-500">
              {renderStars(card.helper.rating)}
            </div>
          </div>
        </div>

        <button className="px-5 py-2 rounded-full bg-gradient-to-r from-green-400 to-green-500 text-white font-medium shadow hover:from-green-500 hover:to-green-600">
          Volunteer
        </button>
      </div>
    </div>
  );
}

function Avatar({ name, avatar }) {
  if (avatar) {
    return (
      <img
        src={avatar}
        alt={name}
        className="w-10 h-10 rounded-full object-cover"
      />
    );
  }
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700">
      {initials}
    </div>
  );
}

function badgeColor(urgency) {
  switch ((urgency || "").toLowerCase()) {
    case "fast":
      return "bg-red-50 text-red-600";
    case "moderate":
      return "bg-yellow-50 text-yellow-700";
    default:
      return "bg-green-50 text-green-700";
  }
}

function renderStars(rating) {
  const n = Math.round(rating);
  return "★".repeat(n) + "☆".repeat(5 - n);
}
