// VEKO Academy, C++ Course, Lesson 5: Functions
const S = [
  {k:'Introduction', t:'info', e:'🧰', h:'Organizing code into functions',
   p:'Functions group related statements under a name so you can reuse them and keep <code>main()</code> clean.'},
  {k:'Concepts', t:'info', e:'📥📤', h:'Parameters and return values',
   p:'<code>int doubleVal(int n) {</code><br><code>&nbsp;&nbsp;return n * 2;</code><br><code>}</code><br><br>Calling <code>doubleVal(6)</code> returns <code>12</code>.'},
  {k:'Concepts', t:'choice', q:'What does <code>void greet()</code> mean for a function?',
   o:['It does not return a value','It cannot be called','It runs forever'], a:0,
   why:'Yes. void indicates no return value.', no:'void means no value is returned.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Quick check',
   p:'Two questions. Score <b>100%</b> to unlock the lab.'},
  {k:'Concepts test', t:'choice', test:1, q:'What keyword sends a value back from a non-void function?',
   o:['return','break','cin'], a:0,
   why:'Correct. return hands back the result.', no:'Use return to send a value back.'},
  {k:'Concepts test', t:'choice', test:1, q:'Why pass parameters to a function?',
   o:['To give the function input values to work with','To end main()','To hide variables'], a:0,
   why:'Correct. Parameters let functions work on different inputs.', no:'Parameters pass input data into a function.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Lab 1: Function result',
   p:'Output <code>12</code>.',
   start:'#include <iostream>\n\nint doubleVal(int n) { return n * 2; }\n\nint main() {\n  std::cout << doubleVal(6) << std::endl;\n  return 0;\n}',
   expect:o => o.trim() === '12', hint:'Output 12.'},
  {t:'fin', nextUrl:'cpp_lesson6.html', h:'C++ Lesson 5 complete!', p:'Final C++ lesson next: Classes and objects.'}
];
