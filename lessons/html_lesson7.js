// HTML and CSS Course, Lesson 7
const S = [
 {k:'Introduction',t:'info',e:'🚀',h:'Build a complete mini page',p:'Combine semantic structure, content, styling, and testing. A useful page usually starts with HTML structure, then CSS presentation.'},
 {k:'Concepts',t:'info',e:'📐',h:'Plan before coding',p:'1. Decide the headings and content.<br>2. Write semantic HTML.<br>3. Add CSS for layout and appearance.<br>4. Test at different screen sizes.'},
 {k:'Concepts',t:'choice',q:'What is a good first step for a new page?',o:['Plan the content and structure','Write CSS before any HTML','Delete everything after a mistake'],a:0,why:'Correct. Structure first makes styling easier.',no:'Start with a clear plan.'},
 {k:'Concepts test',t:'info',e:'🏁',h:'Final check',p:'Answer the final question, then build the course project.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which combination creates a styled web page?',o:['HTML structure plus CSS presentation','Only a script with no markup','An image without content'],a:0,why:'Correct. HTML and CSS work together.',no:'HTML gives structure; CSS gives presentation.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Final Lab: Welcome page',p:'Create a page containing an <code>&lt;h1&gt;</code> with <code>My VEKO Page</code> and a paragraph containing <code>Learning HTML and CSS</code>.',start:'<h1>My VEKO Page</h1>\n<p>Learning HTML and CSS</p>',expect:v=>/<h1>\s*My VEKO Page\s*<\/h1>/i.test(v)&&/<p>\s*Learning HTML and CSS\s*<\/p>/i.test(v),hint:'Include both the heading and paragraph tags.'},
 {t:'fin',h:'HTML and CSS Course complete!',p:'You finished all 7 lessons. You can now build a basic structured and styled web page.'}
];
