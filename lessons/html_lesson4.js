// HTML and CSS Course, Lesson 4
const S = [
 {k:'Introduction',t:'info',e:'📝',h:'Forms collect information',p:'A <code>&lt;form&gt;</code> contains controls that accept user input. Text fields use <code>&lt;input&gt;</code>, and submit actions use a button.'},
 {k:'Concepts',t:'info',e:'🏷️',h:'Labels explain fields',p:'Connect a label to an input with matching <code>for</code> and <code>id</code> values:<br><code>&lt;label for="name"&gt;Name&lt;/label&gt;</code><br><code>&lt;input id="name" name="name"&gt;</code>'},
 {k:'Concepts',t:'choice',q:'Which element creates a basic text field?',o:['&lt;input&gt;','&lt;field&gt;','&lt;textbox&gt;'],a:0,why:'Correct. input creates form controls.',no:'Use &lt;input&gt;.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Check one form question.'},
 {k:'Concepts test',t:'choice',test:1,q:'What does a label describe?',o:['A form control','A CSS color','A browser window'],a:0,why:'Correct. Labels describe form controls.',no:'Labels make controls clearer.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab 1: Name field',p:'Create a label for <code>name</code> and a matching text input.',start:'<label for="name">Name</label>\n<input id="name" name="name" type="text">',expect:v=>/<label[^>]*for=["']name["'][^>]*>.*Name.*<\/label>/is.test(v)&&/<input[^>]*id=["']name["'][^>]*>/i.test(v),hint:'Give the label and input matching name values.'},
 {t:'fin',nextUrl:'html_lesson5.html',h:'Lesson 4 complete!',p:'You can create an accessible form field.'}
];
