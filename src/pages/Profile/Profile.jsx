import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, Star, Clock, Heart, MapPin, 
  CreditCard, Gift, HelpCircle, LogOut, 
  ChevronRight, ArrowLeft, ShieldCheck, 
  Bell, Info, Phone, Mail, MessageSquare,
  Coffee, Banknote, Globe, CreditCard as CardIcon,
  ToggleRight, Lock, Eye, Trash2
} from 'lucide-react';
import Navbar from '../../components/Navbar/Navbar';

const FAQS = [
  { q: "What are the delivery timings?", a: "We deliver from 7:00 AM to 11:00 PM every day." },
  { q: "How to track my order?", a: "Go to 'Order History' and click on your active order to see real-time tracking." },
  { q: "Do you offer vegan milk options?", a: "Yes! We offer Almond, Oat, and Soy milk for all our lattes and cappuccinos." }
];

const ProfileItem = ({ icon: Icon, label, onClick, color = "text-gray-400" }) => (
  <motion.div 
    whileHover={{ x: 8, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="bg-[#1c1611] p-4 rounded-3xl flex items-center justify-between border border-white/5 cursor-pointer transition-all mb-3"
  >
    <div className="flex items-center gap-4">
      <div className="p-2.5 bg-[#2a241e] rounded-2xl">
        <Icon size={20} className={color} />
      </div>
      <span className="text-white text-sm font-semibold">{label}</span>
    </div>
    <ChevronRight size={18} className="text-gray-600" />
  </motion.div>
);

const Profile = () => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  const handleLogout = () => {
    setShowLogoutModal(false);
    setTimeout(() => setShowSuccessModal(true), 300);
    setTimeout(() => setShowSuccessModal(false), 3500);
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'address':
        return (
          <div className="space-y-4">
            <div className="bg-[#2a241e] p-6 rounded-[32px] border border-[#c67c4e]/30 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[#c67c4e]/20 rounded-xl">
                  <Coffee size={20} className="text-[#c67c4e]" />
                </div>
                <h3 className="text-white font-bold">Brew Haven Flagship Store</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                123 Coffee Lane, Indiranagar,<br />
                Near Metro Pillar 45, Bengaluru,<br />
                Karnataka 560038
              </p>
              <div className="mt-6 flex gap-3">
                <button className="flex-1 py-3 bg-[#c67c4e] text-white rounded-xl text-xs font-bold">Get Directions</button>
                <button className="flex-1 py-3 bg-white/5 text-white rounded-xl text-xs font-bold border border-white/10">Call Store</button>
              </div>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="space-y-3">
            {[
              { icon: Banknote, label: "Cash on Delivery", desc: "Pay when your coffee arrives" },
              { icon: Globe, label: "Net Banking", desc: "SBI, HDFC, ICICI & more" },
              { icon: CardIcon, label: "Credit / Debit Cards", desc: "Visa, Mastercard, RuPay" },
              { icon: Coffee, label: "Brew Wallet", desc: "Balance: ₹450.00" }
            ].map((method, i) => (
              <div key={i} className="bg-[#2a241e] p-5 rounded-3xl border border-white/5 flex items-center gap-4 cursor-pointer hover:border-[#c67c4e]/50 transition-colors">
                <div className="p-3 bg-[#1c1611] rounded-2xl text-[#c67c4e]">
                  <method.icon size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{method.label}</p>
                  <p className="text-gray-500 text-[10px]">{method.desc}</p>
                </div>
                <ChevronRight size={16} className="ml-auto text-gray-700" />
              </div>
            ))}
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest ml-2">Preferences</h3>
              {[
                { icon: Bell, label: "Push Notifications", value: true },
                { icon: Info, label: "Email Newsletter", value: false },
                { icon: MapPin, label: "Location Access", value: true }
              ].map((s, i) => (
                <div key={i} className="bg-[#2a241e] p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <s.icon size={18} className="text-gray-400" />
                    <span className="text-white text-sm">{s.label}</span>
                  </div>
                  <ToggleRight size={24} className={s.value ? "text-[#c67c4e]" : "text-gray-700"} />
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest ml-2">Security</h3>
              <ProfileItem icon={Lock} label="Change Password" />
              <ProfileItem icon={Eye} label="Privacy Policy" />
              <ProfileItem icon={Trash2} label="Delete Account" color="text-red-400" />
            </div>
          </div>
        );

      case 'support':
        return (
          <>
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="bg-[#2a241e] p-4 rounded-3xl border border-white/5 text-center">
                <Phone size={24} className="text-[#c67c4e] mx-auto mb-2" />
                <p className="text-white text-xs font-bold">Call Us</p>
                <p className="text-gray-500 text-[10px] mt-1">+91 1800-2345-00</p>
              </div>
              <div className="bg-[#2a241e] p-4 rounded-3xl border border-white/5 text-center">
                <Mail size={24} className="text-[#c67c4e] mx-auto mb-2" />
                <p className="text-white text-xs font-bold">Email Support</p>
                <p className="text-gray-500 text-[10px] mt-1">help@brewhaven.in</p>
              </div>
            </div>
            <h3 className="text-white font-bold mb-4 ml-2">Frequently Asked Questions</h3>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <div key={i} className="bg-[#2a241e] p-4 rounded-2xl border border-white/5">
                  <p className="text-[#c67c4e] text-xs font-bold mb-1">{faq.q}</p>
                  <p className="text-gray-400 text-[11px] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 bg-[#c67c4e] text-white rounded-2xl font-bold flex items-center justify-center gap-2">
              <MessageSquare size={18} />
              Start Live Chat
            </button>
          </>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center mt-20 opacity-30">
            <Info size={48} className="text-[#c67c4e] mb-4" />
            <p className="font-bold text-white">No data available</p>
          </div>
        );
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-4 relative min-h-full">
      <Navbar title="Profile" rightIcon={Bell} />

      <div className="mt-6 glass-card p-6 rounded-[40px] border border-white/10 flex items-center gap-5 relative overflow-hidden">
        <div className="relative">
          <img 
            src="https://i.pinimg.com/736x/88/8e/f3/888ef3a5bb0c156566311421711aea0b.jpg" 
            className="w-20 h-20 rounded-full border-4 border-[#c67c4e]/30 p-1 object-cover" 
            alt="Profile"
          />
          <div className="absolute bottom-0 right-0 bg-[#c67c4e] p-1.5 rounded-full border-2 border-[#1c1611]">
            <ShieldCheck size={12} className="text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Syed Kousar Fatima</h2>
          <p className="text-[#c67c4e] text-xs font-bold uppercase tracking-wider">Premium Member</p>
        </div>
      </div>

      <div className="mt-8">
        <ProfileItem icon={Clock} label="Order History" onClick={() => setActiveSection('history')} />
        <ProfileItem icon={Heart} label="Favorite Items" onClick={() => setActiveSection('favorites')} />
        <ProfileItem icon={MapPin} label="My Addresses" onClick={() => setActiveSection('address')} />
        <ProfileItem icon={CreditCard} label="Payment Methods" onClick={() => setActiveSection('payment')} />
        <ProfileItem icon={Settings} label="Settings" onClick={() => setActiveSection('settings')} />
        <ProfileItem icon={HelpCircle} label="Help & Support" onClick={() => setActiveSection('support')} />

        <motion.button 
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowLogoutModal(true)}
          className="w-full mt-6 py-4 rounded-[24px] flex items-center justify-center gap-3 text-red-400 font-bold bg-red-400/5 border border-red-400/10"
        >
          <LogOut size={20} />
          Logout Account
        </motion.button>
      </div>

      <AnimatePresence>
        {activeSection && (
          <motion.div 
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            className="absolute inset-0 bg-[#1c1611] z-[60] p-6 overflow-y-auto scrollbar-hide"
          >
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveSection(null)} className="p-2.5 bg-[#2a241e] rounded-2xl">
                <ArrowLeft size={20} className="text-white" />
              </button>
              <h2 className="text-xl font-bold text-white capitalize">{activeSection.replace('-', ' ')}</h2>
            </div>
            {renderSectionContent()}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-10">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowLogoutModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} className="relative w-full max-w-[350px] bg-[#1c1611] rounded-[40px] p-8 border border-white/10 shadow-2xl">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-red-400/10 rounded-full flex items-center justify-center mb-4">
                  <LogOut size={28} className="text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Logout</h3>
                <p className="text-gray-400 text-sm mb-8">Are you sure you want to exit?</p>
                <div className="flex flex-col w-full gap-3">
                  <button onClick={handleLogout} className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold">Yes, Logout</button>
                  <button onClick={() => setShowLogoutModal(false)} className="w-full py-4 bg-[#2a241e] text-white rounded-2xl font-bold border border-white/5">Cancel</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#0c0a09] backdrop-blur-md" />
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}
              className="relative bg-[#1c1611] rounded-[45px] p-10 border border-[#c67c4e]/30 shadow-[0_0_50px_rgba(198,124,78,0.2)] text-center w-full max-w-[320px]"
            >
              <motion.div animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }} transition={{ duration: 3, repeat: Infinity }} className="w-24 h-24 bg-[#c67c4e]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#c67c4e]/20">
                <Coffee size={48} className="text-[#c67c4e]" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-3">See you soon!</h3>
              <p className="text-gray-400 text-sm leading-relaxed">You have been logged out successfully. We'll have your favorite brew ready for your next visit!</p>
              <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 3 }} className="h-1 bg-[#c67c4e] rounded-full mt-8 opacity-50" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Profile;
