import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BalancePopup from "./BalancePopup.jsx";
import {
  FaUser,
  FaIdCard,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaTools,
  FaHandsHelping,
} from "react-icons/fa";
import axios from "axios";

const getLevelInfo = (totalMinutes) => {
  if (totalMinutes === 0) {
    return {
      level: "0",
      levelColor: "border-white",
      progressColor: "bg-gray-300",
    };
  } else if (totalMinutes < 200) {
    return {
      level: "Bronze",
      levelColor: "border-[#cd7f32]",
      progressColor: "bg-[#cd7f32]",
    };
  } else if (totalMinutes < 500) {
    return {
      level: "Silver",
      levelColor: "border-gray-400",
      progressColor: "bg-gray-400",
    };
  } else {
    return {
      level: "Gold",
      levelColor: "border-yellow-500",
      progressColor: "bg-yellow-500",
    };
  }
};

const PersonalInfoTab = ({ personalInfo }) => {
  if (!personalInfo) return <p>Loading personal info...</p>;

  const location = personalInfo.location || {};

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-green-600 mb-6 flex items-center">
        <FaUser className="mr-2" />
        Personal Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center border-b border-green-200 pb-3 gap-2">
          <FaUser className="text-green-600" />
          <span className="font-medium text-gray-700">Name:</span>
          <span>{personalInfo.name || "-"}</span>
        </div>
        <div className="flex items-center border-b border-green-200 pb-3 gap-2">
          <FaIdCard className="text-green-600" />
          <span className="font-medium text-gray-700">National ID:</span>
          <span>{personalInfo.national_id || "-"}</span>
        </div>
        <div className="flex items-center border-b border-green-200 pb-3 gap-2">
          <FaCalendarAlt className="text-green-600" />
          <span className="font-medium text-gray-700">gender:</span>
          <span>{personalInfo.gender || "-"}</span>
        </div>
        <div className="border-b border-green-200 pb-4 md:col-span-2">
          <div className="flex items-center mb-2">
            <FaMapMarkerAlt className="text-green-600 mr-2" />
            <span className="font-medium text-gray-700">Location:</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
            <div>
              <p className="text-xs text-gray-500">Country:</p>
              <span>{personalInfo.nationality || "-"}</span>
            </div>
            <div>
              <p className="text-xs text-gray-500">City:</p>
              <span>{personalInfo.city || "-"}</span>
            </div>
            <div>
              <p className="text-xs text-gray-500">Area:</p>
              <span>{personalInfo.street || "-"}</span>
            </div>
            <div>
              <p className="text-xs text-gray-500">GPS:</p>
              <span>{location.gps || "-"}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <FaPhone className="text-green-600" />
          <span className="font-medium text-gray-700">Phone:</span>
          <span>{personalInfo.phone || "-"}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaEnvelope className="text-green-600" />
          <span className="font-medium text-gray-700">Email:</span>
          <span>{personalInfo.email || "-"}</span>
        </div>
      </div>
    </div>
  );
};

