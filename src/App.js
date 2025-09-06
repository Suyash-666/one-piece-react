import React, { useState, useEffect } from 'react';
import './App.css';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';

// Simple icon components to replace lucide-react
const User = ({ size = 20 }) => <span style={{ fontSize: size }}>👤</span>;
const Trophy = ({ size = 20 }) => <span style={{ fontSize: size }}>🏆</span>;
const LogOut = ({ size = 20 }) => <span style={{ fontSize: size }}>🚪</span>;
const X = ({ size = 20 }) => <span style={{ fontSize: size }}>✖</span>;
const Users = ({ size = 20 }) => <span style={{ fontSize: size }}>👥</span>;

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyB76cIRo2kf6qnmyhNKnPjmsNnDPCdVXP4",
  authDomain: "new-code-c9caf.firebaseapp.com",
  projectId: "new-code-c9caf",
  storageBucket: "new-code-c9caf.firebasestorage.app",
  messagingSenderId: "658801433216",
  appId: "1:658801433216:web:86d2115d05955c714fa465",
  measurementId: "G-3CFNLCQ2QQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// Firebase Auth Functions
const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Google sign-in error:", error);
    throw error;
  }
};

const signInWithEmail = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    console.error("Email sign-in error:", error);
    throw error;
  }
};

const signUpWithEmail = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    console.error("Email sign-up error:", error);
    throw error;
  }
};

const logOut = async () => {
  try {
    await signOut(auth);
    console.log("User signed out");
  } catch (error) {
    console.error("Sign-out error:", error);
    throw error;
  }
};

// Firestore Functions
const saveRanking = async (rankingData) => {
  try {
    await addDoc(collection(db, 'rankings'), {
      ...rankingData,
      timestamp: new Date()
    });
    console.log("Ranking saved:", rankingData);
  } catch (error) {
    console.error("Error saving ranking:", error);
    throw error;
  }
};

const getRankings = async () => {
  try {
    const q = query(collection(db, 'rankings'), orderBy('totalPower', 'desc'), limit(10));
    const querySnapshot = await getDocs(q);
    const rankings = [];
    querySnapshot.forEach((doc) => {
      rankings.push({ id: doc.id, ...doc.data() });
    });
    return rankings;
  } catch (error) {
    console.error("Error getting rankings:", error);
    // Return mock data as fallback
    return [
      { id: '1', userId: 'user1', username: 'PirateKing', combo: 'Gum-Gum + Shanks Haki + Lunarian + Vegapunk IQ + Kaido Body', totalPower: 49, rank: 'God Level', timestamp: { seconds: Date.now()/1000 - 86400 } },
      { id: '2', userId: 'user2', username: 'SwordMaster', combo: 'Tremor-Tremor + Rayleigh Haki + Giant + Mihawk IQ + Whitebeard Body', totalPower: 44, rank: 'Pirate King', timestamp: { seconds: Date.now()/1000 - 172800 } },
      { id: '3', userId: 'user3', username: 'FlameEmperor', combo: 'Fire-Fire + Katakuri Haki + Fishman + Robin IQ + Zoro Body', totalPower: 32, rank: 'Admiral', timestamp: { seconds: Date.now()/1000 - 259200 } },
    ];
  }
};

