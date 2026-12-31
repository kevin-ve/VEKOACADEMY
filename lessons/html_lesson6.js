// HTML and CSS Course, Lesson 6
const S = [
 {k:'Introduction',t:'info',e:'🌈',h:'Colors and layout',p:'CSS colors can be names, hex values, RGB values, or other formats. Spacing uses properties such as <code>margin</code> and <code>padding</code>.'},
 {k:'Concepts',t:'info',e:'📦',h:'Box model',p:'Every element is a box: content is surrounded by <code>padding</code>, a border, and <code>margin</code>.'},
 {k:'Concepts',t:'choice',q:'Which property creates space inside an element, around its content?',o:['padding','margin','border outside'],a:0,why:'Correct. Padding is inside the border.',no:'Padding is internal spacing.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Check one layout property.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which property creates external space between elements?',o:['margin','padding','font-size'],a:0,why:'Correct. Margin adds outside spacing.',no:'Margin separates elements.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab 1: Add card spacing',p:'Create a <code>.card</code> rule with <code>padding: 20px</code> and <code>margin: 10px</code>.',start:' .card {\n  padding: 20px;\n  margin: 10px;\n}',expect:v=>/\.card\s*\{[^}]*padding\s*:\s*20px[^}]*margin\s*:\s*10px[^}]*\}/is.test(v),hint:'Use .card { padding: 20px; margin: 10px; }.'},
 {t:'fin',nextUrl:'html_lesson7.html',h:'Lesson 6 complete!',p:'You know spacing and the box model.'}
];
