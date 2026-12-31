// HTML and CSS Course, Lesson 1
const S = [
 {k:'Introduction',t:'info',e:'🌐',h:'A web page has structure',p:'<b>HTML</b> describes what a page contains. The browser turns HTML elements into headings, paragraphs, links, images, and buttons.'},
 {k:'Concepts',t:'info',e:'🧱',h:'HTML elements',p:'An element usually has an opening tag, content, and a closing tag:<br><code>&lt;p&gt;Hello!&lt;/p&gt;</code>'},
 {k:'Concepts',t:'choice',q:'Which HTML element represents a paragraph?',o:['&lt;p&gt;','&lt;h1&gt;','&lt;img&gt;'],a:0,why:'Correct. <code>&lt;p&gt;</code> creates a paragraph.',no:'Paragraph text is placed inside &lt;p&gt;.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Answer the final question, then complete the lab.'},
 {k:'Concepts test',t:'choice',test:1,q:'What does a browser do with HTML?',o:['It turns elements into a visible page','It translates HTML into a database','It permanently prevents updates'],a:0,why:'Correct. The browser renders HTML elements.',no:'HTML is the page structure the browser displays.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab 1: Create a heading',p:'Write a level-one heading containing <code>Welcome to VEKO</code>.',start:'<h1>Welcome to VEKO</h1>',expect:v=>/<h1>\s*Welcome to VEKO\s*<\/h1>/i.test(v),hint:'Use &lt;h1&gt; around the text.'},
 {t:'fin',nextUrl:'html_lesson2.html',h:'Lesson 1 complete!',p:'You know the basic purpose of HTML.'}
];
