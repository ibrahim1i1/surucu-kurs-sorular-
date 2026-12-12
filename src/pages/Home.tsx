import { Link } from 'react-router-dom';

const lessonList = [
    { id: 1, title: 'الدرس الأول' },
    { id: 2, title: 'الدرس الثاني' },
    { id: 3, title: 'الدرس الثالث' },
    { id: 4, title: 'الدرس الرابع' },
    { id: 5, title: 'الدرس الخامس' },
    { id: 6, title: 'الدرس السادس' },
    { id: 7, title: 'الدرس السابع' },
];

export default function Home() {
    return (
        <div dir="rtl" className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
            <h1 className="text-2xl font-bold mb-6">اختر الدرس</h1>

            <div className="w-full max-w-md space-y-3">
                {lessonList.map((lesson) => (
                    <Link
                        key={lesson.id}
                        to={`/lesson/${lesson.id}`} // يأخذنا لرابط الدرس مثلاً /lesson/1
                        className="block w-full p-4 bg-white hover:bg-blue-50 border rounded-xl shadow-sm text-center font-bold text-lg"
                    >
                        {lesson.title}
                    </Link>
                ))}
            </div>
            <h2 className='text-center font-extrabold'>تم تطوير الموقع  من طرف المطور ابراهيم السيد</h2>

        </div>
    );
}