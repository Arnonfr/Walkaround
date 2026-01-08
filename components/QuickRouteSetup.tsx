
import React from 'react';
import { UserPreferences } from '../types';
import { Sparkles, Clock, Map, Gem, X, Check, Footprints } from 'lucide-react';

interface Props {
  preferences: UserPreferences;
  onUpdatePreferences: (p: UserPreferences) => void;
  onGenerate: () => void;
  onCancel: () => void;
}

const INTERESTS_HE = ['היסטוריה', 'ארכיטקטורה', 'מוזיקה', 'אוכל', 'אמנות', 'טבע', 'קניות'];
const INTERESTS_EN = ['History', 'Architecture', 'Music', 'Food', 'Art', 'Nature', 'Shopping'];

export const QuickRouteSetup: React.FC<Props> = ({ preferences, onUpdatePreferences, onGenerate, onCancel }) => {
  const isHe = preferences.language === 'he';
  const interests = isHe ? INTERESTS_HE : INTERESTS_EN;

  const toggleInterest = (interest: string) => {
    const newInterests = preferences.interests.includes(interest)
      ? preferences.interests.filter(i => i !== interest)
      : [...preferences.interests, interest];
    onUpdatePreferences({ ...preferences, interests: newInterests });
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center pointer-events-none p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm pointer-events-auto transition-opacity" onClick={onCancel} />
      
      <div 
        dir={isHe ? 'rtl' : 'ltr'}
        className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl pointer-events-auto relative overflow-hidden animate-in slide-in-from-bottom-10 duration-300 border border-slate-100"
      >
        <div className="p-8 space-y-8">
          
          <header className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Sparkles className="text-emerald-500" size={20} />
                {isHe ? 'תכנון והתאמה' : 'Setup & Customize'}
              </h2>
              <p className="text-sm text-slate-500 mt-1 font-light">
                {isHe ? 'בוא נתאים את המסלול לצרכים שלך' : 'Tailor the route to your needs'}
              </p>
            </div>
            <button onClick={onCancel} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-slate-900">
              <X size={20} />
            </button>
          </header>

          {/* Walking Distance Slider */}
          <section className="space-y-4">
             <div className="flex items-center justify-between">
                <label className="text-[10px] font-medium text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Footprints size={12} />
                  {isHe ? 'מרחק הליכה מקסימלי' : 'Max walking distance'}
                </label>
                <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                   {preferences.walkingDistance} {isHe ? 'ק"מ' : 'km'}
                </span>
             </div>
             <input 
               type="range" 
               min="1" 
               max="10" 
               step="1"
               value={preferences.walkingDistance || 3} 
               onChange={(e) => onUpdatePreferences({ ...preferences, walkingDistance: parseInt(e.target.value) })}
               className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
             />
             <div className="flex justify-between text-[10px] text-slate-300 font-medium uppercase tracking-tighter px-1">
                <span>1km</span>
                <span>10km</span>
             </div>
          </section>

          {/* Hidden Gems Slider */}
          <section className="space-y-4">
             <label className="text-[10px] font-medium text-slate-400 uppercase tracking-widest flex items-center gap-2">
               <Map size={12} />
               {isHe ? 'אופי המסלול' : 'Route Vibe'}
             </label>
             <div className="flex items-center justify-between text-xs font-medium text-slate-700 bg-slate-50 p-2 rounded-xl mb-2">
                <span className="flex items-center gap-2">{isHe ? 'תיירותי' : 'Tourist'}</span>
                <span className="flex items-center gap-2 text-emerald-600">{isHe ? 'פנינים נסתרות' : 'Hidden Gems'} <Gem size={14}/></span>
             </div>
             <input 
               type="range" 
               min="0" 
               max="100" 
               value={preferences.hiddenGemsLevel} 
               onChange={(e) => onUpdatePreferences({ ...preferences, hiddenGemsLevel: parseInt(e.target.value) })}
               className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
             />
          </section>

          <section>
             <label className="text-[10px] font-medium text-slate-400 uppercase tracking-widest mb-4 block flex items-center gap-2">
               <Clock size={12} />
               {isHe ? 'מה מעניין אותך?' : 'What are you into?'}
             </label>
             <div className="flex flex-wrap gap-2">
               {interests.map(interest => (
                 <button
                   key={interest}
                   onClick={() => toggleInterest(interest)}
                   className={`px-5 py-2.5 rounded-2xl text-xs font-medium transition-all border ${
                     preferences.interests.includes(interest)
                       ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                       : 'bg-white text-slate-500 border-slate-100 hover:border-emerald-200'
                   }`}
                 >
                   {interest}
                 </button>
               ))}
             </div>
          </section>

          <button 
            onClick={onGenerate}
            className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-bold text-base flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 active:scale-95"
          >
            {isHe ? 'צור מסלול מותאם' : 'Generate Custom Route'}
            <Check size={20} />
          </button>

        </div>
      </div>
    </div>
  );
};
