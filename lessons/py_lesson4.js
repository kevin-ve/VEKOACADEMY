// Python Course, Lesson 4: Decisions with if
const S = [
 {k:'Introduction',t:'info',e:'🔀',h:'Make decisions',p:'Use <code>if</code>, <code>elif</code>, and <code>else</code> to choose different paths. Python uses indentation to define blocks.'},
 {k:'Concepts',t:'info',e:'⚖️',h:'Comparisons',p:'<code>==</code> means equal, <code>!=</code> means not equal, and <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, and <code>&lt;=</code> compare values.'},
 {k:'Concepts',t:'choice',q:'Which operator checks equality?',o:['==','=', '!='],a:0,why:'== compares values; = assigns a value.',no:'Use == for comparison.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Score 100% to unlock the lab.'},
 {k:'Concepts test',t:'choice',test:1,q:'What follows an if condition in Python?',o:['A colon :','A semicolon ;','A closing brace }'],a:0,why:'Python starts a block with a colon.',no:'Remember the colon after the condition.'},
 {k:'Concepts test',t:'choice',test:1,q:'What does <code>else</code> do?',o:['Runs when no previous condition matched','Starts a loop','Creates a variable'],a:0,why:'else handles the unmatched case.',no:'else is the fallback.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab: Positive or negative',p:'Print <code>Positive</code> for a variable named <code>score</code> containing 10.',start:'score = 10\nif score > 0:\n    print("Positive")\nelse:\n    print("Not positive")',expect:o=>o.trim()==='Positive',hint:'Keep the print line indented under if.'},
 {t:'fin',nextUrl:'py_lesson5.html',h:'Lesson 4 complete!',p:'You can branch a Python program.'}
];