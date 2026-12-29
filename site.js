const $ = selector => document.querySelector(selector);
const arrow = '<svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>';
const nav = $('#nav'), menu = $('#menu'), browse = $('#browse');
const list = $('#subject-list');
const topic = $('#topic'), grade = $('#grade'), finder = $('#finder');
function closeMenus() {
  list.hidden = true;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  browse.setAttribute('aria-expanded', 'false');
}
menu.onclick = () => {
  if (nav.classList.contains('open')) return closeMenus();
  nav.classList.add('open');
  menu.setAttribute('aria-expanded', 'true');
  browse.focus({preventScroll:true});
};
browse.onclick = () => {
  list.hidden = !list.hidden;
  browse.setAttribute('aria-expanded', String(!list.hidden));
};
document.addEventListener('click', event => {
  if (!event.target.closest('#menu, .subjects-nav') || event.target.closest('nav a')) closeMenus();
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('nav, #menu')) closeMenus();
  else if (!event.target.closest('.subjects-nav')) {
    list.hidden = true;
    browse.setAttribute('aria-expanded','false');
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !finder.open) {
    if (nav.classList.contains('open')) menu.focus();
    else if (!list.hidden) browse.focus();
    closeMenus();
  }
});


// A course appears once here and feeds both the cards and the local planner.
const subjects = [
  {id:'math', name:'Math', paper:'#adacff', courses:[
    ['Elementary math'], ['Middle school math','Pre-algebra'], ['Algebra','Geometry','Precalculus','AP Precalculus','AP Calculus AB','AP Calculus BC']
  ]},
  {id:'science', name:'Science', paper:'#79d9b1', courses:[
    ['Elementary science'], ['Middle school science'], ['Honors Biology','Honors Chemistry','Biology','Chemistry','AP Biology','AP Chemistry','AP Physics 1','AP Physics C Mechanics','AP Physics C Electricity & Magnetism']
  ]},
  {id:'competitions',name:'Competitions',paper:'#ffda52',courses:[[],[],[],['USABO','USACO','Science Bowl','Science Olympiad','AMC 8','AMC 10']]},
  {id:'tests',name:'Test prep',paper:'#8ecaff',courses:[[],[],['SAT','ACT']]},
  {id:'language', name:'Languages', paper:'#ff8969', courses:[
    ['Elementary reading','Elementary writing'],['Middle school English','Middle school writing'],['High school English','AP English Language','High school Chinese','AP Chinese','AP Latin']
  ]},
  {id:'history', name:'History & geography', paper:'#a1dbe0', courses:[
    ['Elementary history','Elementary social studies'],['Middle school history','Middle school social studies'],['High school history','AP U.S. History','AP World History','AP Human Geography']
  ]},
  {id:'cs', name:'Computer science', paper:'#f7a2c6', courses:[
    [],['Intro to coding'],['Computer science','AP Computer Science A','AP Computer Science Principles']
  ]}
];
const levels=['Elementary','Middle school','High school','Competition prep'];
function iconFor(subject){
  return 'assets/diagrams/'+subject.id+'.svg';
}
const levelButtons=[...document.querySelectorAll('.grades button')];
const deck=$('.deck'), catalog=$('.catalog'), courses=$('#courses');
let level=2, active=1, visible=[];
function makeButton(label, action) {
  const button=document.createElement('button');
  button.type='button';
  button.textContent=label;
  button.onclick=action;
  return button;
}
levels.forEach((name,i)=>{
  const a=document.createElement('a');
  a.href='#subjects';
  a.textContent=name;
  a.insertAdjacentHTML('beforeend',arrow);
  a.onclick=()=>renderLevel(i);
  if(levelButtons[i])list.append(a);
  const group=document.createElement('optgroup');
  group.label=name;
  for(const subject of subjects) {
    for(const course of subject.courses[i]||[]) group.append(new Option(course));
  }
  topic.append(group);
  if(levelButtons[i])levelButtons[i].onclick=()=>renderLevel(i);
});
grade.add(new Option('Kindergarten','K'));
for(let i=1;i<=12;i++)grade.add(new Option('Grade '+i,i));
function chooseSubject(subject) {
  $('#course-intro').textContent='Pick a course to plan your session.';
  const target=subject.id==='competitions'?3:['tests','ap'].includes(subject.id)?2:level;
  $('#school-name').textContent=levels[target];
  $('#group-name').textContent=subjectTitle(subject);
  $('#course-options').replaceChildren(...subject.courses[target].map(course=>{
    const button=makeButton(course,()=>{
      courses.close();
      start(course);
      if(subject.id==='ap')focusField.value='exam';
    });
    const desc=document.createElement('span');
    desc.textContent=course;
    const sub=document.createElement('small');
    sub.textContent=topics[course].slice(0,3).join(' · ');
    sub.setAttribute("aria-hidden","true");
    desc.append(sub);
    button.replaceChildren(desc);
    button.insertAdjacentHTML('beforeend',arrow);
    return button;
  }));
  courses.showModal();
  courses.scrollTop=0;
}
for(const subject of subjects.filter(s=>['tests','competitions'].includes(s.id))){
  const button=makeButton(subject.id==='tests'?'SAT & ACT':'Competitions',()=>{
    closeMenus();
    chooseSubject(subject);
  });
  button.insertAdjacentHTML('beforeend',arrow);
  list.append(button);
}
document.querySelectorAll('[data-collection]').forEach(btn=>{
  btn.onclick=()=>chooseSubject(subjects.find(s=>s.id===btn.dataset.collection));
});
function openAP(){
  closeMenus();
  const apCourses=subjects.flatMap(s=>s.courses[2]).filter(course=>course.startsWith('AP '));
  chooseSubject({id:'ap',name:'Aiming for a 5?',courses:[[],[],apCourses]});
  $('#school-name').textContent='AP exam prep';
  $('#course-intro').textContent='Learn from students who earned one. Choose a course to plan your review.';
}
const apLink=makeButton('AP exam prep',openAP);
apLink.insertAdjacentHTML('beforeend',arrow);
list.append(apLink);
document.querySelectorAll('[data-ap]').forEach(button=>button.onclick=openAP);
$('.dismiss').onclick=()=>courses.close();
courses.onclick=e=>{
  const box=courses.getBoundingClientRect();
  if(e.target===courses && (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)) courses.close();
};
function subjectTitle(subject,school=level) {
  if(school<2 && subject.id==='language')return school===0?'English & reading':'English';
  if(school<2 && subject.id==='history')return 'History & social studies';
  return subject.name;
}

