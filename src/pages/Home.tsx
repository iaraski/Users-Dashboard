import { getUsers } from '@/api/users';
import Pagination from '@/components/dashboard/Pagination';
import UserDetailsModal from '@/components/dashboard/UserDetailsModal';
import UsersFilters from '@/components/dashboard/UsersFilters';
import UsersTable from '@/components/dashboard/UsersTable';
import { User } from '@/types/user';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useCallback, useMemo, useState } from 'react';

export default function Home() {
  const [skip, setSkip] = useState(0);
  const [limit] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const { data, isLoading, isError, error, isPlaceholderData } = useQuery({
    queryKey: ['users', skip, limit, searchQuery, sortBy, sortOrder],
    queryFn: () => getUsers(skip, limit, searchQuery, sortBy, sortOrder),
    placeholderData: keepPreviousData, // Оптимизация: не скрывать старые данные при загрузке новых (пагинация без морганий)
  });

  // Мемоизация коллбэков для предотвращения лишних ререндеров дочерних компонентов
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setSkip(0); // Сбрасываем на первую страницу при новом поиске
  }, []);

  const handleSort = useCallback(
    (column: string) => {
      setSortOrder((prev) => (sortBy === column && prev === 'asc' ? 'desc' : 'asc'));
      setSortBy(column);
    },
    [sortBy],
  );

  const handlePageChange = useCallback((newSkip: number) => {
    setSkip(newSkip);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Мемоизация списка пользователей
  const usersList = useMemo(() => data?.users || [], [data?.users]);
  const totalUsers = useMemo(() => data?.total || 0, [data?.total]);

  return (
    <div className='animate-in fade-in duration-500'>
      <div className='mb-8'>
        <h2 className='text-2xl font-bold text-slate-800'>Список пользователей</h2>
        <p className='text-slate-500 mt-1'>
          Управление и просмотр информации о пользователях системы.
        </p>
      </div>

      <UsersFilters
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        totalUsers={totalUsers}
      />

      {isError ? (
        <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-3'>
          <div className='font-semibold'>Ошибка загрузки:</div>
          <div>{error instanceof Error ? error.message : 'Неизвестная ошибка'}</div>
        </div>
      ) : (
        <div
          className={`rounded-xl shadow-sm border border-slate-200 bg-white transition-opacity duration-200 ${isPlaceholderData ? 'opacity-70' : 'opacity-100'}`}
        >
          <UsersTable
            users={usersList}
            isLoading={isLoading && !isPlaceholderData}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onUserClick={setSelectedUser}
          />
          <Pagination
            skip={skip}
            limit={limit}
            total={totalUsers}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}
