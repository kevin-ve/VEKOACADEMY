// Python Course, Lesson 8: Final project
const S = [
 {k:'Introduction',t:'info',e:'🚀',h:'Build a small Python project',p:'Combine variables, decisions, loops, functions, and collections into one clear program.'},
 {k:'Concepts',t:'info',e:'📋',h:'Project checklist',p:'1. Define the goal.<br>2. Break it into steps.<br>3. Use clear names.<br>4. Test normal and edge cases.'},
 {k:'Concepts',t:'choice',q:'What is a good first project step?',o:['Break the goal into small steps','Write every feature before testing','Remove all comments'],a:0,why:'Small tested steps are easier to debug.',no:'Plan and build in small steps.'},
 {k:'Concepts test',t:'info',e:'🏁',h:'Final check',p:'Answer the final question, then complete the project lab.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which habit makes Python code easier to read?',o:['Clear names and small functions','Single-letter names everywhere','Combining every step into one line'],a:0,why:'Clear structure and names improve readability.',no:'Choose clarity over cleverness.'},
 {k:'Concepts test',t:'choice',test:1,q:'If a program produces an unexpected result, what helps most?',o:['Inspect values and trace the flow','Guess randomly','Delete the project'],a:0,why:'Tracing values identifies the cause systematically.',no:'Check values and execution order.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Final Lab: Greeting card',p:'Create a name variable, call a function, and print <code>Welcome, VEKO!</code>.',start:'def welcome(name):\n    print("Welcome, " + name + "!")\n\nwelcome("VEKO")',expect:o=>o.trim()==='Welcome, VEKO!',hint:'Build the message inside your function.'},
 {t:'fin',h:'Python Course Complete!',p:'You have completed all 8 Python lessons.'}
];