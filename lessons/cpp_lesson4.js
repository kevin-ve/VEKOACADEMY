// VEKO Academy, C++ Course, Lesson 4: Loops
const S = [
  {k:'Introduction', t:'info', e:'🔁', h:'Repeating tasks cleanly',
   p:'C++ provides <code>for</code> and <code>while</code> loops so you can repeat instructions without copy-pasting.'},
  {k:'Concepts', t:'info', e:'🔢', h:'Counting with a for loop',
   p:'<code>for (int i = 1; i &lt;= 3; ++i) {</code><br><code>&nbsp;&nbsp;std::cout &lt;&lt; i &lt;&lt; std::endl;</code><br><code>}</code>'},
  {k:'Concepts', t:'choice', q:'What does <code>++i</code> do to <code>i</code>?',
   o:['Increments i by 1','Sets i to 0','Doubles i'], a:0,
   why:'Yes. ++ increases the counter by 1.', no:'++ increments by 1.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Quick check',
   p:'Two questions. Score <b>100%</b> to unlock the lab.'},
  {k:'Concepts test', t:'choice', test:1, q:'How many times does <code>for (int i = 0; i &lt; 4; ++i)</code> run?',
   o:['4 times','3 times','5 times'], a:0,
   why:'Correct. i takes values 0, 1, 2, and 3.', no:'Count 0, 1, 2, 3.'},
  {k:'Concepts test', t:'choice', test:1, q:'Which loop is great when repeating until a condition changes?',
   o:['while loop','struct block','namespace'], a:0,
   why:'Correct. while loops repeat while their condition holds.', no:'while checks a condition each pass.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Lab 1: Count 1 and 2',
   p:'Output <code>1</code> on the first line and <code>2</code> on the second line.',
   start:'#include <iostream>\n\nint main() {\n  std::cout << 1 << std::endl;\n  std::cout << 2 << std::endl;\n  return 0;\n}',
   expect:o => o.trim().split('\n').map(x => x.trim()).join('|') === '1|2', hint:'Output 1 then 2 on separate lines.'},
  {t:'fin', nextUrl:'cpp_lesson5.html', h:'C++ Lesson 4 complete!', p:'Next up: Functions in C++.'}
];