// The arc follows the portfolio reel. Keep the middle card in the tab order
// and allow direct selection of a course from any of its visible neighbors.
function positionCards(index, offset=0){
  const count=visible.length;
  active=(index+count)%count;
  [...catalog.children].forEach((card,i)=>{
    const d=(i-active+count+Math.floor(count/2))%count-Math.floor(count/2);
    const x=d+offset, rank=Math.abs(x);
    // Recycle the outermost card behind the stack without flying across it.
    const wrapped=Math.abs(Number(card.style.getPropertyValue('--x'))-x)>count/2 && card.style.getPropertyValue('--x');
    if(wrapped) card.style.transition='none';
    card.style.setProperty('--x',x);
    card.style.setProperty('--d',rank);
    card.style.zIndex=Math.round(20-rank*5);
    card.style.opacity=rank>2.55?0:1;
    card.style.pointerEvents=rank>2.55?'none':'';
    if(wrapped) {
      card.getBoundingClientRect();
      card.style.removeProperty('transition');
    }
    card.tabIndex=d===0?0:-1;
    $('#pages').children[i].setAttribute('aria-pressed',String(i===active));
  });
  if(!offset) $('#current').textContent=subjectTitle(visible[active])+', '+(active+1)+' of '+count;
}
function renderLevel(i, target='science'){
  level=i;
  levelButtons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===level)));
  $('.grades').style.setProperty('--level',i);
  visible=subjects.filter(s=>s.courses[i].length||s.id==='competitions');
  catalog.replaceChildren();
  $('#pages').replaceChildren();
  visible.forEach((subject,n)=>{
    const name=subjectTitle(subject), options=subject.courses[subject.id==='competitions'?3:level];
    const card=makeButton('',()=>chooseSubject(subject));
    card.className='subject';
    card.id=subject.id;
    card.setAttribute('aria-label','View '+name+' courses');
    card.style.setProperty('--stock',subject.paper);
    const preview=subject.id==='competitions'?'USABO · USACO · AMC + more':options.slice(0,2).join(' · ')+(options.length>2?' +'+(options.length-2):'');
    card.innerHTML='<span class="face"><img draggable="false" alt="" src="'+iconFor(subject)+'"><strong>'+name+'</strong><span class="preview">'+preview+'</span><span class="open-course">View courses '+arrow+'</span></span>';
    catalog.append(card);
    const dot=makeButton('',()=>positionCards(n));
    dot.setAttribute('aria-label','Show '+name);
    $('#pages').append(dot);
  });
  positionCards(Math.max(0,visible.findIndex(s=>s.id===target)));
}
renderLevel(2);
$('#previous').onclick=()=>positionCards(active-1);
$('#next').onclick=()=>positionCards(active+1);
deck.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  positionCards(active+(e.key==='ArrowLeft'?-1:1));
  catalog.children[active].focus({preventScroll:true});
};
let gesture;
catalog.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  gesture={x:e.clientX,y:e.clientY,dx:0,held:false};
};
catalog.onpointermove=e=>{
  if(!gesture||!e.isPrimary)return;
  const dx=e.clientX-gesture.x;
  if(!gesture.held){
    if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-gesture.y))return;
    catalog.setPointerCapture(e.pointerId);
    catalog.classList.add('dragging');
    gesture.held=true;
  }
  gesture.dx=dx;
  positionCards(active,Math.max(-1,Math.min(1,dx/catalog.firstChild.offsetWidth)));
};
function release(e) {
  if(!gesture||!e.isPrimary)return;
  if(gesture.held){
    catalog.classList.remove('dragging');
    positionCards(active-(e.type==='pointerup' && Math.abs(gesture.dx)>32?Math.sign(gesture.dx):0));
  }
  gesture=null;
}
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',release);

