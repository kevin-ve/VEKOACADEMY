// VEKO Academy, C++ Course, Lesson 2: Variables, cin and cout
const S = [
  {k:'Introduction', t:'info', e:'📦', h:'Typed boxes and streams',
   p:'C++ uses typed variables like <code>int</code>, <code>double</code>, and <code>std::string</code>, and reads input with <code>std::cin &gt;&gt;</code>.'},
  {k:'Concepts', t:'info', e:'🔄', h:'Reading with cin >>',
   p:'<code>int age;</code><br><code>std::cin &gt;&gt; age;</code><br><code>std::cout &lt;&lt; "Age: " &lt;&lt; age &lt;&lt; std::endl;</code><br><br>Notice <code>&gt;&gt;</code> points into the variable.'},
  {k:'Concepts', t:'choice', q:'Which operator reads input from <code>std::cin</code> into a variable?',
   o:['>>','<<','!='], a:0,
   why:'Yes. Extraction operator >> reads input into the variable.', no:'<< sends output out; >> extracts input.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Quick check',
   p:'Two questions. Score <b>100%</b> to unlock the lab.'},
  {k:'Concepts test', t:'choice', test:1, q:'Which type stores whole numbers in C++?',
   o:['int','bool','char[]'], a:0,
   why:'Correct. int stores whole numbers.', no:'Whole numbers use int.'},
  {k:'Concepts test', t:'choice', test:1, q:'Which header provides <code>std::cout</code> and <code>std::cin</code>?',
   o:['&lt;iostream&gt;','&lt;cmath&gt;','&lt;vector&gt;'], a:0,
   why:'Correct. &lt;iostream&gt; handles input and output streams.', no:'Look for the input/output stream header.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Lab 1: Print a score',
   p:'Output <code>Score: 100</code>.',
   start:'#include <iostream>\n\nint main() {\n  int score = 100;\n  std::cout << "Score: " << score << std::endl;\n  return 0;\n}',
   expect:o => o.trim() === 'Score: 100', hint:'Output Score: 100.'},
  {t:'fin', nextUrl:'cpp_lesson3.html', h:'C++ Lesson 2 complete!', p:'Next up: Decisions in C++.'}
];
