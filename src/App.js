// // // // // // import React, { useState } from 'react';
// // // // // // import { Upload, CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';
// // // // // // import * as pdfjsLib from 'pdfjs-dist';

// // // // // // // Configure PDF.js worker
// // // // // // pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// // // // // // const App = () => {
// // // // // //   const [questions, setQuestions] = useState([]);
// // // // // //   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
// // // // // //   const [selectedAnswers, setSelectedAnswers] = useState({});
// // // // // //   const [showResults, setShowResults] = useState(false);
// // // // // //   const [isLoading, setIsLoading] = useState(false);
// // // // // //   const [quizStarted, setQuizStarted] = useState(false);

// // // // // //   const parsePDFContent = async (file) => {
// // // // // //     setIsLoading(true);
// // // // // //     try {
// // // // // //       const arrayBuffer = await file.arrayBuffer();
// // // // // //       const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
// // // // // //       let fullText = '';
// // // // // //       for (let i = 1; i <= pdf.numPages; i++) {
// // // // // //         const page = await pdf.getPage(i);
// // // // // //         const textContent = await page.getTextContent();
// // // // // //         const pageText = textContent.items.map(item => item.str).join(' ');
// // // // // //         fullText += pageText + '\n';
// // // // // //       }
      
// // // // // //       return parseQuestionsFromText(fullText);
// // // // // //     } catch (error) {
// // // // // //       console.error('Error parsing PDF:', error);
// // // // // //       alert('Error parsing PDF. Please ensure the file is a valid PDF with MCQ questions.');
// // // // // //       return [];
// // // // // //     } finally {
// // // // // //       setIsLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const parseQuestionsFromText = (text) => {
// // // // // //     const parsedQuestions = [];
    
// // // // // //     // Pattern to match question numbers like "49.", "50.", etc.
// // // // // //     const questionPattern = /(\d+)\.\s*(.+?)(?=\d+\.\s*|$)/gs;
// // // // // //     const matches = [...text.matchAll(questionPattern)];
    
// // // // // //     matches.forEach(match => {
// // // // // //       const questionBlock = match[2];
      
// // // // // //       // Extract question text (everything before options)
// // // // // //       const optionPattern = /([a-d])\)\s*(.+?)(?=[a-d]\)|Answer:|$)/gi;
// // // // // //       const options = [...questionBlock.matchAll(optionPattern)];
      
// // // // // //       if (options.length >= 4) {
// // // // // //         // Get question text (before first option)
// // // // // //         const questionText = questionBlock.split(/[a-d]\)/i)[0].trim();
        
// // // // // //         // Extract options
// // // // // //         const optionsObj = {};
// // // // // //         options.forEach(opt => {
// // // // // //           const letter = opt[1].toLowerCase();
// // // // // //           optionsObj[letter] = opt[2].trim();
// // // // // //         });
        
// // // // // //         // Extract answer
// // // // // //         const answerMatch = questionBlock.match(/Answer:\s*([a-d])\)/i);
// // // // // //         const correctAnswer = answerMatch ? answerMatch[1].toLowerCase() : null;
        
// // // // // //         if (questionText && Object.keys(optionsObj).length === 4 && correctAnswer) {
// // // // // //           parsedQuestions.push({
// // // // // //             id: match[1],
// // // // // //             question: questionText,
// // // // // //             options: optionsObj,
// // // // // //             correctAnswer: correctAnswer
// // // // // //           });
// // // // // //         }
// // // // // //       }
// // // // // //     });
    
// // // // // //     return parsedQuestions;
// // // // // //   };

// // // // // //   const handleFileUpload = async (event) => {
// // // // // //     const file = event.target.files[0];
// // // // // //     if (!file) return;
    
// // // // // //     if (file.type !== 'application/pdf') {
// // // // // //       alert('Please upload a PDF file');
// // // // // //       return;
// // // // // //     }
    
// // // // // //     const parsedQuestions = await parsePDFContent(file);
    
// // // // // //     if (parsedQuestions.length > 0) {
// // // // // //       setQuestions(parsedQuestions);
// // // // // //       setCurrentQuestionIndex(0);
// // // // // //       setSelectedAnswers({});
// // // // // //       setShowResults(false);
// // // // // //       setQuizStarted(false);
// // // // // //     } else {
// // // // // //       alert('No valid MCQ questions found in the PDF. Please check the format.');
// // // // // //     }
// // // // // //   };

// // // // // //   const handleAnswerSelect = (option) => {
// // // // // //     if (showResults) return;
    
// // // // // //     const currentQuestion = questions[currentQuestionIndex];
// // // // // //     const isCorrect = option === currentQuestion.correctAnswer;
    
// // // // // //     setSelectedAnswers(prev => ({
// // // // // //       ...prev,
// // // // // //       [currentQuestionIndex]: {
// // // // // //         selected: option,
// // // // // //         correct: currentQuestion.correctAnswer,
// // // // // //         isCorrect: isCorrect
// // // // // //       }
// // // // // //     }));
// // // // // //   };

// // // // // //   const handleNext = () => {
// // // // // //     if (currentQuestionIndex < questions.length - 1) {
// // // // // //       setCurrentQuestionIndex(prev => prev + 1);
// // // // // //     } else {
// // // // // //       setShowResults(true);
// // // // // //     }
// // // // // //   };

// // // // // //   const handlePrevious = () => {
// // // // // //     if (currentQuestionIndex > 0) {
// // // // // //       setCurrentQuestionIndex(prev => prev - 1);
// // // // // //     }
// // // // // //   };

// // // // // //   const calculateResults = () => {
// // // // // //     const total = questions.length;
// // // // // //     const answered = Object.keys(selectedAnswers).length;
// // // // // //     const correct = Object.values(selectedAnswers).filter(a => a.isCorrect).length;
// // // // // //     const wrong = answered - correct;
// // // // // //     const unanswered = total - answered;
// // // // // //     const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
    
// // // // // //     return { total, answered, correct, wrong, unanswered, percentage };
// // // // // //   };

// // // // // //   const resetQuiz = () => {
// // // // // //     setCurrentQuestionIndex(0);
// // // // // //     setSelectedAnswers({});
// // // // // //     setShowResults(false);
// // // // // //     setQuizStarted(false);
// // // // // //   };

// // // // // //   const startQuiz = () => {
// // // // // //     setQuizStarted(true);
// // // // // //   };

// // // // // //   if (questions.length === 0) {
// // // // // //     return (
// // // // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
// // // // // //         <div className="max-w-2xl mx-auto">
// // // // // //           <div className="bg-white rounded-2xl shadow-xl p-8">
// // // // // //             <div className="text-center mb-8">
// // // // // //               <h1 className="text-4xl font-bold text-gray-800 mb-2">MCQ Quiz App</h1>
// // // // // //               <p className="text-gray-600">Upload a PDF file containing MCQ questions to start</p>
// // // // // //             </div>
            
// // // // // //             <div className="border-4 border-dashed border-indigo-200 rounded-xl p-12 text-center hover:border-indigo-400 transition-colors">
// // // // // //               <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
// // // // // //               <label htmlFor="pdf-upload" className="cursor-pointer">
// // // // // //                 <span className="text-lg font-semibold text-indigo-600 hover:text-indigo-700">
// // // // // //                   {isLoading ? 'Processing PDF...' : 'Click to upload PDF'}
// // // // // //                 </span>
// // // // // //                 <input
// // // // // //                   id="pdf-upload"
// // // // // //                   type="file"
// // // // // //                   accept=".pdf"
// // // // // //                   onChange={handleFileUpload}
// // // // // //                   className="hidden"
// // // // // //                   disabled={isLoading}
// // // // // //                 />
// // // // // //               </label>
// // // // // //               <p className="text-sm text-gray-500 mt-2">PDF files only</p>
// // // // // //             </div>
            
// // // // // //             <div className="mt-8 p-4 bg-blue-50 rounded-lg">
// // // // // //               <h3 className="font-semibold text-gray-700 mb-2">Expected PDF Format:</h3>
// // // // // //               <ul className="text-sm text-gray-600 space-y-1">
// // // // // //                 <li>• Questions numbered (e.g., "49.", "50.")</li>
// // // // // //                 <li>• Four options labeled a), b), c), d)</li>
// // // // // //                 <li>• Answer specified as "Answer: a)" format</li>
// // // // // //               </ul>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     );
// // // // // //   }

// // // // // //   if (!quizStarted) {
// // // // // //     return (
// // // // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
// // // // // //         <div className="max-w-2xl mx-auto">
// // // // // //           <div className="bg-white rounded-2xl shadow-xl p-8">
// // // // // //             <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">Quiz Ready!</h1>
// // // // // //             <div className="text-center mb-8">
// // // // // //               <p className="text-xl text-gray-600 mb-4">
// // // // // //                 {questions.length} questions loaded successfully
// // // // // //               </p>
// // // // // //               <button
// // // // // //                 onClick={startQuiz}
// // // // // //                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors"
// // // // // //               >
// // // // // //                 Start Quiz
// // // // // //               </button>
// // // // // //             </div>
// // // // // //             <button
// // // // // //               onClick={() => setQuestions([])}
// // // // // //               className="w-full text-gray-600 hover:text-gray-800 font-medium"
// // // // // //             >
// // // // // //               Upload Different PDF
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     );
// // // // // //   }

// // // // // //   if (showResults) {
// // // // // //     const results = calculateResults();
    
// // // // // //     return (
// // // // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
// // // // // //         <div className="max-w-4xl mx-auto">
// // // // // //           <div className="bg-white rounded-2xl shadow-xl p-8">
// // // // // //             <div className="text-center mb-8">
// // // // // //               <Award className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
// // // // // //               <h1 className="text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
// // // // // //               <p className="text-2xl text-indigo-600 font-bold">Score: {results.correct}/{results.total}</p>
// // // // // //               <p className="text-xl text-gray-600 mt-2">{results.percentage}%</p>
// // // // // //             </div>
            
// // // // // //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
// // // // // //               <div className="bg-green-50 p-4 rounded-lg text-center">
// // // // // //                 <p className="text-3xl font-bold text-green-600">{results.correct}</p>
// // // // // //                 <p className="text-sm text-gray-600">Correct</p>
// // // // // //               </div>
// // // // // //               <div className="bg-red-50 p-4 rounded-lg text-center">
// // // // // //                 <p className="text-3xl font-bold text-red-600">{results.wrong}</p>
// // // // // //                 <p className="text-sm text-gray-600">Wrong</p>
// // // // // //               </div>
// // // // // //               <div className="bg-gray-50 p-4 rounded-lg text-center">
// // // // // //                 <p className="text-3xl font-bold text-gray-600">{results.unanswered}</p>
// // // // // //                 <p className="text-sm text-gray-600">Unanswered</p>
// // // // // //               </div>
// // // // // //               <div className="bg-blue-50 p-4 rounded-lg text-center">
// // // // // //                 <p className="text-3xl font-bold text-blue-600">{results.total}</p>
// // // // // //                 <p className="text-sm text-gray-600">Total</p>
// // // // // //               </div>
// // // // // //             </div>
            
// // // // // //             <div className="space-y-4 max-h-96 overflow-y-auto mb-6">
// // // // // //               {questions.map((q, idx) => {
// // // // // //                 const answer = selectedAnswers[idx];
// // // // // //                 return (
// // // // // //                   <div key={idx} className="border rounded-lg p-4">
// // // // // //                     <div className="flex items-start gap-2 mb-2">
// // // // // //                       {answer?.isCorrect ? (
// // // // // //                         <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
// // // // // //                       ) : answer ? (
// // // // // //                         <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
// // // // // //                       ) : (
// // // // // //                         <div className="w-6 h-6 flex-shrink-0 mt-1" />
// // // // // //                       )}
// // // // // //                       <div className="flex-1">
// // // // // //                         <p className="font-semibold text-gray-800">Q{q.id}. {q.question}</p>
// // // // // //                         {answer && (
// // // // // //                           <div className="mt-2 text-sm">
// // // // // //                             <p className="text-gray-600">
// // // // // //                               Your answer: <span className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
// // // // // //                                 {answer.selected.toUpperCase()}) {q.options[answer.selected]}
// // // // // //                               </span>
// // // // // //                             </p>
// // // // // //                             {!answer.isCorrect && (
// // // // // //                               <p className="text-gray-600">
// // // // // //                                 Correct answer: <span className="text-green-600 font-medium">
// // // // // //                                   {answer.correct.toUpperCase()}) {q.options[answer.correct]}
// // // // // //                                 </span>
// // // // // //                               </p>
// // // // // //                             )}
// // // // // //                           </div>
// // // // // //                         )}
// // // // // //                         {!answer && (
// // // // // //                           <p className="text-gray-500 text-sm mt-2">Not answered</p>
// // // // // //                         )}
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   </div>
// // // // // //                 );
// // // // // //               })}
// // // // // //             </div>
            
// // // // // //             <div className="flex gap-4">
// // // // // //               <button
// // // // // //                 onClick={resetQuiz}
// // // // // //                 className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// // // // // //               >
// // // // // //                 <RotateCcw className="w-5 h-5" />
// // // // // //                 Retake Quiz
// // // // // //               </button>
// // // // // //               <button
// // // // // //                 onClick={() => setQuestions([])}
// // // // // //                 className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
// // // // // //               >
// // // // // //                 Upload New PDF
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     );
// // // // // //   }

// // // // // //   const currentQuestion = questions[currentQuestionIndex];
// // // // // //   const currentAnswer = selectedAnswers[currentQuestionIndex];

// // // // // //   return (
// // // // // //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
// // // // // //       <div className="max-w-3xl mx-auto">
// // // // // //         <div className="bg-white rounded-2xl shadow-xl p-8">
// // // // // //           <div className="flex justify-between items-center mb-6">
// // // // // //             <span className="text-sm font-medium text-gray-600">
// // // // // //               Question {currentQuestionIndex + 1} of {questions.length}
// // // // // //             </span>
// // // // // //             <span className="text-sm font-medium text-indigo-600">
// // // // // //               Score: {Object.values(selectedAnswers).filter(a => a.isCorrect).length}/{questions.length}
// // // // // //             </span>
// // // // // //           </div>
          
// // // // // //           <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
// // // // // //             <div
// // // // // //               className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
// // // // // //               style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
// // // // // //             />
// // // // // //           </div>
          
// // // // // //           <h2 className="text-2xl font-bold text-gray-800 mb-6">
// // // // // //             Q{currentQuestion.id}. {currentQuestion.question}
// // // // // //           </h2>
          
// // // // // //           <div className="space-y-3 mb-8">
// // // // // //             {Object.entries(currentQuestion.options).map(([key, value]) => {
// // // // // //               const isSelected = currentAnswer?.selected === key;
// // // // // //               const isCorrect = currentAnswer?.correct === key;
// // // // // //               const showCorrect = currentAnswer && isCorrect;
// // // // // //               const showWrong = currentAnswer && isSelected && !currentAnswer.isCorrect;
              
// // // // // //               return (
// // // // // //                 <button
// // // // // //                   key={key}
// // // // // //                   onClick={() => handleAnswerSelect(key)}
// // // // // //                   disabled={currentAnswer}
// // // // // //                   className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
// // // // // //                     showCorrect
// // // // // //                       ? 'bg-green-50 border-green-500'
// // // // // //                       : showWrong
// // // // // //                       ? 'bg-red-50 border-red-500'
// // // // // //                       : isSelected
// // // // // //                       ? 'bg-indigo-50 border-indigo-500'
// // // // // //                       : 'bg-white border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
// // // // // //                   } ${currentAnswer ? 'cursor-not-allowed' : 'cursor-pointer'}`}
// // // // // //                 >
// // // // // //                   <div className="flex items-center gap-3">
// // // // // //                     <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
// // // // // //                       showCorrect
// // // // // //                         ? 'bg-green-500 text-white'
// // // // // //                         : showWrong
// // // // // //                         ? 'bg-red-500 text-white'
// // // // // //                         : isSelected
// // // // // //                         ? 'bg-indigo-500 text-white'
// // // // // //                         : 'bg-gray-200 text-gray-700'
// // // // // //                     }`}>
// // // // // //                       {key.toUpperCase()}
// // // // // //                     </span>
// // // // // //                     <span className="flex-1 text-gray-800">{value}</span>
// // // // // //                     {showCorrect && <CheckCircle className="w-6 h-6 text-green-500" />}
// // // // // //                     {showWrong && <XCircle className="w-6 h-6 text-red-500" />}
// // // // // //                   </div>
// // // // // //                 </button>
// // // // // //               );
// // // // // //             })}
// // // // // //           </div>
          
// // // // // //           <div className="flex gap-4">
// // // // // //             <button
// // // // // //               onClick={handlePrevious}
// // // // // //               disabled={currentQuestionIndex === 0}
// // // // // //               className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-medium rounded-lg transition-colors"
// // // // // //             >
// // // // // //               Previous
// // // // // //             </button>
// // // // // //             <button
// // // // // //               onClick={handleNext}
// // // // // //               disabled={!currentAnswer}
// // // // // //               className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition-colors"
// // // // // //             >
// // // // // //               {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default App;



// // // // // import React, { useState, useRef } from 'react';
// // // // // import { Upload, CheckCircle, XCircle, Award, RotateCcw, BookOpen, Clock, BarChart3, Download } from 'lucide-react';
// // // // // import * as pdfjsLib from 'pdfjs-dist';

// // // // // // Configure PDF.js worker
// // // // // pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// // // // // const App = () => {
// // // // //   const [questions, setQuestions] = useState([]);
// // // // //   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
// // // // //   const [selectedAnswers, setSelectedAnswers] = useState({});
// // // // //   const [showResults, setShowResults] = useState(false);
// // // // //   const [isLoading, setIsLoading] = useState(false);
// // // // //   const [quizStarted, setQuizStarted] = useState(false);
// // // // //   const [quizTime, setQuizTime] = useState(0);
// // // // //   const [timerActive, setTimerActive] = useState(false);
// // // // //   const fileInputRef = useRef(null);
// // // // //   const timerRef = useRef(null);

// // // // //   // Enhanced PDF parsing with better pattern matching
// // // // //   const parsePDFContent = async (file) => {
// // // // //     setIsLoading(true);
// // // // //     try {
// // // // //       const arrayBuffer = await file.arrayBuffer();
// // // // //       const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
// // // // //       let fullText = '';
// // // // //       for (let i = 1; i <= pdf.numPages; i++) {
// // // // //         const page = await pdf.getPage(i);
// // // // //         const textContent = await page.getTextContent();
// // // // //         const pageText = textContent.items.map(item => item.str).join(' ');
// // // // //         fullText += pageText + '\n';
// // // // //       }
      
// // // // //       return parseQuestionsFromText(fullText);
// // // // //     } catch (error) {
// // // // //       console.error('Error parsing PDF:', error);
// // // // //       alert('Error parsing PDF. Please ensure the file is a valid PDF with properly formatted MCQ questions.');
// // // // //       return [];
// // // // //     } finally {
// // // // //       setIsLoading(false);
// // // // //     }
// // // // //   };

// // // // //   // Enhanced question parsing with multiple pattern support
// // // // //   const parseQuestionsFromText = (text) => {
// // // // //     const parsedQuestions = [];
    
// // // // //     // Multiple patterns to match different question formats
// // // // //     const patterns = [
// // // // //       // Pattern 1: "49. Question text a) option b) option c) option d) option Answer: a)"
// // // // //       /(\d+)\.\s*(.+?)(?=\d+\.\s*|$)/gs,
// // // // //       // Pattern 2: "Q49. Question text (a) option (b) option (c) option (d) option Answer: (a))"
// // // // //       /(?:Q|Question\s*)(\d+)\.?\s*(.+?)(?=(?:Q|Question\s*)\d+\.?\s*|$)/gis,
// // // // //       // Pattern 3: "49) Question text A. option B. option C. option D. option Answer: A"
// // // // //       /(\d+)\)\s*(.+?)(?=\d+\)\s*|$)/gs
// // // // //     ];
    
// // // // //     let matches = [];
// // // // //     patterns.forEach(pattern => {
// // // // //       const patternMatches = [...text.matchAll(pattern)];
// // // // //       if (patternMatches.length > matches.length) {
// // // // //         matches = patternMatches;
// // // // //       }
// // // // //     });
    
// // // // //     matches.forEach(match => {
// // // // //       const questionBlock = match[2];
      
// // // // //       // Enhanced option extraction with multiple formats
// // // // //       const optionPatterns = [
// // // // //         /([a-d])[\.\)]\s*(.+?)(?=[a-d][\.\)]|Answer:|$)/gi,
// // // // //         /\(([a-d])\)\s*(.+?)(?=\([a-d]\)|Answer:|$)/gi,
// // // // //         /([A-D])[\.\)]\s*(.+?)(?=[A-D][\.\)]|Answer:|$)/g
// // // // //       ];
      
// // // // //       let options = [];
// // // // //       optionPatterns.forEach(pattern => {
// // // // //         const optionMatches = [...questionBlock.matchAll(pattern)];
// // // // //         if (optionMatches.length >= 4) {
// // // // //           options = optionMatches;
// // // // //         }
// // // // //       });
      
// // // // //       if (options.length >= 4) {
// // // // //         // Extract question text (before first option)
// // // // //         const firstOptionPattern = /([a-dA-D])[\.\)]/;
// // // // //         const questionText = questionBlock.split(firstOptionPattern)[0].trim();
        
// // // // //         // Extract options
// // // // //         const optionsObj = {};
// // // // //         options.forEach(opt => {
// // // // //           const letter = opt[1].toLowerCase();
// // // // //           optionsObj[letter] = opt[2].trim();
// // // // //         });
        
// // // // //         // Enhanced answer extraction with multiple formats
// // // // //         const answerPatterns = [
// // // // //           /Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
// // // // //           /Correct\s*Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
// // // // //           /Ans\.?\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i
// // // // //         ];
        
// // // // //         let correctAnswer = null;
// // // // //         answerPatterns.forEach(pattern => {
// // // // //           const answerMatch = questionBlock.match(pattern);
// // // // //           if (answerMatch) {
// // // // //             correctAnswer = answerMatch[1].toLowerCase();
// // // // //           }
// // // // //         });
        
// // // // //         if (questionText && Object.keys(optionsObj).length === 4 && correctAnswer) {
// // // // //           parsedQuestions.push({
// // // // //             id: match[1],
// // // // //             question: questionText,
// // // // //             options: optionsObj,
// // // // //             correctAnswer: correctAnswer,
// // // // //             explanation: extractExplanation(questionBlock)
// // // // //           });
// // // // //         }
// // // // //       }
// // // // //     });
    
// // // // //     return parsedQuestions;
// // // // //   };

// // // // //   const extractExplanation = (questionBlock) => {
// // // // //     const explanationMatch = questionBlock.match(/Explanation:\s*(.+?)(?=Question|\d+\.|$)/i);
// // // // //     return explanationMatch ? explanationMatch[1].trim() : null;
// // // // //   };

// // // // //   const startTimer = () => {
// // // // //     setQuizTime(0);
// // // // //     setTimerActive(true);
// // // // //     timerRef.current = setInterval(() => {
// // // // //       setQuizTime(prev => prev + 1);
// // // // //     }, 1000);
// // // // //   };

// // // // //   const stopTimer = () => {
// // // // //     setTimerActive(false);
// // // // //     if (timerRef.current) {
// // // // //       clearInterval(timerRef.current);
// // // // //     }
// // // // //   };

// // // // //   const formatTime = (seconds) => {
// // // // //     const mins = Math.floor(seconds / 60);
// // // // //     const secs = seconds % 60;
// // // // //     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
// // // // //   };

// // // // //   const handleFileUpload = async (event) => {
// // // // //     const file = event.target.files[0];
// // // // //     if (!file) return;
    
// // // // //     if (file.type !== 'application/pdf') {
// // // // //       alert('Please upload a valid PDF file');
// // // // //       return;
// // // // //     }
    
// // // // //     if (file.size > 10 * 1024 * 1024) { // 10MB limit
// // // // //       alert('File size too large. Please upload a PDF smaller than 10MB.');
// // // // //       return;
// // // // //     }
    
// // // // //     const parsedQuestions = await parsePDFContent(file);
    