const draft = $('#draft'), request = $('#request'), message = $('#message');
function start(course,detail='') {
  closeMenus();
  if (course) changeCourse(course,detail);
  request.hidden = false;
  draft.hidden = true;
  finder.setAttribute('aria-labelledby', 'form-title');
  if (!finder.open) finder.showModal();
  finder.scrollTop = 0;
  (course&&!grade.value?grade:topic).focus({preventScroll:true});
}
document.querySelectorAll('[data-start]').forEach(button => button.onclick = () => start());
$('#close').onclick = () => finder.close();
finder.onclick = event => {
  if (event.target !== finder) return;
  const rect = finder.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) finder.close();
};
request.onsubmit = event => {
  event.preventDefault();
  const goal = $('#goal').value.trim();
  const purpose = $('#focus').selectedOptions[0].textContent;
  const subject = topic.value;
  const prompts = {
    concept: ['Write down what you already understand and the first point that feels unclear.',
      'Teach the idea back in your own words. Try an example with one detail changed.'],
    homework: ['Bring the assignment and mark the last step you can explain on your own.',
      'Go back to the original assignment. Finish the next step without looking at the example.'],
    exam: ['Bring a missed practice question. Note whether timing, wording, or content got in the way.',
      'Try a similar question under a time limit. Write down the clue that helped you choose your answer.']
  };
  const [before, after] = prompts[$('#focus').value];
  const middle = {
    concept: 'Ask your tutor to explain the idea a different way. Stop at the first step that needs clarification.',
    homework: 'Compare your approach with your tutor’s and identify the step that changes the result.',
    exam: 'Review the clue you missed and decide how to spot it under time pressure.'
  };
  const selectedExample=examples.find(plan=>plan.course===subject && plan.focus===goal && focusField.value!=='homework');
  const steps = selectedExample ? selectedExample.steps.map(([,description])=>description) : [before, middle[focusField.value], after];
  if(subject.startsWith('AP ') && focusField.value==='exam'){
    const target=goal||topics[subject][0];
    steps[0]='Bring a practice question on '+target+' and your first attempt. Mark the part you’re least sure about.';
    steps[1]=selectedExample?selectedExample.steps[1][1]:'Walk through your reasoning together. Compare it with the answer explanation and identify what you missed.';
    steps[2]='Try another question under time pressure. Review the answer and note one thing to look for next time.';
  }
  $('#plan-grade').textContent = grade.selectedOptions[0].textContent + ' · Session plan';
  $('#plan-title').textContent = subject;
  $('#plan-goal').textContent = goal ? purpose + ' · ' + goal : purpose;
  $('#plan-steps').replaceChildren(...steps.map(step => {
    const li = document.createElement('li');
    li.textContent = step;
    return li;
  }));
  message.value = ['Mastery Tutoring · ' + grade.selectedOptions[0].textContent + ' · ' + subject, $('#plan-goal').textContent,
    ...steps.map((step, i) => (i + 1) + '. ' + step)].join('\n\n');
  request.hidden = true;
  draft.hidden = false;
  message.hidden = true;
  finder.setAttribute('aria-labelledby', 'plan-title');
  finder.scrollTop = 0;
  $('#notice').textContent = 'Keep a copy for your tutor. No session has been booked.';
  $('#copy').focus({preventScroll:true});
};
$('#edit').onclick = () => start();
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    $('#notice').textContent = 'Plan copied. No session has been booked.';
  } catch {
    message.hidden = false;
    message.focus();
    message.select();
    $('#notice').textContent = 'Select and copy the plan below.';
  }
};

