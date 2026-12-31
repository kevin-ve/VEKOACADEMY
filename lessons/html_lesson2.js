// HTML and CSS Course, Lesson 2
const S = [
 {k:'Introduction',t:'info',e:'📰',h:'Headings and text',p:'Headings range from <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>. Use only one clear <code>&lt;h1&gt;</code> for the main topic.'},
 {k:'Concepts',t:'info',e:'🔗',h:'Links connect pages',p:'The <code>&lt;a&gt;</code> element creates a link. Its <code>href</code> attribute names the destination:<br><code>&lt;a href="index.html"&gt;Home&lt;/a&gt;</code>'},
 {k:'Concepts',t:'choice',q:'Which attribute provides a link destination?',o:['href','src','alt'],a:0,why:'Correct. href specifies where the link goes.',no:'A link uses href.'},
 {k:'Concepts test',t:'info',e:'🎯',h:'Quick check',p:'Check the heading and link concepts.'},
 {k:'Concepts test',t:'choice',test:1,q:'Which element creates a clickable link?',o:['&lt;a&gt;','&lt;link&gt;','&lt;button-src&gt;'],a:0,why:'Correct. The anchor element creates links.',no:'Use &lt;a&gt;.'},
 {t:'end'},
 {k:'Practice lab',t:'lab',h:'Lab 1: A link',p:'Create a link to <code>index.html</code> with the text <code>Course map</code>.',start:'<a href="index.html">Course map</a>',expect:v=>/<a[^>]*href=["']index\.html["'][^>]*>\s*Course map\s*<\/a>/i.test(v),hint:'Use &lt;a href="index.html"&gt;Course map&lt;/a&gt;.'},
 {t:'fin',nextUrl:'html_lesson3.html',h:'Lesson 2 complete!',p:'You can use headings and links.'}
];
