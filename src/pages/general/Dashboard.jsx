import StatCards from '../../components/cards/StatCards'
import { User, Book, Users, GraduationCap, Landmark, BookOpen, LineChart  } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { get_Users } from '../../services/userApi'

const Dashboard = () => {
  
  const query = useQuery({
    queryKey: ['users'],
    queryFn: get_Users
  })
  
  // console.log(query)
  const data = query?.data?.data
  // console.log(data)
  const totalUser = data?.total;
  const totalLecturers = data?.users.filter(u => u.role === 'lecturer').length;
  const totalStudents = data?.users.filter(u => u.role === 'student').length;
  const totalAspirant = data?.users.filter(u => u.role === 'aspirant').length;
  const totalInactive = data?.users.filter(u => u.active === false).length;

  const users = data?.users || []
  console.log(data)

  const stats = [
    { title: 'Total Users', icon: <User color='green' />, number: totalUser, text: 'text-red-700', color: 'bg-blue-50' },
    { title: 'Total Lecturers', icon: <Users color='green' />, number: totalLecturers, text: 'text-blue-700', color: 'bg-blue-50' },
    { title: 'Total Students', icon: <Users color='green' />, number: totalStudents, text: 'text-blue-700', color: 'bg-blue-50' },
    { title: 'Total Aspirants', icon: <Users color='green' />, number: totalAspirant, text: 'text-blue-700', color: 'bg-blue-50' },
    { title: 'Inactive Users', icon: <Users color='green' />, number: totalInactive, text: 'text-rose-700', color: 'bg-blue-50' },
    { title: 'Total Courses', icon: <Book color='green' />, number: 10, text: 'text-green-700', color: 'bg-blue-50' },
    { title: 'Total Units', icon: <GraduationCap color='blue' />, number: 10, text: 'text-yellow-700', color: 'bg-blue-50' },
    { title: 'Total Faculties', icon: <BookOpen color='indigo' />, number: 10, text: 'text-indigo-800', color: 'bg-indigo-50' },
    { title: 'Total Departments', icon: <Landmark color='orange' />, number: 10, text: 'text-orange-500', color: 'bg-orange-50' }
  ]
  return (
    <div>
    <div className='bg-omni-light dark:bg-omni-navy flex justify-center'>
      {/*stat cards */}
      <div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center gap-2 py-5'>
        {stats.map((stat, index) => (
          <StatCards key={index} title={stat.title} icon={stat.icon} number={stat.number} text={stat.text} color={stat.color} />
        ))}
      </div>
      </div>
    </div>

      <div>
        {
          users.map((user, index) => (

            <div key={index}>
              <p className=''>{user?.first_name} {user?.last_name} {user?.role}</p>
            </div>
          )
          )
        }
      </div>
    </div>
  )
}

export default Dashboard