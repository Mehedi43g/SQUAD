import React, { useState } from 'react';
import logo from './assets/logo.jpg'
import moko from './assets/moko.jpg'
import ami from './assets/ami.jpg'
import kaku from './assets/kaku.jpg'
import noyon from './assets/noyon.jpg'
import labu from './assets/labu.jpg'



const App = () => {
  // State for tournament info
  const [tournamentInfo, setTournamentInfo] = useState({
    name: 'Champions League 2025',
    location: 'Online Tournament',
    dateTime: '2025-05-15T20:00'
  });

  // State for players with image slots
  const [players, setPlayers] = useState([
    {
      id: 1,
      name: 'PHANTOM "IGL" ',
      role: 'Captain',
      image: moko // Image slot - you can add your image here
    },
    {
      id: 2,
      name: 'XDEMY "SUPPORTER"',
      role: 'Support',
      image: ami // Image slot
    },
    {
      id: 3,
      name: 'MIJAN "KAKU"',
      role: 'Assault',
      image: kaku // Image slot
    },
    {
      id: 4,
      name: 'HERCULES "2ND RUSHER" ',
      role: 'Assault',
      image: noyon // Image slot
    },
    {
      id: 5,
      name: 'LABIB  "INVESTOR"',
      role: 'COMPANY',
      image: labu // Image slot
    }
  ]);

  // State for chat
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'PHANTOM "Eagle" Smith', message: 'Practice session at 8 PM today!', time: '14:30' },
    { id: 2, user: 'Mike "Shadow" Johnson', message: 'Roger that! I\'ll be there.', time: '14:32' },
    { id: 3, user: 'Sarah "Valkyrie" Williams', message: 'New strategies uploaded to the drive.', time: '14:35' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Handle sending new message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const message = {
      id: chatMessages.length + 1,
      user: 'You',
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages([...chatMessages, message]);
    setNewMessage('');
  };

  // Handle image upload for players
  const handleImageUpload = (playerId, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const updatedPlayers = players.map(player =>
          player.id === playerId
            ? { ...player, image: e.target.result }
            : player
        );
        setPlayers(updatedPlayers);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Header Section */}
      <header className="bg-gray-800 border-b-2 border-cyan-500 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Squad Logo */}
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="relative w-24 h-24 bg-gradient-to-br from-red-600 via-purple-700 to-black rounded-3xl flex items-center justify-center shadow-[0_10px_25px_rgba(255,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-300 border-2 border-red-500/50 overflow-hidden">
                  {/* Team Logo */}
                  <img
                    src={logo}
                    alt="BLOOD NEST Logo"
                    className="w-full h-full object-cover rounded-2xl"
                  />

                  {/* Outer Glow */}
                  <div className="absolute inset-0 rounded-3xl bg-red-500/20 blur-lg animate-pulse pointer-events-none"></div>

                  {/* Hover Overlay Glow */}
                  <div className="absolute inset-0 rounded-3xl bg-red-600/30 opacity-0 group-hover:opacity-70 transition-opacity duration-300 pointer-events-none"></div>

                  {/* Neon Ring */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-red-400/60 animate-ping pointer-events-none"></div>
                </div>

              </div>
              <div>
                <h2 className="text-lg font-semibold text-cyan-300">Elite Gaming Team</h2>
                <p className="text-gray-400 text-sm">Since 2023</p>
              </div>
            </div>

            {/* Squad Name */}
            <div className="text-right">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-green-400 bg-clip-text text-transparent drop-shadow-lg">
                BLOOD NEST
              </h1>
              <p className="text-gray-400 text-sm mt-1">Ready for Battle! ⚡</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tournament Info Section */}
        <section className="mb-8">
          <div className="bg-gray-800 rounded-2xl border-2 border-cyan-500/40 shadow-2xl p-6 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-500 rounded-full translate-y-12 -translate-x-12"></div>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-cyan-400 flex items-center relative z-10">
              <span className="w-3 h-3 bg-cyan-500 rounded-full mr-3 animate-pulse"></span>
              🏆 TOURNAMENT INFO
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              <div className="bg-gradient-to-br from-gray-700 to-gray-800 p-5 rounded-xl border-2 border-cyan-500/30 shadow-lg transform hover:scale-105 transition-all duration-300 group">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center mr-3 group-hover:bg-cyan-500/30 transition-all">
                    <span className="text-cyan-400 text-lg">🎯</span>
                  </div>
                  <h3 className="text-gray-300 text-sm uppercase font-semibold">Tournament Name</h3>
                </div>
                <p className="text-2xl font-bold text-cyan-300 bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                  {tournamentInfo.name}
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-700 to-gray-800 p-5 rounded-xl border-2 border-green-500/30 shadow-lg transform hover:scale-105 transition-all duration-300 group">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mr-3 group-hover:bg-green-500/30 transition-all">
                    <span className="text-green-400 text-lg">📍</span>
                  </div>
                  <h3 className="text-gray-300 text-sm uppercase font-semibold">Location</h3>
                </div>
                <p className="text-2xl font-bold text-green-300 bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
                  {tournamentInfo.location}
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-700 to-gray-800 p-5 rounded-xl border-2 border-purple-500/30 shadow-lg transform hover:scale-105 transition-all duration-300 group">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3 group-hover:bg-purple-500/30 transition-all">
                    <span className="text-purple-400 text-lg">🕒</span>
                  </div>
                  <h3 className="text-gray-300 text-sm uppercase font-semibold">Date & Time</h3>
                </div>
                <p className="text-xl font-bold text-purple-300 bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
                  {new Date(tournamentInfo.dateTime).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <p className="text-lg text-purple-200 mt-1">
                  {new Date(tournamentInfo.dateTime).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Player List Section with Image Upload */}
        <section className="mb-8">
          <div className="bg-gray-800 rounded-2xl border-2 border-green-500/40 shadow-2xl p-6 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-20 h-20 bg-green-500 rounded-full -translate-x-8 -translate-y-8"></div>
              <div className="absolute bottom-0 right-0 w-28 h-28 bg-cyan-500 rounded-full translate-x-14 translate-y-14"></div>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-green-400 flex items-center relative z-10">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></span>
              👥 SQUAD MEMBERS
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 relative z-10">
              {players.map((player) => (
                <div
                  key={player.id}
                  className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-5 border-2 border-gray-600 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg group"
                >
                  {/* Player Avatar with Image Upload */}
                  <div className="relative mb-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-green-500 rounded-full mx-auto flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-300 border-2 border-white/20 overflow-hidden">
                      {player.image ? (
                        <img
                          src={player.image}
                          alt={player.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-white font-bold text-xl drop-shadow-lg">
                          {player.name.split(' ')[0][0]}
                        </span>
                      )}
                    </div>

                    {/* Image Upload Button */}
                    <label className="absolute bottom-0 right-1/2 translate-x-8 w-6 h-6 bg-cyan-500 rounded-full border-2 border-gray-800 shadow-lg cursor-pointer flex items-center justify-center hover:bg-cyan-400 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(player.id, e)}
                        className="hidden"
                      />
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </label>

                    {/* Online Status Indicator */}
                    <div className="absolute top-0 right-1/2 translate-x-8 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800 shadow-lg"></div>
                  </div>

                  {/* Player Info */}
                  <div className="text-center">
                    <h3 className="font-bold text-lg mb-2 text-white group-hover:text-cyan-300 transition-colors">
                      {player.name}
                    </h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border-2 ${player.role === 'Captain'
                        ? 'bg-cyan-900/40 text-cyan-300 border-cyan-500/50'
                        : player.role === 'Sniper'
                          ? 'bg-purple-900/40 text-purple-300 border-purple-500/50'
                          : player.role === 'Support'
                            ? 'bg-green-900/40 text-green-300 border-green-500/50'
                            : player.role === 'Assault'
                              ? 'bg-red-900/40 text-red-300 border-red-500/50'
                              : 'bg-yellow-900/40 text-yellow-300 border-yellow-500/50'
                      }`}>
                      {player.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chat Section */}
        <section>
          <div className="bg-gray-800 rounded-2xl border-2 border-purple-500/40 shadow-2xl p-6 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-24 h-24 bg-purple-500 rounded-full -translate-x-10 -translate-y-10"></div>
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-cyan-500 rounded-full translate-x-12 translate-y-12"></div>
            </div>

            <h2 className="text-2xl font-bold mb-4 text-purple-400 flex items-center relative z-10">
              <span className="w-3 h-3 bg-purple-500 rounded-full mr-3 animate-pulse"></span>
              💬 SQUAD CHAT
            </h2>

            {/* Chat Messages */}
           <div className="bg-gray-900 rounded-lg p-4 h-64 mb-4 overflow-y-auto border-2 border-gray-700 relative z-10">
  {chatMessages.map((msg) => (
    <div
      key={msg.id}
      className={`mb-3 p-3 rounded-lg relative ${msg.user === 'You'
          ? 'bg-cyan-900/30 border-l-4 border-cyan-500 ml-4'
          : 'bg-gray-700/50 border-l-4 border-green-500'
        }`}
    >
      {/* Message Header */}
      <div className="flex justify-between items-start mb-1">
        <span className={`font-semibold ${msg.user === 'You' ? 'text-cyan-300' : 'text-green-300'}`}>
          {msg.user}
        </span>
        <span className="text-gray-400 text-sm">{msg.time}</span>
      </div>

      {/* Message Text */}
      <p className="text-gray-200">{msg.message}</p>

      {/* Edit + Delete Buttons (only for 'You') */}
      {msg.user === 'You' && (
        <div className="absolute top-2 right-2 flex space-x-2">
          {/* Edit Button */}
          <button
            onClick={() => handleEditMessage(msg.id)}
            className="text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6-6 3 3-6 6H9v-3z" />
            </svg>
          </button>

          {/* Delete Button */}
          <button
            onClick={() => handleDeleteMessage(msg.id)}
            className="text-red-500 hover:text-red-400 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  ))}
</div>

{/* Chat Input */}
<form onSubmit={handleSendMessage} className="flex space-x-4 relative z-10">
  <input
    type="text"
    value={newMessage}
    onChange={(e) => setNewMessage(e.target.value)}
    placeholder="Type your message..."
    className="flex-1 bg-gray-700 border-2 border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
  />
  <button
    type="submit"
    className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
  >
    <span>Send</span>
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  </button>
</form>

          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 border-t-2 border-gray-700 mt-8 py-4">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© 2024 BLOOD NEST - Elite Gaming Team. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;