// ChatPage.jsx
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

export default function ChatPage({ userId, userName, inlineMode, onClose }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const messagesEndRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recordingIntervalRef = useRef(null);

  const isDesktop = useMediaQuery({ minWidth: 1024 });

  // Load Font Awesome
  useEffect(() => {
    
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  // Load messages from storage on mount
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const result = await window.storage?.get(`chat-${userId}`);
        if (result?.value) {
          setMessages(JSON.parse(result.value));
        }
      } catch (err) {
        console.warn("Failed to load messages:", err);
      }
    };
    loadMessages();
  }, [userId]);

  // Save messages to storage whenever messages change
  useEffect(() => {
    const saveMessages = async () => {
      if (messages.length > 0) {
        try {
          await window.storage?.set(`chat-${userId}`, JSON.stringify(messages));
        } catch (err) {
          console.warn("Failed to save messages:", err);
        }
      }
    };
    saveMessages();
  }, [messages, userId]);

  // Scroll to bottom when new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Convert file to base64
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Handle file selection and preview
  const handleFileChange = useCallback(async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB");
        return;
      }
      setFile(selectedFile);
      
      // Create preview
      try {
        const base64 = await fileToBase64(selectedFile);
        setFilePreview(base64);
      } catch (err) {
        console.error("Failed to preview file:", err);
        setFilePreview(null);
      }
    }
  }, []);

  // Remove selected file
  const removeFile = useCallback(() => {
    setFile(null);
    setFilePreview(null);
  }, []);

  // Start audio recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= 180) { // 3 minutes = 180 seconds
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error("Failed to start recording:", err);
      alert("Could not access microphone. Please grant permission.");
    }
  };

  // Stop audio recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  // Cancel audio recording
  const cancelRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setRecordingTime(0);
      setAudioBlob(null);
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  // Remove audio
  const removeAudio = () => {
    setAudioBlob(null);
    setRecordingTime(0);
  };

  // Format time for display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSend = useCallback(async () => {
    if (!input.trim() && !file && !audioBlob) return;

    let fileData = null;
    let audioData = null;

    if (file) {
      try {
        fileData = await fileToBase64(file);
      } catch (err) {
        console.error("Failed to convert file:", err);
        alert("Failed to send file");
        return;
      }
    }

    if (audioBlob) {
      try {
        audioData = await fileToBase64(audioBlob);
      } catch (err) {
        console.error("Failed to convert audio:", err);
        alert("Failed to send audio");
        return;
      }
    }

    const newMsg = {
      id: Date.now(),
      sender: "self",
      text: input.trim(),
      file: fileData,
      fileName: file ? file.name : null,
      fileType: file ? file.type : null,
      audio: audioData,
      audioDuration: audioBlob ? recordingTime : null,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setFile(null);
    setFilePreview(null);
    setAudioBlob(null);
    setRecordingTime(0);
  }, [input, file, audioBlob, recordingTime]);

  const handleKeyPress = useCallback((e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  // Helper function to check if file is an image
  const isImage = (fileType) => {
    return fileType && fileType.startsWith("image/");
  };

  // Helper function to check if file is PDF
  const isPDF = (fileType) => {
    return fileType === "application/pdf";
  };

  // Helper function to get file icon
  const getFileIcon = (fileType, fileName) => {
    if (!fileType && !fileName) return "fa-file";
    
    if (isPDF(fileType)) return "fa-file-pdf";
    if (fileType?.startsWith("image/")) return "fa-file-image";
    if (fileType?.includes("word") || fileName?.endsWith(".doc") || fileName?.endsWith(".docx")) return "fa-file-word";
    if (fileType?.includes("excel") || fileName?.endsWith(".xls") || fileName?.endsWith(".xlsx")) return "fa-file-excel";
    if (fileType?.includes("powerpoint") || fileName?.endsWith(".ppt") || fileName?.endsWith(".pptx")) return "fa-file-powerpoint";
    if (fileType?.includes("text") || fileName?.endsWith(".txt")) return "fa-file-lines";
    if (fileType?.includes("zip") || fileType?.includes("rar") || fileName?.endsWith(".zip") || fileName?.endsWith(".rar")) return "fa-file-zipper";
    
    return "fa-file";
  };

  return (
    <div
      className={`flex flex-col bg-gray-100 rounded-2xl p-4 shadow-lg ${
        inlineMode && isDesktop
          ? "w-full h-[80vh]"
          : "min-h-screen w-full"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4 bg-white p-3 rounded-md shadow-sm">
        <h1 className="font-semibold text-gray-800">{userName}</h1>
        {inlineMode && isDesktop ? (
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-red-600 transition-colors"
            aria-label="Close chat"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        ) : (
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600 hover:text-green-400 transition-colors"
            aria-label={t("back")}
          >
            <i className="fas fa-arrow-left text-xl"></i>
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 space-y-3">
        {messages.length === 0 ? (
          <p className="text-gray-400 text-center">
            {t("noMsg")}
          </p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-xs px-3 py-2 rounded-lg ${
                msg.sender === "self"
                  ? "bg-green-400 text-white ml-auto"
                  : "bg-white text-gray-800"
              }`}
            >
              {msg.text && <p className="whitespace-pre-wrap break-words">{msg.text}</p>}
              
              {msg.audio && (
                <div className="mt-2">
                  <audio controls className="w-full">
                    <source src={msg.audio} type="audio/webm" />
                    {t("audio")}
                  </audio>
                  <p className="text-xs opacity-70 mt-1">
                    <i className="fas fa-microphone mr-1"></i>
                    {t("voicMsg")}
                     ({formatTime(msg.audioDuration || 0)})
                  </p>
                </div>
              )}

              {msg.file && (
                <div className="mt-2">
                  {isImage(msg.fileType) ? (
                    <div className="relative group">
                      <img
                        src={msg.file}
                        alt={msg.fileName}
                        className="max-w-full rounded max-h-64 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => setSelectedImage(msg.file)}
                        title="Click to view full size"
                      />
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <i className="fas fa-expand text-white drop-shadow-lg"></i>
                      </div>
                    </div>
                  ) : isPDF(msg.fileType) ? (
                    <div className="bg-red-50 p-3 rounded-md border border-red-200">
                      <div className="flex items-center gap-2">
                        <i className="fas fa-file-pdf text-red-600 text-2xl"></i>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800">{msg.fileName}</p>
                          <p className="text-xs text-gray-600">
                            {t("pdf")}
                          </p>
                        </div>
                      </div>
                      <a
                        href={msg.file}
                        download={msg.fileName}
                        className="flex items-center justify-center gap-2 mt-2 text-sm bg-red-600 text-white py-1.5 px-3 rounded hover:bg-red-700 transition-colors"
                      >
                        <i className="fas fa-download"></i>
                        <span>
                          {t("download")}
                        </span>
                      </a>
                    </div>
                  ) : (
                    <div className="bg-blue-50 p-3 rounded-md border border-blue-200">
                      <div className="flex items-center gap-2">
                        <i className={`fas ${getFileIcon(msg.fileType, msg.fileName)} text-blue-600 text-2xl`}></i>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800">{msg.fileName}</p>
                          <p className="text-xs text-gray-600">
                            {t("file")}
                          </p>
                        </div>
                      </div>
                      <a
                        href={msg.file}
                        download={msg.fileName}
                        className="flex items-center justify-center gap-2 mt-2 text-sm bg-blue-600 text-white py-1.5 px-3 rounded hover:bg-blue-700 transition-colors"
                      >
                        <i className="fas fa-download"></i>
                        <span>
                          {t("download")}
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              )}
              
              <p className="text-xs opacity-70 mt-1 flex items-center gap-1">
                <i className="far fa-clock"></i>
                {new Date(msg.timestamp).toLocaleTimeString()}
              </p>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-screen p-4">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white hover:text-red-500 transition-colors"
              aria-label="Close image"
            >
              <i className="fas fa-times text-3xl"></i>
            </button>
            <img
              src={selectedImage}
              alt="Full size"
              className="max-w-full max-h-screen object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      {/* Recording Indicator */}
      {isRecording && (
        <div className="mt-2 p-3 bg-red-50 rounded-md border-2 border-red-500 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <i className="fas fa-microphone text-red-600 text-xl"></i>
              <span className="text-red-600 font-semibold">
                {t("recording")}
              </span>
              <span className="text-red-600 font-mono">{formatTime(recordingTime)}/3:00</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={stopRecording}
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
              >
                <i className="fas fa-stop"></i> {t("stop")}
              </button>
              <button
                onClick={cancelRecording}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                <i className="fas fa-times"></i> {t("cancel")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audio Preview */}
      {audioBlob && !isRecording && (
        <div className="mt-2 p-2 bg-white rounded-md shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <audio controls className="w-full">
                <source src={URL.createObjectURL(audioBlob)} type="audio/webm" />
              </audio>
              <p className="text-xs text-gray-600 mt-1">
                <i className="fas fa-microphone"></i> 
                {t("voicMsg")}
                 ({formatTime(recordingTime)})
              </p>
            </div>
            <button
              onClick={removeAudio}
              className="text-red-500 hover:text-red-700 transition-colors"
              aria-label="Remove audio"
            >
              <i className="fas fa-times text-lg"></i>
            </button>
          </div>
        </div>
      )}

      {/* File Preview */}
      {filePreview && (
        <div className="mt-2 p-2 bg-white rounded-md shadow-sm border border-gray-200">
          <div className="flex items-center gap-3">
            {file.type.startsWith('image/') ? (
              <img src={filePreview} alt="Preview" className="w-16 h-16 object-cover rounded" />
            ) : (
              <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
                <i className={`fas ${getFileIcon(file.type, file.name)} text-gray-600 text-2xl`}></i>
              </div>
            )}
            <span className="text-sm text-gray-700 flex-1 truncate">{file.name}</span>
            <button
              onClick={removeFile}
              className="text-red-500 hover:text-red-700 transition-colors"
              aria-label="Remove file"
            >
              <i className="fas fa-times text-lg"></i>
            </button>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 mt-4 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={t("typing")}
          className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          aria-label="Type your message"
          disabled={isRecording}
        />
        
        {/* Microphone Button */}
        {!isRecording && !audioBlob && (
          <button
            onClick={startRecording}
            className="text-gray-600 hover:text-green-400 transition-colors"
            aria-label={t("ecordVoiceMsg")}
            title="Record voice message"
          >
            <i className="fas fa-microphone text-xl"></i>
          </button>
        )}

        {/* File Attachment */}
        {!isRecording && (
          <>
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              id="file-input"
              accept="image/*,application/pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx"
            />
            <label
              htmlFor="file-input"
              className="cursor-pointer text-gray-600 hover:text-green-400 transition-colors"
              aria-label={t("file")}
              title="Attach file"
            >
              <i className="fas fa-paperclip text-xl"></i>
            </label>
          </>
        )}

        <button
          onClick={handleSend}
          disabled={(!input.trim() && !file && !audioBlob) || isRecording}
          className="px-4 py-2 bg-green-400 text-white rounded-full hover:bg-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 flex items-center gap-2"
          aria-label={t("sendMsg")}
        >
          <i className="fas fa-paper-plane"></i>
          <span>
            {t("send")}
          </span>
        </button>
      </div>
    </div>
  );
}