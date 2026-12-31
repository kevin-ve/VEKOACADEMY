// VEKO Academy, Python Course, Lesson 1: What is Python?
const S = [
  {k:'Introduction', t:'info', e:'🐍', h:'Welcome to Python',
   p:'Python is a beginner-friendly programming language known for clean, readable code.<br><br>Instead of semicolons or curly braces, Python uses indentation and clear keywords.'},
  {k:'Concepts', t:'info', e:'🖨️', h:'Printing with print()',
   p:'In Python, <code>print("Hello, VEKO!")</code> shows text on the screen without needing a semicolon at the end.'},
  {k:'Concepts', t:'choice', q:'Which line prints Hello in Python?',
   o:['print("Hello")','printf("Hello");','echo "Hello"'], a:0,
   why:'Yes. Python uses print("...") without a semicolon.', no:'printf with ; is C syntax, not Python.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Quick check',
   p:'Two questions. Score <b>100%</b> to unlock the lab.'},
  {k:'Concepts test', t:'choice', test:1, q:'Does Python require a semicolon ; at the end of every line?',
   o:['No, normal statements do not need ;','Yes, every line must end with ;','Only on comments'], a:0,
   why:'Correct. Python does not require semicolons at the end of lines.', no:'Think about how Python statements look.'},
  {k:'Concepts test', t:'choice', test:1, q:'What does <code>print("Hi")</code> do?',
   o:['Shows Hi on the screen','Creates a file named Hi','Deletes a variable'], a:0,
   why:'Correct. print() outputs text.', no:'print() displays output.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Lab 1: First Python message',
   p:'Show <code>Hello, VEKO!</code> in the output area.',
   start:'print("Hello, VEKO!")',
   expect:o => o.trim() === 'Hello, VEKO!', hint:'Output Hello, VEKO!.'},
  {t:'fin', nextUrl:'py_lesson2.html', h:'Python Lesson 1 complete!', p:'You wrote your first Python output step.'}
];