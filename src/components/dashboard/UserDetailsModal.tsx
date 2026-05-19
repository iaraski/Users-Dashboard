import { User } from '@/types/user';
import { X, Mail, Phone, MapPin, Building, CreditCard, Droplets, Bitcoin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface UserDetailsModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

export default function UserDetailsModal({ user, isOpen, onClose }: UserDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'company' | 'finance'>('general');

  // Prevent background scrolling
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose} 
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden relative z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header Area */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 sm:p-8 relative text-white">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-md"
            >
              <X size={20} />
            </button>
            
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 mt-4">
              <div className="relative">
                <img 
                  src={user.image} 
                  alt={user.firstName} 
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white/20 shadow-lg bg-slate-100 object-cover"
                />
              </div>
              <div className="text-center sm:text-left flex-1">
                <h3 className="text-2xl sm:text-3xl font-bold">{user.firstName} {user.lastName}</h3>
                <p className="text-blue-100 mt-1 font-medium">@{user.username}</p>
                <div className="flex items-center justify-center sm:justify-start gap-4 mt-3">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-md">
                    {user.role === 'admin' ? 'Администратор' : 'Пользователь'}
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-md capitalize">
                    {user.gender}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 px-6 pt-4 gap-6 bg-slate-50">
            {[
              { id: 'general', label: 'Основное' },
              { id: 'company', label: 'Компания' },
              { id: 'finance', label: 'Финансы' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 px-1 font-medium text-sm transition-colors border-b-2 ${
                  activeTab === tab.id 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
              >
                {activeTab === 'general' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Контакты</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 text-slate-700">
                            <Mail size={18} className="text-slate-400" />
                            <span className="break-all">{user.email}</span>
                          </div>
                          <div className="flex items-center gap-3 text-slate-700">
                            <Phone size={18} className="text-slate-400" />
                            <span>{user.phone}</span>
                          </div>
                          <div className="flex items-start gap-3 text-slate-700">
                            <MapPin size={18} className="text-slate-400 mt-1 shrink-0" />
                            <span>{user.address.address}, {user.address.city}, {user.address.stateCode} {user.address.postalCode}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Физические данные</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <div className="text-xs text-slate-500 mb-1">Возраст</div>
                            <div className="font-semibold text-slate-800">{user.age} лет</div>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <div className="text-xs text-slate-500 mb-1">Дата рождения</div>
                            <div className="font-semibold text-slate-800">{user.birthDate}</div>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center justify-between">
                            <div>
                              <div className="text-xs text-slate-500 mb-1">Группа крови</div>
                              <div className="font-semibold text-slate-800">{user.bloodGroup}</div>
                            </div>
                            <Droplets size={20} className="text-red-400" />
                          </div>
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <div className="text-xs text-slate-500 mb-1">Рост / Вес</div>
                            <div className="font-semibold text-slate-800">{user.height} см / {user.weight} кг</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'company' && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <Building size={20} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-slate-800">{user.company.name}</h4>
                        <p className="text-slate-500 text-sm">{user.company.department}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-xl border border-slate-100">
                      <div>
                        <div className="text-sm text-slate-500 mb-1">Должность</div>
                        <div className="font-medium text-slate-800">{user.company.title}</div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-500 mb-1">Университет</div>
                        <div className="font-medium text-slate-800">{user.university}</div>
                      </div>
                      <div className="sm:col-span-2">
                        <div className="text-sm text-slate-500 mb-1">Адрес компании</div>
                        <div className="font-medium text-slate-800">{user.company.address.address}, {user.company.address.city}, {user.company.address.state}</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'finance' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 text-white shadow-md relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <CreditCard size={64} />
                      </div>
                      <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">Банковская карта</h4>
                      <div className="font-mono text-xl tracking-widest mb-4">
                        {user.bank.cardNumber.match(/.{1,4}/g)?.join(' ')}
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="text-xs text-slate-400 mb-1">Тип карты</div>
                          <div className="font-medium">{user.bank.cardType}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-slate-400 mb-1">Действует до</div>
                          <div className="font-medium">{user.bank.cardExpire}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Bitcoin size={20} className="text-orange-500" />
                        <h4 className="text-slate-700 font-semibold">Крипто-кошелек</h4>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Монета / Сеть</div>
                          <div className="font-medium text-slate-800">{user.crypto.coin} • {user.crypto.network}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Адрес кошелька</div>
                          <div className="font-mono text-sm text-slate-600 break-all bg-white p-2 border border-slate-200 rounded-md">
                            {user.crypto.wallet}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
