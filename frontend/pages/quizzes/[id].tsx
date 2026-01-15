import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { quizApi, Quiz, QuestionType } from '../../services/api';

export default function QuizDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchQuiz = useCallback(
    async (quizId: string) => {
      try {
        setLoading(true);
        const data = await quizApi.getById(quizId);
        setQuiz(data);
      } catch (error) {
        console.error('Error fetching quiz:', error);
        alert('Failed to load quiz. Please try again.');
        router.push('/quizzes');
      } finally {
        setLoading(false);
      }
    },
    [router],
  );

  useEffect(() => {
    if (id && typeof id === 'string') {
      fetchQuiz(id);
    }
  }, [id, fetchQuiz]);

  const renderQuestion = (question: any, index: number) => {
    return (
      <div
        key={question.id || index}
        className="border border-gray-200 rounded-lg p-6 mb-4 bg-gray-50"
      >
        <div className="mb-4">
          <span className="text-sm font-medium text-gray-500">Question {index + 1}</span>
          <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">
            {question.type}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{question.text}</h3>

        {question.type === QuestionType.BOOLEAN && (
          <div className="space-y-2">
            <div className="flex items-center">
              <div
                className={`w-4 h-4 rounded-full border-2 mr-2 ${
                  question.correctAnswer === 'true'
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-300'
                }`}
              />
              <span className={question.correctAnswer === 'true' ? 'font-semibold' : ''}>True</span>
              {question.correctAnswer === 'true' && (
                <span className="ml-2 text-green-600 text-sm">✓ Correct</span>
              )}
            </div>
            <div className="flex items-center">
              <div
                className={`w-4 h-4 rounded-full border-2 mr-2 ${
                  question.correctAnswer === 'false'
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-300'
                }`}
              />
              <span className={question.correctAnswer === 'false' ? 'font-semibold' : ''}>
                False
              </span>
              {question.correctAnswer === 'false' && (
                <span className="ml-2 text-green-600 text-sm">✓ Correct</span>
              )}
            </div>
          </div>
        )}

        {question.type === QuestionType.INPUT && (
          <div>
            <p className="text-sm text-gray-600 mb-2">Correct Answer:</p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-gray-800 font-medium">{question.correctAnswer}</p>
            </div>
          </div>
        )}

        {question.type === QuestionType.CHECKBOX && (
          <div>
            <p className="text-sm text-gray-600 mb-2">Options:</p>
            <div className="space-y-2">
              {question.options?.map((option: string, optIndex: number) => {
                const correctIndices = question.correctAnswer
                  .split(',')
                  .map((i: string) => parseInt(i.trim()))
                  .filter((i: number) => !isNaN(i));
                const isCorrect = correctIndices.includes(optIndex);

                return (
                  <div
                    key={optIndex}
                    className={`flex items-center p-3 rounded-lg border ${
                      isCorrect ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border-2 mr-3 ${
                        isCorrect ? 'bg-green-500 border-green-500' : 'border-gray-300'
                      }`}
                    />
                    <span className={isCorrect ? 'font-semibold text-gray-800' : 'text-gray-700'}>
                      {option}
                    </span>
                    {isCorrect && (
                      <span className="ml-auto text-green-600 text-sm font-medium">✓ Correct</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading quiz...</p>
      </div>
    );
  }

  if (!quiz) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <Link
            href="/quizzes"
            className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block"
          >
            ← Back to All Quizzes
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{quiz.title}</h1>
          <p className="text-gray-600">
            {quiz.questions?.length || 0} question{quiz.questions?.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          {quiz.questions && quiz.questions.length > 0 ? (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Questions</h2>
              {quiz.questions.map((question, index) => renderQuestion(question, index))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No questions in this quiz.</p>
          )}
        </div>
      </div>
    </div>
  );
}