// Game Data
const gameData = {
  "Devil Fruit": [
    { name: "Gum-Gum Fruit", character: "Luffy", power: 10, rarity: "Legendary" },
    { name: "Tremor-Tremor Fruit", character: "Whitebeard", power: 10, rarity: "Legendary" },
    { name: "Dark-Dark Fruit", character: "Blackbeard", power: 9, rarity: "Legendary" },
    { name: "Light-Light Fruit", character: "Kizaru", power: 9, rarity: "Legendary" },
    { name: "Magma-Magma Fruit", character: "Akainu", power: 9, rarity: "Legendary" },
    { name: "Ice-Ice Fruit", character: "Aokiji", power: 7, rarity: "Epic" },
    { name: "Phoenix Fruit", character: "Marco", power: 8, rarity: "Epic" },
    { name: "Fire-Fire Fruit", character: "Ace", power: 6, rarity: "Epic" },
    { name: "Thunder-Thunder Fruit", character: "Enel", power: 7, rarity: "Epic" },
    { name: "Sand-Sand Fruit", character: "Crocodile", power: 5, rarity: "Rare" },
    { name: "Smoke-Smoke Fruit", character: "Smoker", power: 4, rarity: "Rare" },
    { name: "Chop-Chop Fruit", character: "Buggy", power: 2, rarity: "Common" },
    { name: "Slip-Slip Fruit", character: "Alvida", power: 1, rarity: "Common" },
    { name: "No Devil Fruit", character: "Human", power: 0, rarity: "Common" }
  ],
  "Haki": [
    { name: "Shanks' Haki", character: "Shanks", power: 10, rarity: "Legendary" },
    { name: "Luffy's Haki", character: "Luffy", power: 9, rarity: "Epic" },
    { name: "Katakuri's Haki", character: "Katakuri", power: 8, rarity: "Epic" },
    { name: "Rayleigh's Haki", character: "Rayleigh", power: 9, rarity: "Epic" },
    { name: "Sanji's Haki", character: "Sanji", power: 6, rarity: "Rare" },
    { name: "Zoro's Haki", character: "Zoro", power: 6, rarity: "Rare" },
    { name: "Coby's Haki", character: "Coby", power: 4, rarity: "Rare" },
    { name: "Tashigi's Haki", character: "Tashigi", power: 3, rarity: "Common" },
    { name: "Helmeppo's Haki", character: "Helmeppo", power: 2, rarity: "Common" },
    { name: "No Haki", character: "Regular Human", power: 0, rarity: "Common" }
  ],
  "Race": [
    { name: "Lunarian", character: "King", power: 10, rarity: "Legendary" },
    { name: "Ancient Giant", character: "Oars", power: 9, rarity: "Legendary" },
    { name: "Giant", character: "Dorry", power: 8, rarity: "Epic" },
    { name: "Fishman", character: "Jinbe", power: 7, rarity: "Epic" },
    { name: "Mink", character: "Nekomamushi", power: 6, rarity: "Rare" },
    { name: "Cyborg", character: "Franky", power: 5, rarity: "Rare" },
    { name: "Long-arm", character: "Apoo", power: 4, rarity: "Rare" },
    { name: "Dwarf", character: "Leo", power: 3, rarity: "Common" },
    { name: "Human", character: "Regular Person", power: 2, rarity: "Common" }
  ],
  "IQ": [
    { name: "Vegapunk's IQ", character: "Vegapunk", power: 10, rarity: "Legendary" },
    { name: "Sengoku's IQ", character: "Sengoku", power: 8, rarity: "Epic" },
    { name: "Robin's IQ", character: "Robin", power: 9, rarity: "Epic" },
    { name: "Mihawk's IQ", character: "Mihawk", power: 7, rarity: "Rare" },
    { name: "Usopp's IQ", character: "Usopp", power: 5, rarity: "Rare" },
    { name: "Nami's IQ", character: "Nami", power: 5, rarity: "Rare" },
    { name: "Chopper's IQ", character: "Chopper", power: 4, rarity: "Common" },
    { name: "Luffy's IQ", character: "Luffy", power: 2, rarity: "Common" },
    { name: "Zoro's IQ", character: "Zoro", power: 1, rarity: "Common" },
    { name: "Kid's IQ", character: "Kid", power: 1, rarity: "Common" }
  ],
  "Body": [
    { name: "IMU's Body", character: "IMU", power: 10, rarity: "Legendary" },
    { name: "Kaido's Body", character: "Kaido", power: 10, rarity: "Legendary" },
    { name: "Big Mom's Body", character: "Big Mom", power: 8, rarity: "Legendary" },
    { name: "Whitebeard's Body", character: "Whitebeard", power: 9, rarity: "Epic" },
    { name: "Zoro's Body", character: "Zoro", power: 6, rarity: "Epic" },
    { name: "Sanji's Body", character: "Sanji", power: 5, rarity: "Rare" },
    { name: "Luffy's Body", character: "Luffy", power: 5, rarity: "Rare" },
    { name: "Law's Body", character: "Law", power: 4, rarity: "Rare" },
    { name: "Coby's Body", character: "Coby", power: 3, rarity: "Common" },
    { name: "Usopp's Body", character: "Usopp", power: 2, rarity: "Common" },
    { name: "Buggy's Body", character: "Buggy", power: 1, rarity: "Common" }
  ]
};