// Topics are shared by course search, the planner and the examples.
const topics = {
  'USABO':['Cell biology','Genetics','Animal physiology','Ecology'],
  'USACO':['Debugging','Graph algorithms','Dynamic programming','Simulation'],
  'Science Bowl':['Physics','Biology','Chemistry','Earth science'],
  'Science Olympiad':['Event preparation','Lab skills','Practice tests'],
  'AMC 8':['Number sense','Geometry','Counting','Probability'],
  'AMC 10':['Counting','Algebra','Number theory','Geometry'],
  'Elementary history':['Timelines','Local history','Historical figures'],
  'Middle school history':['Ancient civilizations','U.S. history','Primary sources'],
  'High school history':['World history','U.S. history','Source analysis'],
  'High school English':['Essay writing','Literature','Grammar'],
  'Elementary math':['Fractions','Multiplication','Word problems'],
  'Middle school math':['Ratios','Percentages','Fractions','Negative numbers'],
  'Pre-algebra':['Expressions','Equations','Inequalities'],
  'Algebra':['Linear equations','Factoring','Quadratics'],
  'Geometry':['Triangle proofs','Circles','Area and volume'],
  'Precalculus':['Trigonometry','Functions','Logarithms'],
  'AP Precalculus':['Polar graphs','Rational functions','Modeling'],
  'AP Calculus AB':['Limits','Derivatives','Integrals'],
  'AP Calculus BC':['Series','Parametric curves','Integration'],
  'Elementary science':['Plants','Weather','Life cycles'],
  'Middle school science':['Cells','Forces','Ecosystems'],
  'Honors Biology':['Cell transport','Genetics','Photosynthesis','Evolution'],
  'Honors Chemistry':['Stoichiometry','Gas laws','Chemical bonding'],
  'Biology':['Cells','DNA','Ecology'],
  'Chemistry':['Atoms','Balancing equations','Moles'],
  'AP Biology':['Cell signaling','Heredity','Gene expression'],
  'AP Physics 1':['Kinematics','Forces','Energy','Momentum'],
  'AP Physics C Mechanics':['Motion','Work and energy','Rotational dynamics'],
  'AP Physics C Electricity & Magnetism':['Electric fields','Circuits','Induction'],
  'AP Latin':['Translation','Grammar','Literary analysis'],
  'AP Chemistry':['Equilibrium','Thermodynamics','Acids and bases'],
  'SAT':['Algebra & functions','Advanced math','Problem solving','Data analysis','Reading','Writing','Grammar','Vocabulary'],
  'ACT':['English','Math','Reading','Science'],
  'Elementary reading':['Phonics','Fluency','Main idea','Vocabulary'],
  'Elementary writing':['Sentences','Spelling','Paragraphs'],
  'Middle school English':['Reading comprehension','Grammar','Literature'],
  'Middle school writing':['Essays','Outlines','Revision'],
  'AP English Language':['Rhetorical analysis','Synthesis essays','Argument'],
  'High school Chinese':['Conversation','Characters','Listening'],
  'AP Chinese':['Speaking','Reading','Cultural comparison'],
  'Elementary social studies':['Map skills','Communities','History'],
  'Middle school social studies':['Geography','World history','Civics'],
  'AP U.S. History':['DBQs','Reconstruction','Civil rights'],
  'AP World History':['Trade routes','Empires','Industrialization'],
  'AP Human Geography':['Migration','Population','Urbanization'],
  'Intro to coding':['Loops','Variables','Conditionals'],
  'Computer science':['Algorithms','Data structures','Debugging'],
  'AP Computer Science A':['Java','Arrays','Classes'],
  'AP Computer Science Principles':['Data','Networks','Pseudocode']
};
const examples=[
  {
    course:'AP Biology', illustration:'signaling', focus:'Cell signaling', label:'AP Bio', color:'#147462', tab:'#a0edcf',
    question:'How does a cell get the message?',
    steps:[
      ['See what you know','Sketch the pathway from memory. Circle the first step you’re unsure about.'],
      ['Trace the signal','Follow a signal from the receptor to the cell’s response with your tutor.'],
      ['Make a prediction','Imagine one part of the pathway stops working. Explain what would change and why.']
    ]
  },
  {
    course:'AMC 10', illustration:'overlap', focus:'Counting', color:'#5e40a2', tab:'#cebafa',
    question:'Did I count that twice?',
    steps:[
      ['Look for a pattern','Bring a counting problem that tripped you up. List the possibilities for a smaller case.'],
      ['Organize the cases','Build a table with your tutor. Look for cases that overlap or went missing.'],
      ['Try a twist','Change one rule and decide which parts of your original method still work.']
    ]
  },
  {
    course:'USACO', focus:'Debugging',color:'#93446c', tab:'#ffc0db',
    question:'Why does my code miss one case?',
    steps:[
      ['Reproduce the bug','Bring your code and a test case. Compare the output you expected with what you got.'],
      ['Trace the logic','Shrink the input and track the variables with your tutor until you find the first mismatch.'],
      ['Check the fix','Test the change on a boundary case and explain why the new approach works.']
    ]
  },
  {
    course:'AP U.S. History',label:'APUSH', focus:'DBQs',color:'#245599',tab:'#acd8ff',
    question:'Which sources back up my claim?',
    steps:[
      ['Read the prompt','Underline the time period and the historical question you need to answer.'],
      ['Sort the evidence','Group the documents with your tutor. Decide which one challenges your first idea.'],
      ['Write your argument','Draft a thesis and connect a piece of evidence to it in your own words.']
    ]
  },
  {
    course:'Elementary reading',label:'Reading',focus:'Main idea',color:'#99402e',tab:'#ffbda8',
    question:'What’s this story really about?',
    steps:[
      ['Pick a story','Choose a short passage from a book your child enjoys. Read the first paragraph together.'],
      ['Collect clues','Take turns pointing out important details. Which ideas come up more than once?'],
      ['Tell it back','Close the book and ask your child to describe the main idea and one detail they remember.']
    ]
  },
  {
    course:'SAT',illustration:'graph',focus:'Data analysis',color:'#88501c',tab:'#ffda8f',
    question:'What does this graph actually say?',
    steps:[
      ['Start with the axes','Bring a chart you found confusing. Read the labels and units before looking at the choices.'],
      ['Compare two answers','Talk through the evidence for each answer with your tutor. Check what the question asks.'],
      ['Test your approach','Read a new graph on your own. Explain which detail helped you rule out a tempting answer.']
    ]
  }
];
const goalField=$('#goal'), focusField=$('#focus');
function showIdeas(){
  const options=topics[topic.value]||[];
  $('#ideas').replaceChildren(...options.map(text=>{
    const choice=makeButton(text,()=>{
      if(goalField.value && !options.includes(goalField.value)){
        if(!goalField.value.split(', ').includes(text)) goalField.value=(goalField.value+', '+text).slice(0,goalField.maxLength);
      }else goalField.value=goalField.value===text?'':text;
      selectedIdeas();
    });
    return choice;
  }));
  selectedIdeas();
}
function selectedIdeas(){
  for(const el of $('#ideas').children) el.setAttribute('aria-pressed',String(goalField.value.split(', ').includes(el.textContent)));
}
goalField.oninput=selectedIdeas;
function changeCourse(course,detail=''){
  const group=subjects.find(s=>s.courses.some(set=>set.includes(course)));
  const school=group?.courses.findIndex(set=>set.includes(course));
  const gradeLevel=grade.value==='K'||+grade.value<6?0:+grade.value<9?1:2;
  if(grade.value && school!==3 && school!==gradeLevel) grade.value='';
  if(topic.value!==course || detail){
    goalField.value=detail;
    focusField.value=(course.startsWith('AP ')||['competitions','tests'].includes(group?.id))?'exam':'concept';
  }
  topic.value=course;
  showIdeas();
}
topic.addEventListener('change',()=>{
  const choice=topic.value;
  topic.value='';
  changeCourse(choice);
});

