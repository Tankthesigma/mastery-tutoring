import {mkdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
// Original angular capital lettering. The small line uses wider spacing.
const caps={
 M:[94,'M0 80V0H16L47 37 78 0H94V80H74V34L47 66 20 34V80Z'],
 A:[92,'M0 80 36 0H55L92 80H70L46 23 33 54H51L59 71H26L22 80Z'],
 S:[75,'M74 0 63 17H20V31H59L73 45V66L59 80H0L11 63H53V48H14L0 34V14L14 0Z'],
 T:[78,'M0 0H78L68 18H48V80H28V18H0Z'],
 E:[70,'M0 0H70L59 17H20V31H61L52 48H20V63H70L59 80H0Z'],
 R:[79,'M0 0H59L74 15V36L59 51H53L79 80H54L24 45V35H54V17H20V80H0Z'],
 Y:[87,'M0 0H24L44 31 64 0H87L54 49V80H34V49Z'],
 U:[80,'M0 0H19V63H61V0H80V62L62 80H18L0 62Z'],
 O:[81,'M18 0H63L81 18V62L63 80H18L0 62V18ZM20 17V63H61V17Z'],
 I:[20,'M0 0H20V80H0Z'],
 N:[80,'M0 80V0H17L61 48V0H80V80H63L19 32V80Z'],
 G:[81,'M18 0H80L69 17H20V63H61V48H42L52 32H81V62L63 80H18L0 62V18Z']
};
function line(word,gap){
 let x=0, shapes='';
 for(const c of word){
  const [width,d]=caps[c];
  shapes+='<path fill-rule="evenodd" transform="translate('+x+')" d="'+d+'"/>';
  x+=width+gap;
 }
 return [shapes,x-gap];
}
const [main,width]=line('MASTERY',10);
const [sub,subwidth]=line('TUTORING',48);
const lettering=main+'<g transform="translate('+((width-subwidth*.425)/2)+' 102) scale(.425)">'+sub+'</g>';
const designs=[
 ['Vector','M6 5 84 82 84 132 6 55ZM6 68 43 105V135H6ZM96 82 174 5V135H137V91L96 132Z'],
 ['Altitude','M2 135 37 7H71L90 51 110 7H144L178 135H132L120 77 90 138 60 77 48 135Z'],
 ['Keystone','M7 5 90 73 173 5V134H112V98H132V78L90 113 48 78V98H68V134H7Z'],
 ['Launch','M1 132 37 21H70L81 68 115 34H96L106 9H178L158 79H131L137 60 64 135 51 87 37 132ZM100 132 145 87 132 132Z'],
 ['North','M12 5 90 63 168 5V103L122 136V92L136 81V62L90 97 44 62V81L58 92V136L12 103Z'],
 ['Blade','M2 133 28 7H64L88 65 139 7H178L152 133H111L123 76 77 126 56 76 44 133Z'],
 ['Spire','M7 134V8H44L90 49 136 8H173V134H107V107H129L90 68 51 107H73V134Z'],
 ['Velocity','M0 133 40 36H73L33 133ZM46 133 94 18H127L80 133ZM93 133 137 27 126 27 166 3 179 47 168 41 129 133Z'],
 ['Wing','M1 13H49L90 61 131 13H179L90 119ZM13 47 53 94V135L13 90ZM167 47 127 94V135L167 90Z'],
 ['Crest','M11 5 90 68 169 5V87L90 139 11 87ZM46 63V77L90 107 134 77V63L90 92Z']
];
const colors={ice:'#7cdeff',pink:'#ff7bbb',volt:'#c1f747',iris:'#b29aff',gold:'#ffda7d',mint:'#66efc3',orange:'#ff945a',blue:'#668fff',rose:'#ff616e',snow:'#f5f6ff',black:'#111111',white:'#ffffff',cobalt:'#1149db'};
const catalog=[];
for(const [i,[name,d]] of designs.entries()){
 const id='ABCDEFGHIJ'[i],folder=id+'-'+name.toLowerCase(),color=Object.keys(colors)[i];
 mkdirSync(folder,{recursive:true});
 catalog.push({id,name,folder,color});
 const mark='<path fill-rule="evenodd" d="'+d+'"/>';
 for(const [key,ink] of Object.entries(colors)){
  function save(layout,w,h,contents){
   writeFileSync(folder+'/'+layout+'-'+key+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" fill="'+ink+'"><title>Mastery Tutoring</title>'+contents+'</svg>');
  }
  save('mark',180,144,mark);
  save('stacked',width+16,496,'<g transform="translate('+((width+16-369)/2)+' 6) scale(2.05)">'+mark+'</g><g transform="translate(8 351)">'+lettering+'</g>');
  save('horizontal',width+236,152,'<g transform="translate(0 4)">'+mark+'</g><g transform="translate(219 8)">'+lettering+'</g>');
 }
}
writeFileSync('options.js','const edges = '+JSON.stringify(catalog,null,2)+';\nconst tones = '+JSON.stringify(colors)+';\n');
