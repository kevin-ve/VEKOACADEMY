// Python Course, Lesson 3: Input and output
const S = [
 {k:'Introduction',t:'info',e:'⌨️',h:'Programs can listen',p:'<code>input()</code> pauses for keyboard input and returns the text entered.'},
 {k:'Concepts',t:'info',e:'🔁',h:'Prompt and print',p:'Use <code>name = input("Name: ")</code>, then print with <code>print("Hello", name)</code>.'},
 {k:'Concepts',t:'choice',q:'Which function receives user input?',o:['input()','type()','range()'],a:0,why:'input() waits for and reads keyboard text.',no:'Use input() for keyboard input.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Test your input knowledge.'},
 {k:'Concepts test',t:'choice',test:1,q:'What type does input() usually return?',o:['String','Integer','List'],a:0,why:'input() returns text as a string.',no:'Keyboard input is text by default.'},
 {k:'Concepts test',t:'choice',test:1,q:'How can you convert text <code>"12"</code> to an integer?',o:['int("12")','str("12")','input("12")'],a:0,why:'int() converts a compatible value to an integer.',no:'Use int() for conversion.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab: Say hello',p:'Print <code>Hello, VEKO!</code> using a variable named <code>name</code>.',start:'name = "VEKO"\nprint("Hello, " + name + "!")',expect:o=>o.trim()==='Hello, VEKO!',hint:'Join text with + and print the result.'},
 {t:'fin',nextUrl:'py_lesson4.html',h:'Lesson 3 complete!',p:'You can combine variables and output.'}
];