const directory=$('#directory'),query=$('#query'),results=$('#results');
const aliases={
  'USABO':'biology olympiad','USACO':'computing olympiad computer science coding cs programming',
  'Science Olympiad':'scioly','Science Bowl':'scibowl','AMC 8':'amc8 math','AMC 10':'amc10 math',
  'AP U.S. History':'apush us history american history', 'AP Human Geography':'ap hug aphug',
  'AP Computer Science A':'ap csa apcs', 'AP Computer Science Principles':'ap csp apcsp',
  'AP English Language':'ap lang ap english writing','AP World History':'apwh whap',
  'AP Physics C Electricity & Magnetism':'physics c em e m','AP Physics C Mechanics':'physics c mech',
  'High school Chinese':'mandarin', 'AP Chinese':'mandarin', 'Algebra':'algebra 1 algebra 2',
  'Pre-algebra':'prealgebra', 'SAT':'digital sat dsat sat math', 'ACT':'act prep'
};
function normalize(value){
  return value.toLowerCase().replaceAll('.','').replace(/[^a-z0-9]+/g,' ').trim();
}
const entries=subjects.flatMap(subject=>subject.courses.flatMap((group,school)=>group.map(course=>{
  const keywords=[course,levels[school],subject.id==='language' ? 'languages '+(course.includes('Chinese')||course.includes('Latin')?course:'English') : subjectTitle(subject,school),aliases[course]||'',...topics[course]];
  if(subject.id==='cs')keywords.push('cs','coding');
  if(subject.id==='math')keywords.push('math');
  return {course,school,subject,words:normalize(keywords.join(' ')).split(' ')};
})));
const directoryModes=[...$('#directory-view').children];
let byTopic=false;
function switchDirectory(asTopics){
  byTopic=asTopics;
  directoryModes.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(Boolean(i)===byTopic)));
  searchCourses();
}
directoryModes.forEach((btn,i)=>btn.onclick=()=>switchDirectory(i===1));
function searchCourses(){
  const term=normalize(query.value);
  const tokens=term.split(' ');
  const rows=byTopic?entries.flatMap(item=>topics[item.course].map(detail=>({...item,detail}))):entries;
  const found=rows.filter(item=>{
    const words=byTopic?normalize([item.course,item.detail,levels[item.school],aliases[item.course]||''].join(' ')).split(' '):item.words;
    return tokens.every(t=>words.some(word=>word.startsWith(t)));
  });
  const rank=item=>normalize(item.detail||item.course)===term?0:normalize(item.detail||item.course).startsWith(term)?1:2;
  found.sort((a,b)=>rank(a)-rank(b)||a.school-b.school);
  $('#matches').textContent=found.length+(byTopic?' topic':' course')+(found.length===1?'':'s');
  $('#reset-search').hidden=!query.value;
  results.replaceChildren(...found.map(({course,school,subject,detail})=>{
    const hit=term && topics[course].find(t=>normalize(t).startsWith(term));
    const row=makeButton('',()=>{
      directory.close();
      start(course,detail||hit||'');
    });
    const subtitle=detail?course:levels[school]+(hit?' · '+hit:'');
    row.innerHTML='<img alt="" src="'+iconFor(subject)+'"><span>'+(detail||course)+'<small>'+subtitle+'</small></span>'+arrow;
    return row;
  }));
  if(!found.length){
    const nothing=document.createElement('p');
    nothing.textContent='No match yet. Try a broader subject like math, reading, or science.';
    results.append(nothing);
  }
  results.scrollTop=0;
}
query.oninput=searchCourses;
$('#reset-search').onclick=()=>{query.value='';searchCourses();query.focus()};
directory.onkeydown=e=>{
  const rows=Array.from(results.querySelectorAll('button'));
  const idx=rows.indexOf(e.target);
  if(!rows.length || (idx<0 && e.target!==query))return;
  if(e.key==='Enter' && e.target===query){e.preventDefault();rows[0].click()}
  if(e.key==='ArrowDown'){e.preventDefault();rows[Math.min(idx+1,rows.length-1)].focus()}
  if(e.key==='ArrowUp'){e.preventDefault();(rows[idx-1]||query).focus()}
};
document.querySelectorAll('[data-search]').forEach(button=>button.onclick=()=>{
  closeMenus();
  query.value='';
  switchDirectory(button.dataset.search==='topics');
  directory.showModal();
  query.focus();
});
$('.close-search').onclick=()=>directory.close();
directory.onclick=e=>{
  const rect=directory.getBoundingClientRect();
  if(e.target===directory && (e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))directory.close();
};
const notebook=$('.notebook');
let selectedPlan=0;
function selectPlan(index){
  stopOverview();
  selectedPlan=(index+examples.length)%examples.length;
  const plan=examples[selectedPlan];
  notebook.style.setProperty('--tone',plan.color);
  notebook.style.setProperty('--tab',plan.tab);
  const illustration=plan.illustration
    ? 'assets/diagrams/'+plan.illustration+'.svg'
    : iconFor(entries.find(item=>item.course===plan.course).subject);
  $('#example').innerHTML='<p class="chapter-name">'+plan.course+'</p>'+
    '<div class="paper-art"><img alt="" src="'+illustration+'"></div>'+
    '<h3>'+plan.question+'</h3>';
  $('.path-steps').replaceChildren(...plan.steps.map(([heading,copy],i)=>{
    const step=document.createElement('li');
    step.innerHTML='<span aria-hidden="true">'+(i+1)+'</span><div><h3>'+heading+'</h3><p>'+copy+'</p></div>';
    step.style.setProperty('--delay',55*i+'ms');
    return step;
  }));
  [...$('#chapters').children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===selectedPlan)));
  $('#use-plan').onclick=()=>{stopOverview();start(plan.course,plan.focus);if(plan.course.startsWith('AP '))focusField.value='concept'};
}
examples.forEach((plan,i)=>{
  const tab=makeButton(plan.label||plan.course,()=>selectPlan(i));
  tab.style.setProperty('--tag',plan.tab);
  $('#chapters').append(tab);
});
$('#chapters').onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    selectPlan(selectedPlan+(e.key==='ArrowRight'?1:-1));
    $('#chapters').children[selectedPlan].focus({preventScroll:true});
  }
};
// The optional walkthrough uses the existing session outline, with no video or audio.
const overview=$('#overview');
let overviewFrame=0;
function stopOverview(){
  cancelAnimationFrame(overviewFrame);
  overviewFrame=0;
  overview.textContent='▶ 20s overview';
  notebook.classList.remove('playing');
  document.querySelectorAll('.path-steps li').forEach(el=>el.classList.remove('now'));
}
overview.onclick=()=>{
  if(overviewFrame)return stopOverview();
  const steps=[...$('.path-steps').children];
  const startTime=performance.now();
  notebook.classList.add('playing');
  let lastSecond=-1;
  function present(t){
    const elapsed=t-startTime;
    if(elapsed>=20000)return stopOverview();
    const second=Math.floor(elapsed/1000);
    if(second!==lastSecond){
      lastSecond=second;
      overview.textContent='■ Stop · '+(20-second)+'s';
      steps.forEach((el,i)=>el.classList.toggle('now',i===Math.floor(second*3/20)));
    }
    overviewFrame=requestAnimationFrame(present);
  }
  overviewFrame=requestAnimationFrame(present);
};
selectPlan(0);

