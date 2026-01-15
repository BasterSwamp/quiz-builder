import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { quizApi, QuestionType, Question } from '../services/api';

export default function CreateQuiz() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState<Question[]>([
    {
      text: '',
      type: QuestionType.BOOLEAN,
      correctAnswer: '',
    },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        text: '',
        type: QuestionType.BOOLEAN,
        correctAnswer: '',
      },
    ]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };

    // Reset options and correctAnswer when type changes
    if (field === 'type') {
      updated[index].options = value === QuestionType.CHECKBOX ? [''] : undefined;
      updated[index].correctAnswer = '';
    }

    setQuestions(updated);
  };

  const addOption = (questionIndex: number) => {
    const updated = [...questions];
    if (!updated[questionIndex].options) {
      updated[questionIndex].options = [''];
    } else {
      updated[questionIndex].options = [...updated[questionIndex].options, ''];
    }
    setQuestions(updated);
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const updated = [...questions];
    if (updated[questionIndex].options) {
      updated[questionIndex].options[optionIndex] = value;
      setQuestions(updated);
    }
  };

  const removeOption = (questionIndex: number, optionIndex: number) => {
    const updated = [...questions];
    if (updated[questionIndex].options) {
      updated[questionIndex].options = updated[questionIndex].options.filter(
        (_, i) => i !== optionIndex,
      );
      setQuestions(updated);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form
      if (!title.trim()) {
        alert('Please enter a quiz title');
        setIsSubmitting(false);
        return;
      }

      if (questions.length === 0) {
        alert('Please add at least one question');
        setIsSubmitting(false);
        return;
      }

      // Validate each question
      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        if (!q.text.trim()) {
          alert(`Question ${i + 1}: Please enter question text`);
          setIsSubmitting(false);
          return;
        }

        if (!q.correctAnswer.trim()) {
          alert(`Question ${i + 1}: Please provide a correct answer`);
          setIsSubmitting(false);
          return;
        }

        if (q.type === QuestionType.CHECKBOX) {
          if (!q.options || q.options.length < 2) {
            alert(`Question ${i + 1}: Please add at least 2 options for checkbox questions`);
            setIsSubmitting(false);
            return;
          }
          if (q.options.some((opt) => !opt.trim())) {
            alert(`Question ${i + 1}: Please fill in all options`);
            setIsSubmitting(false);
            return;
          }
        }
      }

      const quizData = {
        title: title.trim(),
        questions: questions.map((q) => {
          const questionData: any = {
            text: q.text.trim(),
            type: q.type,
            correctAnswer: q.correctAnswer.trim(),
          };
          // Only include options for CHECKBOX type
          if (q.type === QuestionType.CHECKBOX && q.options) {
            questionData.options = q.options;
          }
          return questionData;
        }),
      };

      await quizApi.create(quizData);

      router.push('/quizzes');
    } catch (error: any) {
      console.error('Error creating quiz:', error);
      let errorMessage = 'Failed to create quiz. Please try again.';

      if (error.response?.data) {
        const errorData = error.response.data;
        if (errorData.message) {
          if (Array.isArray(errorData.message)) {
            errorMessage = `Validation errors:\n${errorData.message.join('\n')}`;
          } else {
            errorMessage = errorData.message;
          }
        }
      }

      alert(errorMessage);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-800">Create New Quiz</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Quiz Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
              placeholder="Enter quiz title"
              required
            />
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Questions</h2>
              <button
                type="button"
                onClick={addQuestion}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition duration-200"
              >
                + Add Question
              </button>
            </div>

            {questions.map((question, qIndex) => (
              <div key={qIndex} className="border border-gray-200 rounded-lg p-4 mb-4 bg-gray-50">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-medium text-gray-700">Question {qIndex + 1}</h3>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(qIndex)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Question Text
                  </label>
                  <input
                    type="text"
                    value={question.text}
                    onChange={(e) => updateQuestion(qIndex, 'text', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                    placeholder="Enter your question"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Question Type
                  </label>
                  <select
                    value={question.type}
                    onChange={(e) => updateQuestion(qIndex, 'type', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  >
                    <option value={QuestionType.BOOLEAN}>True/False</option>
                    <option value={QuestionType.INPUT}>Text Input</option>
                    <option value={QuestionType.CHECKBOX}>Multiple Choice (Checkbox)</option>
                  </select>
                </div>

                {question.type === QuestionType.BOOLEAN && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Correct Answer
                    </label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name={`correctAnswer-${qIndex}`}
                          value="true"
                          checked={question.correctAnswer === 'true'}
                          onChange={(e) => updateQuestion(qIndex, 'correctAnswer', e.target.value)}
                          className="mr-2 text-black"
                          required
                        />
                        True
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name={`correctAnswer-${qIndex}`}
                          value="false"
                          checked={question.correctAnswer === 'false'}
                          onChange={(e) => updateQuestion(qIndex, 'correctAnswer', e.target.value)}
                          className="mr-2 text-black"
                          required
                        />
                        False
                      </label>
                    </div>
                  </div>
                )}

                {question.type === QuestionType.INPUT && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Correct Answer
                    </label>
                    <input
                      type="text"
                      value={question.correctAnswer}
                      onChange={(e) => updateQuestion(qIndex, 'correctAnswer', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter the correct answer"
                      required
                    />
                  </div>
                )}

                {question.type === QuestionType.CHECKBOX && (
                  <>
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-700">Options</label>
                        <button
                          type="button"
                          onClick={() => addOption(qIndex)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          + Add Option
                        </button>
                      </div>
                      {question.options?.map((option, optIndex) => (
                        <div key={optIndex} className="flex items-center mb-2">
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mr-2"
                            placeholder={`Option ${optIndex + 1}`}
                            required
                          />
                          {question.options && question.options.length > 2 && (
                            <button
                              type="button"
                              onClick={() => removeOption(qIndex, optIndex)}
                              className="text-red-600 hover:text-red-800"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correct Answer (comma-separated indices, e.g., 0,2)
                      </label>
                      <input
                        type="text"
                        value={question.correctAnswer}
                        onChange={(e) => updateQuestion(qIndex, 'correctAnswer', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0,2 (for first and third options)"
                        required
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Enter comma-separated indices (0-based) of correct options
                      </p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              {isSubmitting ? 'Creating...' : 'Create Quiz'}
            </button>
            <Link
              href="/quizzes"
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-200 text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
