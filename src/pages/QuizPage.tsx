import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allLessons } from '../data/allLessons';

export default function QuizPage() {
    // 1. نقرأ رقم الدرس من الرابط (مثلاً 1 أو 2)
    const { id } = useParams();
    const questions = allLessons[Number(id)] || [];

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    // إذا كان الدرس ما زال فارغاً بدون أسئلة
    if (questions.length === 0) {
        return (
            <div dir="rtl" className="p-6 text-center space-y-4">
                <p className="text-lg">لا توجد أسئلة في هذا الدرس حالياً.</p>
                <Link to="/" className="text-blue-600 underline">العودة للدروس</Link>
            </div>
        );
    }

    const currentQuestion = questions[currentIndex];
    const isAnswered = selectedIndex !== null;

    const handleSelect = (index: number) => {
        if (isAnswered) return;
        setSelectedIndex(index);
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedIndex(null);
        }
    };

    return (
        <div dir="rtl" className="min-h-screen bg-gray-100 p-4 flex justify-center items-start">
            <div>
                <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow space-y-4 mb-5">

                    {/* زر الرجوع للقائمة الرئيسية */}
                    <Link to="/" className="text-sm text-blue-600 hover:underline">
                        ← الرجوع لقائمة الدروس
                    </Link>

                    <p className="text-sm text-gray-500">
                        الدرس {id} — السؤال {currentIndex + 1} من {questions.length}
                    </p>

                    {currentQuestion.video && (
                        <video
                            key={currentQuestion.video} // مهم جداً: يجبر المتصفح على تحديث الفيديو عند الانتقال للسؤال التالي
                            src={currentQuestion.video}
                            controls
                            className="w-full max-h-64 rounded border bg-black"
                        />
                    )}

                    {currentQuestion.image && (
                        <img
                            src={currentQuestion.image}
                            alt="صورة السؤال"
                            className="w-full max-h-64 object-contain rounded border"
                        />
                    )}

                    {currentQuestion.question && (
                        <h2 className="text-xl font-bold text-gray-800">
                            {currentQuestion.question}
                        </h2>
                    )}

                    <div className="space-y-2">
                        {currentQuestion.options.map((option, index) => {
                            let buttonColor = 'bg-gray-50 border-gray-300 hover:bg-gray-100';

                            if (isAnswered) {
                                if (index === currentQuestion.correctIndex) {
                                    buttonColor = 'bg-green-600 text-white border-green-700';
                                } else if (index === selectedIndex) {
                                    buttonColor = 'bg-red-600 text-white border-red-700';
                                }
                            }

                            return (
                                <button
                                    key={index}
                                    onClick={() => handleSelect(index)}
                                    disabled={isAnswered}
                                    className={`block w-full p-3 border rounded-lg text-right font-medium transition ${buttonColor}`}
                                >
                                    {option}
                                </button>
                            );
                        })}
                    </div>

                    {isAnswered && currentIndex < questions.length - 1 && (
                        <button
                            onClick={handleNext}
                            className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg"
                        >
                            السؤال التالي
                        </button>
                    )}
                </div>

                <h2 className='text-center font-extrabold'>تم تطوير الموقع  من طرف المطور ابراهيم السيد</h2>
            </div>
        </div>
    );
}