function showReviews(reviews){
if(!reviews.length)return;
$('#reviews').hidden=false;
$('nav a[href="#reviews"]').hidden=false;
let storyIndex=0;
const stories=$('.stories');
reviews.forEach((review,i)=>{
  const card=document.createElement('figure');
  card.innerHTML='<div class="quote-mark" aria-hidden="true">“</div><div class="stars-row" aria-hidden="true">★★★★★</div><blockquote></blockquote><figcaption><strong></strong><span></span></figcaption>';
  card.querySelector('.stars-row').textContent='★'.repeat(review.rating||0);
  card.querySelector('blockquote').textContent=review.quote;
  card.querySelector('strong').textContent=review.name;
  card.querySelector('figcaption span').textContent=review.course;
  card.onclick=()=>selectReview(i);
  $('.quotes').append(card);
});
function selectReview(n){
  const size=reviews.length;
  storyIndex=(n+size)%size;
  [...$('.quotes').children].forEach((card,i)=>{
    const pos=(i-storyIndex+size+Math.floor(size/2))%size-Math.floor(size/2);
    card.style.setProperty('--pos',pos);
    card.dataset.place=Math.abs(pos);
    card.setAttribute('aria-hidden',String(pos!==0));
  });
  $('#review-status').textContent='Review '+(storyIndex+1)+' of '+size+'. '+$('.quotes').children[storyIndex].innerText;
}
selectReview(0);
$('#prev-story').onclick=()=>selectReview(storyIndex-1);
$('#next-story').onclick=()=>selectReview(storyIndex+1);
stories.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    selectReview(storyIndex+(e.key==='ArrowLeft'?-1:1));
  }
};
let storyStart;
stories.addEventListener('touchstart',e=>{storyStart=e.touches[0].clientX},{passive:true});
stories.addEventListener('touchend',e=>{
  const delta=storyStart-e.changedTouches[0].clientX;
  if(Math.abs(delta)>48)selectReview(storyIndex+Math.sign(delta));
},{passive:true});

}
showReviews(window.previewStories || publishedStories);