// // // // //     if (parsedQuestions.length > 0) {
// // // // //       setQuestions(parsedQuestions);
// // // // //       setCurrentQuestionIndex(0);
// // // // //       setSelectedAnswers({});
// // // // //       setShowResults(false);
// // // // //       setQuizStarted(false);
// // // // //       setQuizTime(0);
// // // // //     } else {
// // // // //       alert('No valid MCQ questions found in the PDF. Please check the format and try again.');
// // // // //     }
// // // // //   };

// // // // //   const handleAnswerSelect = (option) => {
// // // // //     if (showResults) return;
    
// // // // //     const currentQuestion = questions[currentQuestionIndex];
// // // // //     const isCorrect = option === currentQuestion.correctAnswer;
    
// // // // //     setSelectedAnswers(prev => ({
// // // // //       ...prev,
// // // // //       [currentQuestionIndex]: {
// // // // //         selected: option,
// // // // //         correct: currentQuestion.correctAnswer,
// // // // //         isCorrect: isCorrect,
// // // // //         timestamp: Date.now()
// // // // //       }
// // // // //     }));
// // // // //   };

// // // // //   const handleNext = () => {
// // // // //     if (currentQuestionIndex < questions.length - 1) {
// // // // //       setCurrentQuestionIndex(prev => prev + 1);
// // // // //     } else {
// // // // //       stopTimer();
// // // // //       setShowResults(true);
// // // // //     }
// // // // //   };

// // // // //   const handlePrevious = () => {
// // // // //     if (currentQuestionIndex > 0) {
// // // // //       setCurrentQuestionIndex(prev => prev - 1);
// // // // //     }
// // // // //   };

// // // // //   const jumpToQuestion = (index) => {
// // // // //     setCurrentQuestionIndex(index);
// // // // //   };

// // // // //   const calculateResults = () => {
// // // // //     const total = questions.length;
// // // // //     const answered = Object.keys(selectedAnswers).length;
// // // // //     const correct = Object.values(selectedAnswers).filter(a => a.isCorrect).length;
// // // // //     const wrong = answered - correct;
// // // // //     const unanswered = total - answered;
// // // // //     const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
    
// // // // //     // Calculate accuracy for answered questions
// // // // //     const accuracy = answered > 0 ? ((correct / answered) * 100).toFixed(1) : 0;
    
// // // // //     // Calculate average time per question
// // // // //     const timePerQuestion = answered > 0 ? (quizTime / answered).toFixed(1) : 0;
    
// // // // //     return { total, answered, correct, wrong, unanswered, percentage, accuracy, timePerQuestion };
// // // // //   };

// // // // //   const resetQuiz = () => {
// // // // //     setCurrentQuestionIndex(0);
// // // // //     setSelectedAnswers({});
// // // // //     setShowResults(false);
// // // // //     setQuizStarted(false);
// // // // //     setQuizTime(0);
// // // // //     if (fileInputRef.current) {
// // // // //       fileInputRef.current.value = '';
// // // // //     }
// // // // //   };

// // // // //   const startQuiz = () => {
// // // // //     setQuizStarted(true);
// // // // //     startTimer();
// // // // //   };

// // // // //   const exportResults = () => {
// // // // //     const results = calculateResults();
// // // // //     const data = {
// // // // //       quizResults: results,
// // // // //       questions: questions.map((q, idx) => ({
// // // // //         question: q.question,
// // // // //         userAnswer: selectedAnswers[idx]?.selected || 'Not answered',
// // // // //         correctAnswer: q.correctAnswer,
// // // // //         isCorrect: selectedAnswers[idx]?.isCorrect || false,
// // // // //         options: q.options
// // // // //       })),
// // // // //       timestamp: new Date().toISOString(),
// // // // //       duration: formatTime(quizTime)
// // // // //     };
    
// // // // //     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
// // // // //     const url = URL.createObjectURL(blob);
// // // // //     const a = document.createElement('a');
// // // // //     a.href = url;
// // // // //     a.download = `quiz-results-${new Date().getTime()}.json`;
// // // // //     document.body.appendChild(a);
// // // // //     a.click();
// // // // //     document.body.removeChild(a);
// // // // //     URL.revokeObjectURL(url);
// // // // //   };

// // // // //   if (questions.length === 0) {
// // // // //     return (
// // // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // // //         <div className="max-w-4xl mx-auto">
// // // // //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // // //             <div className="text-center mb-8">
// // // // //               <BookOpen className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
// // // // //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Advanced MCQ Quiz Master</h1>
// // // // //               <p className="text-gray-600 text-lg">Upload a PDF file containing MCQ questions to begin your assessment</p>
// // // // //             </div>
            
// // // // //             <div className="border-4 border-dashed border-indigo-200 rounded-xl p-8 sm:p-12 text-center hover:border-indigo-400 transition-colors mb-8">
// // // // //               <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
// // // // //               <label htmlFor="pdf-upload" className="cursor-pointer">
// // // // //                 <span className="text-lg font-semibold text-indigo-600 hover:text-indigo-700">
// // // // //                   {isLoading ? 'Processing PDF...' : 'Click to upload PDF'}
// // // // //                 </span>
// // // // //                 <input
// // // // //                   id="pdf-upload"
// // // // //                   ref={fileInputRef}
// // // // //                   type="file"
// // // // //                   accept=".pdf"
// // // // //                   onChange={handleFileUpload}
// // // // //                   className="hidden"
// // // // //                   disabled={isLoading}
// // // // //                 />
// // // // //               </label>
// // // // //               <p className="text-sm text-gray-500 mt-2">PDF files only (max 10MB)</p>
// // // // //             </div>
            
// // // // //             <div className="grid md:grid-cols-2 gap-6">
// // // // //               <div className="p-4 bg-blue-50 rounded-lg">
// // // // //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// // // // //                   <CheckCircle className="w-5 h-5 text-green-500" />
// // // // //                   Supported Formats:
// // // // //                 </h3>
// // // // //                 <ul className="text-sm text-gray-600 space-y-2">
// // // // //                   <li>• Questions numbered (e.g., "49.", "50.", "Q49", "49)")</li>
// // // // //                   <li>• Four options labeled a), b), c), d) or A., B., C., D.</li>
// // // // //                   <li>• Answer specified as "Answer: a)", "Correct Answer: (b)", etc.</li>
// // // // //                   <li>• Optional explanations after answers</li>
// // // // //                 </ul>
// // // // //               </div>
              
// // // // //               <div className="p-4 bg-green-50 rounded-lg">
// // // // //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// // // // //                   <Award className="w-5 h-5 text-yellow-500" />
// // // // //                   Features:
// // // // //                 </h3>
// // // // //                 <ul className="text-sm text-gray-600 space-y-2">
// // // // //                   <li>• Timer and progress tracking</li>
// // // // //                   <li>• Detailed performance analytics</li>
// // // // //                   <li>• Question navigation</li>
// // // // //                   <li>• Results export</li>
// // // // //                   <li>• Explanation support</li>
// // // // //                 </ul>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   if (!quizStarted) {
// // // // //     return (
// // // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // // //         <div className="max-w-4xl mx-auto">
// // // // //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // // //             <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">Quiz Ready to Start!</h1>
            
// // // // //             <div className="grid md:grid-cols-3 gap-6 mb-8">
// // // // //               <div className="text-center p-4 bg-blue-50 rounded-lg">
// // // // //                 <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
// // // // //                 <p className="text-2xl font-bold text-blue-600">{questions.length}</p>
// // // // //                 <p className="text-sm text-gray-600">Total Questions</p>
// // // // //               </div>
              
// // // // //               <div className="text-center p-4 bg-green-50 rounded-lg">
// // // // //                 <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
// // // // //                 <p className="text-lg font-bold text-green-600">Timed Quiz</p>
// // // // //                 <p className="text-sm text-gray-600">Track your pace</p>
// // // // //               </div>
              
// // // // //               <div className="text-center p-4 bg-purple-50 rounded-lg">
// // // // //                 <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
// // // // //                 <p className="text-lg font-bold text-purple-600">Detailed Analytics</p>
// // // // //                 <p className="text-sm text-gray-600">Performance insights</p>
// // // // //               </div>
// // // // //             </div>
            
// // // // //             <div className="text-center mb-6">
// // // // //               <button
// // // // //                 onClick={startQuiz}
// // // // //                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
// // // // //               >
// // // // //                 Start Quiz Now
// // // // //               </button>
// // // // //             </div>
            
// // // // //             <div className="flex flex-col sm:flex-row gap-4 justify-center">
// // // // //               <button
// // // // //                 onClick={() => setQuestions([])}
// // // // //                 className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
// // // // //               >
// // // // //                 Upload Different PDF
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   if (showResults) {
// // // // //     const results = calculateResults();
// // // // //     const scoreColor = results.percentage >= 80 ? 'text-green-600' : 
// // // // //                       results.percentage >= 60 ? 'text-yellow-600' : 'text-red-600';
    
// // // // //     return (
// // // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // // //         <div className="max-w-6xl mx-auto">
// // // // //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // // //             <div className="text-center mb-8">
// // // // //               <Award className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
// // // // //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
// // // // //               <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
// // // // //                 <p className="text-2xl text-indigo-600 font-bold">Score: {results.correct}/{results.total}</p>
// // // // //                 <p className={`text-2xl font-bold ${scoreColor}`}>{results.percentage}%</p>
// // // // //                 <p className="text-lg text-gray-600">Time: {formatTime(quizTime)}</p>
// // // // //               </div>
// // // // //             </div>
            
// // // // //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
// // // // //               <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
// // // // //                 <p className="text-3xl font-bold text-green-600">{results.correct}</p>
// // // // //                 <p className="text-sm text-gray-600">Correct Answers</p>
// // // // //                 <p className="text-xs text-green-500">{results.accuracy}% accuracy</p>
// // // // //               </div>
// // // // //               <div className="bg-red-50 p-4 rounded-lg text-center border border-red-200">
// // // // //                 <p className="text-3xl font-bold text-red-600">{results.wrong}</p>
// // // // //                 <p className="text-sm text-gray-600">Wrong Answers</p>
// // // // //               </div>
// // // // //               <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
// // // // //                 <p className="text-3xl font-bold text-gray-600">{results.unanswered}</p>
// // // // //                 <p className="text-sm text-gray-600">Unanswered</p>
// // // // //               </div>
// // // // //               <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
// // // // //                 <p className="text-3xl font-bold text-blue-600">{results.total}</p>
// // // // //                 <p className="text-sm text-gray-600">Total Questions</p>
// // // // //                 <p className="text-xs text-blue-500">{results.timePerQuestion}s avg</p>
// // // // //               </div>
// // // // //             </div>
            
// // // // //             <div className="mb-6">
// // // // //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// // // // //                 <BarChart3 className="w-6 h-6" />
// // // // //                 Detailed Review
// // // // //               </h3>
// // // // //               <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
// // // // //                 {questions.map((q, idx) => {
// // // // //                   const answer = selectedAnswers[idx];
// // // // //                   return (
// // // // //                     <div key={idx} className={`border rounded-lg p-4 ${answer?.isCorrect ? 'border-green-200 bg-green-50' : answer ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
// // // // //                       <div className="flex items-start gap-3 mb-3">
// // // // //                         {answer?.isCorrect ? (
// // // // //                           <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
// // // // //                         ) : answer ? (
// // // // //                           <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
// // // // //                         ) : (
// // // // //                           <div className="w-6 h-6 flex-shrink-0 mt-1 border-2 border-gray-300 rounded-full" />
// // // // //                         )}
// // // // //                         <div className="flex-1">
// // // // //                           <p className="font-semibold text-gray-800 mb-2">Q{q.id}. {q.question}</p>
                          
// // // // //                           <div className="grid sm:grid-cols-2 gap-2 mb-3">
// // // // //                             {Object.entries(q.options).map(([key, value]) => (
// // // // //                               <div key={key} className={`p-2 rounded border ${
// // // // //                                 key === q.correctAnswer 
// // // // //                                   ? 'bg-green-100 border-green-300' 
// // // // //                                   : answer?.selected === key 
// // // // //                                     ? 'bg-red-100 border-red-300'
// // // // //                                     : 'bg-gray-50 border-gray-200'
// // // // //                               }`}>
// // // // //                                 <span className="font-medium">{key.toUpperCase()})</span> {value}
// // // // //                                 {key === q.correctAnswer && <CheckCircle className="w-4 h-4 text-green-500 inline ml-2" />}
// // // // //                               </div>
// // // // //                             ))}
// // // // //                           </div>
                          
// // // // //                           {answer && (
// // // // //                             <div className="text-sm space-y-1">
// // // // //                               <p className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
// // // // //                                 Your answer: {answer.selected.toUpperCase()}) {q.options[answer.selected]}
// // // // //                               </p>
// // // // //                               {!answer.isCorrect && (
// // // // //                                 <p className="text-green-600 font-medium">
// // // // //                                   Correct answer: {answer.correct.toUpperCase()}) {q.options[answer.correct]}
// // // // //                                 </p>
// // // // //                               )}
// // // // //                             </div>
// // // // //                           )}
                          
// // // // //                           {!answer && (
// // // // //                             <p className="text-gray-500 text-sm">Not answered</p>
// // // // //                           )}
                          
// // // // //                           {q.explanation && (
// // // // //                             <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
// // // // //                               <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
// // // // //                               <p className="text-sm text-blue-700">{q.explanation}</p>
// // // // //                             </div>
// // // // //                           )}
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   );
// // // // //                 })}
// // // // //               </div>
// // // // //             </div>
            
// // // // //             <div className="flex flex-col sm:flex-row gap-4">
// // // // //               <button
// // // // //                 onClick={resetQuiz}
// // // // //                 className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// // // // //               >
// // // // //                 <RotateCcw className="w-5 h-5" />
// // // // //                 Retake Quiz
// // // // //               </button>
// // // // //               <button
// // // // //                 onClick={exportResults}
// // // // //                 className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// // // // //               >
// // // // //                 <Download className="w-5 h-5" />
// // // // //                 Export Results
// // // // //               </button>
// // // // //               <button
// // // // //                 onClick={() => setQuestions([])}
// // // // //                 className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
// // // // //               >
// // // // //                 New PDF
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   const currentQuestion = questions[currentQuestionIndex];
// // // // //   const currentAnswer = selectedAnswers[currentQuestionIndex];
// // // // //   const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

// // // // //   return (
// // // // //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // // //       <div className="max-w-4xl mx-auto">
// // // // //         <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // // //           {/* Header with stats */}
// // // // //           <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
// // // // //             <div className="flex items-center gap-4">
// // // // //               <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
// // // // //                 Question {currentQuestionIndex + 1} of {questions.length}
// // // // //               </span>
// // // // //               <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
// // // // //                 Score: {Object.values(selectedAnswers).filter(a => a.isCorrect).length}/{questions.length}
// // // // //               </span>
// // // // //             </div>
// // // // //             <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
// // // // //               <Clock className="w-4 h-4" />
// // // // //               {formatTime(quizTime)}
// // // // //             </div>
// // // // //           </div>
          
// // // // //           {/* Progress bar */}
// // // // //           <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
// // // // //             <div
// // // // //               className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
// // // // //               style={{ width: `${progressPercentage}%` }}
// // // // //             />
// // // // //           </div>
          
// // // // //           {/* Question navigation dots */}
// // // // //           <div className="flex flex-wrap gap-2 mb-6">
// // // // //             {questions.map((_, idx) => (
// // // // //               <button
// // // // //                 key={idx}
// // // // //                 onClick={() => jumpToQuestion(idx)}
// // // // //                 className={`w-8 h-8 rounded-full text-xs font-medium transition-all ${
// // // // //                   idx === currentQuestionIndex
// // // // //                     ? 'bg-indigo-600 text-white'
// // // // //                     : selectedAnswers[idx]
// // // // //                     ? selectedAnswers[idx].isCorrect
// // // // //                       ? 'bg-green-500 text-white'
// // // // //                       : 'bg-red-500 text-white'
// // // // //                     : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
// // // // //                 }`}
// // // // //               >
// // // // //                 {idx + 1}
// // // // //               </button>
// // // // //             ))}
// // // // //           </div>
          
// // // // //           {/* Question */}
// // // // //           <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
// // // // //             Q{currentQuestion.id}. {currentQuestion.question}
// // // // //           </h2>
          
// // // // //           {/* Options */}
// // // // //           <div className="space-y-3 mb-8">
// // // // //             {Object.entries(currentQuestion.options).map(([key, value]) => {
// // // // //               const isSelected = currentAnswer?.selected === key;
// // // // //               const isCorrect = currentAnswer?.correct === key;
// // // // //               const showCorrect = currentAnswer && isCorrect;
// // // // //               const showWrong = currentAnswer && isSelected && !currentAnswer.isCorrect;
              
// // // // //               return (
// // // // //                 <button
// // // // //                   key={key}
// // // // //                   onClick={() => handleAnswerSelect(key)}
// // // // //                   disabled={currentAnswer}
// // // // //                   className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
// // // // //                     showCorrect
// // // // //                       ? 'bg-green-50 border-green-500 shadow-sm'
// // // // //                       : showWrong
// // // // //                       ? 'bg-red-50 border-red-500 shadow-sm'
// // // // //                       : isSelected
// // // // //                       ? 'bg-indigo-50 border-indigo-500 shadow-sm'
// // // // //                       : 'bg-white border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
// // // // //                   } ${currentAnswer ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
// // // // //                 >
// // // // //                   <div className="flex items-center gap-3">
// // // // //                     <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${
// // // // //                       showCorrect
// // // // //                         ? 'bg-green-500 text-white'
// // // // //                         : showWrong
// // // // //                         ? 'bg-red-500 text-white'
// // // // //                         : isSelected
// // // // //                         ? 'bg-indigo-500 text-white'
// // // // //                         : 'bg-gray-200 text-gray-700'
// // // // //                     }`}>
// // // // //                       {key.toUpperCase()}
// // // // //                     </span>
// // // // //                     <span className="flex-1 text-gray-800 text-left">{value}</span>
// // // // //                     {showCorrect && <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />}
// // // // //                     {showWrong && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
// // // // //                   </div>
// // // // //                 </button>
// // // // //               );
// // // // //             })}
// // // // //           </div>
          
// // // // //           {/* Explanation for current question */}
// // // // //           {currentAnswer && currentQuestion.explanation && (
// // // // //             <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
// // // // //               <p className="font-medium text-blue-800 mb-2">Explanation:</p>
// // // // //               <p className="text-blue-700">{currentQuestion.explanation}</p>
// // // // //             </div>
// // // // //           )}
          
// // // // //           {/* Navigation buttons */}
// // // // //           <div className="flex flex-col sm:flex-row gap-4">
// // // // //             <button
// // // // //               onClick={handlePrevious}
// // // // //               disabled={currentQuestionIndex === 0}
// // // // //               className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-medium rounded-lg transition-colors flex-1"
// // // // //             >
// // // // //               Previous Question
// // // // //             </button>
// // // // //             <button
// // // // //               onClick={handleNext}
// // // // //               disabled={!currentAnswer}
// // // // //               className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition-colors flex-1 shadow-lg hover:shadow-xl disabled:shadow-none"
// // // // //             >
// // // // //               {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
// // // // //             </button>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default App;




// // // // import React, { useState, useRef } from 'react';
// // // // import { Upload, CheckCircle, XCircle, Award, RotateCcw, BookOpen, Clock, BarChart3, Download, FileText, File } from 'lucide-react';
// // // // import * as pdfjsLib from 'pdfjs-dist';

// // // // // Configure PDF.js worker
// // // // pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// // // // const App = () => {
// // // //   const [questions, setQuestions] = useState([]);
// // // //   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
// // // //   const [selectedAnswers, setSelectedAnswers] = useState({});
// // // //   const [showResults, setShowResults] = useState(false);
// // // //   const [isLoading, setIsLoading] = useState(false);
// // // //   const [quizStarted, setQuizStarted] = useState(false);
// // // //   const [quizTime, setQuizTime] = useState(0);
// // // //   const [timerActive, setTimerActive] = useState(false);
// // // //   const [showFinishConfirm, setShowFinishConfirm] = useState(false);
// // // //   const [showExportOptions, setShowExportOptions] = useState(false);
// // // //   const fileInputRef = useRef(null);
// // // //   const timerRef = useRef(null);

// // // //   // Enhanced PDF parsing with better pattern matching
// // // //   const parsePDFContent = async (file) => {
// // // //     setIsLoading(true);
// // // //     try {
// // // //       const arrayBuffer = await file.arrayBuffer();
// // // //       const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
// // // //       let fullText = '';
// // // //       for (let i = 1; i <= pdf.numPages; i++) {
// // // //         const page = await pdf.getPage(i);
// // // //         const textContent = await page.getTextContent();
// // // //         const pageText = textContent.items.map(item => item.str).join(' ');
// // // //         fullText += pageText + '\n';
// // // //       }
      
// // // //       return parseQuestionsFromText(fullText);
// // // //     } catch (error) {
// // // //       console.error('Error parsing PDF:', error);
// // // //       alert('Error parsing PDF. Please ensure the file is a valid PDF with properly formatted MCQ questions.');
// // // //       return [];
// // // //     } finally {
// // // //       setIsLoading(false);
// // // //     }
// // // //   };

// // // //   // Enhanced question parsing with multiple pattern support
// // // //   const parseQuestionsFromText = (text) => {
// // // //     const parsedQuestions = [];
    
// // // //     // Multiple patterns to match different question formats
// // // //     const patterns = [
// // // //       /(\d+)\.\s*(.+?)(?=\d+\.\s*|$)/gs,
// // // //       /(?:Q|Question\s*)(\d+)\.?\s*(.+?)(?=(?:Q|Question\s*)\d+\.?\s*|$)/gis,
// // // //       /(\d+)\)\s*(.+?)(?=\d+\)\s*|$)/gs
// // // //     ];
    
// // // //     let matches = [];
// // // //     patterns.forEach(pattern => {
// // // //       const patternMatches = [...text.matchAll(pattern)];
// // // //       if (patternMatches.length > matches.length) {
// // // //         matches = patternMatches;
// // // //       }
// // // //     });
    
// // // //     matches.forEach(match => {
// // // //       const questionBlock = match[2];
      
// // // //       const optionPatterns = [
// // // //         /([a-d])[\.\)]\s*(.+?)(?=[a-d][\.\)]|Answer:|$)/gi,
// // // //         /\(([a-d])\)\s*(.+?)(?=\([a-d]\)|Answer:|$)/gi,
// // // //         /([A-D])[\.\)]\s*(.+?)(?=[A-D][\.\)]|Answer:|$)/g
// // // //       ];
      
// // // //       let options = [];
// // // //       optionPatterns.forEach(pattern => {
// // // //         const optionMatches = [...questionBlock.matchAll(pattern)];
// // // //         if (optionMatches.length >= 4) {
// // // //           options = optionMatches;
// // // //         }
// // // //       });
      
// // // //       if (options.length >= 4) {
// // // //         const firstOptionPattern = /([a-dA-D])[\.\)]/;
// // // //         const questionText = questionBlock.split(firstOptionPattern)[0].trim();
        
// // // //         const optionsObj = {};
// // // //         options.forEach(opt => {
// // // //           const letter = opt[1].toLowerCase();
// // // //           optionsObj[letter] = opt[2].trim();
// // // //         });
        
// // // //         const answerPatterns = [
// // // //           /Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
// // // //           /Correct\s*Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
// // // //           /Ans\.?\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i
// // // //         ];
        
// // // //         let correctAnswer = null;
// // // //         answerPatterns.forEach(pattern => {
// // // //           const answerMatch = questionBlock.match(pattern);
// // // //           if (answerMatch) {
// // // //             correctAnswer = answerMatch[1].toLowerCase();
// // // //           }
// // // //         });
        
// // // //         if (questionText && Object.keys(optionsObj).length === 4 && correctAnswer) {
// // // //           parsedQuestions.push({
// // // //             id: match[1],
// // // //             question: questionText,
// // // //             options: optionsObj,
// // // //             correctAnswer: correctAnswer,
// // // //             explanation: extractExplanation(questionBlock)
// // // //           });
// // // //         }
// // // //       }
// // // //     });
    
// // // //     return parsedQuestions;
// // // //   };

