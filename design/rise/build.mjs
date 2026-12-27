import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const original=readFileSync('../../assets/mastery/stride.svg','utf8');
const words=original.slice(original.indexOf('<path fill="#0b2045"'),original.indexOf('</g>'));
const path=d=>'<path d="'+d+'"/>';
const pen=(d,w)=>'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'" d="'+d+'"/>';
// Each symbol has independent proportions. Coordinates are in its local drawing space.
const marks=[
['Bounce',220,120,
path('M4 93C11 68 37 11 69 11C84 11 94 21 93 36C104 24 115 19 127 19C145 19 154 33 149 53L144 75C141 88 160 83 173 51L165 50C156 49 154 40 161 34L190 10Q199 3 204 13L218 47C221 55 216 60 207 58L201 57C189 94 162 114 136 114C112 114 103 97 110 73L114 59C118 43 103 48 89 80L83 93C74 113 43 105 50 81L59 53C64 35 50 39 35 100C29 123 0 117 4 93Z')],
['Surge',192,120,
path('M2 113 51 25Q55 18 63 18H92L94 60 132 24H115L124 5H190L174 69H151L156 49 91 113H66L64 65 38 113Z')+path('M114 113 151 76 142 113Z')],
['Upbeat',188,128,
pen('M16 107V64C16 30 59 30 59 64V107 64C59 30 102 30 102 64V85C102 120 150 119 150 84V44',26)+path('M114 43Q110 39 115 33L144 6Q150 0 156 6L185 33Q192 43 180 45H120Q116 45 114 43Z')],
['Loop',220,147,
pen('M14 103C20 70 50 29 61 38C71 46 41 104 56 96C65 92 92 27 109 36C126 45 85 114 110 130C139 146 168 87 142 84C122 82 80 133 31 129',18)+pen('M140 84Q166 69 188 28',18)+path('M157 29 196 3Q201 0 203 6L216 53Q217 58 211 55L157 35Q152 33 157 29Z')],
['Vista',156,132,
path('M3 125V7H38L78 47 118 7H153V125H94V95H111L78 62 45 95H62V125Z')],
['Spark',204,120,
path('M3 96 16 28Q18 17 28 17H50L48 28Q61 14 76 14Q95 14 100 31C127 0 162 15 154 51L149 75C147 85 157 87 172 73L184 88C177 101 163 113 143 113C121 113 111 99 116 77L121 55C125 36 104 41 100 59L92 98C88 119 56 117 60 95L68 55C72 37 51 40 47 59L39 98C35 120 -1 117 3 96Z')+path('M178 2Q181 20 202 24Q181 28 178 48Q174 28 154 24Q174 20 178 0Z')],
['Bookmark',160,130,
path('M4 18Q41 18 80 38Q119 18 156 18V108Q124 108 93 125V82H112L80 51 48 82H67V125Q36 108 4 108Z')],
['Summit',195,120,
pen('M14 102 57 36 82 78 124 14 180 102H108',24)],
['Relay',181,120,
path('M2 111 30 50H63L35 111ZM49 111 86 29H116L82 111ZM96 111 136 34 125 30 165 3 180 62 163 53 133 111Z')],
['Orbit',132,132,
'<path fill-rule="evenodd" d="M66 2a64 64 0 1 0 0 128A64 64 0 1 0 66 2ZM14.92 80.64C18.28 68.64 30.76 41.28 46.12 41.28C53.32 41.28 58.12 46.08 57.64 53.28C62.92 47.52 68.20 45.12 73.96 45.12C82.60 45.12 86.92 51.84 84.52 61.44L82.12 72.00C80.68 78.24 89.80 75.84 96.04 60.48L92.20 60.00C87.88 59.52 86.92 55.20 90.28 52.32L104.20 40.80Q108.52 37.44 110.92 42.24L117.64 58.56C119.08 62.40 116.68 64.80 112.36 63.84L109.48 63.36C103.72 81.12 90.76 90.72 78.28 90.72C66.76 90.72 62.44 82.56 65.80 71.04L67.72 64.32C69.64 56.64 62.44 59.04 55.72 74.40L52.84 80.64C48.52 90.24 33.64 86.40 37.00 74.88L41.32 61.44C43.72 52.80 37.00 54.72 29.80 84.00C26.92 95.04 13.00 92.16 14.92 80.64Z"/>' ]
];
const colors={cobalt:['#084de1','#081e4d'],midnight:['#80dfff','#f4f8ff'],blush:['#bd145f','#410d36'],black:['#111111','#111111'],white:['#ffffff','#ffffff']};
const catalog=[];
for (let i=0;i<marks.length;i++){
 const [name,w,h,symbol]=marks[i],id=String(i+1).padStart(2,'0'),folder=id+'-'+name.toLowerCase();
 mkdirSync(folder,{recursive:true});
 catalog.push({id,name,folder});
 for(const [color,[accent,ink]] of Object.entries(colors)){
  const text=words.replaceAll('#0b2045',ink).replaceAll('#1549ed',accent);
  const svg=(width,height,body)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" fill="'+accent+'" color="'+accent+'"><title>Mastery Tutoring</title>'+body+'</svg>';
  function fit(x,y,maxW,maxH){
   const scale=Math.min(maxW/w,maxH/h);
   return '<g transform="translate('+(x-w*scale/2)+' '+(y-h*scale/2)+') scale('+scale+')">'+symbol+'</g>';
  }
  const save=(key,str)=>writeFileSync(folder+'/'+key+'-'+color+'.svg',str);
  save('mark',svg(w,h,symbol));
  save('stacked',svg(540,318,fit(270,119,398,205)+'<g transform="translate(-96 218)">'+text+'</g>'));
  const ww=Math.min(139,92*w/h);
  save('horizontal',svg(Math.round(ww+540),100,fit(ww/2,50,ww,92)+'<g transform="translate('+(ww-94)+' 0)">'+text+'</g>'));
 }
}
writeFileSync('options.js','const marks = '+JSON.stringify(catalog,null,2)+';\n');