// One scroll frame updates the reading line, the photo crop and the spreading deck.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const hero=$('.hero'), bar=$('#progress');
function clamp(value){return Math.min(1,Math.max(0,value))}
let frame=0;
function scrollEffects(){
  frame=0;
  const height=innerHeight, y=scrollY;
  const entry=clamp((height-catalog.getBoundingClientRect().top)/(height*.58));
  const ratio=clamp(y/hero.offsetHeight);
  bar.style.transform='scaleX('+clamp(y/(document.documentElement.scrollHeight-height))+')';
  hero.style.setProperty('--scroll',reduced.matches?0:ratio);
  catalog.style.setProperty('--fan',reduced.matches?1:entry*entry*(3-2*entry));
}
function queueEffects(){if(!frame)frame=requestAnimationFrame(scrollEffects)}
window.addEventListener('scroll',queueEffects,{passive:true});
window.addEventListener('resize',queueEffects);
reduced.addEventListener('change',queueEffects);
document.fonts.ready.then(queueEffects);
scrollEffects();

// Animate only the first encounter with each section. Everything stays readable without JS motion.
if(window.Motion && !reduced.matches){
  const {animate, inView}=window.Motion;
  const ease=[.2,.8,.22,1];
  inView('.study-art, .tutor-copy, .subject-head, .notebook, .stories, #faq h2, .closing h2',el=>{
    if(!reduced.matches)animate(el,{opacity:[0,1],y:[24,0]},{ease,duration:.58});
  });
}


