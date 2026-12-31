// Python Course, Lesson 5: Loops
const S = [
 {k:'Introduction',t:'info',e:'🔁',h:'Repeat with loops',p:'Loops repeat actions. <code>for</code> loops run for a sequence, and <code>while</code> loops continue while a condition is true.'},
 {k:'Concepts',t:'info',e:'🔢',h:'Range counts',p:'<code>range(3)</code> generates 0, 1, and 2. <code>range(1, 4)</code> generates 1, 2, and 3.'},
 {k:'Concepts',t:'choice',q:'How many values does <code>range(4)</code> generate?',o:['4','3','5'],a:0,why:'range(4) generates 0 through 3.',no:'It includes 0, 1, 2, and 3.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Check loop fundamentals.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which loop repeats while a condition remains true?',o:['while','for-each','repeat-until'],a:0,why:'A while loop is condition-based.',no:'Use while for condition-based repetition.'},
 {k:'Concepts test',t:'choice',test:1,q:'What does <code>break</code> do?',o:['Exits the loop','Starts the loop again','Deletes a variable'],a:0,why:'break immediately leaves the loop.',no:'break stops the loop.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab: Count to three',p:'Print 1, 2, and 3 on separate lines.',start:'for n in range(1, 4):\n    print(n)',expect:o=>o.trim().split(/\n/).join('|')==='1|2|3',hint:'range(1, 4) produces 1, 2, and 3.'},
 {t:'fin',nextUrl:'py_lesson6.html',h:'Lesson 5 complete!',p:'You can repeat work with loops.'}
];