// // // //   const extractExplanation = (questionBlock) => {
// // // //     const explanationMatch = questionBlock.match(/Explanation:\s*(.+?)(?=Question|\d+\.|$)/i);
// // // //     return explanationMatch ? explanationMatch[1].trim() : null;
// // // //   };

// // // //   const startTimer = () => {
// // // //     setQuizTime(0);
// // // //     setTimerActive(true);
// // // //     timerRef.current = setInterval(() => {
// // // //       setQuizTime(prev => prev + 1);
// // // //     }, 1000);
// // // //   };

// // // //   const stopTimer = () => {
// // // //     setTimerActive(false);
// // // //     if (timerRef.current) {
// // // //       clearInterval(timerRef.current);
// // // //     }
// // // //   };

// // // //   const formatTime = (seconds) => {
// // // //     const mins = Math.floor(seconds / 60);
// // // //     const secs = seconds % 60;
// // // //     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
// // // //   };

// // // //   const handleFileUpload = async (event) => {
// // // //     const file = event.target.files[0];
// // // //     if (!file) return;
    
// // // //     if (file.type !== 'application/pdf') {
// // // //       alert('Please upload a valid PDF file');
// // // //       return;
// // // //     }
    
// // // //     if (file.size > 10 * 1024 * 1024) {
// // // //       alert('File size too large. Please upload a PDF smaller than 10MB.');
// // // //       return;
// // // //     }
    
// // // //     const parsedQuestions = await parsePDFContent(file);
    
// // // //     if (parsedQuestions.length > 0) {
// // // //       setQuestions(parsedQuestions);
// // // //       setCurrentQuestionIndex(0);
// // // //       setSelectedAnswers({});
// // // //       setShowResults(false);
// // // //       setQuizStarted(false);
// // // //       setQuizTime(0);
// // // //     } else {
// // // //       alert('No valid MCQ questions found in the PDF. Please check the format and try again.');
// // // //     }
// // // //   };

// // // //   const handleAnswerSelect = (option) => {
// // // //     if (showResults) return;
    
// // // //     const currentQuestion = questions[currentQuestionIndex];
// // // //     const isCorrect = option === currentQuestion.correctAnswer;
    
// // // //     setSelectedAnswers(prev => ({
// // // //       ...prev,
// // // //       [currentQuestionIndex]: {
// // // //         selected: option,
// // // //         correct: currentQuestion.correctAnswer,
// // // //         isCorrect: isCorrect,
// // // //         timestamp: Date.now()
// // // //       }
// // // //     }));
// // // //   };

// // // //   const handleNext = () => {
// // // //     if (currentQuestionIndex < questions.length - 1) {
// // // //       setCurrentQuestionIndex(prev => prev + 1);
// // // //     } else {
// // // //       completeQuiz();
// // // //     }
// // // //   };

// // // //   const handlePrevious = () => {
// // // //     if (currentQuestionIndex > 0) {
// // // //       setCurrentQuestionIndex(prev => prev - 1);
// // // //     }
// // // //   };

// // // //   const jumpToQuestion = (index) => {
// // // //     setCurrentQuestionIndex(index);
// // // //   };

// // // //   const completeQuiz = () => {
// // // //     stopTimer();
// // // //     setShowResults(true);
// // // //     setShowFinishConfirm(false);
// // // //   };

// // // //   const handleFinishEarly = () => {
// // // //     setShowFinishConfirm(true);
// // // //   };

// // // //   const confirmFinishQuiz = () => {
// // // //     completeQuiz();
// // // //   };

// // // //   const cancelFinishQuiz = () => {
// // // //     setShowFinishConfirm(false);
// // // //   };

// // // //   const calculateResults = () => {
// // // //     const total = questions.length;
// // // //     const answered = Object.keys(selectedAnswers).length;
// // // //     const correct = Object.values(selectedAnswers).filter(a => a.isCorrect).length;
// // // //     const wrong = answered - correct;
// // // //     const unanswered = total - answered;
// // // //     const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
// // // //     const accuracy = answered > 0 ? ((correct / answered) * 100).toFixed(1) : 0;
// // // //     const timePerQuestion = answered > 0 ? (quizTime / answered).toFixed(1) : 0;
    
// // // //     return { total, answered, correct, wrong, unanswered, percentage, accuracy, timePerQuestion };
// // // //   };

// // // //   const resetQuiz = () => {
// // // //     setCurrentQuestionIndex(0);
// // // //     setSelectedAnswers({});
// // // //     setShowResults(false);
// // // //     setQuizStarted(false);
// // // //     setQuizTime(0);
// // // //     setShowExportOptions(false);
// // // //     if (fileInputRef.current) {
// // // //       fileInputRef.current.value = '';
// // // //     }
// // // //   };

// // // //   const startQuiz = () => {
// // // //     setQuizStarted(true);
// // // //     startTimer();
// // // //   };

// // // //   // Enhanced export functionality
// // // //   const exportToPDF = () => {
// // // //     const results = calculateResults();
// // // //     const content = generateExportContent(results);
// // // //     const blob = new Blob([content], { type: 'application/pdf' });
// // // //     downloadFile(blob, 'quiz-results.pdf');
// // // //   };

// // // //   const exportToWord = () => {
// // // //     const results = calculateResults();
// // // //     const content = generateExportContent(results);
// // // //     const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
// // // //     downloadFile(blob, 'quiz-results.docx');
// // // //   };

// // // //   const exportToJSON = () => {
// // // //     const results = calculateResults();
// // // //     const data = {
// // // //       quizInfo: {
// // // //         title: "MCQ Quiz Results",
// // // //         date: new Date().toISOString(),
// // // //         duration: formatTime(quizTime),
// // // //         totalQuestions: results.total
// // // //       },
// // // //       performance: {
// // // //         score: `${results.correct}/${results.total}`,
// // // //         percentage: `${results.percentage}%`,
// // // //         accuracy: `${results.accuracy}%`,
// // // //         correctAnswers: results.correct,
// // // //         wrongAnswers: results.wrong,
// // // //         unanswered: results.unanswered,
// // // //         averageTimePerQuestion: `${results.timePerQuestion}s`
// // // //       },
// // // //       detailedResults: questions.map((q, idx) => ({
// // // //         questionNumber: parseInt(q.id),
// // // //         question: q.question,
// // // //         userAnswer: selectedAnswers[idx]?.selected || 'Not answered',
// // // //         correctAnswer: q.correctAnswer,
// // // //         isCorrect: selectedAnswers[idx]?.isCorrect || false,
// // // //         options: q.options,
// // // //         explanation: q.explanation || 'No explanation provided'
// // // //       })),
// // // //       questionAnalysis: {
// // // //         answered: results.answered,
// // // //         correct: results.correct,
// // // //         wrong: results.wrong,
// // // //         skipped: results.unanswered
// // // //       }
// // // //     };
    
// // // //     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
// // // //     downloadFile(blob, `quiz-results-${new Date().getTime()}.json`);
// // // //   };

// // // //   const downloadFile = (blob, filename) => {
// // // //     const url = URL.createObjectURL(blob);
// // // //     const a = document.createElement('a');
// // // //     a.href = url;
// // // //     a.download = filename;
// // // //     document.body.appendChild(a);
// // // //     a.click();
// // // //     document.body.removeChild(a);
// // // //     URL.revokeObjectURL(url);
// // // //   };

// // // //   const generateExportContent = (results) => {
// // // //     return `
// // // // QUIZ RESULTS REPORT
// // // // Generated on: ${new Date().toLocaleDateString()}
// // // // Quiz Duration: ${formatTime(quizTime)}

// // // // OVERALL PERFORMANCE:
// // // // ====================
// // // // Total Questions: ${results.total}
// // // // Answered: ${results.answered}
// // // // Correct Answers: ${results.correct}
// // // // Wrong Answers: ${results.wrong}
// // // // Unanswered: ${results.unanswered}
// // // // Score: ${results.correct}/${results.total} (${results.percentage}%)
// // // // Accuracy: ${results.accuracy}%
// // // // Average Time per Question: ${results.timePerQuestion}s

// // // // DETAILED QUESTION ANALYSIS:
// // // // ===========================
// // // // ${questions.map((q, idx) => {
// // // //   const answer = selectedAnswers[idx];
// // // //   return `
// // // // QUESTION ${q.id}:
// // // // ${q.question}

// // // // Options:
// // // // a) ${q.options.a}
// // // // b) ${q.options.b}
// // // // c) ${q.options.c}
// // // // d) ${q.options.d}

// // // // Your Answer: ${answer?.selected ? `${answer.selected.toUpperCase()}) ${q.options[answer.selected]}` : 'Not answered'}
// // // // Correct Answer: ${q.correctAnswer.toUpperCase()}) ${q.options[q.correctAnswer]}
// // // // Status: ${answer?.isCorrect ? 'CORRECT' : answer ? 'WRONG' : 'UNANSWERED'}
// // // // ${q.explanation ? `Explanation: ${q.explanation}` : ''}
// // // // ${'-'.repeat(50)}`;
// // // // }).join('\n')}

// // // // PERFORMANCE SUMMARY:
// // // // ===================
// // // // This report shows your performance in the MCQ quiz.
// // // // Keep practicing to improve your scores!

// // // // Generated by MCQ Quiz Master
// // // //     `.trim();
// // // //   };

// // // //   const showExportMenu = () => {
// // // //     setShowExportOptions(true);
// // // //   };

// // // //   const hideExportMenu = () => {
// // // //     setShowExportOptions(false);
// // // //   };

// // // //   // ... (previous JSX code remains the same until the quiz section)

// // // //   if (questions.length === 0) {
// // // //     return (
// // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // //         <div className="max-w-4xl mx-auto">
// // // //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // //             <div className="text-center mb-8">
// // // //               <BookOpen className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
// // // //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Advanced MCQ Quiz Master</h1>
// // // //               <p className="text-gray-600 text-lg">Upload a PDF file containing MCQ questions to begin your assessment</p>
// // // //             </div>
            
// // // //             <div className="border-4 border-dashed border-indigo-200 rounded-xl p-8 sm:p-12 text-center hover:border-indigo-400 transition-colors mb-8">
// // // //               <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
// // // //               <label htmlFor="pdf-upload" className="cursor-pointer">
// // // //                 <span className="text-lg font-semibold text-indigo-600 hover:text-indigo-700">
// // // //                   {isLoading ? 'Processing PDF...' : 'Click to upload PDF'}
// // // //                 </span>
// // // //                 <input
// // // //                   id="pdf-upload"
// // // //                   ref={fileInputRef}
// // // //                   type="file"
// // // //                   accept=".pdf"
// // // //                   onChange={handleFileUpload}
// // // //                   className="hidden"
// // // //                   disabled={isLoading}
// // // //                 />
// // // //               </label>
// // // //               <p className="text-sm text-gray-500 mt-2">PDF files only (max 10MB)</p>
// // // //             </div>
            
// // // //             <div className="grid md:grid-cols-2 gap-6">
// // // //               <div className="p-4 bg-blue-50 rounded-lg">
// // // //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// // // //                   <CheckCircle className="w-5 h-5 text-green-500" />
// // // //                   Supported Formats:
// // // //                 </h3>
// // // //                 <ul className="text-sm text-gray-600 space-y-2">
// // // //                   <li>• Questions numbered (e.g., "49.", "50.", "Q49", "49)")</li>
// // // //                   <li>• Four options labeled a), b), c), d) or A., B., C., D.</li>
// // // //                   <li>• Answer specified as "Answer: a)", "Correct Answer: (b)", etc.</li>
// // // //                   <li>• Optional explanations after answers</li>
// // // //                 </ul>
// // // //               </div>
              
// // // //               <div className="p-4 bg-green-50 rounded-lg">
// // // //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// // // //                   <Award className="w-5 h-5 text-yellow-500" />
// // // //                   Features:
// // // //                 </h3>
// // // //                 <ul className="text-sm text-gray-600 space-y-2">
// // // //                   <li>• Timer and progress tracking</li>
// // // //                   <li>• Detailed performance analytics</li>
// // // //                   <li>• Question navigation</li>
// // // //                   <li>• Multiple export formats (PDF, Word, JSON)</li>
// // // //                   <li>• Early quiz completion</li>
// // // //                   <li>• Explanation support</li>
// // // //                 </ul>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (!quizStarted) {
// // // //     return (
// // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // //         <div className="max-w-4xl mx-auto">
// // // //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // //             <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">Quiz Ready to Start!</h1>
            
// // // //             <div className="grid md:grid-cols-3 gap-6 mb-8">
// // // //               <div className="text-center p-4 bg-blue-50 rounded-lg">
// // // //                 <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
// // // //                 <p className="text-2xl font-bold text-blue-600">{questions.length}</p>
// // // //                 <p className="text-sm text-gray-600">Total Questions</p>
// // // //               </div>
              
// // // //               <div className="text-center p-4 bg-green-50 rounded-lg">
// // // //                 <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
// // // //                 <p className="text-lg font-bold text-green-600">Timed Quiz</p>
// // // //                 <p className="text-sm text-gray-600">Track your pace</p>
// // // //               </div>
              
// // // //               <div className="text-center p-4 bg-purple-50 rounded-lg">
// // // //                 <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
// // // //                 <p className="text-lg font-bold text-purple-600">Detailed Analytics</p>
// // // //                 <p className="text-sm text-gray-600">Performance insights</p>
// // // //               </div>
// // // //             </div>
            
// // // //             <div className="text-center mb-6">
// // // //               <button
// // // //                 onClick={startQuiz}
// // // //                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
// // // //               >
// // // //                 Start Quiz Now
// // // //               </button>
// // // //             </div>
            
