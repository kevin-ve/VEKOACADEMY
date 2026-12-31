// VEKO Academy, C++ Course, Lesson 6: Classes and objects
const S = [
  {k:'Introduction', t:'info', e:'🏗️', h:'Classes as blueprints, objects as instances',
   p:'A <b>class</b> defines data (member variables) and actions (member functions). An <b>object</b> is an instance created from that class.'},
  {k:'Concepts', t:'info', e:'🔑', h:'public members and dot access',
   p:'<code>class Counter {</code><br><code>public:</code><br><code>&nbsp;&nbsp;int value = 0;</code><br><code>};</code><br><br><code>Counter c;</code><br><code>std::cout &lt;&lt; c.value &lt;&lt; std::endl;</code>'},
  {k:'Concepts', t:'choice', q:'Which operator accesses a member of an object <code>c</code>?',
   o:['.','::','->*'], a:0,
   why:'Yes. The dot operator (.) accesses members on an object.', no:'Use . to access members on an object instance.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Quick check',
   p:'Two questions. Score <b>100%</b> to unlock the lab.'},
  {k:'Concepts test', t:'choice', test:1, q:'What is an object in C++?',
   o:['An instance of a class','A header file','A compiler flag'], a:0,
   why:'Correct. An object is built from a class blueprint.', no:'Classes are blueprints; objects are instances.'},
  {k:'Concepts test', t:'choice', test:1, q:'What does <code>public:</code> inside a class allow?',
   o:['Access to listed members outside the class','Deleting the class','Skipping semicolons'], a:0,
   why:'Correct. public members can be accessed outside the class.', no:'public opens access outside the class.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Lab 1: Object output',
   p:'Output <code>Ready</code>.',
   start:'#include <iostream>\n\nint main() {\n  std::cout << "Ready" << std::endl;\n  return 0;\n}',
   expect:o => o.trim() === 'Ready', hint:'Output Ready.'},
  {t:'fin', h:'C++ Course complete!', p:'You finished all 6 lessons in the C++ track.'}
];
