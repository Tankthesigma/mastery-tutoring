// Three untimed questions per subject. Topic names match the session planner.
(() => {
  const tracks=[
    {course:'AP Biology',questions:[
      ['Cell signaling',
        'A hormone activates a receptor, then enzyme A, then kinase B. A cell binds the hormone but shows no response. Active A fails to restore the response, while active B restores it. Which step most likely failed?',
        ['Hormone binding to the receptor','Activation of A by the receptor','Activation of B by A','Activation of the final target by B'],
        2,'Active A bypasses the receptor but still fails. Active B works, so the steps after B are intact. The break lies between A and B.'],
      ['Heredity',
        'A plant with linked alleles AB/ab is crossed with ab/ab. The recombination frequency is 18%. Of 400 offspring, how many would you expect to have genotype Aabb?',
        ['36','72','82','164'],
        0,'The tester contributes ab. An Aabb offspring needs an Ab gamete, one of two equally likely recombinant types. Half of 18% is 9%, and 9% of 400 is 36.'],
      ['Gene expression',
        'At steady state, a cell makes a particular mRNA twice as fast as before, but its half-life is cut in half. Each mRNA now produces protein at triple the old rate. Protein decay is unchanged. What happens to the steady-state protein level?',
        ['It stays the same','It rises 1.5-fold','It rises 6-fold','It rises 3-fold'],
        3,'Doubling production and halving lifetime cancel out, leaving the same amount of mRNA. Each copy makes three times as much protein per minute, so the protein level triples.']
    ]},
    {course:'AMC 8',questions:[
      ['Number sense',
        'How many positive divisors of 360 are multiples of 12 but not multiples of 18?',
        ['2','3','4','6','8'],
        2,'Dividing by 12 gives the eight divisors of 30. The overlap consists of multiples of 36, the least common multiple of 12 and 18. There are four of those, one per divisor of 10. That leaves four.'],
      ['Geometry',
        'Start at each corner of a 10 by 8 rectangle and mark a point 2 units clockwise along its edge. Connect the four marks in order. What is the area enclosed?',
        ['44','48','50','52','56'],
        3,'Cut off four right triangles. Two have legs 2 and 8, and two have legs 2 and 6. Their total area is 2 × 8 + 2 × 6 = 28. Subtract from 80 to get 52.'],
      ['Probability',
        'You roll two fair six-sided dice. Given that neither die shows a 6, what is the probability that their product is divisible by 6?',
        ['1/9','4/25','1/5','6/25','8/25'],
        1,'There are 25 ordered pairs left. One die must show 3, and the other must show 2 or 4. Either die can be the 3, giving four pairs.']
    ]},
    {course:'SAT',label:'SAT Math',questions:[
      ['Algebra & functions',
        'For all real x, f(x + 2) = (x − 3)(x + 5). What is the sum of the solutions to f(2x − 1) = 0?',
        ['−2','0','1','2'],
        3,'The zeros of f are 3 + 2 = 5 and −5 + 2 = −3. Set 2x − 1 equal to each. The solutions are 3 and −1, which add to 2.'],
      ['Data analysis',
        'Two groups have mean scores of 72 and 84. The combined mean is 80. Removing a single score of 97 lowers the combined mean to 79. How many scores were originally in the group with mean 84?',
        ['6','9','12','18'],
        2,'If there were n scores, 80n − 97 = 79(n − 1), so n = 18. The higher group is 4 above the mean and the lower group is 8 below. The higher group must be twice as large, so it has 12 scores.'],
      ['Advanced math',
        'The line y = 4x + k intersects y = x² − 6x + 13 at exactly one point. What is the value of k?',
        ['−12','−8','8','12'],
        0,'Equating the expressions gives x² − 10x + 13 = k, or (x − 5)² = k + 12. Exactly one solution requires k + 12 = 0.']
    ]},
    {course:'Elementary math',questions:[
      ['Fractions',
        'Lina reads ⅓ of a book on Monday and ¼ of the pages left on Tuesday. She still has 36 pages to read. How many pages are in the book?',
        ['60','72','84','108'],
        1,'The 36 pages are three quarters of what she had left on Monday. That means she had 48 pages left. Those 48 pages are two thirds of the book, so the full book has 72 pages.'],
      ['Multiplication',
        'A square garden has 25 rows of 25 plants. A gardener adds 3 plants to each row but removes 3 whole rows. How many plants are there now?',
        ['616','619','625','634'],
        0,'There are now 22 rows of 28. Split 22 into 20 and 2. That gives 560 + 56 = 616. The new rows are longer, but there are fewer of them.'],
      ['Word problems',
        'A jar holds 18 coins, all nickels and quarters. They are worth $2.70 in all. You take out 3 quarters. How many nickels are still in the jar?',
        ['6','8','12','9'],
        3,'If all 18 were nickels, they’d be worth 90¢. Each quarter adds 20¢ more than a nickel. The extra 180¢ means 9 quarters and 9 nickels. Removing quarters leaves all 9 nickels.']
    ]},
    {course:'Middle school English',label:'English',questions:[
      ['Grammar',
        'Which sentence clearly identifies the students as the reviewers and has correct subject–verb agreement?',
        ['After reviewing the evidence, the students’ theory was revised.','After reviewing the evidence, each of the students revises the theory.','After reviewing the evidence, each of the students revise the theory.','After reviewing the evidence, the theory changes for each student.'],
        1,'The opening phrase must describe whoever reviewed the evidence. “Each” names the reviewer and takes the singular verb “revises,” even with “students” beside it.'],
      ['Reading comprehension',
        '“Every year Dad circled the first frost on the calendar. This March, I found him at the kitchen table, penciling in the last one.” What shift does the change from “first” to “last” most strongly suggest?',
        ['The narrator now doubts Dad’s predictions.','Dad has lost interest in seasonal changes.','Dad is looking toward the warmer season ahead.','Dad wants to compare the lengths of two winters.'],
        2,'The first frost marks the arrival of cold weather. In March, anticipating the last frost points toward spring. Nothing says Dad is calculating a season’s length.'],
      ['Literature',
        'The reader sees Ana slip a spare key under the doormat. Later, Ben locks the door and says, “At least Ana will have to knock.” What creates the irony?',
        ['Ben’s words mean the opposite of what he intends to say.','The narrator contradicts an earlier account of the key.','Ben’s attempt to secure the door causes it to open.','The reader knows about a way in that Ben has overlooked.'],
        3,'This is dramatic irony. Ben means exactly what he says, but the reader knows about a key that could undermine his confidence. No surprising outcome has happened yet.']
    ]},
    {course:'AP U.S. History',label:'APUSH',questions:[
      ['DBQs',
        'An 1848 mill pamphlet claims that workers save more after moving into company housing. Which evidence would best test that claim while limiting the effect of differences between workers?',
        ['The same workers’ income and expense records before and after the move','Average wages at the mill before and after housing opened','Savings of residents and nonresidents at the end of 1848','A comparison of local rents and company housing fees'],
        0,'Subtracting expenses from income estimates savings. Tracking the same people reduces differences between groups. A single comparison of residents with nonresidents could reflect who chose to move in.'],
      ['Reconstruction',
        'A Southern state in 1866 restricts the right of formerly enslaved people to sign contracts. Which later development most directly gave the federal government a constitutional basis to challenge unequal state laws?',
        ['The Fifteenth Amendment’s voting protections','The Civil Rights Act of 1866','The Fourteenth Amendment’s Equal Protection Clause','The Thirteenth Amendment’s abolition of slavery'],
        2,'The Fourteenth Amendment limits state action and empowers Congress to enforce its guarantees. The 1866 law addressed contracts directly but lacked the status of a constitutional amendment.'],
      ['Civil rights',
        'A historian argues that federal action in the 1960s shifted from challenging voting restrictions one lawsuit at a time to preventing new ones before they took effect. Which evidence most directly supports that claim?',
        ['The Twenty-Fourth Amendment’s ban on poll taxes in federal elections','The Voting Rights Act’s requirement that covered jurisdictions get approval before changing voting rules','Federal protection for the Selma-to-Montgomery march','The Civil Rights Act’s ban on discrimination in public accommodations'],
        1,'The 1965 Voting Rights Act required certain jurisdictions to obtain federal clearance before implementing voting changes. That timing is the evidence the historian needs.']
    ]}
  ];
  if(chinese){
    for(const track of tracks){
      track.questions=track.questions.map(([topic,,answers,key],i)=>{
        const [prompt,choices,reason]=chineseQuiz[track.course][i];
        return [topic,prompt,choices||answers,key,reason];
      });
    }
  }
  // The inline challenge and the header dialog keep independent progress.
  function player(quiz,modal){
    const heading=quiz.querySelector('.quiz-title'),body=quiz.querySelector('.quiz-body');
    const buttons=[];
    let active=modal;
    function screen(kicker,title,mode){
      quiz.dataset.screen=mode;
      quiz.querySelector('.quiz-kicker').textContent=kicker;
      heading.textContent=title;
      body.replaceChildren();
      quiz.scrollTop=0;
    }
    function show(){
      if(!active)return;
      heading.focus({preventScroll:true});
      if(!modal){
        const bounds=heading.getBoundingClientRect();
        if(bounds.top<10 || bounds.top>innerHeight*.55)quiz.scrollIntoView({block:'start'});
      }
      quiz.scrollTop=0;
    }
    function row(text,action,index){
      const button=makeButton(text,action);
      button.className='quiz-row';
      if(index===undefined)button.insertAdjacentHTML('beforeend',arrow);
      else {
        const letter=document.createElement('span');
        letter.setAttribute('aria-hidden','true');
        letter.textContent='ABCDE'[index];
        button.prepend(letter);
      }
      body.append(button);
    }
    function choose(){
      screen(tr('3 questions · Untimed'),tr('Pick a challenge'),'choose');
      for(const track of tracks)row(track.label||track.course,()=>play(track,[]));
      show();
    }
    function play(track,answers){
      if(!modal)buttons.forEach((btn,n)=>btn.setAttribute('aria-pressed',String(tracks[n]===track)));
      const i=answers.length;
      if(i===track.questions.length)return finish(track,answers);
      const [,question,choices]=track.questions[i];
      screen(tr(track.label||track.course)+' · '+(i+1)+' / '+track.questions.length,question,'question');
      choices.forEach((choice,n)=>row(choice,()=>play(track,[...answers,n]),n));
      if(!i && !modal)return show();
      const back=makeButton(i?'Previous question':'Change subject',()=>i?play(track,answers.slice(0,-1)):choose());
      back.className='quiz-link';
      body.append(back);
      show();
    }
    function finish(track,answers){
      const missed=track.questions.filter((q,i)=>answers[i]!==q[3]);
      const target=(missed[0]||track.questions.at(-1))[0];
      const total=track.questions.length;
      const score=chinese?'答对 '+(total-missed.length)+' / '+total+' 题':(total-missed.length)+' of '+total+' correct';
      screen(tr(track.label||track.course)+' · '+score,
        missed.length?(chinese?'接下来练练'+tr(target)+'吧。':'Review '+target+' next.'):tr('All three right!'),'results');
      track.questions.forEach(([topic,question,choices,key,reason],i)=>{
        const item=document.createElement('details');
        item.className='answer';
        item.open=missed[0]===track.questions[i];
        const title=document.createElement('summary');
        title.textContent=tr(answers[i]===key?'Correct':'Review')+' · '+tr(topic);
        item.append(title);
        const lines=[question];
        if(answers[i]!==key)lines.push((chinese?'你的答案 · ':'Your answer — ')+choices[answers[i]]);
        lines.push((chinese?'正确答案 · ':'Correct answer — ')+choices[key],reason);
        for(const line of lines){
          const note=document.createElement('p');
          note.textContent=line;
          item.append(note);
        }
        body.append(item);
      });
      const plan=makeButton(missed.length?'Plan a review':'Plan a challenge',()=>{
        if(modal)quiz.close();
        start(track.course,target);
      });
      plan.className='pill gold';
      const again=modal?makeButton('Try another quiz',choose):makeButton(chinese?'再试一次':'Try again',()=>play(track,[]));
      again.className='quiz-link';
      body.append(plan,again);
      show();
    }
    if(!modal){
      for(const track of tracks){
        const button=makeButton(track.label||track.course,()=>play(track,[]));
        buttons.push(button);
        $('.challenge-choices').append(button);
      }
      play(tracks.find(track=>track.course==='SAT'),[]);
      active=true;
    }
    return choose;
  }
  const quiz=$('#quiz');
  const choose=player(quiz,true);
  player($('#practice'),false);
  document.querySelectorAll('[data-quiz]').forEach(button=>button.onclick=()=>{
    closeMenus();
    quiz.showModal();
    choose();
  });
  $('.close-quiz').onclick=()=>quiz.close();
  quiz.onclick=e=>{
    const r=quiz.getBoundingClientRect();
    if(e.target!==quiz)return;
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)quiz.close();
  };
})();