const ranks = [
  { name: "God Level", minPower: 46, description: "The power of Joy Boy! You've transcended mortal limits!" },
  { name: "Pirate King", minPower: 42, description: "The ultimate ruler of the seas! You've achieved what only Gol D. Roger accomplished!" },
  { name: "Yonko", minPower: 38, description: "One of the four emperors ruling the New World! Your power rivals the greatest pirates!" },
  { name: "Admiral", minPower: 32, description: "The strongest force of the Navy! Your justice burns bright across the seas!" },
  { name: "Warlord", minPower: 26, description: "A government-sanctioned pirate with incredible power! You balance between law and freedom!" },
  { name: "Supernova", minPower: 20, description: "A rising star in the pirate world! The Grand Line trembles at your potential!" },
  { name: "Captain", minPower: 14, description: "A respectable pirate captain with your own crew! Adventure awaits!" },
  { name: "Pirate", minPower: 8, description: "A decent pirate making waves in the East Blue! Keep growing stronger!" },
  { name: "Marine", minPower: 4, description: "A capable marine serving justice! Protect the innocent!" },
  { name: "Civilian", minPower: 0, description: "An ordinary person living in the One Piece world. Maybe it's time to set sail?" }
];

const characterEmojis = {
  "Luffy": "👑", "Whitebeard": "⚔", "Blackbeard": "🌑", "Akainu": "🌋",
  "Kizaru": "⚡", "Aokiji": "❄", "Marco": "🔥", "Ace": "🔥", "Enel": "⚡",
  "Crocodile": "🏜", "Smoker": "💨", "Buggy": "🤡", "Alvida": "💄",
  "Shanks": "👑", "Katakuri": "🍩", "Rayleigh": "⚔", "Sanji": "🍳",
  "Zoro": "⚔", "Coby": "🔵", "Tashigi": "⚔", "Helmeppo": "🔵",
  "King": "👑", "Oars": "🗿", "Jinbe": "🐟",
  "Nekomamushi": "🐱", "Dorry": "🗿", "Franky": "🤖", "Apoo": "🎵",
  "Leo": "🧚", "Vegapunk": "🧠", "Sengoku": "🔵", "Robin": "📚",
  "Mihawk": "⚔", "Usopp": "🎯", "Nami": "🗺", "Chopper": "🦌",
  "Kid": "👑", "Kaido": "🐉", "Big Mom": "👸", "Law": "💊",
  "Human": "👤", "Regular Human": "👤", "Regular Person": "👤", "IMU": "👁"
};

