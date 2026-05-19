import { User } from '@/types/user';
import { ArrowUpDown, ArrowDown, ArrowUp, Mail, Phone, MapPin, Building } from 'lucide-react';
import { memo } from 'react';
import { motion } from 'framer-motion';

interface UsersTableProps {
  users: User[];
  isLoading: boolean;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSort: (column: string) => void;
  onUserClick: (user: User) => void;
}

function UsersTable({ 
  users, 
  isLoading, 
  sortBy, 
  sortOrder, 
  onSort, 
  onUserClick 
}: UsersTableProps) {
  
  const renderSortIcon = (column: string) => {
    if (sortBy !== column) return <ArrowUpDown size={14} className="text-slate-300 ml-1" />;
    return sortOrder === 'asc' ? 
      <ArrowUp size={14} className="text-blue-500 ml-1" /> : 
      <ArrowDown size={14} className="text-blue-500 ml-1" />;
  };

  if (isLoading && users.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-white rounded-t-xl border border-b-0 border-slate-200">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Загрузка данных...</p>
        </div>
      </div>
    );
  }

  if (!isLoading && users.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-white rounded-t-xl border border-b-0 border-slate-200">
        <div className="flex flex-col items-center gap-2 text-slate-500">
          <div className="bg-slate-100 p-4 rounded-full mb-2">
            <Mail size={32} className="text-slate-400" />
          </div>
          <p className="text-lg font-medium text-slate-700">Пользователи не найдены</p>
          <p className="text-sm">Попробуйте изменить параметры поиска</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-t-xl border border-b-0 border-slate-200 shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-600">
            <th className="p-4 pl-6 font-semibold w-1/4">
              <button className="flex items-center hover:text-blue-600 transition-colors" onClick={() => onSort('firstName')}>
                Пользователь {renderSortIcon('firstName')}
              </button>
            </th>
            <th className="p-4 font-semibold w-1/12">
              <button className="flex items-center hover:text-blue-600 transition-colors" onClick={() => onSort('age')}>
                Возраст {renderSortIcon('age')}
              </button>
            </th>
            <th className="p-4 font-semibold w-1/4">Контакты</th>
            <th className="p-4 font-semibold w-1/4">Компания</th>
            <th className="p-4 font-semibold w-1/12 text-center">Роль</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map((user, index) => (
            <motion.tr 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02, duration: 0.15 }} // Оптимизирована задержка анимации (быстрее)
              key={user.id} 
              onClick={() => onUserClick(user)}
              className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
            >
              <td className="p-4 pl-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src={user.image} 
                      alt={user.firstName} 
                      className="w-10 h-10 rounded-full object-cover bg-slate-100 border border-slate-200"
                      loading="lazy"
                    />
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 group-hover:text-blue-700 transition-colors">
                      {user.firstName} {user.lastName}
                    </div>
                    <div className="text-xs text-slate-500">@{user.username}</div>
                  </div>
                </div>
              </td>
              <td className="p-4">
                <div className="text-slate-700">{user.age} лет</div>
                <div className="text-xs text-slate-500 capitalize">{user.gender}</div>
              </td>
              <td className="p-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-sm text-slate-600">
                    <Mail size={14} className="text-slate-400" />
                    <span className="truncate max-w-[180px]">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Phone size={14} className="text-slate-400" />
                    <span>{user.phone}</span>
                  </div>
                </div>
              </td>
              <td className="p-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-sm text-slate-600 font-medium">
                    <Building size={14} className="text-blue-400" />
                    <span className="truncate max-w-[180px]">{user.company.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={14} className="text-slate-400" />
                    <span className="truncate max-w-[180px]">{user.company.title}</span>
                  </div>
                </div>
              </td>
              <td className="p-4 text-center">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                  user.role === 'admin' 
                    ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}>
                  {user.role === 'admin' ? 'Админ' : 'Юзер'}
                </span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default memo(UsersTable);