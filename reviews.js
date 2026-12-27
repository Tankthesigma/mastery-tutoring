// Replace this empty list with quotes and names approved for publication.
const publishedStories = [];
// Local design previews only. The packaging script removes this block.
if(new URLSearchParams(location.search).has('compare') && !publishedStories.length && ['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
  window.previewStories=[
    {name:'Maya Chen',course:'AP Biology',rating:5,quote:'I could label every part of a diagram, but I froze when a question asked what would happen next. Drawing it out with my tutor finally got me talking through the why.'},
    {name:'Leo Park',course:'USACO',rating:5,quote:'My tutor asked me to make the smallest test case that broke my code. I still use that trick every time I get stuck.'},
    {name:'Amara Davis',course:'Middle school math',rating:5,quote:'I used to wait for someone to show me the first step. Now I draw the problem out, and most of the time I can figure out where to start.'},
    {name:'Evan Patel',course:'AP U.S. History',rating:5,quote:'My outlines used to be a long list of dates. We sorted the sources by what they actually proved, and suddenly I had an argument.'},
    {name:'Sofia Rivera',course:'English',rating:5,quote:'I thought I had to start my essay over. My tutor asked what I was trying to say, and the answer turned into my opening sentence.'}
  ];
}