const RequestedServicesTab = ({ requestedServices }) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
    <h2 className="text-2xl font-bold text-green-600 mb-6 flex items-center">
      <FaTools className="mr-2" /> Requested Services
    </h2>
    <div className="space-y-4">
      {requestedServices.map((service) => (
        <div
          key={service.id}
          className="flex justify-between items-center border border-gray-200 rounded-lg p-4 shadow-sm"
        >
          <div>
            <h3 className="font-semibold text-gray-900">{service.name}</h3>
            <p className="text-sm text-gray-600">Date: {service.date}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              service.status === "Completed"
                ? "bg-green-100 text-green-600"
                : service.status === "In Progress"
                ? "bg-yellow-100 text-yellow-600"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {service.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const VolunteeringTab = ({
  volunteeringServices,
  totalVolunteeringMinutes,
  levelInfo,
}) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6">
    <h2 className="text-2xl font-bold text-green-600 mb-6 flex items-center">
      <FaHandsHelping className="mr-2" /> Volunteering Services
    </h2>
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        Progress Level
      </h3>
      <div className="flex items-center gap-4">
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className={`h-4 ${levelInfo.progressColor}`}
            style={{
              width:
                totalVolunteeringMinutes === 0
                  ? "0%"
                  : totalVolunteeringMinutes < 200
                  ? `${(totalVolunteeringMinutes / 200) * 100}%`
                  : "100%",
            }}
          ></div>
        </div>
        <span
          className={`px-4 py-1 rounded-full text-white font-semibold text-sm ${levelInfo.progressColor.replace(
            "bg-",
            "bg-"
          )}`}
        >
          {levelInfo.level}
        </span>
      </div>
      <p className="text-sm text-gray-600 mt-2">
        {totalVolunteeringMinutes} min completed – Level: {levelInfo.level}
      </p>
    </div>
    <div className="space-y-4">
      {volunteeringServices.map((service) => (
        <div
          key={service.id}
          className="flex justify-between items-center border border-gray-200 rounded-lg p-4 shadow-sm"
        >
          <div>
            <h3 className="font-semibold text-gray-900">{service.name}</h3>
            <p className="text-sm text-gray-600">Date: {service.date}</p>
          </div>
          <span className="text-sm text-gray-700">min: {service.min}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function Account() {
  const [activeTab, setActiveTab] = useState("personal");
  const [showBalancePopup, setShowBalancePopup] = useState(false);
  const [loading, setLoading] = useState(true);
  const [personalInfo, setPersonalInfo] = useState(null);

  const navigate = useNavigate();

  const requestedServices = [
    {
      id: 1,
      name: "Delivery of orders",
      date: "2023-10-01",
      status: "Completed",
    },
    { id: 2, name: "Logo", date: "2023-10-05", status: "In Progress" },
    { id: 3, name: "Fix", date: "2023-10-10", status: "Pending" },
  ];

  const volunteeringServices = [
    { id: 1, name: "Medication delivery", date: "2023-09-15", min: 0 },
    { id: 2, name: "Consultation", date: "2023-09-20", min: 0 },
  ];

  const totalVolunteeringMinutes = volunteeringServices.reduce(
    (sum, s) => sum + s.min,
    0
  );
  const levelInfo = getLevelInfo(totalVolunteeringMinutes);

  const balanceData = {
    basicCharge: { minutes: 150, currency: "EGP" },
    VolunteeringBalance: { minutes: 0, currency: "EGP" },
    total: { minutes: 150, currency: "EGP" },
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "personal":
        return <PersonalInfoTab personalInfo={personalInfo} />;
      case "requested":
        return <RequestedServicesTab requestedServices={requestedServices} />;
      case "volunteering":
        return (
          <VolunteeringTab
            volunteeringServices={volunteeringServices}
            totalVolunteeringMinutes={totalVolunteeringMinutes}
            levelInfo={levelInfo}
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await axios.get("http://localhost:8000/api/user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPersonalInfo(response.data.user);
      } catch (err) {
        console.log(err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  if (loading) return <p className="text-center mt-10">Loading user data...</p>;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-600">My Profile</h1>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div
            className={`w-28 h-28 rounded-full border-4 shadow-lg overflow-hidden flex items-center justify-center ${levelInfo.levelColor}`}
          >
            <img
              src={`http://localhost:8000/storage/${personalInfo.id_image}`}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="mt-3 text-sm font-semibold text-gray-700">
            Level: <span className="text-green-600">{levelInfo.level}</span>
          </p>
        </div>

        <div className="flex justify-center mb-8 px-2">
          <div className="flex w-full max-w-3xl bg-gray-100 rounded-full p-1 shadow-inner">
            {["personal", "requested", "volunteering"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 text-center px-2 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-green-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span className="truncate text-[10px] sm:text-sm md:text-base lg:text-base">
                  {tab === "personal" && "Personal Info"}
                  {tab === "requested" && "Requested Services"}
                  {tab === "volunteering" && "Volunteering Services"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {renderTabContent()}

        <div className="flex flex-col md:flex-row items-center justify-between mt-6">
          <div
            className="inline-flex items-center bg-green-100 border border-green-600 rounded-full px-6 py-3 shadow-md mb-3 md:mb-0 cursor-pointer hover:bg-green-200 transition-colors duration-300"
            onClick={() => setShowBalancePopup(true)}
          >
            <span className="text-lg font-semibold text-green-700 mr-2">
              Current Balance
            </span>
            <span className="text-2xl font-bold text-green-700">
              ${personalInfo.balance}
            </span>
          </div>
          <BalancePopup
            show={showBalancePopup}
            onClose={() => setShowBalancePopup(false)}
            balanceData={balanceData}
          />
          <button
            className="border-2 border-green-600 text-green-700 px-8 py-2 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-all duration-300"
            onClick={() => navigate("/rechargebalance")}
          >
            Recharge Balance
          </button>
        </div>

        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 mt-8">
          <button
            className="bg-green-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300"
            onClick={() => navigate("/updateprofile")}
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}
