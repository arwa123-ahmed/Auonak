// ProfilePage.jsx
import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useMediaQuery } from "react-responsive";
import ChatPage from "../Chat/Chat";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

export default function ProfilePage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showChatInline, setShowChatInline] = useState(false);

  // Use media query for responsive design
  const isLargeScreen = useMediaQuery({ minWidth: 1024 }); // lg and above

  // Fallback data for development/testing
  const fallbackData = {
    name: id,
    rating: 4,
    avatar: null,
    timesVolunteered: 0,
  };

  // Memoized fetch function to avoid unnecessary re-renders
  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      // Replace with actual API call when ready
      // const res = await axios.get(`https://your-api.com/api/volunteers/${id}`);
      // setUser(res.data);
      setUser(fallbackData); // Temporary fallback
    } catch (err) {
      console.warn("API unavailable, using fallback data.", err);
      setUser(fallbackData);
      setError("Failed to load profile. Using fallback data.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleChatClick = useCallback(() => {
    if (isLargeScreen) {
      setShowChatInline(true);
    } else {
      navigate(`/chat/${id}`, { state: { userName: user?.name } });
    }
  }, [isLargeScreen, navigate, id, user?.name]);

  const handleCloseChat = useCallback(() => {
    setShowChatInline(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-gray-600">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          Loading profile...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-gray-600">
          <p>No data available for this volunteer.</p>
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row lg:items-start lg:justify-center py-12 px-4 gap-6">
      {/* Profile Card */}
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md relative text-center border">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-3 left-3 bg-gray-100 p-3 rounded-full text-gray-700 flex items-center justify-center text-lg font-bold hover:bg-gray-200 transition-colors"
          aria-label="Go back"
        >
          ←
        </button>

        {/* Avatar */}
        <div className="mx-auto mb-4">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={`${user.name}'s avatar`}
              className="w-28 h-28 rounded-full object-cover mx-auto"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold text-gray-700 mx-auto">
              {user.name?.charAt(0)?.toUpperCase()}
            </div>
          )}
        </div>

        {/* Name */}
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">{user.name}</h1>

        {/* Rating */}
        <p className="text-gray-500 mb-1">{t("rating")} {user.rating} <i className="fa-solid fa-star text-yellow-500"></i></p>

        {/* Times Volunteered */}
        <p className="text-gray-500 mb-4">
          {t("timesvolunteer")} {user.timesVolunteered || 0}
        </p>

        {/* Chat Button */}
        <button
          onClick={handleChatClick}
          className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
          aria-label={`Chat with ${user.name}`}
        >
          {t("chat")}
        </button>
      </div>

      {/* Inline Chat on Large Screens */}
      {isLargeScreen && showChatInline && (
        <div className="flex-1 w-full max-w-3xl">
          <ChatPage
            userId={id}
            userName={user.name}
            inlineMode={true}
            onClose={handleCloseChat}
          />
        </div>
      )}
    </div>
  );
}