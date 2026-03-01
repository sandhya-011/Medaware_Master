import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Heart, Sun, CheckCircle2, Settings, Bell, Plus, X, 
  Award, Lock, User, Users, Mail, LockKeyhole, 
  ArrowRight, AlertCircle, Send, Check, Clock, CalendarDays,
  Trash2, PackagePlus, Globe, Activity, Info, Utensils, Shield,
  BarChart3, Eye, Mic, Phone, Volume2, Stethoscope, Calendar, PhoneCall,
  Trophy, ChevronRight, ChevronLeft, Brain, UserCheck, BellOff
} from 'lucide-react';

/** * ==========================================
 * SECTION 0: TRANSLATIONS & CONSTANTS
 * ==========================================
 */

const ALARM_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"; 

const translations = {
  en: {
    app_name: "MedAware",
    slogan: "Your health, our priority.",
    login: "Log In",
    signup: "Sign Up",
    iam: "I am a...",
    patient: "Patient",
    caretaker: "Caretaker",
    email_placeholder: "Email Address",
    password_placeholder: "Password",
    signin_btn: "Sign In",
    create_account_btn: "Start Assessment",
    patient_mode: "Patient Mode",
    caretaker_mode: "Caretaker Mode",
    good_morning: "Good Morning",
    patient_status: "Patient Status",
    great_progress: "Great progress! A few more to go.",
    patient_great: "Patient is doing great!",
    todays_progress: "Today's Progress",
    patient_adherence: "Patient Adherence",
    overview: "Overview",
    today: "Today",
    progress: "Progress",
    refills: "Refills",
    badges: "Badges",
    care: "Care Team",
    pending: "Pending",
    patient_needs_take: "Patient Needs To Take",
    completed: "Completed",
    all_clear: "All clear for now!",
    done: "Done",
    taken: "Taken",
    take: "Take",
    sent: "Sent",
    remind: "Remind",
    stock: "Stock",
    this_week: "This Week",
    day_streak: "Day Streak",
    adherence: "Adherence",
    low_stock_warning: "Low Stock Actions Required",
    critical: "Critical",
    pills_remaining: "pills remaining",
    refill: "Refill",
    inventory_overview: "Inventory Overview",
    no_meds: "No medications tracked.",
    left: "left",
    order: "Order",
    add_medication: "Add Medication",
    book_appointment: "Book Appointment",
    med_name: "Med Name",
    dosage: "Dosage",
    frequency: "Frequency",
    time: "Time",
    save_medication: "Save Medication",
    save_appointment: "Save Appointment",
    settings: "Settings",
    account_info: "Account Info",
    logged_in_as: "Logged in as",
    role: "Role",
    sign_out: "Sign Out",
    medication_reminder: "Medication Reminder",
    just_now: "Just now",
    snooze: "Snooze",
    dismiss: "Dismiss",
    language: "Language",
    select_language: "Select Language",
    vitals: "Health Vitals",
    log_vital: "Log Vital",
    heart_rate: "Heart Rate",
    blood_pressure: "Blood Pressure",
    blood_sugar: "Blood Sugar",
    value: "Value",
    save_log: "Save Log",
    latest: "Latest",
    bpm: "bpm",
    mmhg: "mmHg",
    mgdl: "mg/dL",
    instructions: "Instructions (How)",
    benefit: "Health Benefit (Why)",
    instructions_placeholder: "e.g. Take with food",
    benefit_placeholder: "e.g. Controls blood pressure",
    community_comparison: "Community Comparison",
    you: "You",
    average: "Average",
    top_performer: "Top Performer!",
    doing_great: "You're doing better than 78% of users.",
    high_contrast: "High Contrast Mode",
    voice_assistant: "Voice Assistant",
    listening: "Listening...",
    sos: "SOS",
    emergency_alert: "Emergency Alert Sent!",
    voice_command_processed: "Voice Command Processed",
    voice_guidance: "Voice Guidance",
    voice_guidance_desc: "Hear medication instructions aloud",
    reminder_template: "Time for your {med}. {instr} {ben}",
    upcoming_appointments: "Upcoming Visits",
    doctor: "Doctor",
    reason: "Reason",
    date: "Date",
    call_doctor: "Call Clinic",
    no_appointments: "No upcoming appointments.",
    badge_unlocked: "Badge Unlocked!",
    streak_updated: "Streak Increased!",
    enable_notifications: "Enable Alerts",
    phone_number: "Phone Number"
  },
  // Fallbacks for other languages to keep code clean
  hi: { app_name: "MedAware", slogan: "आपकी सेहत, हमारी प्राथमिकता।", login: "लॉग इन", signup: "साइन अप", iam: "मैं एक...", patient: "मरीज", caretaker: "देखभाल करने वाला", email_placeholder: "ईमेल पता", password_placeholder: "पासवर्ड", signin_btn: "साइन इन", create_account_btn: "खाता बनाएं", patient_mode: "मरीज मोड", caretaker_mode: "केयरटेकर मोड", good_morning: "सुप्रभात", patient_status: "मरीज की स्थिति", great_progress: "बहुत बढ़िया! कुछ ही बाकी हैं।", patient_great: "मरीज अच्छा कर रहा है!", todays_progress: "आज की प्रगति", patient_adherence: "मरीज का पालन", overview: "अवलोकन", today: "आज", progress: "प्रगति", refills: "रीफिल", badges: "बैज", care: "देखभाल", pending: "बाकी", patient_needs_take: "मरीज को लेना है", completed: "पूरा हुआ", all_clear: "अभी के लिए सब ठीक है!", done: "हो गया", taken: "लिया", take: "लें", sent: "भेजा", remind: "याद दिलाएं", stock: "स्टॉक", this_week: "इस सप्ताह", day_streak: "दिन की लकीर", adherence: "अनुपालन", low_stock_warning: "कम स्टॉक", critical: "महत्वपूर्ण", pills_remaining: "गोलियां बची हैं", refill: "भरें", inventory_overview: "इन्वेंटरी", no_meds: "कोई दवा नहीं", left: "बचा", order: "ऑर्डर", add_medication: "दवा जोड़ें", book_appointment: "नियुक्ति बुक करें", med_name: "दवा का नाम", dosage: "खुराक", frequency: "आवृत्ति", time: "समय", save_medication: "दवा सहेजें", save_appointment: "नियुक्ति सहेजें", settings: "सेटिंग्स", account_info: "खाता", logged_in_as: "लॉग इन", role: "भूमिका", sign_out: "साइन आउट", medication_reminder: "दवा की याद", just_now: "अभी", snooze: "स्थगित", dismiss: "हटाएं", language: "भाषा", select_language: "भाषा चुनें", vitals: "स्वास्थ्य संकेत", log_vital: "दर्ज करें", heart_rate: "हृदय गति", blood_pressure: "रक्तचाप", blood_sugar: "रक्त शर्करा", value: "मूल्य", save_log: "सहेजें", latest: "नवीनतम", bpm: "बीपीएम", mmhg: "एमएमएचजी", mgdl: "एमजी/डीएल", instructions: "निर्देश", benefit: "लाभ", instructions_placeholder: "जैसे: भोजन के साथ", benefit_placeholder: "जैसे: बीपी कंट्रोल", community_comparison: "समुदाय तुलना", you: "आप", average: "औसत", top_performer: "शीर्ष प्रदर्शन!", doing_great: "78% से बेहतर", high_contrast: "उच्च कंट्रास्ट", voice_assistant: "वॉयस असिस्टेंट", listening: "सुन रहा हूँ...", sos: "एसओएस", emergency_alert: "आपातकालीन अलर्ट भेजा गया!", voice_command_processed: "वॉयस कमांड संसाधित", voice_guidance: "आवाज मार्गदर्शन", voice_guidance_desc: "दवा निर्देश सुनें", reminder_template: "{med} का समय हो गया है। {instr} {ben}", upcoming_appointments: "आगामी मुलाकातें", doctor: "डॉक्टर", reason: "कारण", date: "तारीख", call_doctor: "कॉल करें", no_appointments: "कोई आगामी नियुक्ति नहीं।", enable_notifications: "अलर्ट सक्षम करें", phone_number: "फ़ोन नंबर" },
  mr: { app_name: "MedAware", login: "लॉग इन", signup: "साइन अप", patient: "रुग्ण", caretaker: "काळजीवाहू", care: "काळजी", sign_out: "बाहेर पडा", settings: "सेटिंग्ज", voice_assistant: "व्हॉइस असिस्टंट", listening: "ऐकत आहे...", sos: "SOS", emergency_alert: "आणीबाणीचा इशारा पाठवला!", voice_command_processed: "आदेश स्वीकारला", voice_guidance: "आवाज मार्गदर्शन", voice_guidance_desc: "सूचना मोठ्याने ऐका", reminder_template: "{med} घेण्याची वेळ झाली आहे. {instr} {ben}", upcoming_appointments: "आगामी भेटी", doctor: "डॉक्टर", reason: "कारण", date: "तारीख", call_doctor: "कॉल करा", no_appointments: "पुढील भेटी नाहीत.", enable_notifications: "अलर्ट सुरू करा", phone_number: "फोन नंबर" },
  es: { app_name: "MedAware", login: "Entrar", signup: "Regístrate", patient: "Paciente", caretaker: "Cuidador", care: "Cuidado", sign_out: "Salir", settings: "Ajustes", voice_assistant: "Asistente de Voz", listening: "Escuchando...", sos: "SOS", emergency_alert: "¡Alerta de emergencia enviada!", voice_command_processed: "Comando de voz procesado", voice_guidance: "Guía de Voz", voice_guidance_desc: "Escuchar instrucciones", reminder_template: "Hora de tu {med}. {instr} {ben}", upcoming_appointments: "Próximas Visitas", doctor: "Doctor", reason: "Razón", date: "Fecha", call_doctor: "Llamar", no_appointments: "No hay citas.", enable_notifications: "Activar Alertas", phone_number: "Número de Teléfono" },
  fr: { app_name: "MedAware", login: "Connexion", signup: "S'inscrire", patient: "Patient", caretaker: "Soignant", care: "Soins", sign_out: "Déconnexion", settings: "Paramètres", voice_assistant: "Assistant Vocal", listening: "Écoute...", sos: "SOS", emergency_alert: "Alerte d'urgence envoyée !", voice_command_processed: "Commande vocale traitée", voice_guidance: "Guidage Vocal", voice_guidance_desc: "Écouter les instructions", reminder_template: "L'heure de votre {med}. {instr} {ben}", upcoming_appointments: "Visites à venir", doctor: "Médecin", reason: "Raison", date: "Date", call_doctor: "Appeler", no_appointments: "Pas de rendez-vous.", enable_notifications: "Activer les Alertes", phone_number: "Numéro de Téléphone" },
  de: { app_name: "MedAware", login: "Anmelden", signup: "Registrieren", patient: "Patient", caretaker: "Betreuer", care: "Pflege", sign_out: "Abmelden", settings: "Einstellungen", voice_assistant: "Sprachassistent", listening: "Hören...", sos: "SOS", emergency_alert: "Notfallalarm gesendet!", voice_command_processed: "Sprachbefehl verarbeitet", voice_guidance: "Sprachführung", voice_guidance_desc: "Anweisungen laut hören", reminder_template: "Es ist Zeit für Ihr {med}. {instr} {ben}", upcoming_appointments: "Kommende Besuche", doctor: "Arzt", reason: "Grund", date: "Datum", call_doctor: "Anrufen", no_appointments: "Keine Termine.", enable_notifications: "Benachrichtigungen aktivieren", phone_number: "Telefonnummer" }
};

