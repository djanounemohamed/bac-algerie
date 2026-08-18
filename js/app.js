const yearSelect=document.getElementById("yearSelect");
const streamSelect=document.getElementById("streamSelect");
const subjectSelect=document.getElementById("subjectSelect");
const searchInput=document.getElementById("searchInput");
const examGrid=document.getElementById("examGrid");
const statusBox=document.getElementById("status");
const eraNotice=document.getElementById("eraNotice");

const years=Array.from({length:27},(_,i)=>2026-i);
let subjects=[];
let streams=[];
let allExams=[];

async function loadData(){
  try{
    const [subjectRes,streamRes]=await Promise.all([
      fetch("data/subjects.json"),
      fetch("data/streams.json")
    ]);
    subjects=await subjectRes.json();
    streams=await streamRes.json();

    const results=await Promise.all(years.map(async year=>{
      const response=await fetch(`data/${year}.json`);
      if(!response.ok)return [];
      const data=await response.json();
      return data.exams||[];
    }));

    allExams=results.flat();
    fillFilters();
    yearSelect.value="2026";
    updateStreamOptions();
    renderExams();
  }catch(error){
    console.error(error);
    statusBox.textContent="تعذر تحميل البيانات. شغّل START_SERVER.bat ثم افتح http://localhost:8000";
  }
}

function streamExists(stream,year){
  return year>=stream.from&&(!stream.to||year<=stream.to);
}

function fillFilters(){
  years.forEach(year=>yearSelect.add(new Option(year,year)));
  subjects.forEach(subject=>subjectSelect.add(new Option(subject.name,subject.code)));
}

function updateStreamOptions(){
  const current=streamSelect.value;
  const year=Number(yearSelect.value);
  streamSelect.innerHTML='<option value="">كل الشعب</option>';
  streams
    .filter(stream=>!year||streamExists(stream,year))
    .forEach(stream=>streamSelect.add(new Option(stream.name,stream.code)));
  if([...streamSelect.options].some(option=>option.value===current))streamSelect.value=current;
  updateSubjectOptions();
}

function updateSubjectOptions(){
  const current=subjectSelect.value;
  const stream=streams.find(item=>item.code===streamSelect.value);
  const allowed=stream?subjects.filter(subject=>stream.subjects.includes(subject.code)):subjects;
  subjectSelect.innerHTML='<option value="">كل المواد</option>';
  allowed.forEach(subject=>subjectSelect.add(new Option(subject.name,subject.code)));
  if([...subjectSelect.options].some(option=>option.value===current))subjectSelect.value=current;
}

function renderExams(){
  const selectedYear=yearSelect.value;
  const selectedStream=streamSelect.value;
  const selectedSubject=subjectSelect.value;
  const query=searchInput.value.trim().toLowerCase();

  const filtered=allExams.filter(item=>{
    const subject=subjects.find(value=>value.code===item.subject);
    const stream=streams.find(value=>value.code===item.stream);
    const haystack=`${item.year} ${subject?subject.name:item.subject} ${stream?stream.name:item.stream} ${item.title||""}`.toLowerCase();
    return (!selectedYear||String(item.year)===selectedYear)
      &&(!selectedStream||item.stream===selectedStream)
      &&(!selectedSubject||item.subject===selectedSubject)
      &&(!query||haystack.includes(query));
  });

  eraNotice.hidden=!(selectedYear&&Number(selectedYear)<=2007);
  eraNotice.textContent=eraNotice.hidden?"":"هذه الدورة تندرج ضمن النظام القديم؛ أسماء الشعب قبل إصلاح 2008 تختلف عن التصنيف الحالي.";
  examGrid.innerHTML="";

  if(!filtered.length){
    statusBox.textContent="لا توجد نتائج مطابقة.";
    return;
  }

  const visible=filtered.slice(0,120);
  statusBox.textContent=filtered.length>visible.length
    ?`${filtered.length} سجلًا — تُعرض أول ${visible.length} نتيجة؛ استخدم الفلاتر لتضييق البحث.`
    :`${filtered.length} سجلًا متوفرًا`;

  visible.forEach(item=>{
    const subject=subjects.find(value=>value.code===item.subject);
    const stream=streams.find(value=>value.code===item.stream);
    const card=document.createElement("article");
    card.className="exam-card";
    card.innerHTML=`
      <div class="exam-top"><span>BAC ${item.year}</span><small>${stream?stream.name:item.stream}</small></div>
      <h3>${subject?subject.name:item.subject}</h3>
      <div class="exam-meta">${item.title||"موضوع شهادة البكالوريا"}<br>المسار: ${item.year}/${item.stream}/${item.subject}</div>
      <div class="actions">
        <a class="btn btn-exam ${item.exam_available?"":"disabled"}" href="${item.exam}" target="_blank">📄 عرض الموضوع</a>
        <a class="btn btn-correction ${item.correction_available?"":"disabled"}" href="${item.correction}" target="_blank">✅ التصحيح</a>
        <a class="btn btn-source" href="${item.source}" target="_blank" rel="noreferrer">فتح صفحة المصدر ↗</a>
      </div>`;
    examGrid.appendChild(card);
  });
}

yearSelect.addEventListener("change",()=>{updateStreamOptions();renderExams()});
streamSelect.addEventListener("change",()=>{updateSubjectOptions();renderExams()});
subjectSelect.addEventListener("change",renderExams);
searchInput.addEventListener("input",renderExams);
loadData();
