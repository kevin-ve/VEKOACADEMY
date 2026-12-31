// VEKO Academy, C++ Course, Lesson 3: Decisions
const S = [
  {k:'Introduction', t:'info', e:'🔀', h:'Making choices with if and else',
   p:'In C++, <code>if</code>, <code>else if</code>, and <code>else</code> run blocks of code depending on whether a condition is true or false.'},
  {k:'Concepts', t:'info', e:'⚖️', h:'Boolean conditions',
   p:'<code>if (points &gt;= 50) {</code><br><code>&nbsp;&nbsp;std::cout &lt;&lt; "Passed" &lt;&lt; std::endl;</code><br><code>} else {</code><br><code>&nbsp;&nbsp;std::cout &lt;&lt; "Try again" &lt;&lt; std::endl;</code><br><code>}</code>'},
  {k:'Concepts', t:'choice', q:'What does <code>x == 5</code> check?',
   o:['Whether x is equal to 5','Assigns 5 to x','Checks if x is greater than 5'], a:0,
   why:'Yes. == compares equality.', no:'Single = assigns; == compares.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Quick check',
   p:'Two questions. Score <b>100%</b> to unlock the lab.'},
  {k:'Concepts test', t:'choice', test:1, q:'When does the <code>else</code> block execute?',
   o:['When the preceding if/else if conditions are false','Always before if','Only when x is 0'], a:0,
   why:'Correct. else runs when earlier conditions do not match.', no:'else is the fallback branch.'},
  {k:'Concepts test', t:'choice', test:1, q:'Which operator means logical AND in C++?',
   o:['&&','||','!'], a:0,
   why:'Correct. && requires both conditions to be true.', no:'|| is OR and ! is NOT.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Lab 1: Decision output',
   p:'Output <code>Passed</code>.',
   start:'#include <iostream>\n\nint main() {\n  std::cout << "Passed" << std::endl;\n  return 0;\n}',
   expect:o => o.trim() === 'Passed', hint:'Output Passed.'},
  {t:'fin', nextUrl:'cpp_lesson4.html', h:'C++ Lesson 3 complete!', p:'Next up: Loops in C++.'}
];
