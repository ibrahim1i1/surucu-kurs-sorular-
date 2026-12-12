import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allLessons } from '../data/allLessons';

export default function QuizPage() {
  const { id } = useParams();
  const questions = allLessons[Number(id)] || [];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0); // 1. عداد الإجابات الصحيحة
  const [isFinished, setIsFinished] = useState<boolean>(false); // 2. هل انتهى الاختبار؟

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

    // إذا كانت الإجابة صحيحة نزيد العداد بـ 1
    if (index === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedIndex(null);
    } else {
      // إذا كنا في آخر سؤال، نُنهي الاختبار ونعرض النتيجة
      setIsFinished(true);
    }
  };

  // دالة إعادة الاختبار من البداية
  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setIsFinished(false);
  };

  // 3. شاشة النتيجة النهائية (تظهر عند انتهاء كل الأسئلة)
  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    const isPassed = percentage >= 70; // درجة النجاح في امتحان القيادة 70

    return (
      <div dir="rtl" className="min-h-screen bg-gray-100 p-4 flex justify-center items-center">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow text-center space-y-5">
          <h2 className="text-2xl font-bold text-gray-800">انتهى الاختبار!</h2>

          {/* النتيجة من 100 */}
          <div className={`text-5xl font-extrabold ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
            {percentage} / 100
          </div>

          <p className="text-gray-600 text-lg">
            أجبت بشكل صحيح على <span className="font-bold">{score}</span> من أصل{' '}
            <span className="font-bold">{questions.length}</span> سؤال
          </p>

          <p className={`font-bold text-lg ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
            {isPassed ? '🎉 مبروك! ناجح' : 'حاول مرة أخرى للتدرب أكثر'}
          </p>

          <div className="space-y-2 pt-2">
            <button
              onClick={handleRestart}
              className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg"
            >
              إعادة الاختبار
            </button>
            <Link
              to="/"
              className="block w-full p-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded-lg"
            >
              العودة لقائمة الدروس
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 p-4 flex justify-center items-start">
      <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow space-y-4">
        <Link to="/" className="text-sm text-blue-600 hover:underline">
          ← الرجوع لقائمة الدروس
        </Link>

        <p className="text-sm text-gray-500">
          الدرس {id} — السؤال {currentIndex + 1} من {questions.length}
        </p>

        {currentQuestion.video && (
          <video
            key={currentQuestion.video}
            src={currentQuestion.video}
            controls
            muted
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
          <h2 className="text-xl font-bold text-gray-800 whitespace-pre-line">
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

        {/* يتغير نص الزر تلقائياً في آخر سؤال إلى "عرض النتيجة" */}
        {isAnswered && (
          <button
            onClick={handleNext}
            className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg"
          >
            {currentIndex < questions.length - 1 ? 'السؤال التالي' : 'عرض النتيجة'}
          </button>
        )}
      </div>
    
    </div>
  );
}