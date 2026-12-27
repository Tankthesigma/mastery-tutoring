// Short local practice checks. No identity, storage, grading service or time limit.
(() => {
  const tracks=[
    {course:'AP Biology',questions:[
      ['Cell signaling','What receives a chemical signal at the surface of a cell?',['A ribosome','A receptor protein','A chromosome'],1,'A receptor binds the signal and can trigger a response inside the cell.'],
      ['Heredity','Two parents each have genotype Aa. What is the probability of an aa offspring?',['25%','50%','75%'],0,'Each parent passes on a with probability ½. Multiply ½ by ½ to get ¼.'],
      ['Gene expression','Which process makes RNA from a DNA template?',['Translation','Replication','Transcription'],2,'Transcription uses DNA as a template to build RNA.']
    ]},
    {course:'AMC 8',questions:[
      ['Number sense','Which number is divisible by both 4 and 6?',['18','24','32'],1,'The smallest positive common multiple is 12, and 24 is twice that.'],
      ['Geometry','A square has perimeter 20 cm. What is its area?',['25 cm²','16 cm²','100 cm²'],0,'Each side is 5 cm. Multiply 5 by 5 to get 25 cm².'],
      ['Probability','A fair coin is flipped twice. What is the chance of exactly one head?',['¼','¾','½'],2,'Two of the four equally likely outcomes have one head.']
    ]},
    {course:'SAT',label:'SAT Math',questions:[
      ['Algebra & functions','If 3x + 4 = 19, what is x?',['5','7','15'],0,'Subtract 4 from both sides, then divide 15 by 3.'],
      ['Data analysis','What is the median of 2, 4, 7, 11, 16?',['4','8','7'],2,'The numbers are in order and the middle value is 7.'],
      ['Advanced math','What is the positive solution of x² − 9 = 0?',['9','3','−3'],1,'The solutions are 3 and −3. Only 3 is positive.']
    ]},
    {course:'Elementary math',questions:[
      ['Fractions','Which fraction is equal to one half?',['2/3','2/4','1/4'],1,'Two of four equal pieces make half.'],
      ['Multiplication','What is 6 × 3?',['18','9','12'],0,'Six plus six plus six makes 18.'],
      ['Word problems','You have 15 stickers and give 6 away. How many are left?',['21','8','9'],2,'Subtract the 6 stickers you gave away from 15.']
    ]},
    {course:'Middle school English',label:'English',questions:[
      ['Grammar','Which sentence is correct?',['The dogs runs.','The dogs run.','The dogs running.'],1,'The plural subject “dogs” goes with “run.”'],
      ['Reading comprehension','“Jules grabbed an umbrella as thunder rolled.” What does Jules expect?',['Rain','Sunshine','An earthquake'],0,'The umbrella and thunder both point to rain.'],
      ['Literature','“The stars winked at me.” Which device gives the stars a human action?',['Simile','Alliteration','Personification'],2,'Winking gives the stars a human quality.']
    ]},
    {course:'AP U.S. History',label:'APUSH',questions:[
      ['DBQs','Which source gives a firsthand account of a march?',['A history textbook','A participant’s diary','A later documentary review'],1,'A diary entry written by a participant gives firsthand evidence.'],
      ['Reconstruction','Which amendment abolished slavery in the United States?',['The 13th','The 15th','The 19th'],0,'The 13th Amendment abolished slavery, with an exception for punishment after conviction.'],
      ['Civil rights','Brown v. Board of Education addressed segregation in which setting?',['Restaurants','Buses','Public schools'],2,'The decision concerned racial segregation in public schools.']
    ]}
  ];
  const quiz=$('#quiz'),heading=$('#quiz-title'),body=$('#quiz-body');
  function screen(kicker,title){
    $('#quiz-kicker').textContent=kicker;
    heading.textContent=title;
    body.replaceChildren();
    quiz.scrollTop=0;
    heading.focus({preventScroll:true});
  }
  function row(text,action){
    const button=makeButton(text,action);
    button.className='quiz-row';
    button.insertAdjacentHTML('beforeend',arrow);
    body.append(button);
  }
  function choose(){
    screen('1 minute · 3 questions','Pick a subject');
    for (const track of tracks)row(track.label||track.course,()=>play(track,[]));
  }
  function play(track,answers){
    const i=answers.length;
    if(i===track.questions.length)return finish(track,answers);
    const [,question,choices]=track.questions[i];
    screen((track.label||track.course)+' · '+(i+1)+' of 3',question);
    choices.forEach((choice,n)=>row(choice,()=>play(track,[...answers,n])));
    const back=makeButton(i?'Previous question':'Change subject',()=>i?play(track,answers.slice(0,-1)):choose());
    back.className='quiz-link';
    body.append(back);
  }
  function finish(track,answers){
    const missed=track.questions.filter((q,i)=>answers[i]!==q[3]);
    const target=missed[0]?.[0]||track.questions[2][0];
    screen((track.label||track.course)+' · '+(3-missed.length)+' of 3 correct',missed.length?'Practice '+target.toLowerCase()+' next.':'All three right!');
    track.questions.forEach(([topic,,choices,key,reason],i)=>{
      const item=document.createElement('div');
      item.className='answer';
      const title=document.createElement('strong');
      title.textContent=(answers[i]===key?'✓ ':'Review · ')+topic;
      const note=document.createElement('p');
      note.textContent=(answers[i]===key?'':'Answer — '+choices[key]+'. ')+reason;
      item.append(title,note);
      body.append(item);
    });
    const plan=makeButton(missed.length?'Plan a review':'Plan a challenge',()=>{
      quiz.close();
      start(track.course,target);
    });
    plan.className='pill gold';
    const again=makeButton('Try another quiz',choose);
    again.className='quiz-link';
    body.append(plan,again);
  }
  document.querySelectorAll('[data-quiz]').forEach(button=>button.onclick=()=>{
    closeMenus();
    quiz.showModal();
    choose();
  });
  $('.close-quiz').onclick=()=>quiz.close();
  quiz.onclick=e=>{
    const r=quiz.getBoundingClientRect();
    if(e.target===quiz && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))quiz.close();
  };
})();
