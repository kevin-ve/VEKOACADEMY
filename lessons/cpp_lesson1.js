// VEKO Academy, C++ Course, Lesson 1: From C to C++
const S = [
  {k:'Introduction', t:'info', e:'➕', h:'Building on C',
   p:'C++ builds on C concepts—like variables, types, loops, and functions[cite: 2, 4]—while adding modern C++ tools such as <code>std::cout</code> and object-oriented features.'},
  {k:'Concepts', t:'info', e:'📺', h:'Output with cout and <<',
   p:'In C++, <code>cout</code> (character output) paired with <code>&lt;&lt;</code> sends text to the output stream:<br><br><code>std::cout &lt;&lt; "Hello, VEKO!" &lt;&lt; std::endl;</code>'},
  {k:'Concepts', t:'choice', q:'Which operator sends data into <code>cout</code> in C++?',
   o:['<<','>>','=='], a:0,
   why:'Yes. The insertion operator << streams values into cout.', no:'>> is used for input streams like cin.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Quick check',
   p:'Two questions. Score <b>100%</b> to unlock the lab.'},
  {k:'Concepts test', t:'choice', test:1, q:'What does <code>std::endl</code> do after printing text?',
   o:['Ends the line (moves to a new line)','Deletes the variable','Stops compilation'], a:0,
   why:'Correct. endl inserts a newline and flushes the output.', no:'Think about what "end line" means.'},
  {k:'Concepts test', t:'choice', test:1, q:'Like C, what ends a statement in C++?',
   o:['A semicolon ;','A colon :','Nothing'], a:0,
   why:'Correct. C++ statements also end with a semicolon.', no:'Check C-style statement endings.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Lab 1: C++ greeting',
   p:'Output <code>Hello, VEKO!</code>.',
   start:'#include <iostream>\n\nint main() {\n  std::cout << "Hello, VEKO!" << std::endl;\n  return 0;\n}',
   expect:o => o.trim() === 'Hello, VEKO!', hint:'Output Hello, VEKO!.'},
  {t:'fin', h:'C++ Lesson 1 complete!', p:'You have a starting point for C++ lessons.'}
];