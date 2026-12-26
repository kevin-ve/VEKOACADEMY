// VEKO Academy, C Course, Lesson 12: Final project
const S = [
  {k:'Introduction', t:'info', e:'🚀', h:'Putting it all together',
   p:'You have covered programs, variables, types, input, math, decisions, loops, functions, arrays, and strings[cite: 2, 3, 4].<br><br>A great beginner final project is a <b>Number Guessing or Quiz Score Summary</b> program that uses variables, conditions, and clear output.'},
  {k:'Concepts', t:'info', e:'📋', h:'Checklist for your project',
   p:'1. Declare clear variables with descriptive names[cite: 2].<br>2. Use conditions (<code>if</code>/<code>else</code>) to give helpful feedback.<br>3. Loop or repeat cleanly instead of duplicating blocks.<br>4. Test edge cases and compiler/runner messages[cite: 3].'},
  {k:'Concepts', t:'choice', q:'What is the best first step when building a small program from scratch?',
   o:['Break the goal into small steps and test as you go','Write 500 lines before running anything','Skip testing'], a:0,
   why:'Yes. Small tested steps catch mistakes early.', no:'Building and checking in small steps is much easier.'},
  {k:'Concepts test', t:'info', e:'🎯', h:'Final check',
   p:'Two questions before the final lab. Score <b>100%</b> to finish.'},
  {k:'Concepts test', t:'choice', test:1, q:'Which habit keeps larger programs readable?',
   o:['Meaningful variable/function names and small focused steps','Single-letter names everywhere','Removing all line breaks'], a:0,
   why:'Correct. Clear names and small steps make code easier to read and fix.', no:'Clarity helps both you and others reading your code.'},
  {k:'Concepts test', t:'choice', test:1, q:'When a program behaves unexpectedly, what should you do?',
   o:['Check the values, conditions, and step-by-step flow','Delete the whole project immediately','Guess randomly without checking'], a:0,
   why:'Correct. Tracing values and conditions pinpoints the cause.', no:'Systematic checking finds bugs reliably.'},
  {t:'end'},
  {k:'Practice lab', t:'lab', h:'Final Lab: Course completion banner',
   p:'Print <code>C Course Complete!</code>.',
   start:'#include <stdio.h>\n\nint main() {\n  printf("C Course Complete!\\n");\n  return 0;\n}',
   expect:o => o.trim() === 'C Course Complete!', hint:'Print C Course Complete!.'},
  {t:'fin', h:'C Course Complete!', p:'Congratulations—you finished all 12 lessons of the VEKO Academy C roadmap[cite: 4].'}
];