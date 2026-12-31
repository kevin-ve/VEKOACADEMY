// HTML and CSS Course, Lesson 3
const S = [
 {k:'Introduction',t:'info',e:'🖼️',h:'Images',p:'Use <code>&lt;img&gt;</code> with <code>src</code> for the file and <code>alt</code> for a text description. Images do not need a closing tag.'},
 {k:'Concepts',t:'info',e:'📋',h:'Lists',p:'Use <code>&lt;ul&gt;</code> for an unordered list and <code>&lt;ol&gt;</code> for an ordered list. Every item goes inside <code>&lt;li&gt;</code>.'},
 {k:'Concepts',t:'choice',q:'Which attribute describes an image to assistive technology?',o:['alt','link','label'],a:0,why:'Correct. alt provides alternative text.',no:'The alt attribute describes the image.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Two questions confirm your image and list knowledge.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which element creates each item in a list?',o:['&lt;li&gt;','&lt;item&gt','&lt;ul-item&gt;'],a:0,why:'Correct. li means list item.',no:'Place items in &lt;li&gt;.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab 1: A shopping list',p:'Create an unordered list containing <code>HTML</code> and <code>CSS</code>.',start:'<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>',expect:v=>/<ul>/i.test(v)&&/<li>\s*HTML\s*<\/li>/i.test(v)&&/<li>\s*CSS\s*<\/li>/i.test(v),hint:'Wrap the items in &lt;ul&gt; and &lt;li&gt; tags.'},
 {t:'fin',nextUrl:'html_lesson4.html',h:'Lesson 3 complete!',p:'You can add images and lists.'}
];
