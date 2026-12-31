// Python Course, Lesson 6: Functions
const S = [
 {k:'Introduction',t:'info',e:'🧰',h:'Reusable functions',p:'A function packages reusable instructions. Define it with <code>def</code> and call it by name.'},
 {k:'Concepts',t:'info',e:'📥',h:'Parameters and return',p:'<code>def double(n):</code> accepts n. <code>return n * 2</code> sends a result back.'},
 {k:'Concepts',t:'choice',q:'Which keyword defines a Python function?',o:['def','function','func'],a:0,why:'def introduces a function definition.',no:'Python uses def.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Score 100% to unlock the lab.'},
 {k:'Concepts test',t:'choice',test:1,q:'What does return do?',o:['Sends a value back to the caller','Prints and ends the program','Deletes the function'],a:0,why:'return sends a result from a function.',no:'Use return to send a result.'},
 {k:'Concepts test',t:'choice',test:1,q:'How do you call <code>def greet():</code>?',o:['greet()','call greet','def greet'],a:0,why:'Call a function using its name and parentheses.',no:'Use greet().' },
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab: Greet a name',p:'Call a greet function and print <code>Hello, VEKO</code>.',start:'def greet(name):\n    print("Hello, " + name)\n\ngreet("VEKO")',expect:o=>o.trim()==='Hello, VEKO',hint:'The function should print Hello plus the name.'},
 {t:'fin',nextUrl:'py_lesson7.html',h:'Lesson 6 complete!',p:'You can organize code into functions.'}
];