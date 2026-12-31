// HTML and CSS Course, Lesson 5
const S = [
 {k:'Introduction',t:'info',e:'🎨',h:'CSS changes presentation',p:'<b>CSS</b> controls colors, sizes, spacing, and layout. A rule selects elements and declares properties:<br><code>h1 { color: blue; }</code>'},
 {k:'Concepts',t:'info',e:'🎯',h:'Selectors',p:'A selector chooses what to style. <code>p</code> selects paragraphs, <code>.card</code> selects elements with class <code>card</code>, and <code>#title</code> selects an element with that ID.'},
 {k:'Concepts',t:'choice',q:'Which selector styles an element with <code>class="card"</code>?',o:['.card','card','#card'],a:0,why:'Correct. A dot selects a class.',no:'Use a dot before a class name.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Answer the CSS question.'},
 {k:'Concepts test',t:'choice',test:1,q:'What does <code>color</code> control?',o:['Text color','Element width','Image source'],a:0,why:'Correct. color controls text/foreground color.',no:'The color property changes text color.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab 1: Blue headings',p:'Create CSS that makes <code>h1</code> text blue.',start:'h1 {\n  color: blue;\n}',expect:v=>/h1\s*\{[^}]*color\s*:\s*(blue|#0000ff)[^}]*\}/is.test(v),hint:'Write h1 { color: blue; }.'},
 {t:'fin',nextUrl:'html_lesson6.html',h:'Lesson 5 complete!',p:'You understand basic CSS rules.'}
];