// // // //             <div className="flex flex-col sm:flex-row gap-4 justify-center">
// // // //               <button
// // // //                 onClick={() => setQuestions([])}
// // // //                 className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
// // // //               >
// // // //                 Upload Different PDF
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (showResults) {
// // // //     const results = calculateResults();
// // // //     const scoreColor = results.percentage >= 80 ? 'text-green-600' : 
// // // //                       results.percentage >= 60 ? 'text-yellow-600' : 'text-red-600';
    
// // // //     return (
// // // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // //         <div className="max-w-6xl mx-auto">
// // // //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // //             <div className="text-center mb-8">
// // // //               <Award className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
// // // //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
// // // //               <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
// // // //                 <p className="text-2xl text-indigo-600 font-bold">Score: {results.correct}/{results.total}</p>
// // // //                 <p className={`text-2xl font-bold ${scoreColor}`}>{results.percentage}%</p>
// // // //                 <p className="text-lg text-gray-600">Time: {formatTime(quizTime)}</p>
// // // //               </div>
// // // //             </div>
            
// // // //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
// // // //               <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
// // // //                 <p className="text-3xl font-bold text-green-600">{results.correct}</p>
// // // //                 <p className="text-sm text-gray-600">Correct Answers</p>
// // // //                 <p className="text-xs text-green-500">{results.accuracy}% accuracy</p>
// // // //               </div>
// // // //               <div className="bg-red-50 p-4 rounded-lg text-center border border-red-200">
// // // //                 <p className="text-3xl font-bold text-red-600">{results.wrong}</p>
// // // //                 <p className="text-sm text-gray-600">Wrong Answers</p>
// // // //               </div>
// // // //               <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
// // // //                 <p className="text-3xl font-bold text-gray-600">{results.unanswered}</p>
// // // //                 <p className="text-sm text-gray-600">Unanswered</p>
// // // //               </div>
// // // //               <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
// // // //                 <p className="text-3xl font-bold text-blue-600">{results.total}</p>
// // // //                 <p className="text-sm text-gray-600">Total Questions</p>
// // // //                 <p className="text-xs text-blue-500">{results.timePerQuestion}s avg</p>
// // // //               </div>
// // // //             </div>
            
// // // //             {/* Export Options Modal */}
// // // //             {showExportOptions && (
// // // //               <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// // // //                 <div className="bg-white rounded-2xl p-6 max-w-md w-full">
// // // //                   <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// // // //                     <Download className="w-6 h-6" />
// // // //                     Export Results
// // // //                   </h3>
// // // //                   <p className="text-gray-600 mb-6">Choose your preferred export format:</p>
                  
// // // //                   <div className="space-y-3">
// // // //                     <button
// // // //                       onClick={exportToPDF}
// // // //                       className="w-full flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
// // // //                     >
// // // //                       <FileText className="w-6 h-6 text-red-500" />
// // // //                       <div className="text-left">
// // // //                         <p className="font-semibold text-gray-800">Export as PDF</p>
// // // //                         <p className="text-sm text-gray-600">Best for printing and sharing</p>
// // // //                       </div>
// // // //                     </button>
                    
// // // //                     <button
// // // //                       onClick={exportToWord}
// // // //                       className="w-full flex items-center gap-3 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
// // // //                     >
// // // //                       <File className="w-6 h-6 text-blue-500" />
// // // //                       <div className="text-left">
// // // //                         <p className="font-semibold text-gray-800">Export as Word Document</p>
// // // //                         <p className="text-sm text-gray-600">Editable format for further analysis</p>
// // // //                       </div>
// // // //                     </button>
                    
// // // //                     <button
// // // //                       onClick={exportToJSON}
// // // //                       className="w-full flex items-center gap-3 p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
// // // //                     >
// // // //                       <Code className="w-6 h-6 text-green-500" />
// // // //                       <div className="text-left">
// // // //                         <p className="font-semibold text-gray-800">Export as JSON</p>
// // // //                         <p className="text-sm text-gray-600">Raw data for developers</p>
// // // //                       </div>
// // // //                     </button>
// // // //                   </div>
                  
// // // //                   <button
// // // //                     onClick={hideExportMenu}
// // // //                     className="w-full mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
// // // //                   >
// // // //                     Cancel
// // // //                   </button>
// // // //                 </div>
// // // //               </div>
// // // //             )}
            
// // // //             <div className="mb-6">
// // // //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// // // //                 <BarChart3 className="w-6 h-6" />
// // // //                 Detailed Review
// // // //               </h3>
// // // //               <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
// // // //                 {questions.map((q, idx) => {
// // // //                   const answer = selectedAnswers[idx];
// // // //                   return (
// // // //                     <div key={idx} className={`border rounded-lg p-4 ${answer?.isCorrect ? 'border-green-200 bg-green-50' : answer ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
// // // //                       <div className="flex items-start gap-3 mb-3">
// // // //                         {answer?.isCorrect ? (
// // // //                           <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
// // // //                         ) : answer ? (
// // // //                           <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
// // // //                         ) : (
// // // //                           <div className="w-6 h-6 flex-shrink-0 mt-1 border-2 border-gray-300 rounded-full" />
// // // //                         )}
// // // //                         <div className="flex-1">
// // // //                           <p className="font-semibold text-gray-800 mb-2">Q{q.id}. {q.question}</p>
                          
// // // //                           <div className="grid sm:grid-cols-2 gap-2 mb-3">
// // // //                             {Object.entries(q.options).map(([key, value]) => (
// // // //                               <div key={key} className={`p-2 rounded border ${
// // // //                                 key === q.correctAnswer 
// // // //                                   ? 'bg-green-100 border-green-300' 
// // // //                                   : answer?.selected === key 
// // // //                                     ? 'bg-red-100 border-red-300'
// // // //                                     : 'bg-gray-50 border-gray-200'
// // // //                               }`}>
// // // //                                 <span className="font-medium">{key.toUpperCase()})</span> {value}
// // // //                                 {key === q.correctAnswer && <CheckCircle className="w-4 h-4 text-green-500 inline ml-2" />}
// // // //                               </div>
// // // //                             ))}
// // // //                           </div>
                          
// // // //                           {answer && (
// // // //                             <div className="text-sm space-y-1">
// // // //                               <p className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
// // // //                                 Your answer: {answer.selected.toUpperCase()}) {q.options[answer.selected]}
// // // //                               </p>
// // // //                               {!answer.isCorrect && (
// // // //                                 <p className="text-green-600 font-medium">
// // // //                                   Correct answer: {answer.correct.toUpperCase()}) {q.options[answer.correct]}
// // // //                                 </p>
// // // //                               )}
// // // //                             </div>
// // // //                           )}
                          
// // // //                           {!answer && (
// // // //                             <p className="text-gray-500 text-sm">Not answered</p>
// // // //                           )}
                          
// // // //                           {q.explanation && (
// // // //                             <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
// // // //                               <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
// // // //                               <p className="text-sm text-blue-700">{q.explanation}</p>
// // // //                             </div>
// // // //                           )}
// // // //                         </div>
// // // //                       </div>
// // // //                     </div>
// // // //                   );
// // // //                 })}
// // // //               </div>
// // // //             </div>
            
// // // //             <div className="flex flex-col sm:flex-row gap-4">
// // // //               <button
// // // //                 onClick={resetQuiz}
// // // //                 className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// // // //               >
// // // //                 <RotateCcw className="w-5 h-5" />
// // // //                 Retake Quiz
// // // //               </button>
// // // //               <button
// // // //                 onClick={showExportMenu}
// // // //                 className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// // // //               >
// // // //                 <Download className="w-5 h-5" />
// // // //                 Export Results
// // // //               </button>
// // // //               <button
// // // //                 onClick={() => setQuestions([])}
// // // //                 className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
// // // //               >
// // // //                 New PDF
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   const currentQuestion = questions[currentQuestionIndex];
// // // //   const currentAnswer = selectedAnswers[currentQuestionIndex];
// // // //   const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
// // // //   const answeredCount = Object.keys(selectedAnswers).length;

// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// // // //       <div className="max-w-4xl mx-auto">
// // // //         {/* Finish Confirmation Modal */}
// // // //         {showFinishConfirm && (
// // // //           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// // // //             <div className="bg-white rounded-2xl p-6 max-w-md w-full">
// // // //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// // // //                 <Award className="w-6 h-6 text-yellow-500" />
// // // //                 Finish Quiz Early?
// // // //               </h3>
// // // //               <p className="text-gray-600 mb-2">
// // // //                 You have answered <strong>{answeredCount} out of {questions.length}</strong> questions.
// // // //               </p>
// // // //               <p className="text-gray-600 mb-4">
// // // //                 {questions.length - answeredCount} questions will be marked as unanswered.
// // // //               </p>
// // // //               <p className="text-sm text-yellow-600 mb-6">
// // // //                 Are you sure you want to finish the quiz now?
// // // //               </p>
// // // //               <div className="flex gap-3">
// // // //                 <button
// // // //                   onClick={cancelFinishQuiz}
// // // //                   className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
// // // //                 >
// // // //                   Continue Quiz
// // // //                 </button>
// // // //                 <button
// // // //                   onClick={confirmFinishQuiz}
// // // //                   className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
// // // //                 >
// // // //                   Finish Now
// // // //                 </button>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         )}

// // // //         <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// // // //           {/* Header with stats */}
// // // //           <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
// // // //             <div className="flex items-center gap-4">
// // // //               <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
// // // //                 Question {currentQuestionIndex + 1} of {questions.length}
// // // //               </span>
// // // //               <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
// // // //                 Score: {Object.values(selectedAnswers).filter(a => a.isCorrect).length}/{questions.length}
// // // //               </span>
// // // //               <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
// // // //                 Answered: {answeredCount}/{questions.length}
// // // //               </span>
// // // //             </div>
// // // //             <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
// // // //               <Clock className="w-4 h-4" />
// // // //               {formatTime(quizTime)}
// // // //             </div>
// // // //           </div>
          
// // // //           {/* Progress bar */}
// // // //           <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
// // // //             <div
// // // //               className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
// // // //               style={{ width: `${progressPercentage}%` }}
// // // //             />
// // // //           </div>
          
// // // //           {/* Question navigation dots */}
// // // //           <div className="flex flex-wrap gap-2 mb-6">
// // // //             {questions.map((_, idx) => (
// // // //               <button
// // // //                 key={idx}
// // // //                 onClick={() => jumpToQuestion(idx)}
// // // //                 className={`w-8 h-8 rounded-full text-xs font-medium transition-all ${
// // // //                   idx === currentQuestionIndex
// // // //                     ? 'bg-indigo-600 text-white'
// // // //                     : selectedAnswers[idx]
// // // //                     ? selectedAnswers[idx].isCorrect
// // // //                       ? 'bg-green-500 text-white'
// // // //                       : 'bg-red-500 text-white'
// // // //                     : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
// // // //                 }`}
// // // //               >
// // // //                 {idx + 1}
// // // //               </button>
// // // //             ))}
// // // //           </div>
          
// // // //           {/* Question */}
// // // //           <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
// // // //             Q{currentQuestion.id}. {currentQuestion.question}
// // // //           </h2>
          
// // // //           {/* Options */}
// // // //           <div className="space-y-3 mb-8">
// // // //             {Object.entries(currentQuestion.options).map(([key, value]) => {
// // // //               const isSelected = currentAnswer?.selected === key;
// // // //               const isCorrect = currentAnswer?.correct === key;
// // // //               const showCorrect = currentAnswer && isCorrect;
// // // //               const showWrong = currentAnswer && isSelected && !currentAnswer.isCorrect;
              
// // // //               return (
// // // //                 <button
// // // //                   key={key}
// // // //                   onClick={() => handleAnswerSelect(key)}
// // // //                   disabled={currentAnswer}
// // // //                   className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
// // // //                     showCorrect
// // // //                       ? 'bg-green-50 border-green-500 shadow-sm'
// // // //                       : showWrong
// // // //                       ? 'bg-red-50 border-red-500 shadow-sm'
// // // //                       : isSelected
// // // //                       ? 'bg-indigo-50 border-indigo-500 shadow-sm'
// // // //                       : 'bg-white border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
// // // //                   } ${currentAnswer ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
// // // //                 >
// // // //                   <div className="flex items-center gap-3">
// // // //                     <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${
// // // //                       showCorrect
// // // //                         ? 'bg-green-500 text-white'
// // // //                         : showWrong
// // // //                         ? 'bg-red-500 text-white'
// // // //                         : isSelected
// // // //                         ? 'bg-indigo-500 text-white'
// // // //                         : 'bg-gray-200 text-gray-700'
// // // //                     }`}>
// // // //                       {key.toUpperCase()}
// // // //                     </span>
// // // //                     <span className="flex-1 text-gray-800 text-left">{value}</span>
// // // //                     {showCorrect && <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />}
// // // //                     {showWrong && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
// // // //                   </div>
// // // //                 </button>
// // // //               );
// // // //             })}
// // // //           </div>
          
// // // //           {/* Explanation for current question */}
// // // //           {currentAnswer && currentQuestion.explanation && (
// // // //             <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
// // // //               <p className="font-medium text-blue-800 mb-2">Explanation:</p>
// // // //               <p className="text-blue-700">{currentQuestion.explanation}</p>
// // // //             </div>
// // // //           )}
          
// // // //           {/* Navigation buttons */}
// // // //           <div className="flex flex-col sm:flex-row gap-4">
// // // //             <button
// // // //               onClick={handlePrevious}
// // // //               disabled={currentQuestionIndex === 0}
// // // //               className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-medium rounded-lg transition-colors flex-1"
// // // //             >
// // // //               Previous Question
// // // //             </button>
            
// // // //             <button
// // // //               onClick={handleFinishEarly}
// // // //               className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition-colors flex-1 shadow-lg hover:shadow-xl"
// // // //             >
// // // //               Finish Quiz Early
// // // //             </button>
            
// // // //             <button
// // // //               onClick={handleNext}
// // // //               disabled={!currentAnswer}
// // // //               className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition-colors flex-1 shadow-lg hover:shadow-xl disabled:shadow-none"
// // // //             >
// // // //               {currentQuestionIndex === questions.length - 1 ? 'Final Submit' : 'Next Question'}
// // // //             </button>
// // // //           </div>

// // // //           {/* Early finish info box */}
// // // //           <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
// // // //             <p className="text-sm text-yellow-700 text-center">
// // // //               <strong>Tip:</strong> You can finish the quiz early using the "Finish Quiz Early" button. 
// // // //               Unanswered questions will be marked as incomplete.
// // // //             </p>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // // Add the missing Code icon component
// // // // const Code = ({ className = "w-6 h-6" }) => (
// // // //   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // //     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
// // // //   </svg>
// // // // );

// // // // export default App;


// // import React, { useState, useRef } from 'react';
// // import { Upload, CheckCircle, XCircle, Award, RotateCcw, BookOpen, Clock, BarChart3, Download, FileText, File, Grid } from 'lucide-react';
// // import * as pdfjsLib from 'pdfjs-dist';

// // // Configure PDF.js worker
// // pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// // const App = () => {
// //   const [questions, setQuestions] = useState([]);
// //   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
// //   const [selectedAnswers, setSelectedAnswers] = useState({});
// //   const [showResults, setShowResults] = useState(false);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [quizStarted, setQuizStarted] = useState(false);
// //   const [quizTime, setQuizTime] = useState(0);
// //   const [timerActive, setTimerActive] = useState(false);
// //   const [showFinishConfirm, setShowFinishConfirm] = useState(false);
// //   const [showExportOptions, setShowExportOptions] = useState(false);
// //   const fileInputRef = useRef(null);
// //   const timerRef = useRef(null);

// //   // Parse PDF content function
// //   const parsePDFContent = async (file) => {
// //     setIsLoading(true);
// //     try {
// //       const arrayBuffer = await file.arrayBuffer();
// //       const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
// //       let fullText = '';
// //       for (let i = 1; i <= pdf.numPages; i++) {
// //         const page = await pdf.getPage(i);
// //         const textContent = await page.getTextContent();
// //         const pageText = textContent.items.map(item => item.str).join(' ');
// //         fullText += pageText + '\n';
// //       }
      
// //       return parseQuestionsFromText(fullText);
// //     } catch (error) {
// //       console.error('Error parsing PDF:', error);
// //       alert('Error parsing PDF. Please ensure the file is a valid PDF with properly formatted MCQ questions.');
// //       return [];
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   // Parse questions from text
// //   const parseQuestionsFromText = (text) => {
// //     const parsedQuestions = [];
    
// //     const patterns = [
// //       /(\d+)\.\s*(.+?)(?=\d+\.\s*|$)/gs,
// //       /(?:Q|Question\s*)(\d+)\.?\s*(.+?)(?=(?:Q|Question\s*)\d+\.?\s*|$)/gis,
// //       /(\d+)\)\s*(.+?)(?=\d+\)\s*|$)/gs
// //     ];
    
// //     let matches = [];
// //     patterns.forEach(pattern => {
// //       const patternMatches = [...text.matchAll(pattern)];
// //       if (patternMatches.length > matches.length) {
// //         matches = patternMatches;
// //       }
// //     });
    
// //     matches.forEach(match => {
// //       const questionBlock = match[2];
      
// //       const optionPatterns = [
// //         /([a-d])[\.\)]\s*(.+?)(?=[a-d][\.\)]|Answer:|$)/gi,
// //         /\(([a-d])\)\s*(.+?)(?=\([a-d]\)|Answer:|$)/gi,
// //         /([A-D])[\.\)]\s*(.+?)(?=[A-D][\.\)]|Answer:|$)/g
// //       ];
      
// //       let options = [];
// //       optionPatterns.forEach(pattern => {
// //         const optionMatches = [...questionBlock.matchAll(pattern)];
// //         if (optionMatches.length >= 4) {
// //           options = optionMatches;
// //         }
// //       });
      
// //       if (options.length >= 4) {
// //         const firstOptionPattern = /([a-dA-D])[\.\)]/;
// //         const questionText = questionBlock.split(firstOptionPattern)[0].trim();
        
// //         const optionsObj = {};
// //         options.forEach(opt => {
// //           const letter = opt[1].toLowerCase();
// //           optionsObj[letter] = opt[2].trim();
// //         });
        
// //         const answerPatterns = [
// //           /Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
// //           /Correct\s*Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
// //           /Ans\.?\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i
// //         ];
        
// //         let correctAnswer = null;
// //         answerPatterns.forEach(pattern => {
// //           const answerMatch = questionBlock.match(pattern);
// //           if (answerMatch) {
// //             correctAnswer = answerMatch[1].toLowerCase();
// //           }
// //         });
        
// //         if (questionText && Object.keys(optionsObj).length === 4 && correctAnswer) {
// //           parsedQuestions.push({
// //             id: match[1],
// //             question: questionText,
// //             options: optionsObj,
// //             correctAnswer: correctAnswer,
// //             explanation: extractExplanation(questionBlock)
// //           });
// //         }
// //       }
// //     });
    
// //     return parsedQuestions;
// //   };

// //   const extractExplanation = (questionBlock) => {
// //     const explanationMatch = questionBlock.match(/Explanation:\s*(.+?)(?=Question|\d+\.|$)/i);
// //     return explanationMatch ? explanationMatch[1].trim() : null;
// //   };

// //   const startTimer = () => {
// //     setQuizTime(0);
// //     setTimerActive(true);
// //     timerRef.current = setInterval(() => {
// //       setQuizTime(prev => prev + 1);
// //     }, 1000);
// //   };

// //   const stopTimer = () => {
// //     setTimerActive(false);
// //     if (timerRef.current) {
// //       clearInterval(timerRef.current);
// //     }
// //   };

// //   const formatTime = (seconds) => {
// //     const mins = Math.floor(seconds / 60);
// //     const secs = seconds % 60;
// //     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
// //   };

// //   const handleFileUpload = async (event) => {
// //     const file = event.target.files[0];
// //     if (!file) return;
    
// //     if (file.type !== 'application/pdf') {
// //       alert('Please upload a valid PDF file');
// //       return;
// //     }
    
// //     if (file.size > 10 * 1024 * 1024) {
// //       alert('File size too large. Please upload a PDF smaller than 10MB.');
// //       return;
// //     }
    
// //     const parsedQuestions = await parsePDFContent(file);
    
// //     if (parsedQuestions.length > 0) {
// //       setQuestions(parsedQuestions);
// //       setCurrentQuestionIndex(0);
// //       setSelectedAnswers({});
// //       setShowResults(false);
// //       setQuizStarted(false);
// //       setQuizTime(0);
// //     } else {
// //       alert('No valid MCQ questions found in the PDF. Please check the format and try again.');
// //     }
// //   };

// //   const handleAnswerSelect = (option) => {
// //     if (showResults) return;
    
// //     const currentQuestion = questions[currentQuestionIndex];
// //     const isCorrect = option === currentQuestion.correctAnswer;
    
// //     setSelectedAnswers(prev => ({
// //       ...prev,
// //       [currentQuestionIndex]: {
// //         selected: option,
// //         correct: currentQuestion.correctAnswer,
// //         isCorrect: isCorrect,
// //         timestamp: Date.now()
// //       }
// //     }));
// //   };

// //   const handleNext = () => {
// //     if (currentQuestionIndex < questions.length - 1) {
// //       setCurrentQuestionIndex(prev => prev + 1);
// //     } else {
// //       completeQuiz();
// //     }
// //   };

// //   const handlePrevious = () => {
// //     if (currentQuestionIndex > 0) {
// //       setCurrentQuestionIndex(prev => prev - 1);
// //     }
// //   };

// //   const jumpToQuestion = (index) => {
// //     setCurrentQuestionIndex(index);
// //   };

// //   const completeQuiz = () => {
// //     stopTimer();
// //     setShowResults(true);
// //     setShowFinishConfirm(false);
// //   };

// //   const handleFinishQuiz = () => {
// //     setShowFinishConfirm(true);
// //   };

// //   const confirmFinishQuiz = () => {
// //     completeQuiz();
// //   };

// //   const cancelFinishQuiz = () => {
// //     setShowFinishConfirm(false);
// //   };

// //   const calculateResults = () => {
// //     const total = questions.length;
// //     const answered = Object.keys(selectedAnswers).length;
// //     const correct = Object.values(selectedAnswers).filter(a => a.isCorrect).length;
// //     const wrong = answered - correct;
// //     const unanswered = total - answered;
// //     const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
// //     const accuracy = answered > 0 ? ((correct / answered) * 100).toFixed(1) : 0;
// //     const timePerQuestion = answered > 0 ? (quizTime / answered).toFixed(1) : 0;
    
// //     return { total, answered, correct, wrong, unanswered, percentage, accuracy, timePerQuestion };
// //   };

// //   const resetQuiz = () => {
// //     setCurrentQuestionIndex(0);
// //     setSelectedAnswers({});
// //     setShowResults(false);
// //     setQuizStarted(false);
// //     setQuizTime(0);
// //     setShowExportOptions(false);
// //     if (fileInputRef.current) {
// //       fileInputRef.current.value = '';
// //     }
// //   };

// //   const startQuiz = () => {
// //     setQuizStarted(true);
// //     startTimer();
// //   };

// //   const exportToPDF = () => {
// //     const results = calculateResults();
// //     const content = generateExportContent(results);
// //     const blob = new Blob([content], { type: 'application/pdf' });
// //     downloadFile(blob, 'quiz-results.pdf');
// //   };

// //   const exportToWord = () => {
// //     const results = calculateResults();
// //     const content = generateExportContent(results);
// //     const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
// //     downloadFile(blob, 'quiz-results.docx');
// //   };

// //   const exportToJSON = () => {
// //     const results = calculateResults();
// //     const data = {
// //       quizInfo: {
// //         title: "MCQ Quiz Results",
// //         date: new Date().toISOString(),
// //         duration: formatTime(quizTime),
// //         totalQuestions: results.total
// //       },
// //       performance: {
// //         score: `${results.correct}/${results.total}`,
// //         percentage: `${results.percentage}%`,
// //         accuracy: `${results.accuracy}%`,
// //         correctAnswers: results.correct,
// //         wrongAnswers: results.wrong,
// //         unanswered: results.unanswered,
// //         averageTimePerQuestion: `${results.timePerQuestion}s`
// //       },
// //       detailedResults: questions.map((q, idx) => ({
// //         questionNumber: parseInt(q.id),
// //         question: q.question,
// //         userAnswer: selectedAnswers[idx]?.selected || 'Not answered',
// //         correctAnswer: q.correctAnswer,
// //         isCorrect: selectedAnswers[idx]?.isCorrect || false,
// //         options: q.options,
// //         explanation: q.explanation || 'No explanation provided'
// //       }))
// //     };
    
// //     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
// //     downloadFile(blob, `quiz-results-${new Date().getTime()}.json`);
// //   };

// //   const downloadFile = (blob, filename) => {
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement('a');
// //     a.href = url;
// //     a.download = filename;
// //     document.body.appendChild(a);
// //     a.click();
// //     document.body.removeChild(a);
// //     URL.revokeObjectURL(url);
// //   };

// //   const generateExportContent = (results) => {
// //     return `
// // QUIZ RESULTS REPORT
// // Generated on: ${new Date().toLocaleDateString()}
// // Quiz Duration: ${formatTime(quizTime)}

// // OVERALL PERFORMANCE:
// // ====================
// // Total Questions: ${results.total}
// // Answered: ${results.answered}
// // Correct Answers: ${results.correct}
// // Wrong Answers: ${results.wrong}
// // Unanswered: ${results.unanswered}
// // Score: ${results.correct}/${results.total} (${results.percentage}%)
// // Accuracy: ${results.accuracy}%
// // Average Time per Question: ${results.timePerQuestion}s

// // DETAILED QUESTION ANALYSIS:
// // ===========================
// // ${questions.map((q, idx) => {
// //   const answer = selectedAnswers[idx];
// //   return `
// // QUESTION ${q.id}:
// // ${q.question}

// // Options:
// // a) ${q.options.a}
// // b) ${q.options.b}
// // c) ${q.options.c}
// // d) ${q.options.d}

// // Your Answer: ${answer?.selected ? `${answer.selected.toUpperCase()}) ${q.options[answer.selected]}` : 'Not answered'}
// // Correct Answer: ${q.correctAnswer.toUpperCase()}) ${q.options[q.correctAnswer]}
// // Status: ${answer?.isCorrect ? 'CORRECT' : answer ? 'WRONG' : 'UNANSWERED'}
// // ${q.explanation ? `Explanation: ${q.explanation}` : ''}
// // ${'-'.repeat(50)}`;
// // }).join('\n')}
// //     `.trim();
// //   };

// //   const showExportMenu = () => {
// //     setShowExportOptions(true);
// //   };

// //   const hideExportMenu = () => {
// //     setShowExportOptions(false);
// //   };

// //   // Calculate number of rows needed for question matrix (10 columns)
// //   const getQuestionMatrix = () => {
// //     const rows = [];
// //     const cols = 10;
// //     const totalRows = Math.ceil(questions.length / cols);
    
// //     for (let row = 0; row < totalRows; row++) {
// //       const rowQuestions = [];
// //       for (let col = 0; col < cols; col++) {
// //         const index = row * cols + col;
// //         if (index < questions.length) {
// //           rowQuestions.push({
// //             index,
// //             number: questions[index].id,
// //             answered: selectedAnswers[index] !== undefined,
// //             correct: selectedAnswers[index]?.isCorrect,
// //             current: index === currentQuestionIndex
// //           });
// //         }
// //       }
// //       rows.push(rowQuestions);
// //     }
// //     return rows;
// //   };

// //   if (questions.length === 0) {
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //         <div className="max-w-4xl mx-auto">
// //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// //             <div className="text-center mb-8">
// //               <BookOpen className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
// //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">MCQ Quiz Master</h1>
// //               <p className="text-gray-600 text-lg">Upload a PDF file containing MCQ questions to begin your assessment</p>
// //             </div>
            
// //             <div className="border-4 border-dashed border-indigo-200 rounded-xl p-8 sm:p-12 text-center hover:border-indigo-400 transition-colors mb-8">
// //               <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
// //               <label htmlFor="pdf-upload" className="cursor-pointer">
// //                 <span className="text-lg font-semibold text-indigo-600 hover:text-indigo-700">
// //                   {isLoading ? 'Processing PDF...' : 'Click to upload PDF'}
// //                 </span>
// //                 <input
// //                   id="pdf-upload"
// //                   ref={fileInputRef}
// //                   type="file"
// //                   accept=".pdf"
// //                   onChange={handleFileUpload}
// //                   className="hidden"
// //                   disabled={isLoading}
// //                 />
// //               </label>
// //               <p className="text-sm text-gray-500 mt-2">PDF files only (max 10MB)</p>
// //             </div>
            
// //             <div className="grid md:grid-cols-2 gap-6">
// //               <div className="p-4 bg-blue-50 rounded-lg">
// //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// //                   <CheckCircle className="w-5 h-5 text-green-500" />
// //                   Supported Formats:
// //                 </h3>
// //                 <ul className="text-sm text-gray-600 space-y-2">
// //                   <li>• Questions numbered (e.g., "1", "2", "Q1", "Q2)")</li>
// //                   <li>• Four options labeled a), b), c), d) or A., B., C., D.</li>
// //                   <li>• Answer specified as "Answer: a)", "Correct Answer: (b)", etc.</li>
// //                   <li>• Optional explanations after answers</li>
// //                 </ul>
// //               </div>
              
// //               <div className="p-4 bg-green-50 rounded-lg">
// //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// //                   <Award className="w-5 h-5 text-yellow-500" />
// //                   Features:
// //                 </h3>
// //                 <ul className="text-sm text-gray-600 space-y-2">
// //                   <li>• Timer and progress tracking</li>
// //                   <li>• Detailed performance analytics</li>
// //                   <li>• Question navigation matrix</li>
// //                   <li>• Multiple export formats (PDF, Word, JSON)</li>
// //                   <li>• Explanation support</li>
// //                 </ul>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (!quizStarted) {
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //         <div className="max-w-4xl mx-auto">
// //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// //             <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">Quiz Ready to Start!</h1>
            
// //             <div className="grid md:grid-cols-3 gap-6 mb-8">
// //               <div className="text-center p-4 bg-blue-50 rounded-lg">
// //                 <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
// //                 <p className="text-2xl font-bold text-blue-600">{questions.length}</p>
// //                 <p className="text-sm text-gray-600">Total Questions</p>
// //               </div>
              
// //               <div className="text-center p-4 bg-green-50 rounded-lg">
// //                 <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
// //                 <p className="text-lg font-bold text-green-600">Timed Quiz</p>
// //                 <p className="text-sm text-gray-600">Track your pace</p>
// //               </div>
              
// //               <div className="text-center p-4 bg-purple-50 rounded-lg">
// //                 <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
// //                 <p className="text-lg font-bold text-purple-600">Detailed Analytics</p>
// //                 <p className="text-sm text-gray-600">Performance insights</p>
// //               </div>
// //             </div>
            
// //             <div className="text-center mb-6">
// //               <button
// //                 onClick={startQuiz}
// //                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
// //               >
// //                 Start Quiz Now
// //               </button>
// //             </div>
            
// //             <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //               <button
// //                 onClick={() => setQuestions([])}
// //                 className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
// //               >
// //                 Upload Different PDF
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (showResults) {
// //     const results = calculateResults();
// //     const scoreColor = results.percentage >= 80 ? 'text-green-600' : 
// //                       results.percentage >= 60 ? 'text-yellow-600' : 'text-red-600';
    
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //         <div className="max-w-6xl mx-auto">
// //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// //             <div className="text-center mb-8">
// //               <Award className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
// //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
// //               <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
// //                 <p className="text-2xl text-indigo-600 font-bold">Score: {results.correct}/{results.total}</p>
// //                 <p className={`text-2xl font-bold ${scoreColor}`}>{results.percentage}%</p>
// //                 <p className="text-lg text-gray-600">Time: {formatTime(quizTime)}</p>
// //               </div>
// //             </div>
            
// //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
// //               <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
// //                 <p className="text-3xl font-bold text-green-600">{results.correct}</p>
// //                 <p className="text-sm text-gray-600">Correct Answers</p>
// //                 <p className="text-xs text-green-500">{results.accuracy}% accuracy</p>
// //               </div>
// //               <div className="bg-red-50 p-4 rounded-lg text-center border border-red-200">
// //                 <p className="text-3xl font-bold text-red-600">{results.wrong}</p>
// //                 <p className="text-sm text-gray-600">Wrong Answers</p>
// //               </div>
// //               <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
// //                 <p className="text-3xl font-bold text-gray-600">{results.unanswered}</p>
// //                 <p className="text-sm text-gray-600">Unanswered</p>
// //               </div>
// //               <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
// //                 <p className="text-3xl font-bold text-blue-600">{results.total}</p>
// //                 <p className="text-sm text-gray-600">Total Questions</p>
// //                 <p className="text-xs text-blue-500">{results.timePerQuestion}s avg</p>
// //               </div>
// //             </div>
            
// //             {/* Export Options Modal */}
// //             {showExportOptions && (
// //               <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //                 <div className="bg-white rounded-2xl p-6 max-w-md w-full">
// //                   <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                     <Download className="w-6 h-6" />
// //                     Export Results
// //                   </h3>
// //                   <p className="text-gray-600 mb-6">Choose your preferred export format:</p>
                  
// //                   <div className="space-y-3">
// //                     <button
// //                       onClick={exportToPDF}
// //                       className="w-full flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
// //                     >
// //                       <FileText className="w-6 h-6 text-red-500" />
// //                       <div className="text-left">
// //                         <p className="font-semibold text-gray-800">Export as PDF</p>
// //                         <p className="text-sm text-gray-600">Best for printing and sharing</p>
// //                       </div>
// //                     </button>
                    
// //                     <button
// //                       onClick={exportToWord}
// //                       className="w-full flex items-center gap-3 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
// //                     >
// //                       <File className="w-6 h-6 text-blue-500" />
// //                       <div className="text-left">
// //                         <p className="font-semibold text-gray-800">Export as Word Document</p>
// //                         <p className="text-sm text-gray-600">Editable format for further analysis</p>
// //                       </div>
// //                     </button>
                    
// //                     <button
// //                       onClick={exportToJSON}
// //                       className="w-full flex items-center gap-3 p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
// //                     >
// //                       <Code className="w-6 h-6 text-green-500" />
// //                       <div className="text-left">
// //                         <p className="font-semibold text-gray-800">Export as JSON</p>
// //                         <p className="text-sm text-gray-600">Raw data for developers</p>
// //                       </div>
// //                     </button>
// //                   </div>
                  
// //                   <button
// //                     onClick={hideExportMenu}
// //                     className="w-full mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
// //                   >
// //                     Cancel
// //                   </button>
// //                 </div>
// //               </div>
// //             )}
            
// //             <div className="mb-6">
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <BarChart3 className="w-6 h-6" />
// //                 Detailed Review
// //               </h3>
// //               <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
// //                 {questions.map((q, idx) => {
// //                   const answer = selectedAnswers[idx];
// //                   return (
// //                     <div key={idx} className={`border rounded-lg p-4 ${answer?.isCorrect ? 'border-green-200 bg-green-50' : answer ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
// //                       <div className="flex items-start gap-3 mb-3">
// //                         {answer?.isCorrect ? (
// //                           <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
// //                         ) : answer ? (
// //                           <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
// //                         ) : (
// //                           <div className="w-6 h-6 flex-shrink-0 mt-1 border-2 border-gray-300 rounded-full" />
// //                         )}
// //                         <div className="flex-1">
// //                           <p className="font-semibold text-gray-800 mb-2">Q{q.id}. {q.question}</p>
                          
// //                           <div className="grid sm:grid-cols-2 gap-2 mb-3">
// //                             {Object.entries(q.options).map(([key, value]) => (
// //                               <div key={key} className={`p-2 rounded border ${
// //                                 key === q.correctAnswer 
// //                                   ? 'bg-green-100 border-green-300' 
// //                                   : answer?.selected === key 
// //                                     ? 'bg-red-100 border-red-300'
// //                                     : 'bg-gray-50 border-gray-200'
// //                               }`}>
// //                                 <span className="font-medium">{key.toUpperCase()})</span> {value}
// //                                 {key === q.correctAnswer && <CheckCircle className="w-4 h-4 text-green-500 inline ml-2" />}
// //                               </div>
// //                             ))}
// //                           </div>
                          
// //                           {answer && (
// //                             <div className="text-sm space-y-1">
// //                               <p className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
// //                                 Your answer: {answer.selected.toUpperCase()}) {q.options[answer.selected]}
// //                               </p>
// //                               {!answer.isCorrect && (
// //                                 <p className="text-green-600 font-medium">
// //                                   Correct answer: {answer.correct.toUpperCase()}) {q.options[answer.correct]}
// //                                 </p>
// //                               )}
// //                             </div>
// //                           )}
                          
// //                           {!answer && (
// //                             <p className="text-gray-500 text-sm">Not answered</p>
// //                           )}
                          
// //                           {q.explanation && (
// //                             <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
// //                               <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
// //                               <p className="text-sm text-blue-700">{q.explanation}</p>
// //                             </div>
// //                           )}
// //                         </div>
// //                       </div>
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             </div>
            
// //             <div className="flex flex-col sm:flex-row gap-4">
// //               <button
// //                 onClick={resetQuiz}
// //                 className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// //               >
// //                 <RotateCcw className="w-5 h-5" />
// //                 Retake Quiz
// //               </button>
// //               <button
// //                 onClick={showExportMenu}
// //                 className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// //               >
// //                 <Download className="w-5 h-5" />
// //                 Export Results
// //               </button>
// //               <button
// //                 onClick={() => setQuestions([])}
// //                 className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
// //               >
// //                 New PDF
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const currentQuestion = questions[currentQuestionIndex];
// //   const currentAnswer = selectedAnswers[currentQuestionIndex];
// //   const answeredCount = Object.keys(selectedAnswers).length;
// //   const questionMatrix = getQuestionMatrix();

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //       <div className="max-w-7xl mx-auto">
// //         {/* Finish Confirmation Modal */}
// //         {showFinishConfirm && (
// //           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //             <div className="bg-white rounded-2xl p-6 max-w-md w-full">
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <Award className="w-6 h-6 text-yellow-500" />
// //                 Finish Quiz?
// //               </h3>
// //               <p className="text-gray-600 mb-2">
// //                 You have answered <strong>{answeredCount} out of {questions.length}</strong> questions.
// //               </p>
// //               <p className="text-gray-600 mb-4">
// //                 {questions.length - answeredCount} questions will be marked as unanswered.
// //               </p>
// //               <p className="text-sm text-yellow-600 mb-6">
// //                 Are you sure you want to finish the quiz now?
// //               </p>
// //               <div className="flex gap-3">
// //                 <button
// //                   onClick={cancelFinishQuiz}
// //                   className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
// //                 >
// //                   Continue Quiz
// //                 </button>
// //                 <button
// //                   onClick={confirmFinishQuiz}
// //                   className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
// //                 >
// //                   Finish Quiz
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
// //           <div className="flex flex-col lg:flex-row">
// //             {/* Left Side - Question Matrix */}
// //             <div className="lg:w-1/4 bg-gray-50 p-6 border-r border-gray-200">
// //               <div className="flex items-center gap-2 mb-4">
// //                 <Grid className="w-5 h-5 text-indigo-600" />
// //                 <h3 className="font-semibold text-gray-800">Question</h3>
// //               </div>
              
// //               <div className="space-y-3">
// //                 {questionMatrix.map((row, rowIndex) => (
// //                   <div key={rowIndex} className="flex gap-2 justify-center">
// //                     {row.map((q) => (
// //                       <button
// //                         key={q.index}
// //                         onClick={() => jumpToQuestion(q.index)}
// //                         className={`w-8 h-8 rounded-lg text-sm font-medium transition-all transform hover:scale-110 ${
// //                           q.current
// //                             ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
// //                             : q.answered
// //                             ? q.correct
// //                               ? 'bg-green-500 text-white shadow-md'
// //                               : 'bg-red-500 text-white shadow-md'
// //                             : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
// //                         }`}
// //                         title={`Question ${q.number}${q.current ? ' (Current)' : ''}`}
// //                       >
// //                         {q.number}
// //                       </button>
// //                     ))}
// //                   </div>
// //                 ))}
// //               </div>

// //               {/* Progress Stats */}
// //               <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
// //                 <div className="grid grid-cols-2 gap-3 text-xs">
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-indigo-600 rounded"></div>
// //                     <span>Current</span>
// //                   </div>
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-green-500 rounded"></div>
// //                     <span>Correct</span>
// //                   </div>
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-red-500 rounded"></div>
// //                     <span>Wrong</span>
// //                   </div>
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-gray-300 rounded"></div>
// //                     <span>Unanswered</span>
// //                   </div>
// //                 </div>
                
// //                 <div className="mt-4 pt-4 border-t border-gray-200">
// //                   <div className="flex justify-between text-sm">
// //                     <span className="text-gray-600">Progress:</span>
// //                     <span className="font-semibold text-indigo-600">
// //                       {answeredCount}/{questions.length}
// //                     </span>
// //                   </div>
// //                   <div className="flex justify-between text-sm mt-1">
// //                     <span className="text-gray-600">Time:</span>
// //                     <span className="font-semibold text-gray-700">{formatTime(quizTime)}</span>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Finish Quiz Button */}
// //               <button
// //                 onClick={handleFinishQuiz}
// //                 className="w-full mt-4 px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg"
// //               >
// //                 Finish Quiz
// //               </button>
// //             </div>

// //             {/* Right Side - Current Question */}
// //             <div className="lg:w-3/4 p-6 sm:p-8">
// //               {/* Header with stats */}
// //               <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
// //                 <div className="flex items-center gap-4">
// //                   <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
// //                     Question {currentQuestionIndex + 1} of {questions.length}
// //                   </span>
// //                   <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
// //                     Score: {Object.values(selectedAnswers).filter(a => a.isCorrect).length}/{questions.length}
// //                   </span>
// //                 </div>
// //                 <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
// //                   <Clock className="w-4 h-4" />
// //                   {formatTime(quizTime)}
// //                 </div>
// //               </div>
              
// //               {/* Progress bar */}
// //               <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
// //                 <div
// //                   className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
// //                   style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
// //                 />
// //               </div>
              
// //               {/* Question */}
// //               <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
// //                 Q{currentQuestion.id}. {currentQuestion.question}
// //               </h2>
              
// //               {/* Options */}
// //               <div className="space-y-3 mb-8">
// //                 {Object.entries(currentQuestion.options).map(([key, value]) => {
// //                   const isSelected = currentAnswer?.selected === key;
// //                   const isCorrect = currentAnswer?.correct === key;
// //                   const showCorrect = currentAnswer && isCorrect;
// //                   const showWrong = currentAnswer && isSelected && !currentAnswer.isCorrect;
                  
// //                   return (
// //                     <button
// //                       key={key}
// //                       onClick={() => handleAnswerSelect(key)}
// //                       disabled={currentAnswer}
// //                       className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
// //                         showCorrect
// //                           ? 'bg-green-50 border-green-500 shadow-sm'
// //                           : showWrong
// //                           ? 'bg-red-50 border-red-500 shadow-sm'
// //                           : isSelected
// //                           ? 'bg-indigo-50 border-indigo-500 shadow-sm'
// //                           : 'bg-white border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
// //                       } ${currentAnswer ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
// //                     >
// //                       <div className="flex items-center gap-3">
// //                         <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${
// //                           showCorrect
// //                             ? 'bg-green-500 text-white'
// //                             : showWrong
// //                             ? 'bg-red-500 text-white'
// //                             : isSelected
// //                             ? 'bg-indigo-500 text-white'
// //                             : 'bg-gray-200 text-gray-700'
// //                         }`}>
// //                           {key.toUpperCase()}
// //                         </span>
// //                         <span className="flex-1 text-gray-800 text-left">{value}</span>
// //                         {showCorrect && <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />}
// //                         {showWrong && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
// //                       </div>
// //                     </button>
// //                   );
// //                 })}
// //               </div>
              
// //               {/* Explanation for current question */}
// //               {currentAnswer && currentQuestion.explanation && (
// //                 <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
// //                   <p className="font-medium text-blue-800 mb-2">Explanation:</p>
// //                   <p className="text-blue-700">{currentQuestion.explanation}</p>
// //                 </div>
// //               )}
              
// //               {/* Navigation buttons */}
// //               <div className="flex flex-col sm:flex-row gap-4">
// //                 <button
// //                   onClick={handlePrevious}
// //                   disabled={currentQuestionIndex === 0}
// //                   className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-medium rounded-lg transition-colors flex-1"
// //                 >
// //                   Previous Question
// //                 </button>
                
// //                 <button
// //                   onClick={handleNext}
// //                   disabled={!currentAnswer}
// //                   className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition-colors flex-1 shadow-lg hover:shadow-xl disabled:shadow-none"
// //                 >
// //                   {currentQuestionIndex === questions.length - 1 ? 'Final Submit' : 'Next Question'}
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // Add the missing Code icon component
// // const Code = ({ className = "w-6 h-6" }) => (
// //   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
// //   </svg>
// // );

// // export default App;




// // import React, { useState, useRef } from 'react';
// // import { Upload, CheckCircle, XCircle, Award, RotateCcw, BookOpen, Clock, BarChart3, Download, FileText, File, Grid } from 'lucide-react';
// // import * as pdfjsLib from 'pdfjs-dist';

// // // Configure PDF.js worker
// // pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// // const App = () => {
// //   const [questions, setQuestions] = useState([]);
// //   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
// //   const [selectedAnswers, setSelectedAnswers] = useState({});
// //   const [showResults, setShowResults] = useState(false);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [quizStarted, setQuizStarted] = useState(false);
// //   const [quizTime, setQuizTime] = useState(0);
// //   const [timerActive, setTimerActive] = useState(false);
// //   const [showFinishConfirm, setShowFinishConfirm] = useState(false);
// //   const [showExportOptions, setShowExportOptions] = useState(false);
// //   const fileInputRef = useRef(null);
// //   const timerRef = useRef(null);

// //   const parsePDFContent = async (file) => {
// //     setIsLoading(true);
// //     try {
// //       const arrayBuffer = await file.arrayBuffer();
// //       const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
// //       let fullText = '';
// //       for (let i = 1; i <= pdf.numPages; i++) {
// //         const page = await pdf.getPage(i);
// //         const textContent = await page.getTextContent();
// //         const pageText = textContent.items.map(item => item.str).join(' ');
// //         fullText += pageText + '\n';
// //       }
      
// //       return parseQuestionsFromText(fullText);
// //     } catch (error) {
// //       console.error('Error parsing PDF:', error);
// //       alert('Error parsing PDF. Please ensure the file is a valid PDF with properly formatted MCQ questions.');
// //       return [];
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const parseQuestionsFromText = (text) => {
// //     const parsedQuestions = [];
    
// //     console.log('Raw PDF text length:', text.length);
    
// //     // More comprehensive patterns
// //     const patterns = [
// //       /(?:^|\n|\r)(\d+)[\.\)]\s+(.+?)(?=(?:^\d+[\.\)])|(?=Answer:)|(?=ANSWER:)|$)/gms,
// //       /(?:^|\n|\r)(?:Q|Question\s*)(\d+)[\.\)]?\s+(.+?)(?=(?:^(?:\d+|Q))|(?=Answer:)|(?=ANSWER:)|$)/gmsi
// //     ];
    
// //     let allMatches = [];
// //     patterns.forEach(pattern => {
// //       const matches = [...text.matchAll(pattern)];
// //       console.log(`Pattern found ${matches.length} matches`);
// //       allMatches = [...allMatches, ...matches];
// //     });
    
// //     console.log('Total matches found:', allMatches.length);
    
// //     // Sort matches by their position in text to maintain order
// //     allMatches.sort((a, b) => a.index - b.index);
    
// //     allMatches.forEach((match, matchIndex) => {
// //       try {
// //         const questionNumber = match[1].trim();
// //         let questionBlock = match[2].trim();
        
// //         console.log(`Processing Q${questionNumber}: ${questionBlock.substring(0, 100)}...`);
        
// //         // Enhanced option extraction with multiple patterns
// //         const optionPatterns = [
// //           /([a-d])[\)\.]\s*(.+?)(?=[a-d][\)\.]|Answer:|ANSWER:|$)/gi,
// //           /\(([a-d])\)\s*(.+?)(?=\([a-d]\)|Answer:|ANSWER:|$)/gi,
// //           /([A-D])[\.\)]\s*(.+?)(?=[A-D][\.\)]|Answer:|ANSWER:|$)/g,
// //           /\n([a-d])\)\s*(.+?)(?=\n|$)/gi,
// //           /([a-d])\)\s*(.+?)(?=\s+[a-d]\)|\s+Answer:|\s+ANSWER:|$)/gi
// //         ];
        
// //         let options = [];
// //         optionPatterns.forEach(pattern => {
// //           const optionMatches = [...questionBlock.matchAll(pattern)];
// //           if (optionMatches.length >= 2) {
// //             options = optionMatches;
// //           }
// //         });
        
// //         // If no options found in current block, look ahead in text
// //         if (options.length < 2) {
// //           const nextText = text.substring(match.index + match[0].length, match.index + match[0].length + 500);
// //           optionPatterns.forEach(pattern => {
// //             const optionMatches = [...nextText.matchAll(pattern)];
// //             if (optionMatches.length >= 2) {
// //               options = optionMatches;
// //               questionBlock += ' ' + nextText.substring(0, 200);
// //             }
// //           });
// //         }
        
// //         if (options.length >= 2) {
// //           // Extract question text (before first option)
// //           const firstOptionMatch = questionBlock.match(/[a-d][\)\.]/i);
// //           let questionText = questionBlock;
// //           if (firstOptionMatch) {
// //             questionText = questionBlock.split(/[a-d][\)\.]/i)[0].trim();
// //           }
          
// //           const optionsObj = {};
// //           options.forEach(opt => {
// //             const letter = opt[1].toLowerCase();
// //             const optionText = opt[2].trim().replace(/^\s*-\s*/, '');
// //             optionsObj[letter] = optionText;
// //           });
          
// //           // Enhanced answer extraction - search in wider context
// //           const answerPatterns = [
// //             /Answer:\s*[\(\.]?([a-dA-D])[\)\.]?/i,
// //             /ANSWER:\s*[\(\.]?([a-dA-D])[\)\.]?/i,
// //             /Correct\s*Answer:\s*[\(\.]?([a-dA-D])[\)\.]?/i,
// //             /Ans\.?\s*[\(\.]?([a-dA-D])[\)\.]?/i,
// //             /Key:\s*([a-dA-D])/i,
// //             /Solution:\s*([a-dA-D])/i
// //           ];
          
// //           let correctAnswer = null;
          
// //           // First search in question block
// //           answerPatterns.forEach(pattern => {
// //             const answerMatch = questionBlock.match(pattern);
// //             if (answerMatch) {
// //               correctAnswer = answerMatch[1].toLowerCase();
// //             }
// //           });
          
// //           // If not found, search in the text after the question
// //           if (!correctAnswer) {
// //             const remainingText = text.substring(match.index + match[0].length, match.index + match[0].length + 300);
// //             answerPatterns.forEach(pattern => {
// //               const answerMatch = remainingText.match(pattern);
// //               if (answerMatch) {
// //                 correctAnswer = answerMatch[1].toLowerCase();
// //               }
// //             });
// //           }
          
// //           // If still not found, try to find answer in a separate line
// //           if (!correctAnswer) {
// //             const answerLineMatch = text.substring(match.index).match(/(?:Answer|ANSWER):?\s*[\(\.]?([a-dA-D])[\)\.]?/i);
// //             if (answerLineMatch) {
// //               correctAnswer = answerLineMatch[1].toLowerCase();
// //             }
// //           }
          
// //           // Only require question text and at least 2 options
// //           if (questionText && Object.keys(optionsObj).length >= 2) {
// //             parsedQuestions.push({
// //               id: questionNumber,
// //               question: questionText,
// //               options: optionsObj,
// //               correctAnswer: correctAnswer || 'a',
// //               explanation: extractExplanation(questionBlock),
// //               hasAllOptions: Object.keys(optionsObj).length === 4
// //             });
            
// //             console.log(`✅ Added Q${questionNumber} with ${Object.keys(optionsObj).length} options`);
// //           }
// //         } else {
// //           console.log(`❌ Skipped Q${questionNumber} - insufficient options: ${options.length}`);
// //         }
// //       } catch (error) {
// //         console.error(`Error parsing question at match ${matchIndex}:`, error);
// //       }
// //     });
    
// //     // Remove duplicates and sort by question number
// //     const uniqueQuestions = [];
// //     const seenNumbers = new Set();
    
// //     parsedQuestions.forEach(q => {
// //       const num = parseInt(q.id);
// //       if (!seenNumbers.has(num)) {
// //         seenNumbers.add(num);
// //         uniqueQuestions.push(q);
// //       }
// //     });
    
// //     // Sort by numeric value of question number
// //     uniqueQuestions.sort((a, b) => parseInt(a.id) - parseInt(b.id));
    
// //     console.log(`🎯 Final result: ${uniqueQuestions.length} unique questions`);
// //     console.log('Question numbers:', uniqueQuestions.map(q => q.id));
    
// //     return uniqueQuestions;
// //   };

// //   const extractExplanation = (questionBlock) => {
// //     const explanationMatch = questionBlock.match(/Explanation:\s*(.+?)(?=Question|\d+\.|$)/i);
// //     return explanationMatch ? explanationMatch[1].trim() : null;
// //   };

// //   const startTimer = () => {
// //     setQuizTime(0);
// //     setTimerActive(true);
// //     timerRef.current = setInterval(() => {
// //       setQuizTime(prev => prev + 1);
// //     }, 1000);
// //   };

// //   const stopTimer = () => {
// //     setTimerActive(false);
// //     if (timerRef.current) {
// //       clearInterval(timerRef.current);
// //     }
// //   };

// //   const formatTime = (seconds) => {
// //     const mins = Math.floor(seconds / 60);
// //     const secs = seconds % 60;
// //     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
// //   };

// //   const handleFileUpload = async (event) => {
// //     const file = event.target.files[0];
// //     if (!file) return;
    
// //     if (file.type !== 'application/pdf') {
// //       alert('Please upload a valid PDF file');
// //       return;
// //     }
    
// //     if (file.size > 10 * 1024 * 1024) {
// //       alert('File size too large. Please upload a PDF smaller than 10MB.');
// //       return;
// //     }
    
// //     const parsedQuestions = await parsePDFContent(file);
    
// //     if (parsedQuestions.length > 0) {
// //       setQuestions(parsedQuestions);
// //       setCurrentQuestionIndex(0);
// //       setSelectedAnswers({});
// //       setShowResults(false);
// //       setQuizStarted(false);
// //       setQuizTime(0);
// //     } else {
// //       alert('No valid MCQ questions found in the PDF. Please check the format and try again.');
// //     }
// //   };

// //   const handleAnswerSelect = (option) => {
// //     if (showResults) return;
    
// //     const currentQuestion = questions[currentQuestionIndex];
// //     const isCorrect = option === currentQuestion.correctAnswer;
    
// //     setSelectedAnswers(prev => ({
// //       ...prev,
// //       [currentQuestionIndex]: {
// //         selected: option,
// //         correct: currentQuestion.correctAnswer,
// //         isCorrect: isCorrect,
// //         timestamp: Date.now()
// //       }
// //     }));
// //   };

// //   const handleNext = () => {
// //     if (currentQuestionIndex < questions.length - 1) {
// //       setCurrentQuestionIndex(prev => prev + 1);
// //     } else {
// //       completeQuiz();
// //     }
// //   };

// //   const handlePrevious = () => {
// //     if (currentQuestionIndex > 0) {
// //       setCurrentQuestionIndex(prev => prev - 1);
// //     }
// //   };

// //   const jumpToQuestion = (index) => {
// //     setCurrentQuestionIndex(index);
// //   };

// //   const completeQuiz = () => {
// //     stopTimer();
// //     setShowResults(true);
// //     setShowFinishConfirm(false);
// //   };

// //   const handleFinishQuiz = () => {
// //     setShowFinishConfirm(true);
// //   };

// //   const confirmFinishQuiz = () => {
// //     completeQuiz();
// //   };

// //   const cancelFinishQuiz = () => {
// //     setShowFinishConfirm(false);
// //   };

// //   const calculateResults = () => {
// //     const total = questions.length;
// //     const answered = Object.keys(selectedAnswers).length;
// //     const correct = Object.values(selectedAnswers).filter(a => a.isCorrect).length;
// //     const wrong = answered - correct;
// //     const unanswered = total - answered;
// //     const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
// //     const accuracy = answered > 0 ? ((correct / answered) * 100).toFixed(1) : 0;
// //     const timePerQuestion = answered > 0 ? (quizTime / answered).toFixed(1) : 0;
    
// //     return { total, answered, correct, wrong, unanswered, percentage, accuracy, timePerQuestion };
// //   };

// //   const resetQuiz = () => {
// //     setCurrentQuestionIndex(0);
// //     setSelectedAnswers({});
// //     setShowResults(false);
// //     setQuizStarted(false);
// //     setQuizTime(0);
// //     setShowExportOptions(false);
// //     if (fileInputRef.current) {
// //       fileInputRef.current.value = '';
// //     }
// //   };

// //   const startQuiz = () => {
// //     setQuizStarted(true);
// //     startTimer();
// //   };

// //   // Enhanced export functionality
// //   const exportToPDF = () => {
// //     const results = calculateResults();
// //     const content = generateExportContent(results);
    
// //     // Create a Blob with the content
// //     const blob = new Blob([content], { type: 'text/plain' });
// //     downloadFile(blob, 'quiz-results.txt');
// //   };

// //   const exportToWord = () => {
// //     const results = calculateResults();
// //     const content = generateExportContent(results);
    
// //     // For Word, we'll create a simple text file that can be opened in Word
// //     const blob = new Blob([content], { type: 'application/msword' });
// //     downloadFile(blob, 'quiz-results.doc');
// //   };

// //   const exportToJSON = () => {
// //     const results = calculateResults();
// //     const data = {
// //       quizInfo: {
// //         title: "MCQ Quiz Results",
// //         date: new Date().toLocaleString(),
// //         duration: formatTime(quizTime),
// //         totalQuestions: results.total,
// //         timestamp: new Date().toISOString()
// //       },
// //       performance: {
// //         score: `${results.correct}/${results.total}`,
// //         percentage: `${results.percentage}%`,
// //         accuracy: `${results.accuracy}%`,
// //         correctAnswers: results.correct,
// //         wrongAnswers: results.wrong,
// //         unanswered: results.unanswered,
// //         averageTimePerQuestion: `${results.timePerQuestion}s`
// //       },
// //       detailedResults: questions.map((q, idx) => ({
// //         questionNumber: parseInt(q.id),
// //         question: q.question,
// //         userAnswer: selectedAnswers[idx]?.selected || 'Not answered',
// //         correctAnswer: q.correctAnswer,
// //         isCorrect: selectedAnswers[idx]?.isCorrect || false,
// //         options: q.options,
// //         explanation: q.explanation || 'No explanation provided',
// //         timeSpent: selectedAnswers[idx] ? 'Answered' : 'Not answered'
// //       })),
// //       questionAnalysis: {
// //         answered: results.answered,
// //         correct: results.correct,
// //         wrong: results.wrong,
// //         skipped: results.unanswered,
// //         completionRate: `${((results.answered / results.total) * 100).toFixed(1)}%`
// //       }
// //     };
    
// //     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
// //     downloadFile(blob, `quiz-results-${new Date().getTime()}.json`);
// //   };

// //   const downloadFile = (blob, filename) => {
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement('a');
// //     a.href = url;
// //     a.download = filename;
// //     document.body.appendChild(a);
// //     a.click();
// //     document.body.removeChild(a);
// //     URL.revokeObjectURL(url);
// //   };

// //   const generateExportContent = (results) => {
// //     return `
// // MCQ QUIZ RESULTS REPORT
// // ========================

// // Quiz Information:
// // -----------------
// // Date: ${new Date().toLocaleDateString()}
// // Time: ${new Date().toLocaleTimeString()}
// // Duration: ${formatTime(quizTime)}
// // Total Questions: ${results.total}

// // OVERALL PERFORMANCE:
// // ====================
// // Score: ${results.correct}/${results.total}
// // Percentage: ${results.percentage}%
// // Accuracy: ${results.accuracy}%
// // Correct Answers: ${results.correct}
// // Wrong Answers: ${results.wrong}
// // Unanswered: ${results.unanswered}
// // Average Time per Question: ${results.timePerQuestion}s

// // QUESTION-WISE ANALYSIS:
// // =======================
// // ${questions.map((q, idx) => {
// //   const answer = selectedAnswers[idx];
// //   const status = answer?.isCorrect ? 'CORRECT' : answer ? 'WRONG' : 'UNANSWERED';
// //   const statusIcon = answer?.isCorrect ? '✅' : answer ? '❌' : '⏸️';
  
// //   return `
// // ${statusIcon} QUESTION ${q.id}:
// // ${q.question}

// // Options:
// // a) ${q.options.a || 'N/A'}
// // b) ${q.options.b || 'N/A'}
// // c) ${q.options.c || 'N/A'}
// // d) ${q.options.d || 'N/A'}

// // Your Answer: ${answer?.selected ? `${answer.selected.toUpperCase()}) ${q.options[answer.selected]}` : 'Not answered'}
// // Correct Answer: ${q.correctAnswer.toUpperCase()}) ${q.options[q.correctAnswer]}
// // Status: ${status}
// // ${q.explanation ? `Explanation: ${q.explanation}` : ''}
// // ${'-'.repeat(60)}`;
// // }).join('\n')}

// // SUMMARY:
// // ========
// // This report was generated by the MCQ Quiz Master application.
// // Total time taken: ${formatTime(quizTime)}
// // Completion rate: ${((results.answered / results.total) * 100).toFixed(1)}%

// // Performance Insights:
// // ${results.percentage >= 80 ? '🎉 Excellent performance! Keep up the great work!' :
// //   results.percentage >= 60 ? '👍 Good effort! There is room for improvement.' :
// //   '📚 Keep practicing! Review the questions you missed.'}
// //     `.trim();
// //   };

// //   const showExportMenu = () => {
// //     setShowExportOptions(true);
// //   };

// //   const hideExportMenu = () => {
// //     setShowExportOptions(false);
// //   };

// //   // Calculate number of rows needed for question matrix (10 columns)
// //   const getQuestionMatrix = () => {
// //     const rows = [];
// //     const cols = 10;
// //     const totalRows = Math.ceil(questions.length / cols);
    
// //     for (let row = 0; row < totalRows; row++) {
// //       const rowQuestions = [];
// //       for (let col = 0; col < cols; col++) {
// //         const index = row * cols + col;
// //         if (index < questions.length) {
// //           rowQuestions.push({
// //             index,
// //             number: questions[index].id,
// //             answered: selectedAnswers[index] !== undefined,
// //             correct: selectedAnswers[index]?.isCorrect,
// //             current: index === currentQuestionIndex
// //           });
// //         }
// //       }
// //       rows.push(rowQuestions);
// //     }
// //     return rows;
// //   };

// //   if (questions.length === 0) {
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //         <div className="max-w-4xl mx-auto">
// //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// //             <div className="text-center mb-8">
// //               <BookOpen className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
// //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">MCQ Quiz Master</h1>
// //               <p className="text-gray-600 text-lg">Upload a PDF file containing MCQ questions to begin your assessment</p>
// //             </div>
            
// //             <div className="border-4 border-dashed border-indigo-200 rounded-xl p-8 sm:p-12 text-center hover:border-indigo-400 transition-colors mb-8">
// //               <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
// //               <label htmlFor="pdf-upload" className="cursor-pointer">
// //                 <span className="text-lg font-semibold text-indigo-600 hover:text-indigo-700">
// //                   {isLoading ? 'Processing PDF...' : 'Click to upload PDF'}
// //                 </span>
// //                 <input
// //                   id="pdf-upload"
// //                   ref={fileInputRef}
// //                   type="file"
// //                   accept=".pdf"
// //                   onChange={handleFileUpload}
// //                   className="hidden"
// //                   disabled={isLoading}
// //                 />
// //               </label>
// //               <p className="text-sm text-gray-500 mt-2">PDF files only (max 10MB)</p>
// //             </div>
            
// //             <div className="grid md:grid-cols-2 gap-6">
// //               <div className="p-4 bg-blue-50 rounded-lg">
// //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// //                   <CheckCircle className="w-5 h-5 text-green-500" />
// //                   Supported Formats:
// //                 </h3>
// //                 <ul className="text-sm text-gray-600 space-y-2">
// //                   <li>• Questions numbered (e.g., "49.", "50.", "Q49", "49)")</li>
// //                   <li>• Four options labeled a), b), c), d) or A., B., C., D.</li>
// //                   <li>• Answer specified as "Answer: a)", "Correct Answer: (b)", etc.</li>
// //                   <li>• Optional explanations after answers</li>
// //                 </ul>
// //               </div>
              
// //               <div className="p-4 bg-green-50 rounded-lg">
// //                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
// //                   <Award className="w-5 h-5 text-yellow-500" />
// //                   Features:
// //                 </h3>
// //                 <ul className="text-sm text-gray-600 space-y-2">
// //                   <li>• Timer and progress tracking</li>
// //                   <li>• Detailed performance analytics</li>
// //                   <li>• Question navigation matrix</li>
// //                   <li>• Multiple export formats (PDF, Word, JSON)</li>
// //                   <li>• Explanation support</li>
// //                 </ul>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (!quizStarted) {
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //         <div className="max-w-4xl mx-auto">
// //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// //             <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">Quiz Ready to Start!</h1>
            
// //             <div className="grid md:grid-cols-3 gap-6 mb-8">
// //               <div className="text-center p-4 bg-blue-50 rounded-lg">
// //                 <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
// //                 <p className="text-2xl font-bold text-blue-600">{questions.length}</p>
// //                 <p className="text-sm text-gray-600">Total Questions</p>
// //               </div>
              
// //               <div className="text-center p-4 bg-green-50 rounded-lg">
// //                 <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
// //                 <p className="text-lg font-bold text-green-600">Timed Quiz</p>
// //                 <p className="text-sm text-gray-600">Track your pace</p>
// //               </div>
              
// //               <div className="text-center p-4 bg-purple-50 rounded-lg">
// //                 <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
// //                 <p className="text-lg font-bold text-purple-600">Detailed Analytics</p>
// //                 <p className="text-sm text-gray-600">Performance insights</p>
// //               </div>
// //             </div>

// //             <div className="text-center mb-6">
// //               <p className="text-lg text-gray-700 mb-4">
// //                 Questions loaded: {questions.length} (Numbers: {questions.map(q => q.id).join(', ')})
// //               </p>
// //               <button
// //                 onClick={startQuiz}
// //                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
// //               >
// //                 Start Quiz Now
// //               </button>
// //             </div>
            
// //             <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //               <button
// //                 onClick={() => setQuestions([])}
// //                 className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
// //               >
// //                 Upload Different PDF
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (showResults) {
// //     const results = calculateResults();
// //     const scoreColor = results.percentage >= 80 ? 'text-green-600' : 
// //                       results.percentage >= 60 ? 'text-yellow-600' : 'text-red-600';
    
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //         <div className="max-w-6xl mx-auto">
// //           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
// //             <div className="text-center mb-8">
// //               <Award className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
// //               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
// //               <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
// //                 <p className="text-2xl text-indigo-600 font-bold">Score: {results.correct}/{results.total}</p>
// //                 <p className={`text-2xl font-bold ${scoreColor}`}>{results.percentage}%</p>
// //                 <p className="text-lg text-gray-600">Time: {formatTime(quizTime)}</p>
// //               </div>
// //             </div>
            
// //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
// //               <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
// //                 <p className="text-3xl font-bold text-green-600">{results.correct}</p>
// //                 <p className="text-sm text-gray-600">Correct Answers</p>
// //                 <p className="text-xs text-green-500">{results.accuracy}% accuracy</p>
// //               </div>
// //               <div className="bg-red-50 p-4 rounded-lg text-center border border-red-200">
// //                 <p className="text-3xl font-bold text-red-600">{results.wrong}</p>
// //                 <p className="text-sm text-gray-600">Wrong Answers</p>
// //               </div>
// //               <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
// //                 <p className="text-3xl font-bold text-gray-600">{results.unanswered}</p>
// //                 <p className="text-sm text-gray-600">Unanswered</p>
// //               </div>
// //               <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
// //                 <p className="text-3xl font-bold text-blue-600">{results.total}</p>
// //                 <p className="text-sm text-gray-600">Total Questions</p>
// //                 <p className="text-xs text-blue-500">{results.timePerQuestion}s avg</p>
// //               </div>
// //             </div>
            
// //             {/* Export Options Modal */}
// //             {showExportOptions && (
// //               <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //                 <div className="bg-white rounded-2xl p-6 max-w-md w-full">
// //                   <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                     <Download className="w-6 h-6" />
// //                     Export Results
// //                   </h3>
// //                   <p className="text-gray-600 mb-6">Choose your preferred export format:</p>
                  
// //                   <div className="space-y-3">
// //                     <button
// //                       onClick={exportToPDF}
// //                       className="w-full flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
// //                     >
// //                       <FileText className="w-6 h-6 text-red-500" />
// //                       <div className="text-left">
// //                         <p className="font-semibold text-gray-800">Export as Text/PDF</p>
// //                         <p className="text-sm text-gray-600">Best for printing and sharing</p>
// //                       </div>
// //                     </button>
                    
// //                     <button
// //                       onClick={exportToWord}
// //                       className="w-full flex items-center gap-3 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
// //                     >
// //                       <File className="w-6 h-6 text-blue-500" />
// //                       <div className="text-left">
// //                         <p className="font-semibold text-gray-800">Export as Word Document</p>
// //                         <p className="text-sm text-gray-600">Editable format for further analysis</p>
// //                       </div>
// //                     </button>
                    
// //                     <button
// //                       onClick={exportToJSON}
// //                       className="w-full flex items-center gap-3 p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
// //                     >
// //                       <Code className="w-6 h-6 text-green-500" />
// //                       <div className="text-left">
// //                         <p className="font-semibold text-gray-800">Export as JSON</p>
// //                         <p className="text-sm text-gray-600">Raw data for developers</p>
// //                       </div>
// //                     </button>
// //                   </div>
                  
// //                   <button
// //                     onClick={hideExportMenu}
// //                     className="w-full mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
// //                   >
// //                     Cancel
// //                   </button>
// //                 </div>
// //               </div>
// //             )}
            
// //             <div className="mb-6">
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <BarChart3 className="w-6 h-6" />
// //                 Detailed Review
// //               </h3>
// //               <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
// //                 {questions.map((q, idx) => {
// //                   const answer = selectedAnswers[idx];
// //                   return (
// //                     <div key={idx} className={`border rounded-lg p-4 ${answer?.isCorrect ? 'border-green-200 bg-green-50' : answer ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
// //                       <div className="flex items-start gap-3 mb-3">
// //                         {answer?.isCorrect ? (
// //                           <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
// //                         ) : answer ? (
// //                           <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
// //                         ) : (
// //                           <div className="w-6 h-6 flex-shrink-0 mt-1 border-2 border-gray-300 rounded-full" />
// //                         )}
// //                         <div className="flex-1">
// //                           <p className="font-semibold text-gray-800 mb-2">Q{q.id}. {q.question}</p>
                          
// //                           <div className="grid sm:grid-cols-2 gap-2 mb-3">
// //                             {Object.entries(q.options).map(([key, value]) => (
// //                               <div key={key} className={`p-2 rounded border ${
// //                                 key === q.correctAnswer 
// //                                   ? 'bg-green-100 border-green-300' 
// //                                   : answer?.selected === key 
// //                                     ? 'bg-red-100 border-red-300'
// //                                     : 'bg-gray-50 border-gray-200'
// //                               }`}>
// //                                 <span className="font-medium">{key.toUpperCase()})</span> {value}
// //                                 {key === q.correctAnswer && <CheckCircle className="w-4 h-4 text-green-500 inline ml-2" />}
// //                               </div>
// //                             ))}
// //                           </div>
                          
// //                           {answer && (
// //                             <div className="text-sm space-y-1">
// //                               <p className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
// //                                 Your answer: {answer.selected.toUpperCase()}) {q.options[answer.selected]}
// //                               </p>
// //                               {!answer.isCorrect && (
// //                                 <p className="text-green-600 font-medium">
// //                                   Correct answer: {answer.correct.toUpperCase()}) {q.options[answer.correct]}
// //                                 </p>
// //                               )}
// //                             </div>
// //                           )}
                          
// //                           {!answer && (
// //                             <p className="text-gray-500 text-sm">Not answered</p>
// //                           )}
                          
// //                           {q.explanation && (
// //                             <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
// //                               <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
// //                               <p className="text-sm text-blue-700">{q.explanation}</p>
// //                             </div>
// //                           )}
// //                         </div>
// //                       </div>
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             </div>
            
// //             <div className="flex flex-col sm:flex-row gap-4">
// //               <button
// //                 onClick={resetQuiz}
// //                 className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// //               >
// //                 <RotateCcw className="w-5 h-5" />
// //                 Retake Quiz
// //               </button>
// //               <button
// //                 onClick={showExportMenu}
// //                 className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
// //               >
// //                 <Download className="w-5 h-5" />
// //                 Export Results
// //               </button>
// //               <button
// //                 onClick={() => setQuestions([])}
// //                 className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
// //               >
// //                 New PDF
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const currentQuestion = questions[currentQuestionIndex];
// //   const currentAnswer = selectedAnswers[currentQuestionIndex];
// //   const answeredCount = Object.keys(selectedAnswers).length;
// //   const questionMatrix = getQuestionMatrix();

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
// //       <div className="max-w-7xl mx-auto">
// //         {/* Finish Confirmation Modal */}
// //         {showFinishConfirm && (
// //           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
// //             <div className="bg-white rounded-2xl p-6 max-w-md w-full">
// //               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
// //                 <Award className="w-6 h-6 text-yellow-500" />
// //                 Finish Quiz?
// //               </h3>
// //               <p className="text-gray-600 mb-2">
// //                 You have answered <strong>{answeredCount} out of {questions.length}</strong> questions.
// //               </p>
// //               <p className="text-gray-600 mb-4">
// //                 {questions.length - answeredCount} questions will be marked as unanswered.
// //               </p>
// //               <p className="text-sm text-yellow-600 mb-6">
// //                 Are you sure you want to finish the quiz now?
// //               </p>
// //               <div className="flex gap-3">
// //                 <button
// //                   onClick={cancelFinishQuiz}
// //                   className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
// //                 >
// //                   Continue Quiz
// //                 </button>
// //                 <button
// //                   onClick={confirmFinishQuiz}
// //                   className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
// //                 >
// //                   Finish Quiz
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
// //           <div className="flex flex-col lg:flex-row">
// //             {/* Left Side - Question Matrix */}
// //             <div className="lg:w-1/4 bg-gray-50 p-6 border-r border-gray-200">
// //               <div className="flex items-center gap-2 mb-4">
// //                 <Grid className="w-5 h-5 text-indigo-600" />
// //                 <h3 className="font-semibold text-gray-800">Question Matrix</h3>
// //               </div>
              
// //               <div className="space-y-3">
// //                 {questionMatrix.map((row, rowIndex) => (
// //                   <div key={rowIndex} className="flex gap-2 justify-center">
// //                     {row.map((q) => (
// //                       <button
// //                         key={q.index}
// //                         onClick={() => jumpToQuestion(q.index)}
// //                         className={`w-8 h-8 rounded-lg text-sm font-medium transition-all transform hover:scale-110 ${
// //                           q.current
// //                             ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
// //                             : q.answered
// //                             ? q.correct
// //                               ? 'bg-green-500 text-white shadow-md'
// //                               : 'bg-red-500 text-white shadow-md'
// //                             : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
// //                         }`}
// //                         title={`Question ${q.number}${q.current ? ' (Current)' : ''}`}
// //                       >
// //                         {q.number}
// //                       </button>
// //                     ))}
// //                   </div>
// //                 ))}
// //               </div>

// //               {/* Progress Stats */}
// //               <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
// //                 <div className="grid grid-cols-2 gap-3 text-xs">
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-indigo-600 rounded"></div>
// //                     <span>Current</span>
// //                   </div>
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-green-500 rounded"></div>
// //                     <span>Correct</span>
// //                   </div>
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-red-500 rounded"></div>
// //                     <span>Wrong</span>
// //                   </div>
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-3 h-3 bg-gray-300 rounded"></div>
// //                     <span>Unanswered</span>
// //                   </div>
// //                 </div>
                
// //                 <div className="mt-4 pt-4 border-t border-gray-200">
// //                   <div className="flex justify-between text-sm">
// //                     <span className="text-gray-600">Progress:</span>
// //                     <span className="font-semibold text-indigo-600">
// //                       {answeredCount}/{questions.length}
// //                     </span>
// //                   </div>
// //                   <div className="flex justify-between text-sm mt-1">
// //                     <span className="text-gray-600">Time:</span>
// //                     <span className="font-semibold text-gray-700">{formatTime(quizTime)}</span>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Finish Quiz Button */}
// //               <button
// //                 onClick={handleFinishQuiz}
// //                 className="w-full mt-4 px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg"
// //               >
// //                 Finish Quiz
// //               </button>
// //             </div>

// //             {/* Right Side - Current Question */}
// //             <div className="lg:w-3/4 p-6 sm:p-8">
// //               {/* Header with stats */}
// //               <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
// //                 <div className="flex items-center gap-4">
// //                   <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
// //                     Question {currentQuestionIndex + 1} of {questions.length}
// //                   </span>
// //                   <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
// //                     Score: {Object.values(selectedAnswers).filter(a => a.isCorrect).length}/{questions.length}
// //                   </span>
// //                 </div>
// //                 <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
// //                   <Clock className="w-4 h-4" />
// //                   {formatTime(quizTime)}
// //                 </div>
// //               </div>
              
// //               {/* Progress bar */}
// //               <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
// //                 <div
// //                   className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
// //                   style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
// //                 />
// //               </div>
              
// //               {/* Question */}
// //               <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
// //                 Q{currentQuestion.id}. {currentQuestion.question}
// //               </h2>
              
// //               {/* Options */}
// //               <div className="space-y-3 mb-8">
// //                 {Object.entries(currentQuestion.options).map(([key, value]) => {
// //                   const isSelected = currentAnswer?.selected === key;
// //                   const isCorrect = currentAnswer?.correct === key;
// //                   const showCorrect = currentAnswer && isCorrect;
// //                   const showWrong = currentAnswer && isSelected && !currentAnswer.isCorrect;
                  
// //                   return (
// //                     <button
// //                       key={key}
// //                       onClick={() => handleAnswerSelect(key)}
// //                       disabled={currentAnswer}
// //                       className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
// //                         showCorrect
// //                           ? 'bg-green-50 border-green-500 shadow-sm'
// //                           : showWrong
// //                           ? 'bg-red-50 border-red-500 shadow-sm'
// //                           : isSelected
// //                           ? 'bg-indigo-50 border-indigo-500 shadow-sm'
// //                           : 'bg-white border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
// //                       } ${currentAnswer ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
// //                     >
// //                       <div className="flex items-center gap-3">
// //                         <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${
// //                           showCorrect
// //                             ? 'bg-green-500 text-white'
// //                             : showWrong
// //                             ? 'bg-red-500 text-white'
// //                             : isSelected
// //                             ? 'bg-indigo-500 text-white'
// //                             : 'bg-gray-200 text-gray-700'
// //                         }`}>
// //                           {key.toUpperCase()}
// //                         </span>
// //                         <span className="flex-1 text-gray-800 text-left">{value}</span>
// //                         {showCorrect && <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />}
// //                         {showWrong && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
// //                       </div>
// //                     </button>
// //                   );
// //                 })}
// //               </div>
              
// //               {/* Explanation for current question */}
// //               {currentAnswer && currentQuestion.explanation && (
// //                 <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
// //                   <p className="font-medium text-blue-800 mb-2">Explanation:</p>
// //                   <p className="text-blue-700">{currentQuestion.explanation}</p>
// //                 </div>
// //               )}
              
// //               {/* Navigation buttons */}
// //               <div className="flex flex-col sm:flex-row gap-4">
// //                 <button
// //                   onClick={handlePrevious}
// //                   disabled={currentQuestionIndex === 0}
// //                   className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-medium rounded-lg transition-colors flex-1"
// //                 >
// //                   Previous Question
// //                 </button>
                
// //                 <button
// //                   onClick={handleNext}
// //                   disabled={!currentAnswer}
// //                   className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition-colors flex-1 shadow-lg hover:shadow-xl disabled:shadow-none"
// //                 >
// //                   {currentQuestionIndex === questions.length - 1 ? 'Final Submit' : 'Next Question'}
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // Add the missing Code icon component
// // const Code = ({ className = "w-6 h-6" }) => (
// //   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
// //   </svg>
// // );

// // export default App;





// import React, { useState, useRef } from 'react';
// import { Upload, CheckCircle, XCircle, Award, RotateCcw, BookOpen, Clock, BarChart3, Download, FileText, File, Grid } from 'lucide-react';
// import * as pdfjsLib from 'pdfjs-dist';

// // Configure PDF.js worker
// pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// const App = () => {
//   const [questions, setQuestions] = useState([]);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [selectedAnswers, setSelectedAnswers] = useState({});
//   const [showResults, setShowResults] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [quizStarted, setQuizStarted] = useState(false);
//   const [quizTime, setQuizTime] = useState(0);
//   const [timerActive, setTimerActive] = useState(false);
//   const [showFinishConfirm, setShowFinishConfirm] = useState(false);
//   const [showExportOptions, setShowExportOptions] = useState(false);
//   const fileInputRef = useRef(null);
//   const timerRef = useRef(null);

//   const parsePDFContent = async (file) => {
//     setIsLoading(true);
//     try {
//       const arrayBuffer = await file.arrayBuffer();
//       const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
//       let fullText = '';
//       for (let i = 1; i <= pdf.numPages; i++) {
//         const page = await pdf.getPage(i);
//         const textContent = await page.getTextContent();
//         const pageText = textContent.items.map(item => item.str).join(' ');
//         fullText += pageText + '\n';
//       }
      
//       return parseQuestionsFromText(fullText);
//     } catch (error) {
//       console.error('Error parsing PDF:', error);
//       alert('Error parsing PDF. Please ensure the file is a valid PDF with properly formatted MCQ questions.');
//       return [];
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const parseQuestionsFromText = (text) => {
//     const parsedQuestions = [];
    
//     console.log('Raw PDF text length:', text.length);
    
//     // Clean the text - replace multiple spaces with single space
//     const cleanText = text.replace(/\s+/g, ' ').replace(/\n/g, ' ');
    
//     // Enhanced pattern to capture questions with various formats
//     const questionPattern = /(\d+)[\.\)]\s*(.*?)(?=(?:\d+[\.\)])|$)/gs;
    
//     const matches = [...cleanText.matchAll(questionPattern)];
//     console.log('Total question matches found:', matches.length);
    
//     matches.forEach((match, index) => {
//       try {
//         const questionNumber = match[1].trim();
//         let questionContent = match[2].trim();
        
//         console.log(`Processing Q${questionNumber}:`, questionContent.substring(0, 100));
        
//         // Extract options with multiple patterns
//         const optionPatterns = [
//           /([a-d])\)\s*([^a-d]*?)(?=[a-d]\)|Answer:|$)/gi,
//           /([a-d])\.\s*([^a-d]*?)(?=[a-d]\.|Answer:|$)/gi,
//           /\(([a-d])\)\s*([^a-d]*?)(?=\([a-d]\)|Answer:|$)/gi
//         ];
        
//         let options = [];
//         for (const pattern of optionPatterns) {
//           const optionMatches = [...questionContent.matchAll(pattern)];
//           if (optionMatches.length >= 2) {
//             options = optionMatches;
//             break;
//           }
//         }
        
//         // Extract question text (content before first option)
//         let questionText = questionContent;
//         if (options.length > 0 && options[0].index) {
//           questionText = questionContent.substring(0, options[0].index).trim();
//         }
        
//         // Clean question text - remove any trailing answer patterns
//         questionText = questionText.replace(/\s*Answer:\s*[a-d]\)?$/i, '').trim();
        
//         const optionsObj = {};
//         options.forEach(opt => {
//           const letter = opt[1].toLowerCase();
//           let optionText = opt[2].trim();
//           // Clean option text
//           optionText = optionText.replace(/^\s*[-:]\s*/, '').trim();
//           optionText = optionText.replace(/\s*Answer:\s*.*$/i, '').trim();
//           if (optionText) {
//             optionsObj[letter] = optionText;
//           }
//         });
        
//         // Extract answer with multiple patterns
//         const answerPatterns = [
//           /Answer:\s*([a-d])/i,
//           /ANSWER:\s*([a-d])/i,
//           /Correct Answer:\s*([a-d])/i,
//           /Ans\.?\s*([a-d])/i,
//           /Key:\s*([a-d])/i
//         ];
        
//         let correctAnswer = null;
//         for (const pattern of answerPatterns) {
//           const answerMatch = questionContent.match(pattern);
//           if (answerMatch) {
//             correctAnswer = answerMatch[1].toLowerCase();
//             break;
//           }
//         }
        
//         // If we have at least the question text and 2 options, consider it valid
//         if (questionText && Object.keys(optionsObj).length >= 2) {
//           // Fill missing options if we have less than 4
//           const allOptions = ['a', 'b', 'c', 'd'];
//           allOptions.forEach(opt => {
//             if (!optionsObj[opt]) {
//               optionsObj[opt] = `Option ${opt.toUpperCase()}`;
//             }
//           });
          
//           parsedQuestions.push({
//             id: questionNumber,
//             question: questionText,
//             options: optionsObj,
//             correctAnswer: correctAnswer || 'a', // Default to 'a' if not found
//             explanation: extractExplanation(questionContent)
//           });
          
//           console.log(`✅ Added Q${questionNumber} with ${Object.keys(optionsObj).length} options`);
//         } else {
//           console.log(`❌ Skipped Q${questionNumber} - insufficient data`);
//         }
//       } catch (error) {
//         console.error(`Error parsing question ${index}:`, error);
//       }
//     });
    
//     // Remove duplicates by question number
//     const uniqueQuestions = [];
//     const seenNumbers = new Set();
    
//     parsedQuestions.forEach(q => {
//       if (!seenNumbers.has(q.id)) {
//         seenNumbers.add(q.id);
//         uniqueQuestions.push(q);
//       }
//     });
    
//     // Sort by question number
//     uniqueQuestions.sort((a, b) => parseInt(a.id) - parseInt(b.id));
    
//     console.log(`🎯 Final result: ${uniqueQuestions.length} unique questions`);
    
//     return uniqueQuestions;
//   };

//   const extractExplanation = (questionBlock) => {
//     const explanationMatch = questionBlock.match(/Explanation:\s*(.+?)(?=Question|\d+\.|$)/i);
//     return explanationMatch ? explanationMatch[1].trim() : null;
//   };

//   const startTimer = () => {
//     setQuizTime(0);
//     setTimerActive(true);
//     timerRef.current = setInterval(() => {
//       setQuizTime(prev => prev + 1);
//     }, 1000);
//   };

//   const stopTimer = () => {
//     setTimerActive(false);
//     if (timerRef.current) {
//       clearInterval(timerRef.current);
//     }
//   };

//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//   };

//   const handleFileUpload = async (event) => {
//     const file = event.target.files[0];
//     if (!file) return;
    
//     if (file.type !== 'application/pdf') {
//       alert('Please upload a valid PDF file');
//       return;
//     }
    
//     if (file.size > 10 * 1024 * 1024) {
//       alert('File size too large. Please upload a PDF smaller than 10MB.');
//       return;
//     }
    
//     const parsedQuestions = await parsePDFContent(file);
    
//     if (parsedQuestions.length > 0) {
//       setQuestions(parsedQuestions);
//       setCurrentQuestionIndex(0);
//       setSelectedAnswers({});
//       setShowResults(false);
//       setQuizStarted(false);
//       setQuizTime(0);
//     } else {
//       alert('No valid MCQ questions found in the PDF. Please check the format and try again.\n\nExpected format:\n1. Question text?\na) Option A\nb) Option B\nc) Option C\nd) Option D\nAnswer: a');
//     }
//   };

//   const handleAnswerSelect = (option) => {
//     if (showResults) return;
    
//     const currentQuestion = questions[currentQuestionIndex];
//     const isCorrect = option === currentQuestion.correctAnswer;
    
//     setSelectedAnswers(prev => ({
//       ...prev,
//       [currentQuestionIndex]: {
//         selected: option,
//         correct: currentQuestion.correctAnswer,
//         isCorrect: isCorrect,
//         timestamp: Date.now()
//       }
//     }));
//   };

//   const handleNext = () => {
//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex(prev => prev + 1);
//     } else {
//       completeQuiz();
//     }
//   };

//   const handlePrevious = () => {
//     if (currentQuestionIndex > 0) {
//       setCurrentQuestionIndex(prev => prev - 1);
//     }
//   };

//   const jumpToQuestion = (index) => {
//     setCurrentQuestionIndex(index);
//   };

//   const completeQuiz = () => {
//     stopTimer();
//     setShowResults(true);
//     setShowFinishConfirm(false);
//   };

//   const handleFinishQuiz = () => {
//     setShowFinishConfirm(true);
//   };

//   const confirmFinishQuiz = () => {
//     completeQuiz();
//   };

//   const cancelFinishQuiz = () => {
//     setShowFinishConfirm(false);
//   };

//   const calculateResults = () => {
//     const total = questions.length;
//     const answered = Object.keys(selectedAnswers).length;
//     const correct = Object.values(selectedAnswers).filter(a => a.isCorrect).length;
//     const wrong = answered - correct;
//     const unanswered = total - answered;
//     const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
//     const accuracy = answered > 0 ? ((correct / answered) * 100).toFixed(1) : 0;
//     const timePerQuestion = answered > 0 ? (quizTime / answered).toFixed(1) : 0;
    
//     return { total, answered, correct, wrong, unanswered, percentage, accuracy, timePerQuestion };
//   };

//   const resetQuiz = () => {
//     setCurrentQuestionIndex(0);
//     setSelectedAnswers({});
//     setShowResults(false);
//     setQuizStarted(false);
//     setQuizTime(0);
//     setShowExportOptions(false);
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   const startQuiz = () => {
//     setQuizStarted(true);
//     startTimer();
//   };

//   const exportToPDF = () => {
//     const results = calculateResults();
//     const content = generateExportContent(results);
    
//     const blob = new Blob([content], { type: 'text/plain' });
//     downloadFile(blob, 'quiz-results.txt');
//   };

//   const exportToWord = () => {
//     const results = calculateResults();
//     const content = generateExportContent(results);
    
//     const blob = new Blob([content], { type: 'application/msword' });
//     downloadFile(blob, 'quiz-results.doc');
//   };

//   const exportToJSON = () => {
//     const results = calculateResults();
//     const data = {
//       quizInfo: {
//         title: "MCQ Quiz Results",
//         date: new Date().toLocaleString(),
//         duration: formatTime(quizTime),
//         totalQuestions: results.total,
//         timestamp: new Date().toISOString()
//       },
//       performance: {
//         score: `${results.correct}/${results.total}`,
//         percentage: `${results.percentage}%`,
//         accuracy: `${results.accuracy}%`,
//         correctAnswers: results.correct,
//         wrongAnswers: results.wrong,
//         unanswered: results.unanswered,
//         averageTimePerQuestion: `${results.timePerQuestion}s`
//       },
//       detailedResults: questions.map((q, idx) => ({
//         questionNumber: parseInt(q.id),
//         question: q.question,
//         userAnswer: selectedAnswers[idx]?.selected || 'Not answered',
//         correctAnswer: q.correctAnswer,
//         isCorrect: selectedAnswers[idx]?.isCorrect || false,
//         options: q.options,
//         explanation: q.explanation || 'No explanation provided',
//         timeSpent: selectedAnswers[idx] ? 'Answered' : 'Not answered'
//       }))
//     };
    
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//     downloadFile(blob, `quiz-results-${new Date().getTime()}.json`);
//   };

//   const downloadFile = (blob, filename) => {
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = filename;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   const generateExportContent = (results) => {
//     return `
// MCQ QUIZ RESULTS REPORT
// ========================

// Quiz Information:
// -----------------
// Date: ${new Date().toLocaleDateString()}
// Time: ${new Date().toLocaleTimeString()}
// Duration: ${formatTime(quizTime)}
// Total Questions: ${results.total}

// OVERALL PERFORMANCE:
// ====================
// Score: ${results.correct}/${results.total}
// Percentage: ${results.percentage}%
// Accuracy: ${results.accuracy}%
// Correct Answers: ${results.correct}
// Wrong Answers: ${results.wrong}
// Unanswered: ${results.unanswered}
// Average Time per Question: ${results.timePerQuestion}s

// QUESTION-WISE ANALYSIS:
// =======================
// ${questions.map((q, idx) => {
//   const answer = selectedAnswers[idx];
//   const status = answer?.isCorrect ? 'CORRECT' : answer ? 'WRONG' : 'UNANSWERED';
//   const statusIcon = answer?.isCorrect ? '✅' : answer ? '❌' : '⏸️';
  
//   return `
// ${statusIcon} QUESTION ${q.id}:
// ${q.question}

// Options:
// a) ${q.options.a}
// b) ${q.options.b}
// c) ${q.options.c}
// d) ${q.options.d}

// Your Answer: ${answer?.selected ? `${answer.selected.toUpperCase()}) ${q.options[answer.selected]}` : 'Not answered'}
// Correct Answer: ${q.correctAnswer.toUpperCase()}) ${q.options[q.correctAnswer]}
// Status: ${status}
// ${q.explanation ? `Explanation: ${q.explanation}` : ''}
// ${'-'.repeat(60)}`;
// }).join('\n')}

// SUMMARY:
// ========
// This report was generated by the MCQ Quiz Master application.
// Total time taken: ${formatTime(quizTime)}
// Completion rate: ${((results.answered / results.total) * 100).toFixed(1)}%
//     `.trim();
//   };

//   const showExportMenu = () => {
//     setShowExportOptions(true);
//   };

//   const hideExportMenu = () => {
//     setShowExportOptions(false);
//   };

//   const getQuestionMatrix = () => {
//     const rows = [];
//     const cols = 10;
//     const totalRows = Math.ceil(questions.length / cols);
    
//     for (let row = 0; row < totalRows; row++) {
//       const rowQuestions = [];
//       for (let col = 0; col < cols; col++) {
//         const index = row * cols + col;
//         if (index < questions.length) {
//           rowQuestions.push({
//             index,
//             number: questions[index].id,
//             answered: selectedAnswers[index] !== undefined,
//             correct: selectedAnswers[index]?.isCorrect,
//             current: index === currentQuestionIndex
//           });
//         }
//       }
//       rows.push(rowQuestions);
//     }
//     return rows;
//   };

//   if (questions.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
//         <div className="max-w-4xl mx-auto">
//           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
//             <div className="text-center mb-8">
//               <BookOpen className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
//               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">MCQ Quiz Master</h1>
//               <p className="text-gray-600 text-lg">Upload a PDF file containing MCQ questions to begin your assessment</p>
//             </div>
            
//             <div className="border-4 border-dashed border-indigo-200 rounded-xl p-8 sm:p-12 text-center hover:border-indigo-400 transition-colors mb-8">
//               <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
//               <label htmlFor="pdf-upload" className="cursor-pointer">
//                 <span className="text-lg font-semibold text-indigo-600 hover:text-indigo-700">
//                   {isLoading ? 'Processing PDF...' : 'Click to upload PDF'}
//                 </span>
//                 <input
//                   id="pdf-upload"
//                   ref={fileInputRef}
//                   type="file"
//                   accept=".pdf"
//                   onChange={handleFileUpload}
//                   className="hidden"
//                   disabled={isLoading}
//                 />
//               </label>
//               <p className="text-sm text-gray-500 mt-2">PDF files only (max 10MB)</p>
//             </div>
            
//             <div className="grid md:grid-cols-2 gap-6">
//               <div className="p-4 bg-blue-50 rounded-lg">
//                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
//                   <CheckCircle className="w-5 h-5 text-green-500" />
//                   Supported Formats:
//                 </h3>
//                 <ul className="text-sm text-gray-600 space-y-2">
//                   <li>• Questions numbered (e.g., "1.", "2)", "Q1", "1)")</li>
//                   <li>• Options labeled a), b), c), d) or a. b. c. d.</li>
//                   <li>• Answer specified as "Answer: a", "Answer: a)", etc.</li>
//                   <li>• At least 2 options required</li>
//                 </ul>
//               </div>
              
//               <div className="p-4 bg-green-50 rounded-lg">
//                 <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
//                   <Award className="w-5 h-5 text-yellow-500" />
//                   Features:
//                 </h3>
//                 <ul className="text-sm text-gray-600 space-y-2">
//                   <li>• Timer and progress tracking</li>
//                   <li>• Detailed performance analytics</li>
//                   <li>• Question navigation matrix</li>
//                   <li>• Multiple export formats</li>
//                   <li>• Explanation support</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!quizStarted) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
//         <div className="max-w-4xl mx-auto">
//           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
//             <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">Quiz Ready to Start!</h1>
            
//             <div className="grid md:grid-cols-3 gap-6 mb-8">
//               <div className="text-center p-4 bg-blue-50 rounded-lg">
//                 <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
//                 <p className="text-2xl font-bold text-blue-600">{questions.length}</p>
//                 <p className="text-sm text-gray-600">Total Questions</p>
//               </div>
              
//               <div className="text-center p-4 bg-green-50 rounded-lg">
//                 <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
//                 <p className="text-lg font-bold text-green-600">Timed Quiz</p>
//                 <p className="text-sm text-gray-600">Track your pace</p>
//               </div>
              
//               <div className="text-center p-4 bg-purple-50 rounded-lg">
//                 <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
//                 <p className="text-lg font-bold text-purple-600">Detailed Analytics</p>
//                 <p className="text-sm text-gray-600">Performance insights</p>
//               </div>
//             </div>

//             <div className="text-center mb-6">
//               <p className="text-lg text-gray-700 mb-4">
//                 {questions.length} questions loaded successfully!
//               </p>
//               <button
//                 onClick={startQuiz}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
//               >
//                 Start Quiz Now
//               </button>
//             </div>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <button
//                 onClick={() => setQuestions([])}
//                 className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
//               >
//                 Upload Different PDF
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (showResults) {
//     const results = calculateResults();
//     const scoreColor = results.percentage >= 80 ? 'text-green-600' : 
//                       results.percentage >= 60 ? 'text-yellow-600' : 'text-red-600';
    
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
//         <div className="max-w-6xl mx-auto">
//           <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
//             <div className="text-center mb-8">
//               <Award className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
//               <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
//               <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
//                 <p className="text-2xl text-indigo-600 font-bold">Score: {results.correct}/{results.total}</p>
//                 <p className={`text-2xl font-bold ${scoreColor}`}>{results.percentage}%</p>
//                 <p className="text-lg text-gray-600">Time: {formatTime(quizTime)}</p>
//               </div>
//             </div>
            
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
//               <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
//                 <p className="text-3xl font-bold text-green-600">{results.correct}</p>
//                 <p className="text-sm text-gray-600">Correct Answers</p>
//                 <p className="text-xs text-green-500">{results.accuracy}% accuracy</p>
//               </div>
//               <div className="bg-red-50 p-4 rounded-lg text-center border border-red-200">
//                 <p className="text-3xl font-bold text-red-600">{results.wrong}</p>
//                 <p className="text-sm text-gray-600">Wrong Answers</p>
//               </div>
//               <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
//                 <p className="text-3xl font-bold text-gray-600">{results.unanswered}</p>
//                 <p className="text-sm text-gray-600">Unanswered</p>
//               </div>
//               <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
//                 <p className="text-3xl font-bold text-blue-600">{results.total}</p>
//                 <p className="text-sm text-gray-600">Total Questions</p>
//                 <p className="text-xs text-blue-500">{results.timePerQuestion}s avg</p>
//               </div>
//             </div>
            
//             {showExportOptions && (
//               <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//                 <div className="bg-white rounded-2xl p-6 max-w-md w-full">
//                   <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//                     <Download className="w-6 h-6" />
//                     Export Results
//                   </h3>
//                   <p className="text-gray-600 mb-6">Choose your preferred export format:</p>
                  
//                   <div className="space-y-3">
//                     <button
//                       onClick={exportToPDF}
//                       className="w-full flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
//                     >
//                       <FileText className="w-6 h-6 text-red-500" />
//                       <div className="text-left">
//                         <p className="font-semibold text-gray-800">Export as Text/PDF</p>
//                         <p className="text-sm text-gray-600">Best for printing and sharing</p>
//                       </div>
//                     </button>
                    
//                     <button
//                       onClick={exportToWord}
//                       className="w-full flex items-center gap-3 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
//                     >
//                       <File className="w-6 h-6 text-blue-500" />
//                       <div className="text-left">
//                         <p className="font-semibold text-gray-800">Export as Word Document</p>
//                         <p className="text-sm text-gray-600">Editable format for further analysis</p>
//                       </div>
//                     </button>
                    
//                     <button
//                       onClick={exportToJSON}
//                       className="w-full flex items-center gap-3 p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
//                     >
//                       <Code className="w-6 h-6 text-green-500" />
//                       <div className="text-left">
//                         <p className="font-semibold text-gray-800">Export as JSON</p>
//                         <p className="text-sm text-gray-600">Raw data for developers</p>
//                       </div>
//                     </button>
//                   </div>
                  
//                   <button
//                     onClick={hideExportMenu}
//                     className="w-full mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             )}
            
//             <div className="mb-6">
//               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//                 <BarChart3 className="w-6 h-6" />
//                 Detailed Review
//               </h3>
//               <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
//                 {questions.map((q, idx) => {
//                   const answer = selectedAnswers[idx];
//                   return (
//                     <div key={idx} className={`border rounded-lg p-4 ${answer?.isCorrect ? 'border-green-200 bg-green-50' : answer ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
//                       <div className="flex items-start gap-3 mb-3">
//                         {answer?.isCorrect ? (
//                           <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
//                         ) : answer ? (
//                           <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
//                         ) : (
//                           <div className="w-6 h-6 flex-shrink-0 mt-1 border-2 border-gray-300 rounded-full" />
//                         )}
//                         <div className="flex-1">
//                           <p className="font-semibold text-gray-800 mb-2">Q{q.id}. {q.question}</p>
                          
//                           <div className="grid sm:grid-cols-2 gap-2 mb-3">
//                             {Object.entries(q.options).map(([key, value]) => (
//                               <div key={key} className={`p-2 rounded border ${
//                                 key === q.correctAnswer 
//                                   ? 'bg-green-100 border-green-300' 
//                                   : answer?.selected === key 
//                                     ? 'bg-red-100 border-red-300'
//                                     : 'bg-gray-50 border-gray-200'
//                               }`}>
//                                 <span className="font-medium">{key.toUpperCase()})</span> {value}
//                                 {key === q.correctAnswer && <CheckCircle className="w-4 h-4 text-green-500 inline ml-2" />}
//                               </div>
//                             ))}
//                           </div>
                          
//                           {answer && (
//                             <div className="text-sm space-y-1">
//                               <p className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
//                                 Your answer: {answer.selected.toUpperCase()}) {q.options[answer.selected]}
//                               </p>
//                               {!answer.isCorrect && (
//                                 <p className="text-green-600 font-medium">
//                                   Correct answer: {answer.correct.toUpperCase()}) {q.options[answer.correct]}
//                                 </p>
//                               )}
//                             </div>
//                           )}
                          
//                           {!answer && (
//                             <p className="text-gray-500 text-sm">Not answered</p>
//                           )}
                          
//                           {q.explanation && (
//                             <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
//                               <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
//                               <p className="text-sm text-blue-700">{q.explanation}</p>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
            
//             <div className="flex flex-col sm:flex-row gap-4">
//               <button
//                 onClick={resetQuiz}
//                 className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
//               >
//                 <RotateCcw className="w-5 h-5" />
//                 Retake Quiz
//               </button>
//               <button
//                 onClick={showExportMenu}
//                 className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
//               >
//                 <Download className="w-5 h-5" />
//                 Export Results
//               </button>
//               <button
//                 onClick={() => setQuestions([])}
//                 className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
//               >
//                 New PDF
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const currentQuestion = questions[currentQuestionIndex];
//   const currentAnswer = selectedAnswers[currentQuestionIndex];
//   const answeredCount = Object.keys(selectedAnswers).length;
//   const questionMatrix = getQuestionMatrix();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
//       <div className="max-w-7xl mx-auto">
//         {showFinishConfirm && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white rounded-2xl p-6 max-w-md w-full">
//               <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
//                 <Award className="w-6 h-6 text-yellow-500" />
//                 Finish Quiz?
//               </h3>
//               <p className="text-gray-600 mb-2">
//                 You have answered <strong>{answeredCount} out of {questions.length}</strong> questions.
//               </p>
//               <p className="text-gray-600 mb-4">
//                 {questions.length - answeredCount} questions will be marked as unanswered.
//               </p>
//               <p className="text-sm text-yellow-600 mb-6">
//                 Are you sure you want to finish the quiz now?
//               </p>
//               <div className="flex gap-3">
//                 <button
//                   onClick={cancelFinishQuiz}
//                   className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
//                 >
//                   Continue Quiz
//                 </button>
//                 <button
//                   onClick={confirmFinishQuiz}
//                   className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
//                 >
//                   Finish Quiz
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
//           <div className="flex flex-col lg:flex-row">
//             <div className="lg:w-1/4 bg-gray-50 p-6 border-r border-gray-200">
//               <div className="flex items-center gap-2 mb-4">
//                 <Grid className="w-5 h-5 text-indigo-600" />
//                 <h3 className="font-semibold text-gray-800">Question Matrix</h3>
//               </div>
              
//               <div className="space-y-3">
//                 {questionMatrix.map((row, rowIndex) => (
//                   <div key={rowIndex} className="flex gap-2 justify-center">
//                     {row.map((q) => (
//                       <button
//                         key={q.index}
//                         onClick={() => jumpToQuestion(q.index)}
//                         className={`w-8 h-8 rounded-lg text-sm font-medium transition-all transform hover:scale-110 ${
//                           q.current
//                             ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
//                             : q.answered
//                             ? q.correct
//                               ? 'bg-green-500 text-white shadow-md'
//                               : 'bg-red-500 text-white shadow-md'
//                             : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
//                         }`}
//                         title={`Question ${q.number}${q.current ? ' (Current)' : ''}`}
//                       >
//                         {q.number}
//                       </button>
//                     ))}
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
//                 <div className="grid grid-cols-2 gap-3 text-xs">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-indigo-600 rounded"></div>
//                     <span>Current</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-green-500 rounded"></div>
//                     <span>Correct</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-red-500 rounded"></div>
//                     <span>Wrong</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-gray-300 rounded"></div>
//                     <span>Unanswered</span>
//                   </div>
//                 </div>
                
//                 <div className="mt-4 pt-4 border-t border-gray-200">
//                   <div className="flex justify-between text-sm">
//                     <span className="text-gray-600">Progress:</span>
//                     <span className="font-semibold text-indigo-600">
//                       {answeredCount}/{questions.length}
//                     </span>
//                   </div>
//                   <div className="flex justify-between text-sm mt-1">
//                     <span className="text-gray-600">Time:</span>
//                     <span className="font-semibold text-gray-700">{formatTime(quizTime)}</span>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 onClick={handleFinishQuiz}
//                 className="w-full mt-4 px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg"
//               >
//                 Finish Quiz
//               </button>
//             </div>

//             <div className="lg:w-3/4 p-6 sm:p-8">
//               <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
//                 <div className="flex items-center gap-4">
//                   <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
//                     Question {currentQuestionIndex + 1} of {questions.length}
//                   </span>
//                   <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
//                     Score: {Object.values(selectedAnswers).filter(a => a.isCorrect).length}/{questions.length}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
//                   <Clock className="w-4 h-4" />
//                   {formatTime(quizTime)}
//                 </div>
//               </div>
              
//               <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
//                 <div
//                   className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
//                   style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
//                 />
//               </div>
              
//               <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
//                 Q{currentQuestion.id}. {currentQuestion.question}
//               </h2>
              
//               <div className="space-y-3 mb-8">
//                 {Object.entries(currentQuestion.options).map(([key, value]) => {
//                   const isSelected = currentAnswer?.selected === key;
//                   const isCorrect = currentAnswer?.correct === key;
//                   const showCorrect = currentAnswer && isCorrect;
//                   const showWrong = currentAnswer && isSelected && !currentAnswer.isCorrect;
                  
//                   return (
//                     <button
//                       key={key}
//                       onClick={() => handleAnswerSelect(key)}
//                       disabled={currentAnswer}
//                       className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
//                         showCorrect
//                           ? 'bg-green-50 border-green-500 shadow-sm'
//                           : showWrong
//                           ? 'bg-red-50 border-red-500 shadow-sm'
//                           : isSelected
//                           ? 'bg-indigo-50 border-indigo-500 shadow-sm'
//                           : 'bg-white border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
//                       } ${currentAnswer ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
//                     >
//                       <div className="flex items-center gap-3">
//                         <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${
//                           showCorrect
//                             ? 'bg-green-500 text-white'
//                             : showWrong
//                             ? 'bg-red-500 text-white'
//                             : isSelected
//                             ? 'bg-indigo-500 text-white'
//                             : 'bg-gray-200 text-gray-700'
//                         }`}>
//                           {key.toUpperCase()}
//                         </span>
//                         <span className="flex-1 text-gray-800 text-left">{value}</span>
//                         {showCorrect && <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />}
//                         {showWrong && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
//                       </div>
//                     </button>
//                   );
//                 })}
//               </div>
              
//               {currentAnswer && currentQuestion.explanation && (
//                 <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
//                   <p className="font-medium text-blue-800 mb-2">Explanation:</p>
//                   <p className="text-blue-700">{currentQuestion.explanation}</p>
//                 </div>
//               )}
              
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <button
//                   onClick={handlePrevious}
//                   disabled={currentQuestionIndex === 0}
//                   className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-medium rounded-lg transition-colors flex-1"
//                 >
//                   Previous Question
//                 </button>
                
//                 <button
//                   onClick={handleNext}
//                   disabled={!currentAnswer}
//                   className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition-colors flex-1 shadow-lg hover:shadow-xl disabled:shadow-none"
//                 >
//                   {currentQuestionIndex === questions.length - 1 ? 'Final Submit' : 'Next Question'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const Code = ({ className = "w-6 h-6" }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//   </svg>
// );

// export default App;






import React, { useState, useRef } from 'react';
import { Upload, CheckCircle, XCircle, Award, RotateCcw, BookOpen, Clock, BarChart3, Download, FileText, File, Grid } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const App = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizTime, setQuizTime] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [showExportOptions, setShowExportOptions] = useState(false);
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);

  // Parse PDF content function
  const parsePDFContent = async (file) => {
    setIsLoading(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += pageText + '\n';
      }
      
      return parseQuestionsFromText(fullText);
    } catch (error) {
      console.error('Error parsing PDF:', error);
      alert('Error parsing PDF. Please ensure the file is a valid PDF with properly formatted MCQ questions.');
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  // Parse questions from text - USING THE PROVIDED PARSING LOGIC
  const parseQuestionsFromText = (text) => {
    const parsedQuestions = [];
    
    const patterns = [
      /(\d+)\.\s*(.+?)(?=\d+\.\s*|$)/gs,
      /(?:Q|Question\s*)(\d+)\.?\s*(.+?)(?=(?:Q|Question\s*)\d+\.?\s*|$)/gis,
      /(\d+)\)\s*(.+?)(?=\d+\)\s*|$)/gs
    ];
    
    let matches = [];
    patterns.forEach(pattern => {
      const patternMatches = [...text.matchAll(pattern)];
      if (patternMatches.length > matches.length) {
        matches = patternMatches;
      }
    });
    
    matches.forEach(match => {
      const questionBlock = match[2];
      
      const optionPatterns = [
        /([a-d])[\.\)]\s*(.+?)(?=[a-d][\.\)]|Answer:|$)/gi,
        /\(([a-d])\)\s*(.+?)(?=\([a-d]\)|Answer:|$)/gi,
        /([A-D])[\.\)]\s*(.+?)(?=[A-D][\.\)]|Answer:|$)/g
      ];
      
      let options = [];
      optionPatterns.forEach(pattern => {
        const optionMatches = [...questionBlock.matchAll(pattern)];
        if (optionMatches.length >= 4) {
          options = optionMatches;
        }
      });
      
      if (options.length >= 4) {
        const firstOptionPattern = /([a-dA-D])[\.\)]/;
        const questionText = questionBlock.split(firstOptionPattern)[0].trim();
        
        const optionsObj = {};
        options.forEach(opt => {
          const letter = opt[1].toLowerCase();
          optionsObj[letter] = opt[2].trim();
        });
        
        const answerPatterns = [
          /Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
          /Correct\s*Answer:\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i,
          /Ans\.?\s*(?:[\(\.]?)([a-dA-D])[\)\.]?/i
        ];
        
        let correctAnswer = null;
        answerPatterns.forEach(pattern => {
          const answerMatch = questionBlock.match(pattern);
          if (answerMatch) {
            correctAnswer = answerMatch[1].toLowerCase();
          }
        });
        
        if (questionText && Object.keys(optionsObj).length === 4 && correctAnswer) {
          parsedQuestions.push({
            id: match[1],
            question: questionText,
            options: optionsObj,
            correctAnswer: correctAnswer,
            explanation: extractExplanation(questionBlock)
          });
        }
      }
    });
    
    return parsedQuestions;
  };

  const extractExplanation = (questionBlock) => {
    const explanationMatch = questionBlock.match(/Explanation:\s*(.+?)(?=Question|\d+\.|$)/i);
    return explanationMatch ? explanationMatch[1].trim() : null;
  };

  const startTimer = () => {
    setQuizTime(0);
    setTimerActive(true);
    timerRef.current = setInterval(() => {
      setQuizTime(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    setTimerActive(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.type !== 'application/pdf') {
      alert('Please upload a valid PDF file');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      alert('File size too large. Please upload a PDF smaller than 10MB.');
      return;
    }
    
    const parsedQuestions = await parsePDFContent(file);
    
    if (parsedQuestions.length > 0) {
      setQuestions(parsedQuestions);
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setShowResults(false);
      setQuizStarted(false);
      setQuizTime(0);
    } else {
      alert('No valid MCQ questions found in the PDF. Please check the format and try again.\n\nExpected format:\n1. Question text?\na) Option A\nb) Option B\nc) Option C\nd) Option D\nAnswer: a');
    }
  };

  const handleAnswerSelect = (option) => {
    if (showResults) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = option === currentQuestion.correctAnswer;
    
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: {
        selected: option,
        correct: currentQuestion.correctAnswer,
        isCorrect: isCorrect,
        timestamp: Date.now()
      }
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      completeQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const jumpToQuestion = (index) => {
    setCurrentQuestionIndex(index);
  };

  const completeQuiz = () => {
    stopTimer();
    setShowResults(true);
    setShowFinishConfirm(false);
  };

  const handleFinishQuiz = () => {
    setShowFinishConfirm(true);
  };

  const confirmFinishQuiz = () => {
    completeQuiz();
  };

  const cancelFinishQuiz = () => {
    setShowFinishConfirm(false);
  };

  const calculateResults = () => {
    const total = questions.length;
    const answered = Object.keys(selectedAnswers).length;
    const correct = Object.values(selectedAnswers).filter(a => a.isCorrect).length;
    const wrong = answered - correct;
    const unanswered = total - answered;
    const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
    const accuracy = answered > 0 ? ((correct / answered) * 100).toFixed(1) : 0;
    const timePerQuestion = answered > 0 ? (quizTime / answered).toFixed(1) : 0;
    
    return { total, answered, correct, wrong, unanswered, percentage, accuracy, timePerQuestion };
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setQuizStarted(false);
    setQuizTime(0);
    setShowExportOptions(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    startTimer();
  };

  const exportToPDF = () => {
    const results = calculateResults();
    const content = generateExportContent(results);
    const blob = new Blob([content], { type: 'text/plain' });
    downloadFile(blob, 'quiz-results.txt');
  };

  const exportToWord = () => {
    const results = calculateResults();
    const content = generateExportContent(results);
    const blob = new Blob([content], { type: 'application/msword' });
    downloadFile(blob, 'quiz-results.doc');
  };

  const exportToJSON = () => {
    const results = calculateResults();
    const data = {
      quizInfo: {
        title: "MCQ Quiz Results",
        date: new Date().toISOString(),
        duration: formatTime(quizTime),
        totalQuestions: results.total
      },
      performance: {
        score: `${results.correct}/${results.total}`,
        percentage: `${results.percentage}%`,
        accuracy: `${results.accuracy}%`,
        correctAnswers: results.correct,
        wrongAnswers: results.wrong,
        unanswered: results.unanswered,
        averageTimePerQuestion: `${results.timePerQuestion}s`
      },
      detailedResults: questions.map((q, idx) => ({
        questionNumber: parseInt(q.id),
        question: q.question,
        userAnswer: selectedAnswers[idx]?.selected || 'Not answered',
        correctAnswer: q.correctAnswer,
        isCorrect: selectedAnswers[idx]?.isCorrect || false,
        options: q.options,
        explanation: q.explanation || 'No explanation provided'
      }))
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadFile(blob, `quiz-results-${new Date().getTime()}.json`);
  };

  const downloadFile = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const generateExportContent = (results) => {
    return `
QUIZ RESULTS REPORT
Generated on: ${new Date().toLocaleDateString()}
Quiz Duration: ${formatTime(quizTime)}

OVERALL PERFORMANCE:
====================
Total Questions: ${results.total}
Answered: ${results.answered}
Correct Answers: ${results.correct}
Wrong Answers: ${results.wrong}
Unanswered: ${results.unanswered}
Score: ${results.correct}/${results.total} (${results.percentage}%)
Accuracy: ${results.accuracy}%
Average Time per Question: ${results.timePerQuestion}s

DETAILED QUESTION ANALYSIS:
===========================
${questions.map((q, idx) => {
  const answer = selectedAnswers[idx];
  return `
QUESTION ${q.id}:
${q.question}

Options:
a) ${q.options.a}
b) ${q.options.b}
c) ${q.options.c}
d) ${q.options.d}

Your Answer: ${answer?.selected ? `${answer.selected.toUpperCase()}) ${q.options[answer.selected]}` : 'Not answered'}
Correct Answer: ${q.correctAnswer.toUpperCase()}) ${q.options[q.correctAnswer]}
Status: ${answer?.isCorrect ? 'CORRECT' : answer ? 'WRONG' : 'UNANSWERED'}
${q.explanation ? `Explanation: ${q.explanation}` : ''}
${'-'.repeat(50)}`;
}).join('\n')}
    `.trim();
  };

  const showExportMenu = () => {
    setShowExportOptions(true);
  };

  const hideExportMenu = () => {
    setShowExportOptions(false);
  };

  // Calculate number of rows needed for question matrix (10 columns)
  const getQuestionMatrix = () => {
    const rows = [];
    const cols = 10;
    const totalRows = Math.ceil(questions.length / cols);
    
    for (let row = 0; row < totalRows; row++) {
      const rowQuestions = [];
      for (let col = 0; col < cols; col++) {
        const index = row * cols + col;
        if (index < questions.length) {
          rowQuestions.push({
            index,
            number: questions[index].id,
            answered: selectedAnswers[index] !== undefined,
            correct: selectedAnswers[index]?.isCorrect,
            current: index === currentQuestionIndex
          });
        }
      }
      rows.push(rowQuestions);
    }
    return rows;
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <div className="text-center mb-8">
              <BookOpen className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">MCQ Quiz Master</h1>
              <p className="text-gray-600 text-lg">Upload a PDF file containing MCQ questions to begin your assessment</p>
            </div>
            
            <div className="border-4 border-dashed border-indigo-200 rounded-xl p-8 sm:p-12 text-center hover:border-indigo-400 transition-colors mb-8">
              <Upload className="w-16 h-16 text-indigo-400 mx-auto mb-4" />
              <label htmlFor="pdf-upload" className="cursor-pointer">
                <span className="text-lg font-semibold text-indigo-600 hover:text-indigo-700">
                  {isLoading ? 'Processing PDF...' : 'Click to upload PDF'}
                </span>
                <input
                  id="pdf-upload"
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={isLoading}
                />
              </label>
              <p className="text-sm text-gray-500 mt-2">PDF files only (max 10MB)</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Supported Formats:
                </h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Questions numbered (e.g., "1", "2", "Q1", "Q2)")</li>
                  <li>• Four options labeled a), b), c), d) or A., B., C., D.</li>
                  <li>• Answer specified as "Answer: a)", "Correct Answer: (b)", etc.</li>
                  <li>• Optional explanations after answers</li>
                </ul>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  Features:
                </h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Timer and progress tracking</li>
                  <li>• Detailed performance analytics</li>
                  <li>• Question navigation matrix</li>
                  <li>• Multiple export formats (PDF, Word, JSON)</li>
                  <li>• Explanation support</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">Quiz Ready to Start!</h1>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{questions.length}</p>
                <p className="text-sm text-gray-600">Total Questions</p>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-green-600">Timed Quiz</p>
                <p className="text-sm text-gray-600">Track your pace</p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-lg font-bold text-purple-600">Detailed Analytics</p>
                <p className="text-sm text-gray-600">Performance insights</p>
              </div>
            </div>
            
            <div className="text-center mb-6">
              <button
                onClick={startQuiz}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Start Quiz Now
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setQuestions([])}
                className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
              >
                Upload Different PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const results = calculateResults();
    const scoreColor = results.percentage >= 80 ? 'text-green-600' : 
                      results.percentage >= 60 ? 'text-yellow-600' : 'text-red-600';
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <div className="text-center mb-8">
              <Award className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h1>
              <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
                <p className="text-2xl text-indigo-600 font-bold">Score: {results.correct}/{results.total}</p>
                <p className={`text-2xl font-bold ${scoreColor}`}>{results.percentage}%</p>
                <p className="text-lg text-gray-600">Time: {formatTime(quizTime)}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
                <p className="text-3xl font-bold text-green-600">{results.correct}</p>
                <p className="text-sm text-gray-600">Correct Answers</p>
                <p className="text-xs text-green-500">{results.accuracy}% accuracy</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg text-center border border-red-200">
                <p className="text-3xl font-bold text-red-600">{results.wrong}</p>
                <p className="text-sm text-gray-600">Wrong Answers</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
                <p className="text-3xl font-bold text-gray-600">{results.unanswered}</p>
                <p className="text-sm text-gray-600">Unanswered</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
                <p className="text-3xl font-bold text-blue-600">{results.total}</p>
                <p className="text-sm text-gray-600">Total Questions</p>
                <p className="text-xs text-blue-500">{results.timePerQuestion}s avg</p>
              </div>
            </div>
            
            {/* Export Options Modal */}
            {showExportOptions && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl p-6 max-w-md w-full">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Download className="w-6 h-6" />
                    Export Results
                  </h3>
                  <p className="text-gray-600 mb-6">Choose your preferred export format:</p>
                  
                  <div className="space-y-3">
                    <button
                      onClick={exportToPDF}
                      className="w-full flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <FileText className="w-6 h-6 text-red-500" />
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">Export as Text/PDF</p>
                        <p className="text-sm text-gray-600">Best for printing and sharing</p>
                      </div>
                    </button>
                    
                    <button
                      onClick={exportToWord}
                      className="w-full flex items-center gap-3 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <File className="w-6 h-6 text-blue-500" />
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">Export as Word Document</p>
                        <p className="text-sm text-gray-600">Editable format for further analysis</p>
                      </div>
                    </button>
                    
                    <button
                      onClick={exportToJSON}
                      className="w-full flex items-center gap-3 p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
                    >
                      <Code className="w-6 h-6 text-green-500" />
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">Export as JSON</p>
                        <p className="text-sm text-gray-600">Raw data for developers</p>
                      </div>
                    </button>
                  </div>
                  
                  <button
                    onClick={hideExportMenu}
                    className="w-full mt-4 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart3 className="w-6 h-6" />
                Detailed Review
              </h3>
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {questions.map((q, idx) => {
                  const answer = selectedAnswers[idx];
                  return (
                    <div key={idx} className={`border rounded-lg p-4 ${answer?.isCorrect ? 'border-green-200 bg-green-50' : answer ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
                      <div className="flex items-start gap-3 mb-3">
                        {answer?.isCorrect ? (
                          <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                        ) : answer ? (
                          <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                        ) : (
                          <div className="w-6 h-6 flex-shrink-0 mt-1 border-2 border-gray-300 rounded-full" />
                        )}
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800 mb-2">Q{q.id}. {q.question}</p>
                          
                          <div className="grid sm:grid-cols-2 gap-2 mb-3">
                            {Object.entries(q.options).map(([key, value]) => (
                              <div key={key} className={`p-2 rounded border ${
                                key === q.correctAnswer 
                                  ? 'bg-green-100 border-green-300' 
                                  : answer?.selected === key 
                                    ? 'bg-red-100 border-red-300'
                                    : 'bg-gray-50 border-gray-200'
                              }`}>
                                <span className="font-medium">{key.toUpperCase()})</span> {value}
                                {key === q.correctAnswer && <CheckCircle className="w-4 h-4 text-green-500 inline ml-2" />}
                              </div>
                            ))}
                          </div>
                          
                          {answer && (
                            <div className="text-sm space-y-1">
                              <p className={answer.isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                                Your answer: {answer.selected.toUpperCase()}) {q.options[answer.selected]}
                              </p>
                              {!answer.isCorrect && (
                                <p className="text-green-600 font-medium">
                                  Correct answer: {answer.correct.toUpperCase()}) {q.options[answer.correct]}
                                </p>
                              )}
                            </div>
                          )}
                          
                          {!answer && (
                            <p className="text-gray-500 text-sm">Not answered</p>
                          )}
                          
                          {q.explanation && (
                            <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                              <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
                              <p className="text-sm text-blue-700">{q.explanation}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={resetQuiz}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Retake Quiz
              </button>
              <button
                onClick={showExportMenu}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" />
                Export Results
              </button>
              <button
                onClick={() => setQuestions([])}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-colors"
              >
                New PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = selectedAnswers[currentQuestionIndex];
  const answeredCount = Object.keys(selectedAnswers).length;
  const questionMatrix = getQuestionMatrix();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Finish Confirmation Modal */}
        {showFinishConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-500" />
                Finish Quiz?
              </h3>
              <p className="text-gray-600 mb-2">
                You have answered <strong>{answeredCount} out of {questions.length}</strong> questions.
              </p>
              <p className="text-gray-600 mb-4">
                {questions.length - answeredCount} questions will be marked as unanswered.
              </p>
              <p className="text-sm text-yellow-600 mb-6">
                Are you sure you want to finish the quiz now?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={cancelFinishQuiz}
                  className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
                >
                  Continue Quiz
                </button>
                <button
                  onClick={confirmFinishQuiz}
                  className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                >
                  Finish Quiz
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Left Side - Question Matrix */}
            <div className="lg:w-1/4 bg-gray-50 p-6 border-r border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Grid className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold text-gray-800">Question Matrix</h3>
              </div>
              
              <div className="space-y-3">
                {questionMatrix.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-2 justify-center">
                    {row.map((q) => (
                      <button
                        key={q.index}
                        onClick={() => jumpToQuestion(q.index)}
                        className={`w-8 h-8 rounded-lg text-sm font-medium transition-all transform hover:scale-110 ${
                          q.current
                            ? 'bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300'
                            : q.answered
                            ? q.correct
                              ? 'bg-green-500 text-white shadow-md'
                              : 'bg-red-500 text-white shadow-md'
                            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                        }`}
                        title={`Question ${q.number}${q.current ? ' (Current)' : ''}`}
                      >
                        {q.number}
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Progress Stats */}
              <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-indigo-600 rounded"></div>
                    <span>Current</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span>Correct</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Wrong</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-300 rounded"></div>
                    <span>Unanswered</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress:</span>
                    <span className="font-semibold text-indigo-600">
                      {answeredCount}/{questions.length}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-semibold text-gray-700">{formatTime(quizTime)}</span>
                  </div>
                </div>
              </div>

              {/* Finish Quiz Button */}
              <button
                onClick={handleFinishQuiz}
                className="w-full mt-4 px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg"
              >
                Finish Quiz
              </button>
            </div>

            {/* Right Side - Current Question */}
            <div className="lg:w-3/4 p-6 sm:p-8">
              {/* Header with stats */}
              <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
                    Score: {Object.values(selectedAnswers).filter(a => a.isCorrect).length}/{questions.length}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
                  <Clock className="w-4 h-4" />
                  {formatTime(quizTime)}
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                />
              </div>
              
              {/* Question */}
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
                Q{currentQuestion.id}. {currentQuestion.question}
              </h2>
              
              {/* Options */}
              <div className="space-y-3 mb-8">
                {Object.entries(currentQuestion.options).map(([key, value]) => {
                  const isSelected = currentAnswer?.selected === key;
                  const isCorrect = currentAnswer?.correct === key;
                  const showCorrect = currentAnswer && isCorrect;
                  const showWrong = currentAnswer && isSelected && !currentAnswer.isCorrect;
                  
                  return (
                    <button
                      key={key}
                      onClick={() => handleAnswerSelect(key)}
                      disabled={currentAnswer}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        showCorrect
                          ? 'bg-green-50 border-green-500 shadow-sm'
                          : showWrong
                          ? 'bg-red-50 border-red-500 shadow-sm'
                          : isSelected
                          ? 'bg-indigo-50 border-indigo-500 shadow-sm'
                          : 'bg-white border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
                      } ${currentAnswer ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${
                          showCorrect
                            ? 'bg-green-500 text-white'
                            : showWrong
                            ? 'bg-red-500 text-white'
                            : isSelected
                            ? 'bg-indigo-500 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}>
                          {key.toUpperCase()}
                        </span>
                        <span className="flex-1 text-gray-800 text-left">{value}</span>
                        {showCorrect && <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />}
                        {showWrong && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>
              
              {/* Explanation for current question */}
              {currentAnswer && currentQuestion.explanation && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="font-medium text-blue-800 mb-2">Explanation:</p>
                  <p className="text-blue-700">{currentQuestion.explanation}</p>
                </div>
              )}
              
              {/* Navigation buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 text-gray-800 font-medium rounded-lg transition-colors flex-1"
                >
                  Previous Question
                </button>
                
                <button
                  onClick={handleNext}
                  disabled={!currentAnswer}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg transition-colors flex-1 shadow-lg hover:shadow-xl disabled:shadow-none"
                >
                  {currentQuestionIndex === questions.length - 1 ? 'Final Submit' : 'Next Question'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add the missing Code icon component
const Code = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

export default App;