// Consultation requests remain local until a real booking destination is configured.
const consultation=$('#consultation');
const consultationForm=$('#consult-form');
const consultationDraft=$('#consult-draft');
const consultationInterest=$('#consult-interest');
const consultationMessage=$('#consult-message');
function showConsultationForm(){
  consultationForm.hidden=false;
  consultationDraft.hidden=true;
  consultation.setAttribute('aria-labelledby','consult-title');
}
document.querySelectorAll('[data-consult]').forEach(button=>{
  button.onclick=()=>{
    closeMenus();
    showConsultationForm();
    if(button.dataset.consult) consultationInterest.value=button.dataset.consult;
    consultation.showModal();
    consultation.scrollTop=0;
    $('#consult-grade').focus({preventScroll:true});
  };
});
$('#consult-close').onclick=()=>consultation.close();
consultation.addEventListener('click',event=>{
  if(event.target!==consultation)return;
  const r=consultation.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)consultation.close();
});
consultationForm.onsubmit=event=>{
  event.preventDefault();
  const school=$('#consult-grade').value;
  const interest=consultationInterest.value;
  const goal=$('#consult-goal').value.trim();
  consultationMessage.value=[
    'Hi! I’d like to arrange a free consultation with Mastery Tutoring.',
    school&&'School level: '+school,
    interest&&'Area of interest: '+interest,
    goal&&'What I’d like to discuss: '+goal
  ].filter(Boolean).join('\n\n');
  consultationForm.hidden=true;
  consultationDraft.hidden=false;
  consultation.setAttribute('aria-labelledby','consult-draft-title');
  $('#consult-status').textContent='No consultation has been booked or request sent.';
  consultation.scrollTop=0;
  $('#consult-copy').focus({preventScroll:true});
};
$('#consult-edit').onclick=()=>{showConsultationForm();$('#consult-goal').focus()};
$('#consult-copy').onclick=async()=>{
  try {
    await navigator.clipboard.writeText(consultationMessage.value);
    $('#consult-status').textContent='Request copied. You can share it with your tutor.';
  } catch {
    consultationMessage.focus();
    consultationMessage.select();
    $('#consult-status').textContent='Select and copy the request above.';
  }
};