// Fill missing keys with English defaults
const defaultLang = translations.en;
Object.keys(translations).forEach(lang => {
  if (lang === 'en') return;
  Object.keys(defaultLang).forEach(key => {
    if (!translations[lang][key]) {
      translations[lang][key] = defaultLang[key]; 
    }
  });
});

/** * ==========================================
 * SECTION 1: HELPERS
 * ==========================================
 */
const formatTime = (timeStr) => {
  if (!timeStr) return '';
  if (timeStr.includes('M')) return timeStr;
  const [hour, min] = timeStr.split(':');
  if (!hour || !min) return timeStr;
  const h = parseInt(hour, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${min} ${ampm}`;
};

/** * ==========================================
 * SECTION 2: UI COMPONENTS (Defined before use)
 * ==========================================
 */

const LanguageSelector = ({ currentLang, setLang, t, className = "" }) => (
  <div className={`relative group ${className}`}>
    <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors text-xs font-bold">
      <Globe size={16} />
      <span className="uppercase">{currentLang}</span>
    </button>
    <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-slate-100 p-2 min-w-[120px] hidden group-hover:block z-50">
      <p className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{t.select_language}</p>
      {Object.keys(translations).map((lang) => (
        <button 
          key={lang}
          onClick={() => setLang(lang)}
          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition-colors ${currentLang === lang ? 'bg-[#32A88D] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
        >
          {lang === 'en' && 'English'}
          {lang === 'hi' && 'हिंदी (Hindi)'}
          {lang === 'mr' && 'मराठी (Marathi)'}
          {lang === 'es' && 'Español'}
          {lang === 'fr' && 'Français'}
          {lang === 'de' && 'Deutsch'}
        </button>
      ))}
    </div>
  </div>
);

const Toast = ({ message, type = 'success', onClose, highContrast }) => {
  if (!message) return null;
  const icon = type === 'unlock' ? <Trophy size={20} className="text-yellow-400" /> : <CheckCircle2 size={20} className={highContrast ? "text-black" : "text-[#32A88D]"} />;
  return (
    <div className={`fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-300 z-50 max-w-[90%] ${highContrast ? 'bg-white border-4 border-black text-black' : 'bg-slate-800 text-white'}`}>
      {icon}
      <span className={`font-medium truncate ${highContrast ? 'text-lg font-bold' : 'text-sm'}`}>{message}</span>
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100"><X size={highContrast ? 24 : 16}/></button>
    </div>
  );
};

const NotificationBanner = ({ notifications, onDismiss, onSnooze, t, highContrast }) => {
  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="mb-6 animate-in slide-in-from-top-4 duration-500 space-y-2">
      {notifications.map((note) => (
        <div key={note.id} className={`${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-l-4 border-red-500'} p-4 rounded-r-xl shadow-md flex flex-col gap-3`}>
          <div className="flex items-start gap-3">
            <div className={`${highContrast ? 'bg-black text-white' : 'bg-red-50 text-red-500'} p-2 rounded-full shrink-0 animate-pulse`}>
              <Bell size={20} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className={`font-bold text-sm ${highContrast ? 'text-black' : 'text-slate-800'}`}>{t.medication_reminder}</h4>
                <span className="text-[10px] text-slate-400 font-medium">{t.just_now}</span>
              </div>
              <p className={`text-xs mt-1 ${highContrast ? 'text-black font-medium' : 'text-slate-600'}`}>{note.text}</p>
            </div>
          </div>
          
          <div className="flex gap-2 pl-12 flex-wrap">
             <button onClick={() => onSnooze(note.id, 15)} className={`flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${highContrast ? 'bg-white border-2 border-black text-black' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
               <Clock size={10} /> 15m
             </button>
             <button onClick={() => onSnooze(note.id, 30)} className={`flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${highContrast ? 'bg-white border-2 border-black text-black' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
               <Clock size={10} /> 30m
             </button>
             <button onClick={() => {
                 const customTime = prompt("Enter snooze minutes:", "60");
                 if(customTime) onSnooze(note.id, parseInt(customTime));
             }} className={`flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${highContrast ? 'bg-white border-2 border-black text-black' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
               <Settings size={10} /> Custom
             </button>
             <button onClick={() => onDismiss(note.id)} className={`flex-1 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${highContrast ? 'bg-black text-white' : 'bg-[#32A88D] text-white hover:bg-[#2a8f78]'}`}>
               {t.dismiss}
             </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const ProgressBar = ({ current, total, label, highContrast }) => {
  const safeTotal = total || 1;
  const percentage = Math.min((current / safeTotal) * 100, 100);
  return (
    <div className="w-full mt-2">
      <div className="flex justify-between items-end mb-1">
        {label && <span className={`text-sm font-medium ${highContrast ? 'text-white' : 'text-white/90'}`}>{label}</span>}
        <span className={`font-bold text-sm ${highContrast ? 'text-white' : 'text-white'}`}>{current}/{total}</span>
      </div>
      <div className={`w-full rounded-full h-3 overflow-hidden ${highContrast ? 'bg-white border border-black' : 'bg-black/10'}`}>
        <div className={`${highContrast ? 'bg-black' : 'bg-white'} h-full rounded-full transition-all duration-500 ease-out`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, children, highContrast }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className={`${highContrast ? 'bg-white border-4 border-black' : 'bg-white'} rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className={`text-2xl font-bold ${highContrast ? 'text-black' : 'text-slate-800'}`}>{title}</h2>
            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full"><X size={24} className="text-slate-400" /></button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, children, highContrast }) => (
  <button onClick={onClick} className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all ${active ? (highContrast ? 'bg-black text-white ring-2 ring-black' : 'bg-white text-slate-800 shadow-sm ring-1 ring-slate-100') : 'text-slate-500 hover:text-slate-700'}`}>
    {children}
  </button>
);

const MedCard = ({ med, onAction, onDelete, isCompleted, role, justReminded, t, highContrast }) => (
  <div className={`group p-4 rounded-3xl flex flex-col gap-4 transition-all hover:shadow-md ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border border-slate-100'} ${isCompleted ? 'opacity-60' : ''}`}>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${highContrast ? 'bg-black' : (isCompleted ? 'bg-emerald-500' : (med.color || 'bg-blue-500'))}`}>
          {isCompleted ? <CheckCircle2 size={24} /> : (med.name?.includes('Vitamin') ? <Sun size={24} /> : <Heart size={24} />)}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className={`font-bold ${highContrast ? 'text-black text-lg' : 'text-slate-800'} ${isCompleted ? 'line-through text-slate-400' : ''}`}>{med.name}</h4>
            {isCompleted && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${highContrast ? 'bg-black text-white' : 'text-emerald-500 bg-emerald-50'}`}>{t.done}</span>}
          </div>
          <p className={`${highContrast ? 'text-black font-medium' : 'text-slate-400 text-sm font-medium'}`}>{med.dosage} · {med.frequency}</p>
          <div className={`flex items-center gap-3 text-xs mt-1 ${highContrast ? 'text-black font-bold' : 'text-slate-400'}`}>
            <span className="flex items-center gap-1"><Clock size={12}/> {formatTime(med.time)}</span>
            <span className={`font-medium ${med.stock < 10 ? 'text-orange-500' : ''}`}>{t.stock}: {med.stock}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {role === 'caretaker' && (
          <button onClick={onDelete} className={`p-2 rounded-xl transition-colors ${highContrast ? 'text-black hover:bg-slate-200' : 'text-slate-300 hover:text-red-500 hover:bg-red-50'}`}>
            <Trash2 size={18} />
          </button>
        )}

        {role === 'caretaker' && !isCompleted ? (
          <button 
            onClick={onAction} 
            disabled={justReminded}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              justReminded ? 'bg-slate-100 text-slate-400' : (highContrast ? 'bg-white border-2 border-black text-black' : 'bg-orange-100 text-orange-600 hover:bg-orange-200')
            }`}
          >
            {justReminded ? <><Check size={14}/> {t.sent}</> : <><Send size={14}/> {t.remind}</>}
          </button>
        ) : (
          <button 
            onClick={onAction}
            disabled={role === 'caretaker'}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              isCompleted 
                ? (highContrast ? 'bg-black text-white' : 'bg-emerald-500 text-white shadow-emerald-100')
                : role === 'caretaker' 
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                  : (highContrast ? 'bg-black text-white border-2 border-transparent hover:bg-slate-800' : 'bg-[#32A88D] text-white hover:bg-[#2a8f78] shadow-lg shadow-emerald-100')
            }`}
          >
            {isCompleted ? t.taken : t.take}
          </button>
        )}
      </div>
    </div>

    {/* Clinical Education Context */}
    {!isCompleted && (med.instructions || med.benefit) && (
      <div className={`rounded-2xl p-3 flex flex-col gap-2 ${highContrast ? 'bg-white border-2 border-black' : 'bg-slate-50 border border-slate-100'}`}>
        {med.instructions && (
          <div className="flex items-start gap-2">
            <Utensils size={14} className={`${highContrast ? 'text-black' : 'text-[#32A88D]'} mt-0.5`} />
            <p className={`text-xs ${highContrast ? 'text-black font-medium' : 'text-slate-600'}`}><span className="font-bold">How:</span> {med.instructions}</p>
          </div>
        )}
        {med.benefit && (
          <div className="flex items-start gap-2">
            <Shield size={14} className={`${highContrast ? 'text-black' : 'text-blue-500'} mt-0.5`} />
            <p className={`text-xs ${highContrast ? 'text-black font-medium' : 'text-slate-600'}`}><span className="font-bold">Why:</span> {med.benefit}</p>
          </div>
        )}
      </div>
    )}
  </div>
);

/** * ==========================================
 * SECTION 3: FEATURES (TABS & ONBOARDING)
 * ==========================================
 */

const MedListTab = ({ meds, onToggle, onDelete, role, remindedMeds, t, highContrast, onVoice, isListening }) => {
  const pending = meds.filter(m => m.status === 'pending');
  const completed = meds.filter(m => m.status === 'completed');

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
      {/* Voice Assistant Button (Only for Patients) */}
      {role === 'patient' && (
        <div className="flex justify-end">
          <button 
            onClick={onVoice}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              isListening 
                ? 'bg-red-500 text-white animate-pulse' 
                : (highContrast ? 'bg-black text-white' : 'bg-gradient-to-r from-blue-50 to-indigo-500 text-white shadow-lg')
            }`}
          >
            <Mic size={18} />
            <span className="text-xs font-bold">{isListening ? t.listening : t.voice_assistant}</span>
          </button>
        </div>
      )}

      <section>
        <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 px-1 ${highContrast ? 'text-black' : 'text-slate-400'}`}>
          {role === 'caretaker' ? t.patient_needs_take : t.pending} ({pending.length})
        </h3>
        <div className="space-y-3">
          {pending.length === 0 ? <div className="text-center py-6 text-slate-400 text-sm">{t.all_clear}</div> : pending.map(med => (
            <MedCard 
              key={med.id} 
              med={med} 
              onAction={() => onToggle(med.id, med.name, med.instructions, med.benefit)} 
              onDelete={() => onDelete(med.id)}
              role={role} 
              justReminded={remindedMeds?.includes(med.id)}
              t={t}
              highContrast={highContrast}
            />
          ))}
        </div>
      </section>
      <section>
        <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 px-1 ${highContrast ? 'text-black' : 'text-slate-400'}`}>{t.completed} ({completed.length})</h3>
        <div className="space-y-3">
          {completed.map(med => (
            <MedCard 
              key={med.id} 
              med={med} 
              onAction={() => onToggle(med.id, med.name)} 
              onDelete={() => onDelete(med.id)}
              isCompleted 
              role={role}
              t={t} 
              highContrast={highContrast}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

const ProgressTab = ({ role, t, vitals, onLogVital, highContrast, adherence, streak, userPercentage, badges }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = [100, 100, 100, 100, 40, 0, 0];
  
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
      <div className={`p-6 rounded-[2rem] border shadow-sm ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-slate-100'}`}>
        <h3 className={`font-bold mb-6 ${highContrast ? 'text-black' : 'text-slate-800'}`}>{role === 'caretaker' ? t.patient_adherence : t.this_week}</h3>
        <div className="flex justify-between items-end h-32 px-2">
          {days.map((day, i) => (
            <div key={day} className="flex flex-col items-center gap-3">
              <div className={`w-6 rounded-full h-24 relative overflow-hidden ${highContrast ? 'bg-slate-200' : 'bg-slate-50'}`}>
                <div className={`absolute bottom-0 w-full rounded-full transition-all duration-1000 ${data[i] === 100 ? (highContrast ? 'bg-black' : 'bg-[#32A88D]') : (highContrast ? 'bg-gray-500' : 'bg-[#A7D7CD]')}`} style={{ height: `${data[i]}%` }} />
              </div>
              <span className={`text-[10px] font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-400'}`}>{day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Community Comparison (Social Proof) */}
      <div className={`p-6 rounded-[2rem] border shadow-sm flex flex-col gap-4 ${highContrast ? 'bg-white border-4 border-black' : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100'}`}>
        <div className="flex justify-between items-center">
          <h3 className={`font-bold ${highContrast ? 'text-black' : 'text-slate-800'}`}>{t.community_comparison}</h3>
          <BarChart3 className={`${highContrast ? 'text-black' : 'text-indigo-400'}`} size={20}/>
        </div>
        <div className="flex items-end justify-center gap-8 h-32">
          {/* User Bar */}
          <div className="flex flex-col items-center gap-2">
            <span className={`font-bold ${highContrast ? 'text-black' : 'text-[#32A88D]'}`}>{userPercentage}%</span>
            <div className={`w-12 rounded-t-xl relative transition-all duration-1000 ${highContrast ? 'bg-black' : 'bg-[#32A88D]'}`} style={{ height: `${Math.max(10, userPercentage)}px` }}>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white shadow-sm px-2 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap">
                {t.you}
              </div>
            </div>
          </div>
          {/* Average Bar */}
          <div className="flex flex-col items-center gap-2">
            <span className="font-bold text-slate-400">78%</span>
            <div className="w-12 bg-slate-300 rounded-t-xl relative" style={{ height: '78px' }}>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white shadow-sm px-2 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap text-slate-400">
                {t.average}
              </div>
            </div>
          </div>
        </div>
        <div className={`p-3 rounded-xl text-center ${highContrast ? 'bg-black text-white' : 'bg-white/60'}`}>
          <p className="text-xs font-bold mb-1">🏆 {t.top_performer}</p>
          <p className="text-[10px] opacity-80">{t.doing_great}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className={`p-6 rounded-[2rem] border flex flex-col items-center justify-center ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-slate-100'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${highContrast ? 'bg-black text-white' : 'bg-orange-100 text-orange-500'}`}>
                <CalendarDays size={20} />
            </div>
            <span className={`text-2xl font-bold ${highContrast ? 'text-black' : 'text-slate-800'}`}>{streak}</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${highContrast ? 'text-black' : 'text-slate-400'}`}>{t.day_streak}</span>
        </div>
        <div className={`p-6 rounded-[2rem] border flex flex-col items-center justify-center ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-slate-100'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${highContrast ? 'bg-black text-white' : 'bg-emerald-100 text-emerald-500'}`}>
                <CheckCircle2 size={20} />
            </div>
            <span className={`text-2xl font-bold ${highContrast ? 'text-black' : 'text-slate-800'}`}>{adherence}%</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider ${highContrast ? 'text-black' : 'text-slate-400'}`}>{t.adherence}</span>
        </div>
      </div>

      {/* Badges Section */}
      <div className="pt-2">
        <h3 className={`font-bold mb-4 ${highContrast ? 'text-black' : 'text-slate-800'}`}>{t.badges}</h3>
        <div className={`p-4 rounded-[2rem] border ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-slate-100'}`}>
            {badges.map((b, i) => (
            <div key={i} className={`p-4 rounded-2xl mb-3 last:mb-0 flex items-center gap-4 ${highContrast ? 'border-2 border-black' : (b.unlocked ? 'bg-orange-50' : 'bg-slate-50')}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${highContrast ? 'bg-black text-white' : (b.unlocked ? 'bg-orange-100 text-orange-600' : 'bg-slate-200 text-slate-400')}`}>
                {b.unlocked ? <Award size={highContrast ? 28 : 20} /> : <Lock size={highContrast ? 28 : 20} />}
                </div>
                <div className="flex-1">
                <h4 className={`font-bold text-sm ${highContrast ? 'text-black' : 'text-slate-800'}`}>{b.title}</h4>
                <p className={`text-xs ${highContrast ? 'text-black font-medium' : 'text-slate-500'}`}>{b.desc}</p>
                </div>
            </div>
            ))}
        </div>
      </div>

      {/* Vitals Section */}
      <div className="pt-2">
        <div className="flex justify-between items-center mb-4">
          <h3 className={`font-bold ${highContrast ? 'text-black' : 'text-slate-800'}`}>{t.vitals}</h3>
          {role === 'patient' && (
            <button onClick={onLogVital} className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${highContrast ? 'bg-black text-white' : 'text-[#32A88D] bg-emerald-50 hover:bg-emerald-100'}`}>
              + {t.log_vital}
            </button>
          )}
        </div>
        <div className="space-y-3">
          {['Heart Rate', 'Blood Pressure', 'Blood Sugar'].map(type => {
            const latest = vitals.filter(v => v.type === type).sort((a,b) => b.id - a.id)[0];
            return (
              <div key={type} className={`p-4 rounded-3xl border flex items-center justify-between ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-slate-100'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                    highContrast ? 'bg-black' : (type === 'Heart Rate' ? 'bg-rose-500' : type === 'Blood Pressure' ? 'bg-blue-500' : 'bg-amber-500')
                  }`}>
                    {type === 'Heart Rate' ? <Heart size={20} fill="white" /> : <Activity size={20} />}
                  </div>
                  <div>
                    <h4 className={`font-bold text-sm ${highContrast ? 'text-black' : 'text-slate-800'}`}>
                      {type === 'Heart Rate' ? t.heart_rate : type === 'Blood Pressure' ? t.blood_pressure : t.blood_sugar}
                    </h4>
                    <p className={`text-[10px] ${highContrast ? 'text-black font-medium' : 'text-slate-400'}`}>{latest ? t.just_now : 'No data'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`block font-bold text-lg ${highContrast ? 'text-black' : 'text-slate-800'}`}>
                    {latest ? latest.value : '--'}
                  </span>
                  <span className={`text-[10px] uppercase font-bold ${highContrast ? 'text-black' : 'text-slate-400'}`}>
                    {type === 'Heart Rate' ? t.bpm : type === 'Blood Pressure' ? t.mmhg : t.mgdl}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const RefillsTab = ({ meds, onRefill, t, highContrast }) => {
  // Only show meds with low stock (e.g. < 10)
  const lowStockMeds = meds.filter(m => m.stock <= 10);
  const otherMeds = meds.filter(m => m.stock > 10);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
      {lowStockMeds.length > 0 && (
        <section>
          <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 px-1 flex items-center gap-2 ${highContrast ? 'text-black' : 'text-red-500'}`}>
            <AlertCircle size={14}/> {t.low_stock_warning}
          </h3>
          <div className="space-y-3">
            {lowStockMeds.map((med) => (
              <div key={med.id} className={`p-5 rounded-3xl border flex items-center justify-between shadow-sm ${highContrast ? 'bg-white border-4 border-black' : 'bg-red-50 border-red-100'}`}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`font-bold ${highContrast ? 'text-black' : 'text-slate-800'}`}>{med.name}</h4>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm ${highContrast ? 'bg-black text-white' : 'bg-white text-red-500'}`}>{t.critical}</span>
                  </div>
                  <p className={`text-xs font-bold ${highContrast ? 'text-black' : 'text-red-600/80'}`}>{med.stock}/{med.maxStock} {t.pills_remaining}</p>
                </div>
                <button 
                  onClick={() => onRefill(med.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl shadow-sm transition-colors flex items-center gap-2 ${highContrast ? 'bg-black text-white hover:bg-slate-800' : 'bg-white text-red-600 hover:bg-red-100'}`}
                >
                  <PackagePlus size={14} /> {t.refill}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 px-1 ${highContrast ? 'text-black' : 'text-slate-400'}`}>{t.inventory_overview}</h3>
        <div className="space-y-3">
          {otherMeds.length === 0 && lowStockMeds.length === 0 ? (
             <div className="text-center py-8 text-slate-400">{t.no_meds}</div>
          ) : otherMeds.map((med) => (
            <div key={med.id} className={`p-4 rounded-3xl border flex items-center justify-between ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-slate-100'}`}>
              <div>
                <h4 className={`font-bold text-sm ${highContrast ? 'text-black' : 'text-slate-800'}`}>{med.name}</h4>
                <div className={`w-32 rounded-full h-1.5 mt-2 overflow-hidden ${highContrast ? 'bg-slate-200' : 'bg-slate-100'}`}>
                   <div className={`${highContrast ? 'bg-black' : 'bg-[#32A88D]'} h-full rounded-full`} style={{ width: `${(med.stock / med.maxStock) * 100}%` }} />
                </div>
              </div>
              <span className={`text-xs font-bold ${highContrast ? 'text-black' : 'text-slate-400'}`}>{med.stock} {t.left}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const CareTab = ({ appointments, role, t, highContrast, onDelete, onCall }) => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
      <section>
        <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 px-1 ${highContrast ? 'text-black' : 'text-slate-400'}`}>{t.upcoming_appointments}</h3>
        {appointments.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-sm">{t.no_appointments}</div>
        ) : (
          <div className="space-y-3">
            {appointments.map(apt => (
              <div key={apt.id} className={`p-5 rounded-3xl border flex flex-col gap-4 shadow-sm ${highContrast ? 'bg-white border-4 border-black' : 'bg-white border-slate-100'}`}>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${highContrast ? 'bg-black' : 'bg-indigo-500'}`}>
                      <Stethoscope size={24} />
                    </div>
                    <div>
                      <h4 className={`font-bold ${highContrast ? 'text-black' : 'text-slate-800'}`}>{apt.doctor}</h4>
                      <p className={`text-xs ${highContrast ? 'text-black font-medium' : 'text-slate-500'}`}>{apt.specialty}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                     <div className={`px-3 py-1 rounded-lg text-xs font-bold ${highContrast ? 'bg-black text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                        {apt.date}
                     </div>
                     {role === 'caretaker' && (
                       <button onClick={() => onDelete(apt.id)} className={`p-1 text-red-400 hover:bg-red-50 rounded`}>
                          <Trash2 size={16} />
                       </button>
                     )}
                  </div>
                </div>
                <div className={`p-3 rounded-xl flex items-center justify-between ${highContrast ? 'bg-slate-200' : 'bg-slate-50'}`}>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className={highContrast ? 'text-black' : 'text-slate-400'} />
                    <span className={`text-xs font-bold ${highContrast ? 'text-black' : 'text-slate-600'}`}>{apt.time}</span>
                  </div>
                  <span className={`text-xs ${highContrast ? 'text-black font-medium' : 'text-slate-500'}`}>{apt.reason}</span>
                </div>
                <button 
                  onClick={() => onCall(apt.phone || '1234567890')}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${highContrast ? 'bg-white border-2 border-black text-black hover:bg-slate-100' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
                >
                  <PhoneCall size={14} /> {t.call_doctor} {apt.phone && `(${apt.phone})`}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const OnboardingWizard = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    condition: 'General Wellness',
    livesAlone: false,
    sensoryIssues: false,
    fallHistory: false,
    canManageMeds: true,
    forgetfulness: 'Rarely'
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const calculateProfile = () => {
    let score = 0;
    const age = parseInt(formData.age) || 0;
    
    if (age > 75) score += 2;
    if (formData.livesAlone) score += 2;
    if (formData.condition === 'Dementia' || formData.condition === 'Alzheimer’s') score += 5;
    if (formData.forgetfulness === 'Daily') score += 3;
    if (!formData.canManageMeds) score += 3;

    const requiresCaretaker = score >= 5;
    const autoHighContrast = formData.sensoryIssues;
    const autoVoice = formData.sensoryIssues;
    const highFreqReminders = formData.forgetfulness === 'Daily';

    onComplete({
      profile: formData,
      score,
      requiresCaretaker,
      autoConfig: {
        highContrast: autoHighContrast,
        voiceGuidance: autoVoice,
        highFrequency: highFreqReminders
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex flex-col items-center justify-center p-6 animate-in fade-in">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-xl p-8 border border-slate-100">
        <div className="flex gap-2 mb-8">
          {[1,2,3,4].map(i => (
            <div key={i} className={`h-2 flex-1 rounded-full transition-colors ${i <= step ? 'bg-[#32A88D]' : 'bg-slate-200'}`} />
          ))}
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          {step === 1 && "Identity & Basics"}
          {step === 2 && "Medical Profile"}
          {step === 3 && "Risk Assessment"}
          {step === 4 && "Autonomy"}
        </h2>
        <p className="text-slate-500 text-sm mb-6">Step {step} of 4: Let's personalize your care.</p>

        <div className="space-y-4 min-h-[200px]">
          {step === 1 && (
            <div className="space-y-4 animate-in slide-in-from-right duration-300">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Martha Jones" className="w-full bg-slate-50 p-4 rounded-xl outline-none focus:ring-2 focus:ring-[#32A88D]/20" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Age</label>
                <input name="age" type="number" value={formData.age} onChange={handleChange} placeholder="e.g. 72" className="w-full bg-slate-50 p-4 rounded-xl outline-none focus:ring-2 focus:ring-[#32A88D]/20" />
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4 animate-in slide-in-from-right duration-300">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Primary Condition</label>
                <select name="condition" value={formData.condition} onChange={handleChange} className="w-full bg-slate-50 p-4 rounded-xl outline-none focus:ring-2 focus:ring-[#32A88D]/20">
                  <option>General Wellness</option>
                  <option>Hypertension</option>
                  <option>Diabetes</option>
                  <option>Post-Stroke</option>
                  <option>Dementia</option>
                  <option>Alzheimer’s</option>
                </select>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <span className="text-sm font-bold text-slate-700">Lives Alone</span>
                <button onClick={() => setFormData(p => ({...p, livesAlone: !p.livesAlone}))} className={`w-12 h-6 rounded-full relative transition-colors ${formData.livesAlone ? 'bg-orange-500' : 'bg-slate-300'}`}>
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.livesAlone ? 'translate-x-6' : ''}`} />
                </button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4 animate-in slide-in-from-right duration-300">
              <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-700 text-sm">Sensory Difficulty</h4>
                    <p className="text-xs text-slate-400">Trouble reading small text?</p>
                  </div>
                  <button onClick={() => setFormData(p => ({...p, sensoryIssues: !p.sensoryIssues}))} className={`w-12 h-6 rounded-full relative transition-colors ${formData.sensoryIssues ? 'bg-[#32A88D]' : 'bg-slate-300'}`}>
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.sensoryIssues ? 'translate-x-6' : ''}`} />
                  </button>
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-700 text-sm">Physical Risk</h4>
                    <p className="text-xs text-slate-400">Recent falls (last 6mo)?</p>
                  </div>
                  <button onClick={() => setFormData(p => ({...p, fallHistory: !p.fallHistory}))} className={`w-12 h-6 rounded-full relative transition-colors ${formData.fallHistory ? 'bg-orange-500' : 'bg-slate-300'}`}>
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.fallHistory ? 'translate-x-6' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-4 animate-in slide-in-from-right duration-300">
              <div className="p-4 bg-slate-50 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-700 text-sm">Medication Autonomy</h4>
                  <p className="text-xs text-slate-400">Can manage meds without help?</p>
                </div>
                <button onClick={() => setFormData(p => ({...p, canManageMeds: !p.canManageMeds}))} className={`w-12 h-6 rounded-full relative transition-colors ${formData.canManageMeds ? 'bg-[#32A88D]' : 'bg-slate-300'}`}>
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.canManageMeds ? 'translate-x-6' : ''}`} />
                </button>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Forgetfulness Frequency</label>
                <select name="forgetfulness" value={formData.forgetfulness} onChange={handleChange} className="w-full bg-slate-50 p-4 rounded-xl outline-none focus:ring-2 focus:ring-[#32A88D]/20">
                  <option>Rarely</option>
                  <option>Weekly</option>
                  <option>Daily</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-8">
          {step > 1 && (
            <button onClick={prevStep} className="flex-1 py-4 text-slate-500 font-bold bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors">Back</button>
          )}
          <button onClick={step === 4 ? calculateProfile : nextStep} className="flex-[2] py-4 bg-[#32A88D] text-white font-bold rounded-xl shadow-lg hover:bg-[#2a8f78] transition-all flex items-center justify-center gap-2">
            {step === 4 ? "Complete Profile" : "Next"} <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const AuthPage = ({ onLogin, onStartOnboarding, language, setLanguage, t, highContrast }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('patient');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLogin && role === 'patient') {
        onStartOnboarding({ email, role });
    } else {
        onLogin({ email: email || 'user@example.com', role });
    }
  };

  const bgClass = highContrast ? "bg-white border-4 border-black" : "bg-white border border-slate-50";
  const btnClass = highContrast ? "bg-black text-white border-2 border-black hover:bg-slate-800" : "bg-[#32A88D] text-white hover:bg-[#2a8f78]";
  const inputClass = highContrast ? "bg-white border-2 border-black text-black placeholder-slate-600" : "bg-slate-50 border border-slate-100 text-slate-800";

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-6 animate-in fade-in duration-500 relative ${highContrast ? 'bg-white' : 'bg-[#F8FAF9]'}`}>
      <div className="absolute top-6 right-6">
        <LanguageSelector currentLang={language} setLang={setLanguage} t={t} />
      </div>

      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-2xl ${highContrast ? 'bg-black text-white' : 'bg-[#32A88D] text-white shadow-emerald-200'} animate-bounce-slow`}>
            <Heart size={40} fill="currentColor" />
          </div>
          <div>
            <h1 className={`text-3xl font-extrabold tracking-tight ${highContrast ? 'text-black' : 'text-slate-800'}`}>{t.app_name}</h1>
            <p className={`${highContrast ? 'text-slate-900 font-bold' : 'text-slate-500 font-medium'}`}>{t.slogan}</p>
          </div>
        </div>

        <div className={`p-8 rounded-[2.5rem] shadow-xl ${bgClass}`}>
          <div className={`flex p-1.5 rounded-2xl mb-8 ${highContrast ? 'bg-slate-200' : 'bg-slate-100'}`}>
            <button type="button" onClick={() => setIsLogin(true)} className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${isLogin ? (highContrast ? 'bg-black text-white' : 'bg-white text-slate-800 shadow-sm') : 'text-slate-500'}`}>{t.login}</button>
            <button type="button" onClick={() => setIsLogin(false)} className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${!isLogin ? (highContrast ? 'bg-black text-white' : 'bg-white text-slate-800 shadow-sm') : 'text-slate-500'}`}>{t.signup}</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className={`text-xs font-bold uppercase tracking-widest px-1 ${highContrast ? 'text-black' : 'text-slate-400'}`}>{t.iam}</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setRole('patient')} className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${role === 'patient' ? (highContrast ? 'border-black bg-black text-white' : 'border-[#32A88D] bg-emerald-50 text-[#32A88D]') : (highContrast ? 'border-slate-300 text-slate-500' : 'border-slate-100 text-slate-400')}`}>
                  <User size={24} /> <span className="text-xs font-bold">{t.patient}</span>
                </button>
                <button type="button" onClick={() => setRole('caretaker')} className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${role === 'caretaker' ? (highContrast ? 'border-black bg-black text-white' : 'border-[#32A88D] bg-emerald-50 text-[#32A88D]') : (highContrast ? 'border-slate-300 text-slate-500' : 'border-slate-100 text-slate-400')}`}>
                  <Users size={24} /> <span className="text-xs font-bold">{t.caretaker}</span>
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="relative group">
                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${highContrast ? 'text-black' : 'text-slate-300 group-focus-within:text-[#32A88D]'}`} size={18} />
                <input type="email" placeholder={t.email_placeholder} value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full rounded-2xl py-4 pl-12 pr-4 text-sm outline-none transition-all ${inputClass}`} />
              </div>
              <div className="relative group">
                <LockKeyhole className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${highContrast ? 'text-black' : 'text-slate-300 group-focus-within:text-[#32A88D]'}`} size={18} />
                <input type="password" placeholder={t.password_placeholder} className={`w-full rounded-2xl py-4 pl-12 pr-4 text-sm outline-none transition-all ${inputClass}`} />
              </div>
            </div>

            <button type="submit" className={`w-full py-4 rounded-2xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 group ${btnClass}`}>
              {isLogin ? t.signin_btn : t.create_account_btn} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

/** * ==========================================
 * SECTION 5: APP MAIN & TABS
 * ==========================================
 */

export default function App() {
  const [currentUser, setCurrentUser] = useState(null); 
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState('today');
  const [showAdd, setShowAdd] = useState(false);
  const [showVitalsModal, setShowVitalsModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [language, setLanguage] = useState('en');
  const [highContrast, setHighContrast] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [toastType, setToastType] = useState('success');
  const [formType, setFormType] = useState('medication'); 
  const [notificationsAllowed, setNotificationsAllowed] = useState(false);
  
  const [voiceGuidance, setVoiceGuidance] = useState(true);
  const audioRef = useRef(null);
  
  const t = translations[language];

  // Initialize audio for alarms
  useEffect(() => {
    audioRef.current = new Audio(ALARM_SOUND_URL);
  }, []);

  // Request Notification Permissions on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted" && Notification.permission !== "denied") {
        // Notification.requestPermission().then(permission => {
        //     if (permission === "granted") setNotificationsAllowed(true);
        // });
        // NOTE: Browsers often require a user gesture for this. We can trigger it via a button in settings.
    } else if (Notification.permission === "granted") {
        setNotificationsAllowed(true);
    }
  }, []);

  const enableNotifications = () => {
     if (!("Notification" in window)) return;
     Notification.requestPermission().then(permission => {
         if (permission === "granted") {
             setNotificationsAllowed(true);
             showToast("Notifications enabled!");
         }
     });
  };

  // Helper: Show Toast
  const showToast = useCallback((msg, type = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  // Helper: Voice Announcer
  const speak = useCallback(async (text) => {
    if (!voiceGuidance || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = { en: 'en-US', hi: 'hi-IN', mr: 'mr-IN', es: 'es-ES', fr: 'fr-FR', de: 'de-DE' };
    utterance.lang = langMap[language] || 'en-US';
    window.speechSynthesis.speak(utterance);
  }, [voiceGuidance, language]);

  const playAlarm = () => {
      if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(e => console.log("Audio play failed (interaction needed):", e));
      }
  };

  const stopAlarm = () => {
      if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
      }
  };

  // Pre-load voices
  useEffect(() => {
    const loadVoices = () => window.speechSynthesis.getVoices();
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // --- GAMIFICATION STATE ---
  const [streak, setStreak] = useState(29); 
  const [adherence, setAdherence] = useState(92);
  const [badges, setBadges] = useState([
    { id: 1, title: 'First Step', desc: 'Logged first medication', unlocked: true },
    { id: 2, title: 'Week Warrior', desc: '7-day streak', unlocked: true },
    { id: 3, title: 'Consistent Care', desc: '30-day streak', unlocked: false },
    { id: 4, title: 'Health Hero', desc: '100% adherence today', unlocked: false },
  ]);

  // App Data State (Local)
  const [meds, setMeds] = useState([
    { 
      id: 1, 
      name: 'Lisinopril', 
      dosage: '10mg', 
      frequency: 'Once daily', 
      time: '09:00',
      status: 'pending', 
      color: 'bg-red-500', 
      stock: 5, 
      maxStock: 30,
      instructions: 'Take with food to prevent nausea.',
      benefit: 'To manage your blood pressure.'
    },
    { 
      id: 2, 
      name: 'Vitamin D3', 
      dosage: '2000 IU', 
      frequency: 'Once daily', 
      time: '12:00',
      status: 'pending', 
      color: 'bg-orange-400', 
      stock: 25, 
      maxStock: 60,
      instructions: 'Best taken after a fatty meal.',
      benefit: 'Supports bone health and immunity.'
    },
    { 
      id: 3, 
      name: 'Metformin', 
      dosage: '500mg', 
      frequency: 'Twice daily', 
      time: '08:00',
      status: 'completed', 
      color: 'bg-emerald-500', 
      stock: 12, 
      maxStock: 60,
      instructions: 'Do not crush or chew.',
      benefit: 'Controls blood sugar levels.'
    },
  ]);

  const [snoozedMeds, setSnoozedMeds] = useState({}); // Map: { medId: snoozedUntilTimestamp }

  const [appointments, setAppointments] = useState([
    { id: 1, doctor: "Dr. Sarah Smith", specialty: "Cardiologist", date: "Oct 24", time: "10:00 AM", reason: "Regular Checkup", phone: "555-0101" },
    { id: 2, doctor: "Dr. John Doe", specialty: "General Physician", date: "Nov 02", time: "02:30 PM", reason: "Blood Work", phone: "555-0102" }
  ]);

  const [vitals, setVitals] = useState([
    { id: 1, type: 'Heart Rate', value: '72', date: new Date() },
    { id: 2, type: 'Blood Pressure', value: '120/80', date: new Date() },
  ]);

  const [notifications, setNotifications] = useState([]); 
  const [remindedMeds, setRemindedMeds] = useState([]);

  // --- NOTIFICATION FUNCTION (Defined before useEffect) ---
  const sendNotification = useCallback((med) => {
      const title = t.medication_reminder;
      const body = t.reminder_template
          .replace('{med}', med.name)
          .replace('{instr}', med.instructions || '')
          .replace('{ben}', med.benefit || '');
      
      // Native Notification (Works even if tab is in bg)
      if (Notification.permission === "granted") {
          new Notification(title, { body, icon: '/icon.png' });
      }
      
      if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(e => console.log("Audio play failed (interaction needed):", e));
      }
      speak(`${title}. ${body}`);
      
      // Add to internal list for UI display
      setNotifications(prev => [...prev, { id: Date.now(), text: body, medId: med.id }]);
  }, [t, speak]);

  // --- BACKGROUND REMINDER CHECK ---
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentHours = now.getHours().toString().padStart(2, '0');
      const currentMinutes = now.getMinutes().toString().padStart(2, '0');
      const currentTime24 = `${currentHours}:${currentMinutes}`;
      const nowTs = now.getTime();
      
      meds.forEach(med => {
        // Check if snoozed
        if (snoozedMeds[med.id] && nowTs < snoozedMeds[med.id]) return;

        // Reset snoozed state if time passed (simple logic for demo)
        // Check normal time match or if snooze just expired
        const isTimeMatch = med.time === currentTime24;
        const isSnoozeExpired = snoozedMeds[med.id] && nowTs >= snoozedMeds[med.id] && nowTs < snoozedMeds[med.id] + 60000; // Within 1 min of snooze expiry

        if (med.status === 'pending' && (isTimeMatch || isSnoozeExpired)) {
             // Only notify at start of minute to avoid spam, or if snooze triggered
             // We use a simple latch 'remindedMeds' logic to ensure one alert per cycle
             if ((isTimeMatch && now.getSeconds() < 2) || isSnoozeExpired) {
                 // Prevent duplicate triggers in same minute
                 const key = `${med.id}-${currentTime24}`;
                 if (!remindedMeds.includes(key)) {
                    sendNotification(med);
                    setRemindedMeds(prev => [...prev, key]);
                    // Clear snooze if it was set
                    if (snoozedMeds[med.id]) {
                        setSnoozedMeds(prev => {
                            const next = {...prev};
                            delete next[med.id];
                            return next;
                        });
                    }
                 }
             }
        }
      });
    }, 1000); 
    return () => clearInterval(interval);
  }, [meds, snoozedMeds, sendNotification]); // sendNotification is now stable via useCallback

  // --- CORE LOGIC ---
  const checkGamification = (updatedMeds) => {
    const total = updatedMeds.length;
    if (total === 0) return;

    const completed = updatedMeds.filter(m => m.status === 'completed').length;
    const newAdherence = Math.round((completed / total) * 100);
    setAdherence(newAdherence);

    let newBadges = [...badges];
    let badgeUnlocked = false;
    let currentStreak = streak; 

    if (completed > 0 && !newBadges[0].unlocked) {
        newBadges[0].unlocked = true;
        badgeUnlocked = true;
        showToast(`${t.badge_unlocked}: First Step!`, 'unlock');
    }

    if (newAdherence === 100) {
        const potentialStreak = currentStreak + 1;
        if (!newBadges[3].unlocked) {
            newBadges[3].unlocked = true;
            badgeUnlocked = true;
            showToast(`${t.badge_unlocked}: Health Hero!`, 'unlock');
        }
        if (potentialStreak >= 30 && !newBadges[2].unlocked) {
            newBadges[2].unlocked = true;
            badgeUnlocked = true;
            setTimeout(() => showToast(`${t.badge_unlocked}: Consistent Care (30 Days)!`, 'unlock'), 2500);
        }
        setStreak(potentialStreak);
        setTimeout(() => showToast(`${t.streak_updated} ${potentialStreak} Days!`, 'unlock'), 1000);
    }

    if (badgeUnlocked) {
        setBadges(newBadges);
        speak("Congratulations! You unlocked a new badge.");
    }
  };

  const handleMedAction = (id, name, instr = "", ben = "") => {
    if (currentUser.role === 'patient') {
      const updatedMeds = meds.map(m => {
        if (m.id === id) {
          const isTaking = m.status === 'pending';
          const newStatus = isTaking ? 'completed' : 'pending';
          return { ...m, status: newStatus };
        }
        return m;
      });
      
      setMeds(updatedMeds);
      checkGamification(updatedMeds); 
      setNotifications(prev => prev.filter(n => !n.text.includes(name)));
      stopAlarm(); // Stop alarm if action taken
    } else {
      // Manual caretaker remind overrides schedule
      let message = t.reminder_template.replace('{med}', name).replace('{instr}', instr).replace('{ben}', ben);
      setNotifications(prev => [...prev, { id: Date.now(), text: message, medId: id }]);
      speak(message);
      playAlarm();
      showToast(`Reminder sent for ${name}!`);
    }
  };

  const handleRefill = (id) => {
    setMeds(prev => prev.map(m => m.id === id ? { ...m, stock: m.maxStock } : m));
    showToast("Refill ordered and stock reset!");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this medication?")) {
      const updatedMeds = meds.filter(m => m.id !== id);
      setMeds(updatedMeds);
      checkGamification(updatedMeds);
    }
  };

  const handleSnooze = (notifId, minutes) => {
    // Find the notification to get med ID
    const notif = notifications.find(n => n.id === notifId);
    if (notif && notif.medId) {
        const snoozeUntil = new Date().getTime() + (minutes * 60000);
        setSnoozedMeds(prev => ({ ...prev, [notif.medId]: snoozeUntil }));
    }
    
    setNotifications(prev => prev.filter(n => n.id !== notifId));
    stopAlarm();
    showToast(`Snoozed for ${minutes} minutes.`);
  };

  const handleDismiss = (notifId) => {
    setNotifications(prev => prev.filter(n => n.id !== notifId));
    stopAlarm();
  };

  const handleDeleteAppointment = (id) => {
    if (window.confirm("Cancel this appointment?")) {
      setAppointments(prev => prev.filter(a => a.id !== id));
      showToast("Appointment cancelled.");
    }
  };

  const handleCallDoctor = (phone) => {
    window.location.href = `tel:${phone}`;
    showToast(`Calling ${phone}...`);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    if (formType === 'medication') {
      const newMed = {
        id: Date.now(), 
        name: formData.get('name'),
        dosage: formData.get('dosage') || '10mg',
        frequency: formData.get('frequency') || 'Once daily',
        time: formData.get('time') || '08:00',
        instructions: formData.get('instructions') || '',
        benefit: formData.get('benefit') || '',
        status: 'pending',
        color: 'bg-blue-500',
        stock: 30, maxStock: 30
      };
      const updatedMeds = [...meds, newMed];
      setMeds(updatedMeds);
      checkGamification(updatedMeds);
    } else {
      const newAppt = {
        id: Date.now(),
        doctor: formData.get('doctor'),
        specialty: formData.get('specialty') || 'General',
        date: formData.get('date'),
        time: formData.get('time'),
        reason: formData.get('reason') || 'Checkup',
        phone: formData.get('phone') || '555-0000'
      };
      setAppointments(prev => [...prev, newAppt]);
    }
    setShowAdd(false);
  };

  const handleLogVital = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newVital = {
      id: Date.now(),
      type: formData.get('type'),
      value: formData.get('value'),
      date: new Date()
    };
    setVitals(prev => [...prev, newVital]);
    setShowVitalsModal(false);
  };

  const handleVoiceCommand = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const pendingMed = meds.find(m => m.status === 'pending');
      if (pendingMed) {
        handleMedAction(pendingMed.id, pendingMed.name);
        const msg = `${t.voice_command_processed}: "${t.take} ${pendingMed.name}"`;
        speak(msg); 
        showToast(msg);
      } else {
        const msg = "No pending medications found to take.";
        speak(msg);
        showToast(msg);
      }
    }, 2000); 
  };

  const handleSOS = () => {
    showToast(t.emergency_alert);
    speak("Emergency Alert Sent. Help is on the way.");
  };

  // --- ONBOARDING HANDLERS ---
  const handleOnboardingComplete = ({ profile, requiresCaretaker, autoConfig }) => {
    if (autoConfig.highContrast) setHighContrast(true);
    if (autoConfig.voiceGuidance) setVoiceGuidance(true);
    setCurrentUser({
       email: profile.fullName || 'User',
       role: 'patient',
       profile: profile
    });
    if (requiresCaretaker) {
        alert("Based on your profile, we highly recommend connecting a Caretaker account to ensure your safety.");
    }
    setIsOnboarding(false);
  };

  if (isOnboarding) {
      return <OnboardingWizard onComplete={handleOnboardingComplete} />;
  }

  if (!currentUser) {
      return (
        <AuthPage 
            onLogin={setCurrentUser} 
            onStartOnboarding={() => setIsOnboarding(true)}
            language={language} 
            setLanguage={setLanguage} 
            t={t} 
            highContrast={highContrast} 
        />
      );
  }

  const isCaretaker = currentUser.role === 'caretaker';
  const hasNotifications = !isCaretaker && notifications.length > 0;

  return (
    <div className={`min-h-screen p-4 animate-in fade-in slide-in-from-right-2 duration-500 ${highContrast ? 'bg-white' : 'bg-[#F8FAF9] text-slate-800'}`}>
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage(null)} highContrast={highContrast} />

      <header className="max-w-md mx-auto flex justify-between items-center mb-6">
        <div className="flex gap-3 items-center">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${isCaretaker ? (highContrast ? 'bg-black' : 'bg-orange-500') : (highContrast ? 'bg-black' : 'bg-[#32A88D]')}`}>
             {isCaretaker ? <Users size={20} /> : <Heart size={20} fill="white" />}
          </div>
          <div>
            <h1 className={`font-bold ${highContrast ? 'text-black' : ''}`}>{t.app_name}</h1>
            <p className={`text-[10px] uppercase font-bold tracking-wider ${highContrast ? 'text-black' : 'text-slate-400'}`}>{isCaretaker ? t.caretaker_mode : t.patient_mode}</p>
          </div>
        </div>
        <div className="flex gap-2 items-center">
           <button onClick={handleSOS} className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-xs transition-transform active:scale-95 ${highContrast ? 'bg-black text-white border-2 border-white' : 'bg-red-500 text-white shadow-lg shadow-red-200'}`}>
             {t.sos}
           </button>
           <button onClick={() => setShowSettings(true)} className={`relative p-2 rounded-full transition-colors ${highContrast ? 'text-black hover:bg-slate-200' : 'text-slate-400 hover:bg-slate-100'}`}>
             <Bell size={20} />
             {hasNotifications && <span className={`absolute top-2 right-2 w-2 h-2 rounded-full animate-pulse ${highContrast ? 'bg-black border border-white' : 'bg-red-500 border border-white'}`} />}
           </button>
           <button onClick={() => setShowSettings(true)} className={`p-2 rounded-full transition-colors ${highContrast ? 'text-black hover:bg-slate-200' : 'text-slate-400 hover:bg-slate-100'}`}><Settings size={20} /></button>
        </div>
      </header>

      <main className="max-w-md mx-auto">
        {!isCaretaker && (
          <NotificationBanner notifications={notifications} onDismiss={handleDismiss} onSnooze={handleSnooze} t={t} highContrast={highContrast} />
        )}

        <div className={`rounded-[2rem] p-6 mb-6 text-white shadow-xl relative overflow-hidden transition-colors ${highContrast ? 'bg-black' : (isCaretaker ? 'bg-orange-500 shadow-orange-100' : 'bg-[#32A88D] shadow-emerald-50')}`}>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              {isCaretaker ? <AlertCircle size={20} className={highContrast ? 'text-white' : 'text-orange-200'} /> : <Sun size={20} className={highContrast ? 'text-white' : 'text-yellow-300'} />}
              <span className="font-bold opacity-90">{isCaretaker ? t.patient_status : t.good_morning}</span>
            </div>
            <h2 className="font-bold text-lg mb-4">
              {isCaretaker ? t.patient_great : t.great_progress}
            </h2>
            <ProgressBar current={meds.filter(m => m.status === 'completed').length} total={meds.length} label={isCaretaker ? t.patient_adherence : t.todays_progress} highContrast={highContrast} />
          </div>
        </div>

        <div className={`p-1 rounded-2xl flex mb-6 ${highContrast ? 'bg-white border-2 border-black' : 'bg-slate-100'}`}>
          <TabButton active={activeTab === 'today'} onClick={() => setActiveTab('today')} highContrast={highContrast}>{isCaretaker ? t.overview : t.today}</TabButton>
          <TabButton active={activeTab === 'progress'} onClick={() => setActiveTab('progress')} highContrast={highContrast}>{t.progress}</TabButton>
          <TabButton active={activeTab === 'refills'} onClick={() => setActiveTab('refills')} highContrast={highContrast}>{t.refills}</TabButton>
          <TabButton active={activeTab === 'care'} onClick={() => setActiveTab('care')} highContrast={highContrast}>{t.care}</TabButton>
        </div>

        {activeTab === 'today' && (
          <MedListTab 
            meds={meds} 
            onToggle={handleMedAction} 
            onDelete={handleDelete}
            role={currentUser.role} 
            remindedMeds={remindedMeds}
            t={t}
            highContrast={highContrast}
            onVoice={handleVoiceCommand}
            isListening={isListening}
          />
        )}
        {activeTab === 'progress' && (
          <ProgressTab 
            role={currentUser.role} 
            t={t} 
            vitals={vitals}
            onLogVital={() => setShowVitalsModal(true)}
            highContrast={highContrast}
            adherence={adherence}
            streak={streak}
            userPercentage={adherence}
            badges={badges} 
          />
        )}
        {activeTab === 'refills' && (
           <RefillsTab meds={meds} onRefill={handleRefill} t={t} highContrast={highContrast} />
        )}
        {activeTab === 'care' && (
          <CareTab 
            appointments={appointments} 
            role={currentUser.role} 
            t={t} 
            highContrast={highContrast} 
            onDelete={handleDeleteAppointment}
            onCall={handleCallDoctor}
          />
        )}
      </main>

      <button onClick={() => setShowAdd(true)} className={`fixed bottom-6 right-6 w-14 h-14 text-white rounded-2xl shadow-lg flex items-center justify-center active:scale-95 transition-transform ${highContrast ? 'bg-black border-2 border-white' : (isCaretaker ? 'bg-orange-500 shadow-orange-200' : 'bg-[#32A88D] shadow-emerald-200')}`}>
        <Plus size={32} />
      </button>

      {/* Unified Add Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title={formType === 'medication' ? t.add_medication : t.book_appointment} highContrast={highContrast}>
        <div className="flex bg-slate-100 p-1 rounded-xl mb-4">
          <button onClick={() => setFormType('medication')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${formType === 'medication' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>Medication</button>
          <button onClick={() => setFormType('appointment')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${formType === 'appointment' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>Appointment</button>
        </div>

        <form onSubmit={handleAddSubmit} className="space-y-4">
           {formType === 'medication' ? (
             <>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.med_name}</label>
                      <input name="name" placeholder="e.g. Aspirin" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
                    </div>
                    <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.dosage}</label>
                      <input name="dosage" placeholder="e.g. 100mg" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.frequency}</label>
                      <input name="frequency" placeholder="e.g. Daily" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} />
                    </div>
                    <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.time}</label>
                      <input name="time" type="time" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
                    </div>
                </div>
                
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase flex items-center gap-1 ${highContrast ? 'text-black' : 'text-slate-500'}`}><Utensils size={12}/> {t.instructions}</label>
                  <input name="instructions" placeholder={t.instructions_placeholder} className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} />
                </div>
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase flex items-center gap-1 ${highContrast ? 'text-black' : 'text-slate-500'}`}><Shield size={12}/> {t.benefit}</label>
                  <input name="benefit" placeholder={t.benefit_placeholder} className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} />
                </div>
             </>
           ) : (
             <>
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.doctor}</label>
                  <input name="doctor" placeholder="e.g. Dr. Smith" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.date}</label>
                      <input name="date" placeholder="e.g. Oct 24" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
                   </div>
                   <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.time}</label>
                      <input name="time" placeholder="e.g. 10:00 AM" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
                   </div>
                </div>
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.reason}</label>
                  <input name="reason" placeholder="e.g. Checkup" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} />
                </div>
                <div className="space-y-1">
                  <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.phone_number}</label>
                  <input name="phone" placeholder="e.g. 555-0199" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
                </div>
             </>
           )}

           <button type="submit" className={`w-full py-4 font-bold rounded-xl mt-2 shadow-lg active:scale-95 transition-all ${highContrast ? 'bg-black text-white border-2 border-transparent hover:bg-slate-800' : (isCaretaker ? 'bg-orange-500 text-white shadow-orange-200' : 'bg-[#32A88D] text-white shadow-emerald-200')}`}>
             {formType === 'medication' ? t.save_medication : t.save_appointment}
           </button>
        </form>
      </Modal>

      {/* Settings Modal */}
      <Modal isOpen={showSettings} onClose={() => setShowSettings(false)} title={t.settings} highContrast={highContrast}>
        <div className="space-y-3">
          <div className={`p-4 rounded-2xl ${highContrast ? 'bg-white border-2 border-black' : 'bg-slate-50'}`}>
             <h4 className={`font-bold text-sm mb-2 ${highContrast ? 'text-black' : 'text-slate-700'}`}>{t.account_info}</h4>
             <p className={`text-xs mb-1 ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.logged_in_as}: <span className="font-bold">{currentUser.email}</span></p>
             <p className={`text-xs ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.role}: <span className="font-bold capitalize">{currentUser.role}</span></p>
          </div>
          
          {/* Notification Permission Button */}
          { !notificationsAllowed && (
             <button onClick={enableNotifications} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-colors ${highContrast ? 'bg-white border-2 border-black hover:bg-slate-100' : 'bg-indigo-50 hover:bg-indigo-100'}`}>
               <div className="flex items-center gap-3">
                 <Bell size={20} className={highContrast ? 'text-black' : 'text-indigo-500'} />
                 <span className={`text-sm font-bold ${highContrast ? 'text-black' : 'text-indigo-700'}`}>{t.enable_notifications}</span>
               </div>
               <div className="w-2 h-2 bg-red-500 rounded-full" />
             </button>
          )}

          <div className={`flex items-center justify-between p-4 rounded-2xl ${highContrast ? 'bg-white border-2 border-black' : 'bg-slate-50'}`}>
            <div className="flex items-center gap-3">
              <Eye size={20} className={highContrast ? 'text-black' : 'text-slate-500'} />
              <span className={`text-sm font-bold ${highContrast ? 'text-black' : 'text-slate-700'}`}>{t.high_contrast}</span>
            </div>
            <button 
              onClick={() => setHighContrast(!highContrast)}
              className={`w-12 h-6 rounded-full relative transition-colors ${highContrast ? 'bg-black' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${highContrast ? 'translate-x-6' : ''}`} />
            </button>
          </div>

          <div className={`flex items-center justify-between p-4 rounded-2xl ${highContrast ? 'bg-white border-2 border-black' : 'bg-slate-50'}`}>
            <div className="flex items-center gap-3">
              <Volume2 size={20} className={highContrast ? 'text-black' : 'text-slate-500'} />
              <div className="flex flex-col">
                <span className={`text-sm font-bold ${highContrast ? 'text-black' : 'text-slate-700'}`}>{t.voice_guidance}</span>
                <span className={`text-[10px] ${highContrast ? 'text-black' : 'text-slate-400'}`}>{t.voice_guidance_desc}</span>
              </div>
            </div>
            <button 
              onClick={() => setVoiceGuidance(!voiceGuidance)}
              className={`w-12 h-6 rounded-full relative transition-colors ${voiceGuidance ? (highContrast ? 'bg-black' : 'bg-[#32A88D]') : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${voiceGuidance ? 'translate-x-6' : ''}`} />
            </button>
          </div>

          <div className={`p-4 rounded-2xl ${highContrast ? 'bg-white border-2 border-black' : 'bg-slate-50'}`}>
            <h4 className={`font-bold text-sm mb-3 ${highContrast ? 'text-black' : 'text-slate-700'}`}>{t.language}</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(translations).map((lang) => (
                <button 
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold transition-all border ${
                    language === lang 
                      ? (highContrast ? 'bg-black text-white border-black' : 'bg-[#32A88D] text-white border-[#32A88D]')
                      : (highContrast ? 'bg-white text-black border-black hover:bg-slate-100' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300')
                  }`}
                >
                  {lang === 'en' && 'English'}
                  {lang === 'hi' && 'हिंदी'}
                  {lang === 'mr' && 'मराठी'}
                  {lang === 'es' && 'Español'}
                  {lang === 'fr' && 'Français'}
                  {lang === 'de' && 'Deutsch'}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => { setCurrentUser(null); setShowSettings(false); setIsOnboarding(false); }} className={`w-full py-3 font-bold rounded-2xl border transition-colors ${highContrast ? 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50' : 'text-red-500 bg-red-50 border-red-100 hover:bg-red-100'}`}>{t.sign_out}</button>
        </div>
      </Modal>
      
      <Modal isOpen={showVitalsModal} onClose={() => setShowVitalsModal(false)} title={t.log_vital} highContrast={highContrast}>
        <form onSubmit={handleLogVital} className="space-y-4">
           <div className="space-y-1">
             <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.vitals}</label>
             <select name="type" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`}>
               <option value="Heart Rate">{t.heart_rate}</option>
               <option value="Blood Pressure">{t.blood_pressure}</option>
               <option value="Blood Sugar">{t.blood_sugar}</option>
             </select>
           </div>
           <div className="space-y-1">
             <label className={`text-xs font-bold uppercase ${highContrast ? 'text-black' : 'text-slate-500'}`}>{t.value}</label>
             <input name="value" placeholder="e.g. 80 or 120/80" className={`w-full p-3 rounded-xl outline-none focus:ring-2 transition-all ${highContrast ? 'border-2 border-black bg-white focus:ring-black' : 'bg-slate-50 focus:ring-[#32A88D]/20'}`} required />
           </div>
           <button type="submit" className={`w-full py-4 font-bold rounded-xl mt-2 shadow-lg active:scale-95 transition-all ${highContrast ? 'bg-black text-white' : 'bg-[#32A88D] text-white'}`}>
             {t.save_log}
           </button>
        </form>
      </Modal>
    </div>
  );
}