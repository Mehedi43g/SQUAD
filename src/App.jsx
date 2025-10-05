import React, { useState } from 'react';
import logo from './assets/logo.jpg'
import moko from './assets/moko.jpg'
import ami from './assets/ami.jpg'
import kaku from './assets/kaku.jpg'
import noyon from './assets/noyon.jpg'
import labu from './assets/labu.jpg'
import Massage from './assets/Commponent/massage';

const App = () => {
  const [tournamentInfo] = useState({
    name: 'Champions League 2025',
    location: 'Online Tournament',
    dateTime: '2025-05-15T20:00'
  });

  const [players, setPlayers] = useState([
    { id: 1, name: 'PHANTOM "IGL"', role: 'Captain', image: moko },
    { id: 2, name: 'XDEMY "SUPPORTER"', role: 'Support', image: ami },
    { id: 3, name: 'MIJAN "KAKU"', role: 'Assault', image: kaku },
    { id: 4, name: 'HERCULES "2ND RUSHER"', role: 'Assault', image: noyon },
    { id: 5, name: 'LABIB "INVESTOR"', role: 'Company', image: labu },
  ]);

  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'PHANTOM', message: 'Practice session at 8 PM today!', time: '14:30' },
    { id: 2, user: 'XDEMY', message: 'Roger that bro!', time: '14:32' },
    { id: 3, user: 'HERCULES', message: 'Locked and loaded 🔥', time: '14:35' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    const message = {
      id: chatMessages.length + 1,
      user: 'You',
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages([...chatMessages, message]);
    setNewMessage('');
  };

  const handleImageUpload = (id, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPlayers(players.map(p => p.id === id ? { ...p, image: ev.target.result } : p));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen text-white relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#0c0f1a] to-black">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.1)_0%,transparent_70%)] blur-3xl"></div>

      {/* Header */}
      <header className="relative z-10 border-b border-cyan-500/40 shadow-[0_0_25px_rgba(0,255,255,0.2)] bg-[#0a0a0f]/90 backdrop-blur-md">
        <div className="flex justify-between items-center p-6 container mx-auto">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:scale-110 transition-transform duration-300">
                <img src={logo} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-cyan-500 blur-xl opacity-20"></div>
            </div>
            <div>
              <h2 className="text-cyan-400 font-bold text-lg tracking-wide">Elite Gaming Team</h2>
              <p className="text-gray-400 text-sm">Since 2023</p>
            </div>
          </div>

          <div className="text-right">
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              BLOOD NEST
            </h1>
            <p className="text-gray-400 text-sm mt-1">Ready for Battle ⚔️</p>
          </div>
        </div>
      </header>

      {/* Tournament Info */}
      <section className="container mx-auto mt-12 px-6">
  <div className="p-8 rounded-3xl border border-cyan-500/30 bg-[#0a0f1c]/90 backdrop-blur-md shadow-[0_0_60px_rgba(0,255,255,0.15)] transition-all hover:shadow-[0_0_80px_rgba(0,255,255,0.25)]">
    <h2 className="text-cyan-400 font-extrabold text-3xl mb-10 text-center tracking-wide">
      🏆 TOURNAMENT DETAILS
    </h2>

    <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
      {[
        { label: 'Tournament Name', value: tournamentInfo.name, color: 'from-cyan-400 to-blue-500' },
        { label: 'Location', value: tournamentInfo.location, color: 'from-green-400 to-lime-500' },
        {
          label: 'Date & Time',
          value: `${new Date(tournamentInfo.dateTime).toLocaleDateString()} — ${new Date(tournamentInfo.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          color: 'from-purple-400 to-pink-500'
        }
      ].map((info, i) => (
        <div
          key={i}
          className={`relative p-6 rounded-2xl border border-cyan-400/20 bg-[#101828]/70 hover:bg-[#121c2d]/80 transition-all duration-300 group overflow-hidden`}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-10 group-hover:opacity-30 blur-2xl transition-all duration-500`}
          ></div>
          <h3 className="text-gray-400 uppercase text-xs tracking-wider mb-2 relative z-10">
            {info.label}
          </h3>
          <p className="text-2xl font-bold text-white relative z-10 drop-shadow-[0_0_8px_rgba(0,255,255,0.3)]">
            {info.value}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Players Section */}
      <section className="container mx-auto mt-10 px-6">
        <h2 className="text-green-400 text-2xl font-bold mb-6">👥 SQUAD MEMBERS</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {players.map(p => (
            <div key={p.id} className="relative bg-[#121826]/90 border border-gray-700 rounded-2xl p-5 hover:border-cyan-400 transition shadow-[0_0_20px_rgba(0,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,255,255,0.3)]">
              <div className="relative flex justify-center mb-3">
                <img src={p.image} alt={p.name} className="w-20 h-20 rounded-full object-cover border-2 border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.6)] hover:scale-110 transition-transform duration-300" />
                <label className="absolute bottom-0 right-[35%] w-6 h-6 bg-cyan-500 hover:bg-cyan-400 rounded-full flex justify-center items-center text-black cursor-pointer">
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(p.id, e)} />
                  +
                </label>
              </div>
              <div className="text-center">
                <h3 className="font-bold text-lg text-white">{p.name}</h3>
                <p className="text-cyan-300 text-sm mt-1">{p.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Chat Section */}
      {/* <section className="container mx-auto mt-10 px-6 mb-10">
        <h2 className="text-purple-400 text-2xl font-bold mb-4">💬 SQUAD CHAT</h2>
        <div className="bg-[#10131c]/80 backdrop-blur-md rounded-2xl border border-purple-500/40 shadow-[0_0_40px_rgba(255,0,255,0.1)] p-6">
          <div className="h-64 overflow-y-auto border border-gray-700 rounded-lg p-4 mb-4 bg-black/30">
            {chatMessages.map(msg => (
              <div key={msg.id} className={`mb-3 p-3 rounded-lg ${msg.user === 'You' ? 'bg-cyan-900/40 border-l-4 border-cyan-400 ml-4' : 'bg-gray-800/50 border-l-4 border-purple-400'} transition`}>
                <div className="flex justify-between">
                  <span className={`font-semibold ${msg.user === 'You' ? 'text-cyan-400' : 'text-purple-300'}`}>{msg.user}</span>
                  <span className="text-gray-400 text-sm">{msg.time}</span>
                </div>
                <p className="text-gray-200">{msg.message}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400"
            />
            <button type="submit" className="bg-gradient-to-r from-cyan-600 to-purple-600 px-6 py-3 rounded-lg font-bold hover:scale-105 transition-transform">
              Send
            </button>
          </form>
        </div>
      </section> */}
      <Massage/>

      {/* Footer */}
      <footer className="border-t border-gray-800 text-center py-6 text-gray-500">
        © 2025 BLOOD NEST — All rights reserved.
      </footer>
    </div>
  );
};

export default App;
