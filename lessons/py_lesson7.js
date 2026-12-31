// Python Course, Lesson 7: Lists and dictionaries
const S = [
 {k:'Introduction',t:'info',e:'📚',h:'Lists hold sequences',p:'A list is an ordered collection: <code>["C", "Python", "HTML"]</code>. Items start at index 0.'},
 {k:'Concepts',t:'info',e:'🗂️',h:'Dictionaries hold pairs',p:'A dictionary maps keys to values: <code>{"name": "VEKO", "level": 1}</code>. Access <code>data["name"]</code>.'},
 {k:'Concepts',t:'choice',q:'What is the index of the first list item?',o:['0','1','-1'],a:0,why:'Python indexes list items starting at 0.',no:'The first item is index 0.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Check collections and keys.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which bracket syntax creates a list?',o:['[1, 2, 3]','(1, 2, 3)','{1, 2, 3}'],a:0,why:'Square brackets create lists.',no:'Use [] for a list.'},
 {k:'Concepts test',t:'choice',test:1,q:'How do you access dictionary key <code>name</code>?',o:['person["name"]','person.name()','person(name)'],a:0,why:'Dictionary values are accessed with their key.',no:'Use square brackets and the key.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab: Read a dictionary',p:'Print the <code>name</code> value from a dictionary.',start:'student = {"name": "VEKO"}\nprint(student["name"])',expect:o=>o.trim()==='VEKO',hint:'Access student["name"].'},
 {t:'fin',nextUrl:'py_lesson8.html',h:'Lesson 7 complete!',p:'You can organize data with lists and dictionaries.'}
];