const categories = ["Devil Fruit", "Haki", "Race", "IQ", "Body"];

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedChoices, setSelectedChoices] = useState({});
  const [currentOptions, setCurrentOptions] = useState([]);
  const [showFinalResult, setShowFinalResult] = useState(false);
  const [finalRank, setFinalRank] = useState(null);
  const [showRankings, setShowRankings] = useState(false);
  const [rankings, setRankings] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [authForm, setAuthForm] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');

  // Initialize Firebase auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Load rankings
  useEffect(() => {
    loadRankings();
  }, []);

  // Generate options when choices change
  useEffect(() => {
    if (!showFinalResult) {
      generateOptions();
    }
  }, [selectedChoices, showFinalResult]);

  const loadRankings = async () => {
    try {
      const rankingsData = await getRankings();
      setRankings(rankingsData);
    } catch (error) {
      console.error('Error loading rankings:', error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setAuthError('');
      const userData = await signInWithGoogle();
      setUser(userData);
      setShowAuth(false);
    } catch (error) {
      setAuthError('Failed to sign in with Google');
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    try {
      setAuthError('');
      let userData;
      
      if (authMode === 'signin') {
        userData = await signInWithEmail(authForm.email, authForm.password);
      } else {
        userData = await signUpWithEmail(authForm.email, authForm.password);
      }
      
      setUser(userData);
      setShowAuth(false);
      setAuthForm({ email: '', password: '' });
    } catch (error) {
      setAuthError(authMode === 'signin' ? 'Failed to sign in' : 'Failed to create account');
    }
  };

  const handleSignOut = async () => {
    try {
      await logOut();
      setUser(null);
      resetGame();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getUniformRandomOption = (category, excludeOptions = []) => {
    const items = gameData[category].filter(item =>
      !excludeOptions.some(ex => ex.name === item.name)
    );
    if (items.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
  };

  const generateOptions = () => {
    const availableCategories = categories.filter(cat => !selectedChoices[cat]);
    const options = availableCategories.map(cat => {
      const option = getUniformRandomOption(cat);
      return option ? { ...option, category: cat } : null;
    }).filter(Boolean);
    setCurrentOptions(options);
  };

  const selectOption = (index) => {
    const choice = currentOptions[index];
    const updatedChoices = { ...selectedChoices, [choice.category]: choice };
    setSelectedChoices(updatedChoices);
    
    if (Object.keys(updatedChoices).length === categories.length) {
      calculateFinalRank(updatedChoices);
    }
  };

  const calculateFinalRank = async (choices) => {
    const totalPower = Object.values(choices).reduce((acc, cur) => acc + cur.power, 0);
    const rank = ranks.find(r => totalPower >= r.minPower) || ranks[ranks.length - 1];
    setFinalRank(rank);
    setShowFinalResult(true);

    // Save to database if user is logged in
    if (user) {
      try {
        const combo = categories.map(cat => choices[cat].name).join(' + ');
        await saveRanking({
          userId: user.uid,
          username: user.displayName || user.email?.split('@')[0] || 'Anonymous',
          combo: combo,
          totalPower: totalPower,
          rank: rank.name
        });
        // Reload rankings to show the new entry
        loadRankings();
      } catch (error) {
        console.error('Error saving ranking:', error);
      }
    }
  };

  const resetGame = () => {
    setSelectedChoices({});
    setShowFinalResult(false);
    setFinalRank(null);
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = timestamp.seconds ? new Date(timestamp.seconds * 1000) : new Date(timestamp);
    return date.toLocaleDateString();
  };

  const getRankIcon = (rankName) => {
    switch(rankName) {
      case 'God Level': return '👁';
      case 'Pirate King': return '👑';
      case 'Yonko': return '⚔';
      case 'Admiral': return '🔵';
      case 'Warlord': return '🏴‍☠';
      case 'Supernova': return '⭐';
      case 'Captain': return '🚢';
      default: return '🌊';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>One Piece Power Selector</h1>
          <p>Choose your ultimate combination!</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => setShowRankings(!showRankings)}
            className="btn btn-secondary"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Trophy size={20} />
            Rankings
          </button>
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={20} />
                <span>{user.displayName || user.email}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="btn"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  background: 'rgba(239, 68, 68, 0.8)',
                  border: '1px solid rgba(239, 68, 68, 0.6)'
                }}
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAuth(true)}
              className="btn"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                background: 'rgba(34, 197, 94, 0.8)',
                border: '1px solid rgba(34, 197, 94, 0.6)'
              }}
            >
              <User size={16} />
              Sign In
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'flex' }}>
        {/* Game Area */}
        <div style={{ flex: 1 }} className="game-content">
          {/* Selected Choices Display */}
          <div className="choice-grid">
            {categories.map(cat => (
              <div 
                key={cat} 
                className={`choice-box ${selectedChoices[cat] ? 'filled' : ''}`}
              >
                <div className="choice-category">{cat}</div>
                {selectedChoices[cat] ? (
                  <>
                    <div className="choice-emoji">
                      {characterEmojis[selectedChoices[cat].character]}
                    </div>
                    <div className="choice-name">{selectedChoices[cat].name}</div>
                    <div className="choice-character">{selectedChoices[cat].character}</div>
                    <div className="choice-power">
                      Power: {selectedChoices[cat].power}
                    </div>
                  </>
                ) : (
                  <div className="choice-placeholder">?</div>
                )}
              </div>
            ))}
          </div>

          {/* Options */}
          {!showFinalResult && currentOptions.length > 0 && (
            <div className="options-grid">
              {currentOptions.map((option, index) => (
                <div
                  key={option.category + '-' + option.name}
                  onClick={() => selectOption(index)}
                  className="option-card"
                >
                  <div className="option-category">{option.category}</div>
                  <div className="option-emoji">
                    {characterEmojis[option.character]}
                  </div>
                  <div className="option-name">{option.name}</div>
                  <div className="option-character">{option.character}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                    <span className={`option-rarity rarity-${option.rarity.toLowerCase()}`}>
                      {option.rarity}
                    </span>
                    <span className="option-power">
                      Power: {option.power}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Final Result */}
          {showFinalResult && finalRank && (
            <div className="result-overlay">
              <div className="result-modal">
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                  {getRankIcon(finalRank.name)}
                </div>
                <div className="result-rank">{finalRank.name}</div>
                <div className="result-description">{finalRank.description}</div>
                <div className="result-emojis">
                  {categories.map(cat => characterEmojis[selectedChoices[cat].character]).join(' ')}
                </div>
                <div className="result-power">
                  Total Power: <span style={{ color: '#ffed4e', fontWeight: 'bold' }}>
                    {Object.values(selectedChoices).reduce((acc, cur) => acc + cur.power, 0)}
                  </span>
                </div>
                <button
                  onClick={resetGame}
                  className="btn btn-primary"
                >
                  Play Again
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Rankings Sidebar */}
        {showRankings && (
          <div className="rankings-sidebar">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 className="rankings-title">
                <Trophy className="text-yellow-400" style={{ color: '#ffd700' }} />
                Global Rankings
              </h2>
              <button
                onClick={() => setShowRankings(false)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#9ca3af', 
                  cursor: 'pointer',
                  fontSize: '1.25rem'
                }}
              >
                <X size={20} />
              </button>
            </div>
            
            <div style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
              {rankings.map((ranking, index) => (
                <div key={ranking.id} className="ranking-item">
                  <div className="ranking-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div className="ranking-position">
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div className="ranking-username">{ranking.username}</div>
                        <div className="ranking-date">
                          {formatTimestamp(ranking.timestamp)}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }}>
                        <span>{getRankIcon(ranking.rank)}</span>
                        <span className="ranking-rank">{ranking.rank}</span>
                      </div>
                      <div className="ranking-power">
                        {ranking.totalPower} Power
                      </div>
                    </div>
                  </div>
                  <div className="ranking-combo">
                    {ranking.combo}
                  </div>
                </div>
              ))}
              
              {rankings.length === 0 && (
                <div style={{ textAlign: 'center', padding: '2rem 0', opacity: 0.6 }}>
                  <Users size={48} style={{ margin: '0 auto 1rem', display: 'block' }} />
                  <div>No rankings yet</div>
                  <div style={{ fontSize: '0.875rem' }}>Be the first to set a record!</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Authentication Modal */}
      {showAuth && (
        <div className="auth-overlay">
          <div className="auth-modal">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2>
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </h2>
              <button
                onClick={() => setShowAuth(false)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#9ca3af', 
                  cursor: 'pointer',
                  fontSize: '1.25rem'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {authError && (
              <div className="error-message">
                {authError}
              </div>
            )}

            <button
              onClick={handleGoogleSignIn}
              className="btn"
              style={{ 
                width: '100%',
                background: 'white',
                color: '#1f2937',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>🔍</span>
              Continue with Google
            </button>

            <div style={{ textAlign: 'center', color: '#9ca3af', marginBottom: '1rem' }}>or</div>

            <form onSubmit={handleEmailAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
                  className="form-input"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
                  className="form-input"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button
                onClick={() => {
                  setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
                  setAuthError('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#a855f7',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  textDecoration: 'underline'
                }}
              >
                {authMode === 'signin' 
                  ? "Don't have an account? Sign up" 
                  : "Already have an account? Sign in"
                }
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Firebase Status Indicator */}
      {user && (
        <div style={{
          position: 'fixed',
          bottom: '1rem',
          right: '1rem',
          background: 'rgba(34, 197, 94, 0.2)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(34, 197, 94, 0.5)',
          borderRadius: '0.75rem',
          padding: '1rem',
          maxWidth: '24rem',
          fontSize: '0.875rem'
        }}>
          <div style={{ fontWeight: 'bold', color: '#86efac', marginBottom: '0.5rem' }}>
            🔥 Firebase Connected!
          </div>
          <div style={{ color: '#bbf7d0' }}>
            Signed in as {user.displayName || user.email}. Your scores are being saved!
          </div>
        </div>
      )}
    </div>
  );
}

export default App;