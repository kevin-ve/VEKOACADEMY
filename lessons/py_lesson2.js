// Python Course, Lesson 2: Variables and types
const S = [
 {k:'Introduction',t:'info',e:'📦',h:'Variables store values',p:'A variable gives a name to a value: <code>age = 16</code>. Unlike C, Python does not require a type declaration.'},
 {k:'Concepts',t:'info',e:'🔤',h:'Python types',p:'Common types include <code>str</code> text, <code>int</code> whole numbers, <code>float</code> decimals, and <code>bool</code> true/false values.'},
 {k:'Concepts',t:'choice',q:'Which value is stored in a string?',o:['"VEKO"','16','3.5'],a:0,why:'Quotes make text a string.',no:'Text belongs inside quotes.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Score 100% to unlock the lab.'},
 {k:'Concepts test',t:'choice',test:1,q:'What does <code>score = 10</code> do?',o:['Creates a variable named score','Prints 10','Deletes score'],a:0,why:'Correct. = assigns 10 to score.',no:'In Python, = assigns a value.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which function finds a value\'s type?',o:['type()','print()','len()'],a:0,why:'type() returns the type of a value.',no:'Use type() for type information.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab: Create a variable',p:'Create a variable named <code>name</code> containing <code>VEKO</code>, then print it.',start:'name = "VEKO"\nprint(name)',expect:o=>o.trim()==='VEKO',hint:'Use name = "VEKO" and print(name).' },
 {t:'fin',nextUrl:'py_lesson3.html',h:'Lesson 2 complete!',p:'You can store and print values with variables.'}
];